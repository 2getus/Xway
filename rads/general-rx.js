window.XWAY_RADS_MODULES = window.XWAY_RADS_MODULES || {};
window.XWAY_RADS_MODULES["general-rx"] = {
  id: "general-rx",
  version: "Referto Radiografico Standard (RX)",
  organLabel: "Radiologia Tradizionale (Torace / Osteoarticolare / Addome)",
  isRads: false,
  defaultReportTemplate: {
    tecnica:
      "Esame radiografico eseguito nelle proiezioni ortogonali standard.",
    reperti:
      "Campi polmonari / Segmenti scheletrici / Quadro addominale: [descrizione analitica delle trasparenze parenchimali, degli spazi pleurici, dell'ombra cardio-mediastinica oppure dei rapporti articolari, della corticale ossea e della trabecolatura].",
    conclusioni:
      "Sintesi radiografica conclusiva."
  },
  requiredParameters: [],
  promptRules: [
    "Esame di radiologia tradizionale (RX) privo di classificazione RADS. Non proporre score ACR.",
    "Redigi un referto radiografico sintetico, preciso e formale, verificando sempre eventuali reperti segnalati nei precedenti."
  ]
};
