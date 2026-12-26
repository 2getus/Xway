window.XWAY_TEMPLATES_INDEX.register({
  id: "rx_torace",
  modality: "RX",
  label: "RX Torace (1P / 2P)",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame radiografico del torace eseguito in [duplice proiezione ortogonale (PA e LL) in ortostatismo / singola proiezione AP al letto del paziente] in regime [elettivo / di urgenza].",
    reperti:
      "Parenchima polmonare: campi polmonari regolarmente espansi e normodiafani bilateralmente. Assenza di addensamenti parenchimali focali in atto, lesioni nodulari radiograficamente apprezzabili o segni di congestione vascolare del piccolo circolo.\n\n" +
      "Pleura e seni costofrenici: seni costofrenici liberi e acuti bilateralmente; assenza di versamento pleurico o pneumotorace radiograficamente evidenti.\n\n" +
      "Cuore e mediastino: ombra cardiomediastinica nei limiti di norma per morfologia e dimensioni. Regolare calibro e decorso dell'aorta toracica (in assenza di alterazioni dei profili). Trachea in asse; ili polmonari nei limiti.\n\n" +
      "Gabbia toracica e strutture ossee: assenza di rime di frattura o lesioni focali ossee radiograficamente evidenti nei tratti scheletrici inclusi.",
    conclusioni:
      "Reperto radiografico del torace nei limiti della norma, in assenza di addensamenti parenchimali focali in atto, versamento pleurico o pneumotorace."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Specificare sempre se l'esame è eseguito in 2 proiezioni (PA/LL in ortostatismo) o in singola proiezione AP (al letto/supino), segnalando in quest'ultimo caso l'eventuale limite nella stima dell'ombra cardiaca e dei piccoli versamenti pleurici.",
    "In presenza di opacità/addensamento polmonare, indicare sempre la sede (lobi/campi superiore, medio, inferiore; destro/sinistro), l'eventuale broncogramma aereo e il confronto con eventuali radiogrammi precedenti.",
    "Segnalare sempre eventuali dispositivi/presidi medicali in sede (SNG, CVC, tubo endotracheale, drenaggi pleurici, pacemaker/ICD) descrivendone la posizione dell'estremità distale.",
    "In caso di versamento pleurico o pneumotorace, specificarne lateralità ed entità qualitativa/quantitativa."
  ],
  indications: {
    urgenza_dispnea: {
      label: "Dispnea / Sospetta polmonite / Scompenso (PS)",
      promptRules: [
        "Focalizzare prioritariamente su addensamenti focali, segni di stasi/edema polmonare (ridistribuzione di flusso, strie di Kerley, versamento ilare/scissurale), versamento pleurico e pneumotorace."
      ]
    },
    controllo_presidi: {
      label: "Controllo presidi (CVC / SNG / Tubo / Drenaggio)",
      promptRules: [
        "Descrivere in modo esplicito la posizione dell'estremità distale di ogni dispositivo visualizzato e l'eventuale presenza di complicanze (es. pneumotorace post-procedurale)."
      ]
    },
    controllo_elettivo: {
      label: "Controllo / Pre-operatorio elettivo",
      promptRules: [
        "Confrontare con eventuali esami precedenti forniti dal medico e mantenere una formulazione sintetica e pulita."
      ]
    }
  }
});
