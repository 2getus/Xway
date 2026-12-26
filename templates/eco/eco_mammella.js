window.XWAY_TEMPLATES_INDEX.register({
  id: "eco_mammella",
  modality: "ETG",
  label: "Ecografia Mammaria Bilaterale (BI-RADS)",
  badge: "BI-RADS",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame ecografico mammario bilaterale eseguito con sonda lineare ad alta frequenza, esteso ai cavi ascellari, integrato con valutazione color/power-Doppler.",
    reperti:
      "Ecostruttura di fondo: [omogenea adiposa / omogenea fibroglandolare / eterogenea].\n\n" +
      "Mammella destra: regolare rappresentazione del parenchima ghiandolare. Assenza di formazioni solide o cistiche con caratteri ecografici di sospetto. Non ectasia duttale patologica. Cute, sottocute e piano retromammario regolari.\n\n" +
      "Mammella sinistra: regolare rappresentazione del parenchima ghiandolare. Assenza di formazioni solide o cistiche con caratteri ecografici di sospetto. Non ectasia duttale patologica. Cute, sottocute e piano retromammario regolari.\n\n" +
      "Cavi ascellari: assenza di linfoadenomegalie con caratteri patologici bilateralmente (morfologia ovalare e ilo adiposo conservati).",
    conclusioni:
      "Esame ecografico mammario bilaterale nei limiti della norma, in assenza di lesioni focali sospette.\nCategoria ACR BI-RADS: 1 (Negativo).\nRaccomandazione: controllo di routine secondo età, familiarità e quadro mammografico."
  },
  requiredParameters: [
    "Ecostruttura di fondo (adiposa, fibroglandolare, eterogenea)",
    "Eventuali noduli/masse: lato, sede (posizione oraria e distanza dal capezzolo in cm), dimensioni nei 3 assi (mm), forma, orientamento (parallelo vs non parallelo), margini (circoscritti vs non circoscritti), ecogenicità, fenomeni acustici posteriori e vascolarizzazione al Doppler",
    "Eventuali cisti semplici/complicate o ectasia duttale",
    "Stato dei linfonodi ascellari (ispessimento corticale, ilo adiposo conservato/perso)",
    "Categoria ACR BI-RADS complessiva (1-6) e indicazione al follow-up o eventuale tipizzazione cito/istologica"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Per ogni lesione focale solida descrivere sempre i criteri ecografici ACR BI-RADS (forma, orientamento, margini, ecogenicità, acustica posteriore) e la sede oraria con distanza dal capezzolo.",
    "Riportare sempre lo stato dei cavi ascellari.",
    "Nelle Conclusioni rimuovere sempre 'nei limiti della norma' se sono presenti reperti patologici o dubbi."
  ]
});
