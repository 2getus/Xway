window.XWAY_TEMPLATES_INDEX.register({
  id: "rx_mammografia",
  modality: "RX",
  label: "Mammografia Bilaterale / DBT (BI-RADS)",
  badge: "BI-RADS",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame mammografico digitale bilaterale eseguito nelle proiezioni standard cranio-caudale (CC) e medio-latero-obliqua (MLO) [con eventuale acquisizione in tomosintesi / DBT]. Confronto con esami precedenti: [data / non disponibili].",
    reperti:
      "Composizione / Densità mammaria (ACR BI-RADS): [A: quasi interamente adiposa / B: aree sparse di densità fibroglandolare / C: eterogeneamente densa / D: estremamente densa].\n\n" +
      "Mammella destra: regolare distribuzione del tessuto fibroglandolare. Assenza di masse, distorsioni architetturali, asimmetrie focali o microcalcificazioni sospette. Cute e capezzolo regolari. Non linfoadenomegalie nei prolungamenti ascellari inclusi nel campo di vista.\n\n" +
      "Mammella sinistra: regolare distribuzione del tessuto fibroglandolare. Assenza di masse, distorsioni architetturali, asimmetrie focali o microcalcificazioni sospette. Cute e capezzolo regolari. Non linfoadenomegalie nei prolungamenti ascellari inclusi nel campo di vista.",
    conclusioni:
      "Esame mammografico bilaterale negativo per segni radiologici di sospetto eteroformativo.\nCategoria ACR BI-RADS: 1 (Negativo).\nRaccomandazione: controllo mammografico di screening/routine secondo programma ed età."
  },
  requiredParameters: [
    "Densità mammaria secondo ACR BI-RADS (A, B, C, D)",
    "Eventuali masse: sede (quadrante, posizione oraria, profondità), dimensioni (mm), forma, margini, densità",
    "Eventuali microcalcificazioni: morfologia (amorfe, pleomorfe fini, lineari fini/ramificate) e distribuzione (raggruppate, lineari, segmentarie, regionali, diffuse)",
    "Asimmetrie (globale, focale, in sviluppo) o distorsioni architetturali",
    "Confronto con esami mammografici precedenti (stabilità vs nuova comparsa/incremento)",
    "Categoria ACR BI-RADS complessiva (0-6) e raccomandazione di gestione (es. integrazione ecografica, follow-up, biopsia)"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Indicare sempre la categoria di densità mammaria ACR (A/B/C/D) all'inizio dei Reperti.",
    "In caso di reperti sospetti o non conclusivi, riportare sempre la categoria ACR BI-RADS appropriata (es. BI-RADS 0 se necessaria integrazione ecografica o proiezioni aggiuntive).",
    "Nelle Conclusioni rimuovere sempre 'negativo per segni radiologici' se sono presenti reperti patologici o dubbi."
  ]
});
