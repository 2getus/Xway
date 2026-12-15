window.XWAY_RADS_MODULES = window.XWAY_RADS_MODULES || {};
window.XWAY_RADS_MODULES["general-mri"] = {
  id: "general-mri",
  version: "Referto Strutturato RMN Standard",
  organLabel: "RMN Distrettuale / Generale",
  isRads: false,
  defaultReportTemplate: {
    tecnica:
      "Esame RM eseguito con sequenze morfologiche multiplanari T1- e T2-pesate, sequenze con soppressione del tessuto adiposo e sequenze pesate in diffusione (DWI).",
    reperti:
      "Morfologia e segnale delle strutture anatomiche esaminate: [descrizione dettagliata per compartimenti].\nSpazi liquidi, strutture vascolari e tessuti molli perilesionali: [descrizione reperti].\nReperti accessori: [descrizione reperti].",
    conclusioni:
      "Sintesi diagnostica RM conclusiva."
  },
  requiredParameters: [],
  promptRules: [
    "Questo esame NON prevede uno score ACR RADS. Non calcolare né inventare punteggi RADS.",
    "Trasforma gli appunti dettati in prosa radiologica formale chiara, strutturata e completa, mantenendo rigorosamente la verifica dei target del referto precedente."
  ]
};
