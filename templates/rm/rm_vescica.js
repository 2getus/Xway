window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_vescica",
  modality: "RMN",
  label: "RM Vescica Multiparametrica (VI-RADS)",
  badge: "VI-RADS",
  hasContrast: true,
  defaultReportTemplate: {
    tecnica:
      "Esame RM multiparametrico (mpMRI) della vescica eseguito con bobina di superficie multicanale in condizioni di adeguata distensione vescicale, secondo i criteri VI-RADS, comprendente sequenze T2-pesate ad alta risoluzione (assiale, sagittale, coronale), sequenze di diffusione (DWI con mappa ADC e alto valore b) e studio dinamico con mezzo di contrasto paramagnetico e.v. (DCE). Qualità diagnostica: adeguata.",
    reperti:
      "Distensione e pareti vescicali: vescica adeguatamente distesa, a pareti sottili e regolari. Conservata la fisiologica continuità della tonaca muscolare (detrusore) ipointensa in T2 lungo tutto il contorno vescicale.\n\n" +
      "Lesioni focali endoluminali / parietali: assenza di lesioni vegetanti o ispessimenti parietali focali sospetti con restrizione della diffusione (DWI/ADC) o potenziamento precoce asimmetrico allo studio DCE.\n\n" +
      "Grasso perivescicale e organi adiacenti: regolare segnale del tessuto adiposo perivescicale, privo di infiltrazione. Regolare aspetto degli organi pelvici adiacenti (prostata/vescicole seminali o utero/annessi) e degli ureteri distali.\n\n" +
      "Linfonodi e strutture ossee pelviche: assenza di linfoadenomegalie pelviche, iliache o otturatorie significative. Assenza di lesioni focali ossee sospette nei tratti scheletrici inclusi.",
    conclusioni:
      "Esame RM multiparametrico della vescica nei limiti della norma, in assenza di lesioni focali sospette o segni di invasione della tonaca muscolare (nessun reperto sospetto per neoplasia muscolo-invasiva)."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Applicare rigorosamente i criteri VI-RADS per ogni lesione vescicale sospetta, descrivendo separatamente lo score per ciascuna delle tre categorie strutturali: T2W (SC T2), DWI (SC DWI) e DCE (SC CE), e assegnando quindi il punteggio VI-RADS finale da 1 a 5 (rischio di invasione della tonaca muscolare: 1 = molto basso, 2 = basso, 3 = equivoco, 4 = alto, 5 = molto alto).",
    "Per ogni lesione target, riportare sempre: sede anatomica esatta (parete anteriore, posteriore, laterale dx/sn, cupola, trigono, collo vescicale), diametro massimo in mm, morfologia (esofitica/papillare con o senza peduncolo, sessile, ispessimento a placca), continuità o interruzione della linea ipointensa del detrusore ed eventuale coinvolgimento degli osti ureterali (con o senza idronefrosi a monte).",
    "In caso di lesione VI-RADS 4 o 5, descrivere esplicitamente l'eventuale estensione al tessuto adiposo perivescicale o agli organi adiacenti e lo stato dei linfonodi pelvici/otturatori/iliaci.",
    "In caso di esame eseguito dopo chemioterapia neoadiuvante o terapia sistemica, segnalare la variazione dimensionale e l'eventuale persistenza/regressione della restrizione DWI e dell'enhancement precoce."
  ],
  indications: {
    stadiazione_naive: {
      label: "Stadiazione pre-TURB / Paziente naive (VI-RADS)",
      promptRules: [
        "Focalizzare sul punteggio VI-RADS finale (1-5) di ogni lesione index per guidare la scelta tra TURB standard e re-TURB/stadiazione muscolo-invasiva."
      ]
    },
    post_turb_nac: {
      label: "Rivalutazione post-TURB / Risposta a terapia sistemica",
      promptRules: [
        "Evidenziare eventuali esiti cicatriziali/infiammatori post-TURB rispetto a residuo di malattia vitale e, in caso di terapia neoadiuvante, descrivere la risposta radiologica rispetto al basale."
      ]
    }
  }
});
