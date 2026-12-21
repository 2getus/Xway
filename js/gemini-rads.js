window.XWAY_GEMINI = (function () {
  var CFG = window.XWAY_CONFIG || {};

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
        model: CFG.geminiModel || "gemini-3.5-flash-lite",
        contents: [{ role: "user", parts: [{ text: promptText }] }],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.1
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
    var dateFallback = fallbackDate || "data non specificata";
    var schemaExample = JSON.stringify({
      examDate: "GG/MM/AAAA",
      targets: [{ id: "t1", label: "Descrizione sintetica max 14 parole" }]
    });

    var prompt =
      "Sei un assistente di estrazione strutturata per la refertazione radiologica. " +
      "Analizza il seguente referto radiologico precedente (gia anonimizzato) relativo a: " + modLabel + ". " +
      "Estrai ESCLUSIVAMENTE: " +
      "1) La data dell'esame precedente (se non trovata nel testo, usa: " + dateFallback + "). " +
      "2) L'elenco dei reperti patologici o dubbi rilevanti che il radiologo DEVE rivalutare nel controllo odierno. " +
      "Se negativo, restituisci un solo target: Conferma negativita quadro precedente. " +
      "Rispondi SOLO con JSON valido rispettando questo schema: " + schemaExample + ". " +
      "TESTO REFERTO PRECEDENTE: " + cleanPriorText;

    var parsed = await callProxy(prompt);
    var targets = Array.isArray(parsed.targets) ? parsed.targets : [];
    return {
      examDate: parsed.examDate || dateFallback,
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

    var rulesBlock = (modObj.promptRules || []).join(" | ");
    var reqParamsBlock = (modObj.requiredParameters || [])
      .map(function (rp) {
        return rp.key + " (" + rp.label + "): " + (rp.quickChoices || []).join(", ");
      })
      .join(" ; ");

    var targetsBlock = targets.length
      ? targets
          .map(function (t) {
            return "[" + t.id + "] " + t.label + " (stato: " + t.status + ")";
          })
          .join(" ; ")
      : "Nessun referto precedente caricato.";

    var choicesBlock = Object.keys(supplementalChoices).length
      ? JSON.stringify(supplementalChoices)
      : "Nessuna integrazione manuale.";

    var outputSchema = JSON.stringify({
      tecnica: "Testo pulito sezione Tecnica",
      reperti: "Testo pulito sezione Reperti",
      conclusioni: "Testo pulito sezione Conclusioni",
      rads: {
        isRads: Boolean(modObj.isRads),
        version: modObj.version,
        scoreCalculable: true,
        proposedScore: "Proposta ACR oppure Esame Standard",
        extractedParameters: [{ label: "Parametro", value: "Valore" }],
        missingParameters: [{ key: "chiave", prompt: "Dato mancante?", choices: ["Opzione 1", "Opzione 2"] }]
      },
      targetUpdates: [{ id: "t1", status: "resolved", resolutionNote: "Sintesi breve" }]
    });

    var prompt =
      "Sei XWAY, assistente di refertazione radiologica clinica. " +
      "REGOLA ASSOLUTA DI GERARCHIA DELLE FONTI: la DETTATURA DEL RADIOLOGO di oggi e l'UNICA fonte di verita sullo stato attuale del paziente. " +
      "Il CONTESTO PRECEDENTE serve ESCLUSIVAMENTE per il confronto storico (citando la data " + (priorDate || "N/D") + "): " +
      "e SEVERAMENTE VIETATO copiare o trascinare nel referto odierno lesioni, tumori o patologie del precedente se la dettatura odierna li dichiara asportati, risolti, negativi o non li conferma come ancora presenti. " +
      "ESITI CHIRURGICI E ONCOLOGICI: se la dettatura odierna indica un intervento (es. tumorectomia, nefrectomia, resezione, exeresi, terapia) e/o assenza di recidiva o metastasi, " +
      "descrivi ESPLICITAMENTE gli esiti chirurgici in assenza di residuo o recidiva locale di malattia e di secondarismi; NON riportare MAI la lesione del precedente come ancora presente oggi. " +
      "REGOLA TUMORE SOLIDO DEL RENE (R.E.N.A.L. + PADUA SCORE): ogni volta che nella DETTATURA ODIERNA e presente una neoplasia/tumore/massa solida renale attiva (NON per cisti semplici e NON per esiti post-chirurgici senza recidiva), " +
      "DEVI valutare in concomitanza sia il R.E.N.A.L. Nephrometry Score (R diametro <=4 / >4-7 / >=7 cm; E >=50% esofitica / <50% esofitica / interamente endofitica; N distanza dal sistema collettore o seno >=7 / >4-<7 / <=4 mm; A anteriore / posteriore / X; L sede rispetto alle linee polari + eventuale suffisso h ilare) " +
      "sia il PADUA Score (sede longitudinale polare vs mesorenale; margine laterale vs mediale; coinvolgimento seno renale; coinvolgimento sistema collettore; crescita esofitica >=50% / <50% / endofitica; diametro <=4 / 4.1-7 / >7 cm; faccia anteriore/posteriore). " +
      "Riporta entrambi gli score con i relativi sottocomponenti in Reperti, Conclusioni e in rads.proposedScore / rads.extractedParameters. " +
      "DIVIETO DI INVENTARE DATI PER RENAL/PADUA: se mancano uno o piu parametri anatomici per completare R.E.N.A.L. o PADUA, NON inventarli: indica scoreCalculable=false, riporta in rads.proposedScore gli score parziali o 'RENAL/PADUA incompleti - dati mancanti' e genera in rads.missingParameters i pulsanti cliccabili (choices) per ogni parametro mancante (es. crescita esofitica/endofitica, distanza dal sistema collettore, faccia anteriore/posteriore, margine laterale/mediale, rapporto con linee polari/seno renale). " +
      "VINCOLI MEDICO-LEGALI: ogni classificazione e una Proposta subordinata al medico; divieto assoluto di inventare misure o reperti non detti; " +
      "se il medico usa toni colloquiali o critici verso il precedente, traduci in prosa radiologica formale e deontologica; " +
      "riorganizza il discorso sparso nelle sezioni Tecnica, Reperti e Conclusioni. " +
      "ESAME ATTIVO: " + selection.modality + " - " + selection.district.label + " (" + modObj.version + "). " +
      "IS_RADS: " + (modObj.isRads ? "true" : "false") + ". " +
      "REGOLE CLINICHE: " + rulesBlock + ". " +
      "PARAMETRI OBBLIGATORI PER LO SCORE: " + (reqParamsBlock || "Nessuno (esame standard non-RADS)") + ". " +
      "DETTATURA DEL RADIOLOGO (ESAME ODIERNO - FONTE PRIMARIA): " + (dictationText || "Nessuna nuova dettatura, rifinisci con i parametri integrati.") + ". " +
      "INTEGRAZIONI CLICCATE DAL RADIOLOGO: " + choicesBlock + ". " +
      "TARGET DAL PRECEDENTE DA RISCONTRARE: " + targetsBlock + ". " +
      "CONTESTO PRECEDENTE (SOLO RIFERIMENTO STORICO, NON COPIARE REPERTI NON CONFERMATI OGGI): " + (priorText || "Non fornito.") + ". " +
      "TEMPLATE ATTUALE -> TECNICA: " + currentReport.tecnica + " | REPERTI: " + currentReport.reperti + " | CONCLUSIONI: " + currentReport.conclusioni + ". " +
      "ISTRUZIONI TARGET: per ogni target del precedente affrontato dal medico oggi (anche se risolto/asportato chirurgicamente senza recidiva) imposta status=resolved e una resolutionNote chiara (es. Esiti di tumorectomia, non recidiva locale); se dichiarato non valutabile imposta status=not_evaluable; altrimenti lascia pending. " +
      "ISTRUZIONI ACR RADS (solo se IS_RADS=true): applica lo score SOLO ai reperti effettivamente presenti nell'esame odierno. Se il quadro odierno e negativo/benigno oppure mostra solo esiti chirurgici senza recidiva, NON calcolare uno score patologico sulla vecchia lesione asportata (indica quadro negativo o esiti post-chirurgici senza recidiva, scoreCalculable=true, missingParameters=[]). Se invece oggi e presente una lesione attiva ma manca un parametro obbligatorio per le regole ACR o per RENAL/PADUA, imposta scoreCalculable=false, proposedScore=Non calcolabile - dato mancante e compila missingParameters con choices cliccabili. " +
      "RESTITUISCI SOLO QUESTO JSON VALIDO: " + outputSchema;

    return await callProxy(prompt);
  }

  return {
    extractPriorTargets: extractPriorTargets,
    generateStructuredReport: generateStructuredReport
  };
})();
