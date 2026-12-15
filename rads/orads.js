window.XWAY_RADS_MODULES = window.XWAY_RADS_MODULES || {};
window.XWAY_RADS_MODULES.orads = {
  id: "orads",
  version: "ACR O-RADS v2022 (MRI / US)",
  organLabel: "Ovaio / Annessi (RMN / Ecografia)",
  isRads: true,
  defaultReportTemplate: {
    tecnica:
      "Esame diagnostico della pelvi femminile eseguito secondo protocollo dedicato per lo studio degli annessi.",
    reperti:
      "Utero: [dimensioni, morfologia e spessore della rima endometriale nei limiti].\nAnnesso destro: [descrizione formazione cistica/solida con dimensioni massime in mm, pareti, setti, proiezioni papillari, segnale T1/T2/DWI o score vascolare Color Doppler e curva di enhancement rispetto al miometrio].\nAnnesso sinistro: [regolare / descrizione reperti].\nCavo del Douglas e peritoneo pelvico: [assenza di versamento libero patologico o impianti peritoneali].",
    conclusioni:
      "Stratificazione del rischio annessiale secondo ACR O-RADS: [Proposta O-RADS]."
  },
  requiredParameters: [
    { key: "struttura", label: "Composizione lesione", quickChoices: ["Cisti uniloculare semplice", "Cisti multiloculare senza parte solida", "Lesione con componente solida / vegetazioni"] },
    { key: "dimensioni_mm", label: "Diametro massimo (mm)", quickChoices: ["35 mm", "65 mm", "110 mm"] },
    { key: "vascolarizzazione_enhancement", label: "Enhancement / Vascolarizzazione", quickChoices: ["Assente (O-RADS 2)", "Curva basso rischio / CS 1-2", "Curva intermedio/alto rischio / CS 3-4"] }
  ],
  promptRules: [
    "Applica la stratificazione ACR O-RADS (MRI o US in base alla metodica attiva):",
    "1. O-RADS 1 (Ovaio normale / corpo luteo/follicolo <= 3 cm), O-RADS 2 (Quasi certamente benigno < 1%: cisti uniloculare semplice < 10 cm, cisti endometriosica/dermoide tipica senza enhancement solido).",
    "2. O-RADS 3 (Basso rischio 1–<5%: cisti uniloculare >= 10 cm, cisti multiloculare con parete/setti lisci e curva di enhancement a basso rischio).",
    "3. O-RADS 4 (Rischio intermedio 5–<50%: tessuto solido con curva a rischio intermedio), O-RADS 5 (Alto rischio >= 50%: tessuto solido con curva ad alto rischio / noduli peritoneali / ascite).",
    "4. Se mancano composizione, dimensioni o vascolarizzazione/enhancement della parte solida, imposta scoreCalculable = false."
  ]
};
