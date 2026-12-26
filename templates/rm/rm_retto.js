window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_retto",
  modality: "RMN",
  label: "RM Retto (Stadiazione / Post-Neoadiuvante)",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame RM della pelvi con studio dedicato del retto eseguito con bobina phased-array mediante sequenze TSE T2-pesate ad alta risoluzione sui piani sagittale, assiale obliquo (perpendicolare all'asse del tumore/retto) e coronale obliquo, oltre a sequenze in diffusione (DWI) con calcolo delle mappe ADC e sequenze panoramiche T2/T1-pesate della pelvi.",
    reperti:
      "Sede e morfologia della lesione: assenza di ispessimenti parietali focali o masse vegetanti/infiltranti a carico del retto.\n\n" +
      "Stadiazione locale (T): regolare stratificazione della parete rettale. Grasso mesorettale omogeneo e libero da noduli o tralci infiltranti.\n\n" +
      "Fascia mesorettale (MRF) e margine di resezione circonferenziale (CRM): fascia mesorettale integra e libera.\n\n" +
      "Complesso sfinterico anale: muscoli sfintere interno, spazio intersfinterico, sfintere esterno e muscolo elevatore dell'ano integri.\n\n" +
      "Invasione vascolare extramurale (EMVI): assente.\n\n" +
      "Linfonodi (N): assenza di linfoadenomegalie o noduli sospetti nel mesoretto o nelle stazioni iliache interne/otturatorie bilaterali.\n\n" +
      "Strutture pelviche adiacenti e scheletro: regolari gli organi pelvici e i segmenti ossei inclusi.",
    conclusioni:
      "Esame RM del retto nei limiti della norma, in assenza di lesioni focali sospette o linfoadenomegalie pelviche."
  },
  requiredParameters: [
    "Distanza del margine inferiore del tumore dal margine anale (anal verge) e dalla giunzione ano-rettale in cm",
    "Lunghezza craniocaudale del tumore in cm e posizione circonferenziale sull'orologio (es. dalle ore 10 alle ore 2)",
    "Stadiazione T (T1/T2, T3a <1 mm, T3b 1-5 mm, T3c 5-15 mm, T3d >15 mm, T4a peritoneo, T4b organi adiacenti)",
    "Rapporto con la riflessione peritoneale anteriore (al di sopra, a cavallo o al di sotto)",
    "Distanza minima del tumore (o linfonodo/EMVI) dalla fascia mesorettale (MRF / CRM) in mm (coinvolto se <= 1 mm)",
    "Coinvolgimento del complesso sfinterico / elevatore dell'ano (se retto basso)",
    "Presenza o assenza di invasione vascolare extramurale (EMVI)",
    "Linfonodi mesorettali e pelvici laterali (numero e sede dei linfonodi sospetti per N0/N1/N2)",
    "In caso di controllo post-neoadiuvante (yMRI): grado di regressione tumorale (mrTRG 1-5) e restrizione DWI residua"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Per ogni neoplasia del retto riportare sempre: altezza rispetto al margine anale (anal verge) e alla giunzione ano-rettale, lunghezza craniocaudale, estensione circonferenziale (ore dell'orologio) e posizione rispetto alla riflessione peritoneale anteriore.",
    "Specificare sempre lo stadio mrT (distinguendo T3a-d in base alla massima estensione nel grasso mesorettale in mm), lo stato della fascia mesorettale / margine di resezione circonferenziale (CRM positivo se distanza <= 1 mm) e la presenza/assenza di invasione vascolare extramurale (EMVI).",
    "Nei tumori del retto basso descrivere esplicitamente il coinvolgimento di sfintere interno, piano intersfinterico, sfintere esterno e muscolo elevatore dell'ano.",
    "Nei controlli post-terapia neoadiuvante (yMRI) confrontare sempre con l'esame basale riportando la riduzione dimensionale, la quota di fibrosi vs tumore vitale in T2 e DWI, e il grado mrTRG (1-5).",
    "Nelle Conclusioni rimuovere sempre 'nei limiti della norma' se è presente una neoplasia o un residuo tumorale e riportare la stadiazione sintetica mrT/N, MRF/CRM ed EMVI."
  ],
  indications: {
    stadiazione_primaria: {
      label: "Stadiazione primaria carcinoma rettale",
      promptRules: [
        "Focalizzare prioritariamente su altezza dal margine anale, stadio mrT, distanza MRF/CRM, EMVI, linfonodi sospetti (mrN) e stato del complesso sfinterico."
      ]
    },
    post_neoadiuvante: {
      label: "Ristadiazione post-neoadiuvante (yMRI / mrTRG)",
      promptRules: [
        "Confrontare con l'esame basale riportando la variazione dimensionale, il segnale DWI residuo (eventuale risposta clinica completa), il grado mrTRG e lo stato aggiornato di MRF/CRM, EMVI e linfonodi."
      ]
    }
  }
});
