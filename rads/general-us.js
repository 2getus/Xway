window.XWAY_RADS_MODULES = window.XWAY_RADS_MODULES || {};
window.XWAY_RADS_MODULES["general-us"] = {
  id: "general-us",
  version: "Referto Strutturato Ecografico",
  organLabel: "Ecografia Addome / Generale",
  isRads: false,
  defaultReportTemplate: {
    tecnica:
      "Esame ecografico eseguito con sonda convex multifrequenza (eventuale integrazione lineare / Color-Doppler).",
    reperti:
      "Fegato e vie biliari: [dimensioni, margini, ecostruttura parenchimale, colecisti e via biliare principale].\nPancreas e milza: [ecostruttura e diametri nei limiti].\nReni e vescica: [morfologia, spessore cortico-midollare, assenza di idronefrosi o litiasi; parete vescicale regolare].\nAorta addominale e retroperitoneo: [calibro aortico regolare, non versamento libero endoaddominale].",
    conclusioni:
      "Sintesi ecografica conclusiva."
  },
  requiredParameters: [],
  promptRules: [
    "Questo esame ecografico NON prevede uno score ACR RADS. Non calcolare né inventare punteggi RADS.",
    "Riordina la dettatura del medico per organi e apparati con terminologia ecografica appropriata, verificando tutti i target del precedente."
  ]
};
