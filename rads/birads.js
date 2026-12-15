window.XWAY_RADS_MODULES = window.XWAY_RADS_MODULES || {};
window.XWAY_RADS_MODULES.birads = {
  id: "birads",
  version: "ACR BI-RADS 5th Ed.",
  organLabel: "Mammella (RMN / Ecografia)",
  isRads: true,
  defaultReportTemplate: {
    tecnica:
      "Esame mammario eseguito secondo protocollo diagnostico dedicato.",
    reperti:
      "Composizione / Ecostruttura mammaria: [tipo A/B/C/D o ecostruttura omogenea / fibrocistica].\nMammella destra: [descrizione eventuali masse o aree di enhancement non-mass con quadrante, distanza dal capezzolo, dimensioni in mm, forma, margini, orientamento/cinetica].\nMammella sinistra: [descrizione reperti o assenza di lesioni focali sospette].\nCavi ascellari: [linfonodi con corticale sottile e ilo adiposo conservato].",
    conclusioni:
      "Valutazione complessiva secondo ACR BI-RADS 5th Edition: [Proposta BI-RADS]."
  },
  requiredParameters: [
    { key: "tipo_lesione", label: "Tipo reperto (Massa / Non-mass)", quickChoices: ["Massa focale", "Enhancement Non-Mass (NME)", "Nessuna lesione"] },
    { key: "forma", label: "Forma (Ovale / Rotonda / Irregolare)", quickChoices: ["Forma ovale", "Forma rotonda", "Forma irregolare"] },
    { key: "margini", label: "Margini (Circoscritti / Spiculati / Irregolari)", quickChoices: ["Margini circoscritti", "Margini irregolari/microlobulati", "Margini spiculati"] },
    { key: "dimensioni_mm", label: "Dimensioni (mm)", quickChoices: ["7 mm", "14 mm", "22 mm"] }
  ],
  promptRules: [
    "Applica rigorosamente i descrittori ufficiali ACR BI-RADS 5th Edition:",
    "1. BI-RADS 1 (Negativo), BI-RADS 2 (Benigno: cisti semplici, fibroadenoma tipico calcifico/invariato), BI-RADS 3 (Probabilmente benigno: massa ovale, margini circoscritti, orientamento parallelo, cinetica persistente, rischio <= 2%).",
    "2. BI-RADS 4 (Sospetto: 4A basso, 4B intermedio, 4C alto — margini indistinti/angolati/microlobulati o NME segmentario/lineare), BI-RADS 5 (Altamente suggestivo di malignita: massa irregolare con margini spiculati + washout).",
    "3. Se viene descritta una lesione focale ma mancano forma, margini o cinetica/ecogenicita per distinguere BI-RADS 3 vs 4/5, imposta scoreCalculable = false."
  ]
};
