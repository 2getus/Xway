window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_retto",
  modality: "RMN",
  label: "RM Retto (Stadiazione / Post-Neoadiuvante)",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame RM della pelvi ad alta risoluzione dedicato allo studio del retto, eseguito con bobina di superficie multicanale comprendente sequenze TSE T2-pesate sagittali, assiali e coronali oblique orientate perpendicolarmente e parallelamente all'asse della lesione/canale anale, e sequenze di diffusione (DWI con mappa ADC) [senza somministrazione di MdC e.v. / con MdC e.v. ove clinicamente indicato].",
    reperti:
      "Lesione rettale primaria: [assenza di lesioni focali parietali sospette / presenza di ispessimento parietale concentrico o eccentrico (sede: retto basso/medio/alto, distanza dal margine anale e dalla giunzione ano-rettale in cm/mm, estensione cranio-caudale in cm, quadranti orari coinvolti e rapporto con la riflessione peritoneale anteriore)].\n\n" +
      "Stadiazione T e invasione mesorettale: [parete rettale integra / estensione extramurale (profondità in mm oltre la muscolare propria: mrT1-T2 / mrT3a-d / mrT4a-b)].\n\n" +
      "Fascia mesorettale (MRF) e invasione vascolare extramurale (EMVI): fascia mesorettale (MRF) integra e libera da malattia (distanza minima tumore-MRF: [X] mm). Assenza di segni di invasione vascolare extramurale (mrEMVI negativa).\n\n" +
      "Linfonodi mesorettali ed extramesorettali: assenza di linfoadenomegalie o depositi tumorali mesorettali sospetti (mrN0). Assenza di linfoadenomegalie pelviche laterali (iliache interne/otturatorie).\n\n" +
      "Strutture sfinteriali e organi adiacenti: regolare morfologia e segnale del complesso sfinteriale anale (sfintere interno, spazio intersfinterico, sfintere esterno/elevatore dell'ano). Regolari gli organi pelvici adiacenti (prostata/vescicole seminali o utero/vagina) e la vescica.",
    conclusioni:
      "Esame RM del retto nei limiti della norma, in assenza di lesioni focali parietali sospette, alterazioni della fascia mesorettale o linfoadenomegalie pelviche."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "In presenza di neoplasia del retto, riportare sempre in modo ordinato: sede (basso <5 cm, medio 5-10 cm, alto >10 cm dal margine anale), distanza esatta dal margine anale e dall'anello ano-rettale, lunghezza cranio-caudale, quadranti coinvolti (es. da ore X a ore Y) e rapporto con la riflessione peritoneale anteriore.",
    "Riportare sempre: categoria mrT (distinguendo mrT3a-d in base alla profondità di estensione extramurale in mm), stato della fascia mesorettale / MRF (libera se >1 mm vs minacciata/coinvolta se <=1 mm, specificando la distanza minima in mm e la sede oraria), invasione vascolare extramurale (mrEMVI positiva/negativa), stato dei linfonodi mesorettali ed extramesorettali (mrN) e, per i tumori del retto basso, il coinvolgimento del complesso sfinteriale/elevatore dell'ano.",
    "In caso di rivalutazione post-chemioradioterapia neoadiuvante (ymr), riportare la variazione dimensionale, il grado di regressione tumorale/fibrosi in T2 (mrTRG 1-5), l'eventuale restrizione residua in DWI/ADC e lo stato aggiornato di MRF, EMVI e linfonodi."
  ],
  indications: {
    stadiazione_basale: {
      label: "Stadiazione basale pre-trattamento (mrTNM)",
      promptRules: [
        "Focalizzare prioritariamente su mrT, distanza dalla fascia mesorettale (MRF), mrEMVI, mrN (inclusi linfonodi laterali) e distanza dal complesso sfinteriale."
      ]
    },
    rivalutazione_nac: {
      label: "Rivalutazione post-chemioradioterapia (ymrTNM / mrTRG)",
      promptRules: [
        "Confrontare con la RM basale descrivendo il grado di fibrosi vs tumore residuo (T2 e DWI) e assegnando il mrTRG (1-5) ove applicabile."
      ]
    }
  }
});
