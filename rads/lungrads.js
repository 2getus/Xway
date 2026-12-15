window.XWAY_RADS_MODULES = window.XWAY_RADS_MODULES || {};
window.XWAY_RADS_MODULES.lungrads = {
  id: "lungrads",
  version: "ACR Lung-RADS v2022",
  organLabel: "Polmone (TC Torace)",
  isRads: true,
  defaultReportTemplate: {
    tecnica:
      "Esame TC del torace eseguito con acquisizione volumetrica ad alta risoluzione e ricostruzioni multiplanari (MPR/MIP).",
    reperti:
      "Parenchima polmonare: [descrizione eventuali noduli polmonari con lobo/segmento, consistenza (solido, parzialmente solido, ground-glass puro), diametro medio/massimo in mm, dimensione dell'eventuale componente solida e variazione rispetto a precedenti].\nVie aeree centrali e pleura: [trachea e bronchi principali pervi; assenza di versamento pleurico].\nMediastino e cuore: [non linfoadenopatie mediastiniche ne ilari significative; silhouette cardiaca nei limiti].",
    conclusioni:
      "Classificazione nodulare polmonare secondo ACR Lung-RADS v2022: [Proposta Lung-RADS]."
  },
  requiredParameters: [
    { key: "consistenza", label: "Consistenza nodulo", quickChoices: ["Solido", "Parzialmente solido (Part-solid)", "Ground-glass puro (GGN)"] },
    { key: "stato_evolutivo", label: "Stato evolutivo", quickChoices: ["Basale / Nuovo", "Invariato >= 3 mesi", "In crescita (>= 1.5 mm)"] },
    { key: "diametro_totale_mm", label: "Diametro medio totale (mm)", quickChoices: ["< 6 mm", "6-7 mm", "8-14 mm", ">= 15 mm", ">= 30 mm"] }
  ],
  promptRules: [
    "Applica le soglie ufficiali ACR Lung-RADS v2022:",
    "1. Noduli solidi basali: < 6 mm -> Lung-RADS 2; 6-<8 mm -> Lung-RADS 3; 8-<15 mm -> Lung-RADS 4A; >= 15 mm -> Lung-RADS 4B.",
    "2. Noduli parzialmente solidi basali: totale < 6 mm -> Lung-RADS 2; totale >= 6 mm con componente solida < 6 mm -> Lung-RADS 3; componente solida 6-<8 mm -> Lung-RADS 4A; componente solida >= 8 mm -> Lung-RADS 4B.",
    "3. Ground-glass puro (GGN): < 30 mm -> Lung-RADS 2; >= 30 mm basale -> Lung-RADS 3.",
    "4. Se mancano consistenza o diametro medio in mm del nodulo segnalato, imposta scoreCalculable = false."
  ]
};
