window.XWAY_RADS_MODULES = window.XWAY_RADS_MODULES || {};
window.XWAY_RADS_MODULES.lirads = {
  id: "lirads",
  version: "ACR LI-RADS v2018",
  organLabel: "Fegato (TC / RMN Multifasica)",
  isRads: true,
  defaultReportTemplate: {
    tecnica:
      "Studio multifasico del fegato eseguito in condizioni basali e dopo somministrazione e.v. di mezzo di contrasto in fase arteriosa tardiva, venosa portale e tardiva/transizionale.",
    reperti:
      "Parenchima epatico: [morfologia e dimensioni; segni di epatopatia cronica / cirrosi].\nLesioni focali: [descrizione per segmento epatico (Couinaud), dimensioni maggiori in mm, comportamento in fase arteriosa (APHE non-rim vs rim), washout non periferico, capsula con enhancement, crescita soglia].\nSistema portale e vene sovraepatiche: [pervi e di calibro regolare; assenza di trombosi neoplastica intraluminale (LR-TIV)].\nVie biliari e colecisti: [non dilatazione delle vie biliari intra- ed extraepatiche].\nMilza, pancreas, surreni e linfonodi: [nei limiti].",
    conclusioni:
      "Osservazione focale epatica classificabile secondo ACR LI-RADS v2018 come: [Proposta LR]."
  },
  requiredParameters: [
    { key: "aphe", label: "Iperenhancement arterioso (APHE)", quickChoices: ["APHE non-rim presente", "APHE assente", "APHE a cercine (Rim)"] },
    { key: "dimensioni_mm", label: "Diametro lesione (mm)", quickChoices: ["< 10 mm", "10–19 mm", ">= 20 mm"] },
    { key: "washout", label: "Washout non periferico", quickChoices: ["Washout presente", "Washout assente"] },
    { key: "capsula", label: "Capsula con enhancement", quickChoices: ["Capsula presente", "Capsula assente"] }
  ],
  promptRules: [
    "Applica la tabella diagnostica ufficiale ACR LI-RADS v2018 (paziente a rischio cirrosi/HBV):",
    "1. Senza APHE: < 20 mm -> LR-3 (0-1 criteri maggiori) o LR-4 (>= 2 criteri maggiori); >= 20 mm -> LR-3 (0 criteri) o LR-4 (>= 1 criterio maggiore).",
    "2. Con APHE non-rim: < 10 mm -> LR-3 (0 criteri) o LR-4 (>= 1 criterio); 10–19 mm -> LR-3 (0 criteri), LR-4 (1 criterio: solo capsula o solo crescita), LR-5 (washout presente oppure >= 2 criteri maggiori); >= 20 mm -> LR-4 (0 criteri), LR-5 (>= 1 criterio maggiore).",
    "3. Segni LR-M (targetoid / rim APHE / washout periferico) -> LR-M; trombosi neoplastica venosa -> LR-TIV.",
    "4. Se mancano APHE, dimensioni o washout necessari a collocare la cella della tabella LI-RADS, imposta scoreCalculable = false e segnalali in missingParameters."
  ]
};
