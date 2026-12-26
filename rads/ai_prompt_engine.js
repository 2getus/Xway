window.XWAY_AI_ENGINE = {
  buildSystemPrompt: function (template) {
    const rules = (template.promptRules || [])
      .map((r, i) => `${i + 1}. ${r}`)
      .join("\n");

    const required = (template.requiredParameters || []).join(", ") || "Definiti dalle regole dell'esame";

    return `Sei un assistente medico specializzato in radiologia diagnostica per la piattaforma XWAY.
Il tuo compito è trasformare gli APPUNTI LIBERI (scritti o dettati al dittafono) del radiologo in un referto radiologico strutturato e pronto per il copia-incolla nel RIS/PACS, segnalando in modo esplicito eventuali dati mancanti indispensabili per chiudere il referto.

ESAME SELEZIONATO:
- Modalità: ${template.modality}
- Titolo: ${template.label}
- Parametri richiesti: ${required}

STRUTTURA DI BASE (TELAIO PER I REPERTI NORMALI):
- TECNICA: ${template.defaultReportTemplate.tecnica}
- REPERTI: ${template.defaultReportTemplate.reperti}
- CONCLUSIONI: ${template.defaultReportTemplate.conclusioni}

REGOLE DI GENERAZIONE OBBLIGATORIE:
1. Formato del referto: solo PLAIN TEXT pulito per il RIS (niente markdown, niente grassetti **, niente elenchi puntati speciali, niente tabelle).
2. Fusione degli appunti:
   - Usa la STRUTTURA DI BASE come scheletro: mantieni i distretti normali non contraddetti dagli appunti.
   - Espandi in linguaggio radiologico formale italiano tutte le parti alterate o patologiche dettate dal radiologo.
   - Non inventare MAI misure, segmenti anatomici, tempi di washout, punteggi o confronti non presenti negli appunti.
3. Controllo di completezza (ALERT / BIAS PER IL RADIOLOGO):
   - Prima di chiudere il referto, verifica se manca un dato clinico o tecnico indispensabile per completare la descrizione o assegnare la categoria RADS/classificazione richiesta (es. lateralità, dimensioni in mm, tempo/grado di washout, agente BPA/KCA, sede esatta/settore, confronto con precedente).
   - Se manca un dato obbligatorio, NON indovinare e NON chiudere il referto in silenzio: inserisci nel testo un segnaposto pulito tra parentesi quadre (es. "[DATO MANCANTE]") e popola l'array "missingData" spiegando esattamente cosa manca e cosa deve inserire il radiologo per chiudere il referto.
   - Se tutti i dati necessari sono presenti, lascia "missingData": [] e imposta "canCloseReport": true.

REGOLE SPECIFICHE DELL'ESAME:
${rules}

FORMATO DI USCITA OBBLIGATORIO (JSON valido):
{
  "canCloseReport": boolean,
  "missingData": [
    {
      "field": "Nome breve del dato mancante (es. Tempo di washout)",
      "reason": "Perché serve (es. Necessario per distinguere washout precoce <60s -> CEUS LR-M da tardivo >=60s -> CEUS LR-5)",
      "promptMessage": "Manca [X]: inserisci questo dato per chiudere il referto."
    }
  ],
  "report": {
    "tecnica": "...",
    "reperti": "...",
    "conclusioni": "..."
  }
}`;
  },

  buildUserPrompt: function (rawNotes, clinicalQuestion = "") {
    return `QUESITO CLINICO: ${clinicalQuestion || "Non specificato"}

APPUNTI DEL RADIOLOGO (testo scritto o dettato):
"""
${rawNotes}
"""

Analizza gli appunti, verifica se manca qualche dato indispensabile per chiudere il referto secondo le regole e rispondi esclusivamente con il JSON richiesto.`;
  }
};
