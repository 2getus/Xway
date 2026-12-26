window.XWAY_TEMPLATES_INDEX.register({
  id: "rx_torace",
  modality: "RX",
  label: "RX Torace",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame radiografico del torace eseguito nelle proiezioni standard [PA e LL / AP al letto]. Qualità diagnostica: adeguata.",
    reperti:
      "Parenchima polmonare: campi polmonari bilateralmente normoespansi, privi di addensamenti parenchimali focali in atto, noduli o masse evidenti.\n\n" +
      "Ili e interstizio: ili nella norma per morfologia e dimensioni; disegno broncovascolare conservato, in assenza di segni di stasi o ispessimento interstiziale patologico.\n\n" +
      "Pleura e seni costofrenici: seni costofrenici bilateralmente liberi e acuti; assenza di versamento pleurico o pneumotorace.\n\n" +
      "Cuore e mediastino: ombra cardiaca nei limiti volumetrici; profilo mediastinico e arco aortico regolari per età.\n\n" +
      "Strutture ossee: assenza di lesioni osteo-strutturali focali o rime di frattura evidenti a carico della gabbia toracica inclusa.",
    conclusioni:
      "Esame radiografico del torace nei limiti della norma, in assenza di lesioni pleuroparenchimali acute in atto."
  },
  requiredParameters: [
    "Proiezioni eseguite (PA/LL ortostasi vs AP supino/al letto) e stato di inspirazione",
    "Confronto con eventuali RX torace precedenti (disponibile/non disponibile)",
    "Lateralità e sede lobare/campi polmonari (superiore, medio, inferiore) di eventuali addensamenti o noduli",
    "Presenza/assenza ed entità di versamento pleurico o pneumotorace (con eventuale shift mediastinico)",
    "Dimensione dell'ombra cardiaca e segni di stasi/congestione ilare",
    "In presenza di cateteri/tubi/dispositivi (CVC, tubo endotracheale, drenaggio): posizione esatta della punta"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Specificare sempre le proiezioni eseguite (PA/LL vs AP al letto), ricordando che in AP supino l'indice cardiotoracico e l'impegno vascolare possono essere sovrastimati.",
    "Per ogni addensamento parenchimale o opacità riportare sempre sede (campo superiore/medio/inferiore, destra/sinistra), estensione (focale/diffusa/lobare) ed eventuali segni associati (broncogramma aereo, cavitazione, atelettasia).",
    "In presenza di versamento pleurico specificare lato ed entità (modico/moderato/abbondante); in presenza di pneumotorace specificare lato, spessore della falda ed eventuale deviazione mediastinica controlaterale.",
    "In presenza di dispositivi medici (CVC, PICC, tubo endotracheale, sondino nasogastrico, drenaggio pleurico) descrivere sempre la posizione precisa dell'estremità distale.",
    "Nelle Conclusioni rimuovere sempre 'nei limiti della norma' se negli appunti sono presenti reperti patologici acuti o cronici rilevanti."
  ],
  indications: {
    flogosi_tosse: {
      label: "Sospetta polmonite / Febbre / Tosse",
      promptRules: [
        "Focalizzare prioritariamente su presenza/assenza di addensamenti parenchimali focali e versamento pleurico parapneumonico."
      ]
    },
    controllo_dispositivi: {
      label: "Controllo posizionamento CVC / TET / SNG / Drenaggio",
      promptRules: [
        "Descrivere esplicitamente il decorso e la posizione esatta della punta del dispositivo e l'assenza/presenza di complicanze (es. pneumotorace)."
      ]
    }
  }
});
