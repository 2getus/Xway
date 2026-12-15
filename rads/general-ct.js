window.XWAY_RADS_MODULES = window.XWAY_RADS_MODULES || {};
window.XWAY_RADS_MODULES["general-ct"] = {
  id: "general-ct",
  version: "Referto Strutturato TC Standard",
  organLabel: "TC Torace / Addome / Generale",
  isRads: false,
  defaultReportTemplate: {
    tecnica:
      "Esame TC eseguito con acquisizione volumetrica spirale e ricostruzioni multiplanari (MPR) secondo i piani ortogonali.",
    reperti:
      "Torace (parenchima polmonare, vie aeree, pleura e mediastino): [descrizione reperti].\nAddome superiore (fegato, vie biliari, colecisti, pancreas, milza, reni e surreni): [descrizione reperti].\nAddome inferiore e pelvi (anse intestinali, vescica, organi pelvici, retroperitoneo e linfonodi): [descrizione reperti].\nStrutture muscolo-scheletriche incluse: [descrizione reperti].",
    conclusioni:
      "Sintesi diagnostica conclusiva e indicazioni al follow-up / integrazione clinico-strumentale."
  },
  requiredParameters: [],
  promptRules: [
    "Questo esame NON prevede uno score ACR RADS. Non calcolare né inventare punteggi RADS.",
    "Organizza la dettatura del medico in prosa radiologica formale, precisa e ben suddivisa per distretti anatomici all'interno della sezione Reperti.",
    "Applica comunque al 100% la verifica obbligatoria dei target estratti dal referto precedente e la riscrittura medico-legale diplomatica."
  ]
};
