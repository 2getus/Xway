window.XWAY_GEMINI = (function () {
  var CFG = window.XWAY_CONFIG || {};
  var NL = String.fromCharCode(10);

  function parseJsonSafe(rawText) {
    var cleaned = String(rawText || "")
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/```$/i, "")
      .trim();
    return JSON.parse(cleaned);
  }

  async function callProxy(promptText) {
    var res = await fetch(CFG.geminiProxyUrl || "/api/gemini", {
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

    var data = await res.json();
    var candidateText =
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

  async function extractPriorTargets(cleanPriorText, fallbackDate, selection) {
    var modLabel = selection ? selection.modality + " " + selection.district.label : "Radiologia";
    var prompt = [
      "Sei un assistente di estrazione strutturata per la refertazione radiologica.",
      "Analizza il seguente referto radiologico precedente (gia anonimizzato) relativo a: " + modLabel + ".",
      "Estrai ESCLUSIVAMENTE:",
      "1) La data dell'esame precedente (se non trovata nel testo, usa '" + (fallbackDate || "data non specificata") + "').",
      "2) L'elenco dei reperti patologici o dubbi rilevanti che il radiologo DEVE rivalutare nel controllo odierno. Se negativo, restituisci un solo target: 'Conferma negativita quadro precedente'.",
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
    ].join(NL);

    var parsed = await callProxy(prompt);
    var targets = Array.isArray(parsed.targets) ? parsed.targets : [];
    return {
      examDate: parsed.examDate || fallbackDate || "data non specificata",
      targets: targets.map(function (t, idx) {
        return {
          id: t.id || "t" + (idx + 1),
          label: String(t.label || "Reperto precedente #" + (idx + 1)).trim(),
          status: "pending",
          note: ""
        };
      })
    };
  }

  async function generateStructuredReport(params) {
    var p = params || {};
    var selection = p.selection;
    var modObj = selection.module;
    var dictationText = String(p.dictationText || "").trim();
    var priorText = String(p.priorText || "").trim();
    var priorDate = String(p.priorDate || "").trim();
    var targets = Array.isArray(p.targets) ? p.targets : [];
    var currentReport = p.currentReport || { tecnica: "", reperti: "", conclusioni: "" };
    var supplementalChoices = p.supplementalChoices || {};

    var rulesBlock = (modObj.promptRules || []).join(NL);
    var reqParamsBlock = (modObj.requiredParameters || [])
      .map(function (rp) {
        return "- " + rp.key + " (" + rp.label + ") | opzioni rapide: " + (rp.quickChoices || []).join(", ");
      })
      .join(NL);

    var targetsBlock = targets.length
      ? targets
          .map(function (t) {
            return "- [" + t.id + "] " + t.label + " (stato attuale: " + t.status + ")";
          })
          .join(NL)
      : "Nessun referto precedente caricato.";

    var choicesBlock = Object.keys(supplementalChoices).length
      ? JSON.stringify(supplementalChoices)
      : "Nessuna integrazione manuale.";

    var prompt = [
      "Sei XWAY, un assistente di refertazione radiologica clinica ad altissima precisione.",
      "RUOLO E VINCOLI MEDICO-LEGALI:",
      "- Non sei un dispositivo diagnostico autonomo: ogni classificazione e una 'Proposta ACR' subordinata alla validazione del medico.",
      "- DIVIETO ASSOLUTO DI ALLUCINAZIONE: non inventare mai misure, punteggi, fasi vascolari o reperti non dichiarati dal medico.",
      "- TRADUZIONE DIPLOMATICA E DEONTOLOGICA: se il medico detta espressioni colloquiali, gergali o critiche dure verso il referto precedente, riformula in prosa radiologica formale, elegante, non conflittuale e medico-legalmente ineccepibile citando sempre la data esatta del precedente (" + (priorDate || "[data]") + ").",
      "- RIORGANIZZAZIONE DISCORSO SPARSO: distribuisci ogni dato nella corretta sezione anatomica del template.",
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
      "- Se il medico ne ha parlato, imposta status = 'resolved' e scrivi in resolutionNote come e stato risolto.",
      "- Se il medico dichiara che non e valutabile (es. senza mdc), imposta status = 'not_evaluable'.",
      "- Altrimenti lascia status = 'pending'.",
      "",
      "ISTRUZIONI SUL CALCOLO ACR RADS (solo se IS_RADS = true):",
      "- Se non vi sono lesioni sospette, calcola lo score negativo/benigno (es. PI-RADS 1/2, BI-RADS 1/2, Lung-RADS 1/2, C-RADS C1).",
      "- Se manca un parametro obbligatorio per applicare le regole ACR, imposta scoreCalculable = false, proposedScore = 'Non calcolabile - dato mancante' e inserisci i dati mancanti in missingParameters.",
      "",
      "FORMATO OUTPUT - RESTITUISCI SOLO QUESTO JSON VALIDO:",
      "{",
      '  "tecnica": "Testo pulito della sezione Tecnica (plain text)",',
      '  "reperti": "Testo pulito della sezione Reperti (plain text)",',
      '  "conclusioni": "Testo pulito della sezione Conclusioni (plain text)",',
      '  "rads": {',
      '    "isRads": ' + (modObj.isRads ? "true" : "false") + ",",',
      '    "version": "' + modObj.version + '",',
      '    "scoreCalculable": true,',
      '    "proposedScore": "Proposta ACR oppure Esame Standard",',
      '    "extractedParameters": [',
      '      { "label": "Parametro", "value": "Valore" }',
      "    ],",
      '    "missingParameters": [',
      '      { "key": "chiave", "prompt": "Dato mancante?", "choices": ["Opzione 1", "Opzione 2"] }',
      "    ]",
      "  },",
      '  "targetUpdates": [',
      '    { "id": "t1", "status": "resolved", "resolutionNote": "Sintesi breve" }',
      "  ]",
      "}"
    ].join(NL);

    return await callProxy(prompt);
  }

  return {
    extractPriorTargets: extractPriorTargets,
    generateStructuredReport: generateStructuredReport
  };
})();
