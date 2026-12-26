window.XWAY_TEMPLATES_INDEX.register({
  id: "eco_fegato_shearwave",
  modality: "ETG",
  label: "Ecografia Fegato + Elastografia 2D Shear Wave",
  badge: "2D-SWE",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame ecografico dell'addome superiore e del fegato eseguito con sonda convex (e modulo color-Doppler), integrato con elastografia epatica quantitativa 2D Shear Wave (2D-SWE) per via intercostale destra su almeno 10 misurazioni valide in condizioni di apnea espiratoria lieve.",
    reperti:
      "Fegato: dimensioni regolari, margini lisci e profili conservati. Ecostruttura parenchimale omogenea, priva di lesioni focali solide o cistiche complesse ecograficamente apprezzabili.\n\n" +
      "Elastografia epatica 2D-SWE: campionamento eseguito nel lobo epatico destro a profondità adeguata dalla glissoniana, lontano da grossi vasi e dotti biliari. Valore mediano di rigidità epatica: [X,X] kPa ([X,XX] m/s), IQR/mediana: [XX]% (affidabilità tecnica adeguata, IQR/mediana < 30%).\n\n" +
      "Sistema portale e vene sovraepatiche: vena porta di calibro regolare con flusso epatopeto normomodulato al color-Doppler. Regolare pervietà e fasicità delle vene sovraepatiche.\n\n" +
      "Vie biliari e colecisti: vie biliari intra- ed extraepatiche non dilatate. Colecisti normodistesa, a pareti sottili e regolari, priva di formazioni litiasiche o fango biliare.\n\n" +
      "Milza e versamento: milza di dimensioni regolari ed ecostruttura omogenea (diametro bipolare: [X,X] cm). Assenza di versamento fluido libero endoperitoneale nei recessi esplorabili.",
    conclusioni:
      "Ecostruttura epatica nei limiti della norma con rigidità epatica alla 2D-SWE pari a [X,X] kPa ([X,XX] m/s), compatibile con assenza di fibrosi significativa. Assenza di segni ecografici di ipertensione portale o lesioni focali epatiche."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Riportare sempre il valore mediano di rigidità epatica (kPa e/o m/s) e l'affidabilità tecnica (IQR/mediana, segnalando se >= 30% come esame a ridotta affidabilità).",
    "Non inventare valori numerici di kPa, m/s o IQR: utilizzare solo quelli forniti dal medico; se mancanti, lasciare il segnaposto pulito.",
    "In caso di steatosi epatica, definirne il grado (lieve, moderata, severa) e verificare eventuali aree di risparmio steatosico tipiche.",
    "In presenza di lesioni focali epatiche in paziente a rischio/cirrotico, segnalare l'eventuale indicazione ad approfondimento secondo criteri LI-RADS (CEUS / TC / RM con MdC).",
    "Segnalare sempre eventuali segni indiretti di ipertensione portale (splenomegalia, aumento calibro vena porta > 13 mm, inversione del flusso portale, circoli collaterali, ascite)."
  ],
  indications: {
    epatopatia_fibrosi: {
      label: "Stadiazione fibrosi / Epatopatia cronica",
      promptRules: [
        "Focalizzare sulla qualità del campionamento 2D-SWE (IQR/mediana), sull'assenza/presenza di segni morfologici di cirrosi (margini bozzuti, ipertrofia del caudato) e sui segni di ipertensione portale."
      ]
    },
    steatosi_nafld: {
      label: "Steatosi / MASLD / Controllo",
      promptRules: [
        "Correlare il grado ecografico di steatosi con i valori elastografici e confrontare con eventuali esami precedenti."
      ]
    }
  }
});
