window.XWAY_GEMINI = (function () {
  const CFG = window.XWAY_CONFIG || {};

  function parseJsonSafe(rawText) {
    const cleaned = String(rawText || "")
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/```$/i, "")
      .trim();
    return JSON.parse(cleaned);
  }

  async function callProxy(promptText) {
    const res = await fetch(CFG.geminiProxyUrl || "/api/gemini", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: CFG.geminiModel || "gemini-2.5-flash",
        contents: [{ role: "user", parts: [{ text: promptText }] }],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.12
        }
      })
    });

    if (!res.ok) {
      throw new Error("Errore proxy Gemini (" + res.status + "): " + (await res.text()));
    }

    const data = await res.json();
    const candidateText =
      data &&
      data.candidates &&
      data.candidates[0] &&
      data.candidates[0].content &&
      data.candidates[0].content.parts &&
      data.candidates[0].content.parts[0] &&
      data.candidates[0].content.parts[0].text;

    if (!candidateText) {
      throw new Error("Risposta AI vuota dal proxy.");
    }

    return parseJsonSafe(candidateText);
  }

  // 1. Estrae data esame e target clinici obbligatori dal referto precedente già anonimizzato
  async function extractPriorTargets(cleanPriorText, fallbackDate, selection) {
    const modLabel = selection ? selection.modality + " " + selection.district.label : "Radiologia";
    const prompt = [
      "Sei un assistente di estrazione strutturata per la refertazione radiologica.",
      "Analizza il seguente referto radiologico precedente (già anonimizzato) relativo a: " + modLabel + ".",
      "Estrai ESCLUSIVAMENTE:",
      "1) La data dell'esame precedente (se non trovata nel testo, usa '" + (fallbackDate || "data non specificata") + "').",
      "2) L'elenco dei reperti patologici o dubbi rilevanti che il radiologo DEVE rivalutare nel controllo odierno (ignora i reperti normali come 'fegato nei limiti'). Se l'esame precedente era completamente negativo, restituisci un solo target: 'Conferma negatività quadro precedente'.",
      "",
      "Rispondi SOLO con questo JSON valido:",
      "{",
      '  "examDate": "GG/MM/AAAA oppure data non specificata",',
      '  "targets": [',
      '    { "id": "t1", "label": "Descrizione sintetica del reperto da rivalutare (max 14 parole)" }',
      "  ]",
      "}",
      "",
      "TESTO REFERTO PRECEDENTE:",
      cleanPriorText
    ].join("\n");

    const parsed = await callProxy(prompt);
    const targets = Array.isArray(parsed.targets) ? parsed.targets : [];
    return {
      examDate: parsed.examDate || fallbackDate || "data non specificata",
      targets: targets.map(function (t, idx) {
        return {
          id: t.id || "t" + (idx + 1),
          label: String(t.label || "Reperto precedente #" + (idx + 1)).trim(),
          status: "pending", // "pending" | "resolved" | "not_evaluable"
          note: ""
        };
      })
    };
  }

  // 2. Genera/aggiorna il referto strutturato, verifica i target del precedente e calcola/blocca lo score ACR
  async function generateStructuredReport(params) {
    const p = params || {};
    const selection = p.selection;
    const modObj = selection.module;
    const dictationText = String(p.dictationText || "").trim();
    const priorText = String(p.priorText || "").trim();
    const priorDate = String(p.priorDate || "").trim();
    const targets = Array.isArray(p.targets) ? p.targets : [];
    const currentReport = p.currentReport || { tecnica: "", reperti: "", conclusioni: "" };
    const supplementalChoices = p.supplementalChoices || {};

    const rulesBlock = (modObj.promptRules || []).join("\n");
    const reqParamsBlock = (modObj.requiredParameters || [])
      .map(function (rp) {
        return "- " + rp.key + " (" + rp.label + ") | opzioni rapide: " + (rp.quickChoices || []).join(", ");
      })
      .join("\n");

    const targetsBlock = targets.length
      ? targets
          .map(function (t) {
            return "- [" + t.id + "] " + t.label + " (stato attuale: " + t.status + ")";
          })
          .join("\n")
      : "Nessun referto precedente caricato.";

    const choicesBlock = Object.keys(supplementalChoices).length
      ? JSON.stringify(supplementalChoices)
      : "Nessuna integrazione manuale.";

    const prompt = [
      "Sei XWAY, un assistente di refertazione radiologica clinica ad altissima precisione.",
      "RUOLO E VINCOLI MEDICO-LEGALI:",
      "- Non sei un dispositivo diagnostico autonomo: ogni classificazione è una 'Proposta ACR' subordinata alla validazione del medico.",
      "- DIVIETO ASSOLUTO DI ALLUCINAZIONE: non inventare mai misure, punteggi, fasi vascolari o reperti non dichiarati dal medico.",
      "- TRADUZIONE DIPLOMATICA E DEONTOLOGICA: se il medico detta espressioni colloquiali, gergali o critiche dure verso il referto precedente (es. 'quel nodulo è una cazzata, era un'ansa', 'solita area di risparmio steatosico'), riformula in prosa radiologica formale, elegante, non conflittuale e medico-legalmente ineccepibile (es. 'Non si conferma la formazione nodulare segnalata al precedente controllo del " + (priorDate || "[data]") + "; il reperto appare riferibile a fisiologica ansa intestinale / area focale di risparmio steatosico'). Cita sempre la data del precedente quando lo confronti.",
      "- RIORGANIZZAZIONE DISCORSO SPARS0: il medico detta in ordine casuale e sintetico; distribuisci ogni dato nella corretta sezione anatomica del template.",
      "",
      "ESAME ATTIVO: " + selection.modality + " - " + selection.district.label + " (" + modObj.version + ")",
      "IS_RADS: " + (modObj.isRads ? "true" : "false"),
      "",
      "REGOLE CLINICHE SPECIFICHE:",
      rulesBlock,
      "",
      "PARAMETRI OBBLIGATORI PER LO SCORE (se IS_RADS = true):",
      reqParamsBlock || "Nessuno (esame standard non-RADS).",
      "",
      "TARGET DA RISCONTRARE DAL PRECEDENTE (" + (priorDate || "N/D") + "):",
      targetsBlock,
      "",
      "INTEGRAZIONI CLICCATE DAL RADIOLOGO SUI CHIP MANCANTI:",
      choicesBlock,
      "",
      "TEMPLATE DI PARTENZA / TESTO ATTUALE DEL REFERTO:",
      "TECNICA: " + currentReport.tecnica,
      "REPERTI: " + currentReport.reperti,
      "CONCLUSIONI: " + currentReport.conclusioni,
      "",
      "DETTATURA / APPUNTI DEL RADIOLOGO:",
      dictationText || "(Nessuna nuova dettatura: mantieni/rifinisci il template con i parametri integrati)",
      "",
      "TESTO REFERTO PRECEDENTE (contesto):",
      priorText || "Non fornito.",
      "",
      "ISTRUZIONI SUI TARGET DEL PRECEDENTE:",
      "- Per ogni target nella lista, valuta se la dettatura del medico lo ha affrontato.",
      "- Se il medico ne ha parlato (anche indirettamente o smentendolo), imposta status = 'resolved' e scrivi in resolutionNote come è stato risolto.",
      "- Se il medico dichiara esplicitamente che non è valutabile (es. esame eseguito senza mdc), imposta status = 'not_evaluable'.",
      "- Altrimenti lascia status = 'pending'.",
      "",
      "ISTRUZIONI SUL CALCOLO ACR RADS (solo se IS_RADS = true):",
      "- Se nella dettatura NON è descritta alcuna lesione focale sospetta e il quadro è normale/benigno tipico, calcola pure lo score negativo/benigno (es. PI-RADS 1/2, BI-RADS 1/2, Lung-RADS 1/2, C-RADS C1).",
      "- Se invece è descritta una lesione focale ma manca un parametro obbligatorio per applicare le regole ACR (es. manca DCE per PI-RADS 3 in PZ, manca washout per LI-RADS, manca dimensione in mm), imposta scoreCalculable = false, proposedScore = 'Non calcolabile — dato mancante' e inserisci i dati mancanti in missingParameters con quickChoices cliccabili.",
      "- Estrai sempre in extractedParameters la scomposizione trasparente dei parametri rilevati (es. [{ label: 'Zona', value: 'PZ' }, { label: 'DWI', value: '4' }]).",
      "",
      "FORMATO OUTPUT — RESTITUISCI SOLO QUESTO JSON VALIDO (zero markdown, zero backtick):",
      "{",
      '  "tecnica": "Testo pulito della sezione Tecnica (plain text, zero asterischi o cancelletti)",',
      '  "reperti": "Testo pulito e strutturato della sezione Reperti (plain text, zero Markdown)",',
      '  "conclusioni": "Testo pulito della sezione Conclusioni (plain text, zero Markdown)",',
      '  "rads": {',
      '    "isRads": ' + (modObj.isRads ? "true" : "false") + ",",',
      '    "version": "' + modObj.version + '",',
      '    "scoreCalculable": true,',
      '    "proposedScore": "Es. Proposta ACR PI-RADS 4 oppure Esame Standard",',
      '    "extractedParameters": [',
      '      { "label": "Parametro", "value": "Valore" }',
      "    ],",
      '    "missingParameters": [',
      '      { "key": "chiave", "prompt": "Manca DCE?", "choices": ["DCE Positivo (+)", "DCE Negativo (-)"] }',
      "    ]",
      "  },",
      '  "targetUpdates": [',
      '    { "id": "t1", "status": "resolved", "resolutionNote": "Sintesi breve" }',
      "  ]",
      "}"
    ].join("\n");

    return await callProxy(prompt);
  }

  return {
    extractPriorTargets: extractPriorTargets,
    generateStructuredReport: generateStructuredReport
  };
})();
