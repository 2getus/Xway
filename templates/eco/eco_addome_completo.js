window.XWAY_TEMPLATES_INDEX.register({
  id: "eco_addome_completo",
  modality: "ETG",
  label: "Ecografia Addome Completo / Urgenza",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame ecografico dell'addome completo eseguito con sonde convex (e lineare ove indicato per lo studio superficiale delle anse intestinali e della parete addominale), in regime [elettivo / di urgenza].",
    reperti:
      "Fegato: dimensioni regolari, margini lisci e profili conservati. Ecostruttura parenchimale omogenea, priva di lesioni focali ecograficamente apprezzabili. Regolare calibro e pervietà della vena porta e delle vene sovraepatiche.\n\n" +
      "Vie biliari e colecisti: vie biliari intra- ed extraepatiche non dilatate. Colecisti normodistesa, a pareti sottili e regolari, priva di formazioni litiasiche o fango biliare endoluminale; segno di Murphy ecografico negativo.\n\n" +
      "Pancreas e milza: pancreas visualizzabile nei tratti esplorabili, di regolare morfologia ed ecostruttura, senza dilatazione del dotto di Wirsung. Milza di dimensioni regolari ed ecostruttura omogenea.\n\n" +
      "Reni e surreni: reni in sede, di regolari dimensioni, morfologia e spessore corticale bilateralmente. Assenza di idronefrosi, formazioni litiasiche o lesioni focali solide/cistiche complesse. Logge surrenaliche libere da masse ecograficamente evidenti.\n\n" +
      "Aorta addominale e retroperitoneo: aorta addominale di regolare calibro nei tratti esplorabili, priva di dilatazioni aneurismatiche. Assenza di linfoadenomegalie retroperitoneali apprezzabili.\n\n" +
      "Vescica, organi pelvici e peritoneo: vescica adeguatamente distesa, a pareti sottili e regolari, priva di aggetti endoluminali o calcoli. Regolare morfologia degli organi pelvici visualizzabili. Assenza di versamento fluido libero endoperitoneale nei recessi esplorabili.",
    conclusioni:
      "Esame ecografico dell'addome completo nei limiti della norma, in assenza di lesioni focali solide, dilatazioni delle vie biliari/urinarie o versamento libero endoperitoneale."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Segnalare sempre eventuali limitazioni tecniche di esplorabilità (es. meteorismo intestinale, habitus corporeo, scarsa distensione vescicale).",
    "In presenza di steatosi epatica, definirne il grado (lieve, moderata, severa) e verificare se eventuali aree ipoecogene siano in sede tipica di risparmio steatosico (es. ilo/letto colecistico).",
    "In caso di litiasi della colecisti, riportare sempre spessore parietale, eventuale fango biliare, dilatazione delle vie biliari, versamento pericolecistico e segno di Murphy ecografico."
  ],
  indications: {
    urgenza_dolore: {
      label: "Dolore addominale acuto (PS / Urgenza)",
      promptRules: [
        "Focalizzare prioritariamente sulle cause acute: colecistite, colica biliare/renale, versamento libero endoperitoneale, distensione d'ansa, eventuali segni ecografici di appendicite o diverticolite nei quadranti dolorosi.",
        "Segnalare sempre se è stato necessario completamento con sonda lineare sui punti di massima dolorabilità."
      ]
    },
    controllo: {
      label: "Controllo / Screening elettivo",
      promptRules: [
        "Confrontare con eventuali esami precedenti riportati dal medico e segnalare con precisione eventuali variazioni dimensionali di lesioni note."
      ]
    }
  }
});
