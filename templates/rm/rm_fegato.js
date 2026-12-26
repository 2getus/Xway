window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_fegato",
  modality: "RMN",
  label: "RM Fegato Multiparametrica (LI-RADS)",
  badge: "LI-RADS",
  hasContrast: true,
  defaultReportTemplate: {
    tecnica:
      "Esame RM dell'addome superiore e del fegato eseguito con bobina di superficie multicanale prima e dopo somministrazione e.v. di mezzo di contrasto paramagnetico [extracellulare / epatospecifico], comprendente sequenze T1-pesate in-phase/out-of-phase, T2-pesate (anche con soppressione del grasso), DWI con mappa ADC e studio dinamico trifasico/multifasico [con fase epatobiliare se MdC epatospecifico].",
    reperti:
      "Parenchima epatico: dimensioni e morfologia del fegato nei limiti; profili lisci e regolari. Assenza di steatosi parenchimale significativa o segni di sovraccarico marziale. Assenza di segni morfologici di epatopatia cronica avanzata o cirrosi.\n\n" +
      "Lesioni focali epatiche: assenza di lesioni focali solide o cistiche complesse sospette in tutti i segmenti epatici (S1-S8).\n\n" +
      "Sistema portale e vascolarizzazione epatica: vena porta, rami portali principali, vene sovraepatiche e arteria epatica pervi e di regolare calibro, privi di trombosi o infiltrazione neoplastica (no TIV).\n\n" +
      "Vie biliari e colecisti: vie biliari intra- ed extraepatiche non dilatate. Colecisti normodistesa, a pareti sottili e regolari, priva di formazioni litiasiche evidenti.\n\n" +
      "Milza, pancreas, reni e surreni: milza di dimensioni regolari ed ecostruttura/segnale omogeneo. Pancreas, reni e surreni compresi nei limiti della norma. Assenza di linfoadenomegalie dell'ilo epatico o retroperitoneali e di versamento libero endoperitoneale.",
    conclusioni:
      "Esame RM del fegato nei limiti della norma, in assenza di lesioni focali epatiche sospette, dilatazioni delle vie biliari o trombosi del circolo portale."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Applicare i criteri LI-RADS solo nei pazienti ad alto rischio per HCC (cirrosi, epatite cronica B o pregresso/attuale HCC); negli altri pazienti caratterizzare le lesioni secondo la semeiotica RM standard senza assegnare categorie LI-RADS.",
    "Per ogni lesione non trattata in paziente ad alto rischio, riportare sempre in modo ordinato: identificativo univoco, segmento epatico (S1-S8), dimensioni in mm, caratteristiche di segnale (T1, T2, DWI, grasso/ferro intralesionale), major features (APHE non-rim, washout non-peripheral, enhancing capsule, threshold growth), eventuale aspetto targetoide/non-HCC (LR-M) e categoria LI-RADS finale.",
    "In presenza di trombosi tumorale vascolare (TIV), assegnare sempre LR-TIV indicando i vasi coinvolti e la probabile eziologia (HCC vs non-HCC).",
    "Per le lesioni già trattate (post-terapia locoregionale o sul margine chirurgico), applicare i criteri LI-RADS TRA v2024 distinguendo tra algoritmo Nonradiation (TACE, TAE, ablazione/PEA, margine chirurgico) e algoritmo Radiation (SBRT, TARE), riportando la categoria (LR-TR Nonviable, Equivocal, Nonprogressing o Viable) in base al masslike enhancement.",
    "Se presente MdC epatospecifico, descrivere sempre il comportamento nella fase epatobiliare (ipointenso vs iso-/iperintenso) e l'adeguatezza della captazione parenchimale."
  ],
  indications: {
    caratterizzazione_hcc: {
      label: "Paziente ad alto rischio / Sospetto HCC (LI-RADS)",
      promptRules: [
        "Focalizzare sulle major features (APHE, washout, capsula, crescita) e sulle ancillary features rilevanti, assegnando la categoria LI-RADS finale per ogni lesione target."
      ]
    },
    controllo_post_lrt: {
      label: "Controllo post-trattamento locoregionale / Chirurgia (LI-RADS TRA v2024)",
      promptRules: [
        "Specificare la tipologia di trattamento pregresso (nonradiation vs radiation) e valutare ogni lesione trattata secondo le categorie LR-TR Nonviable, Equivocal, Nonprogressing o Viable."
      ]
    },
    caratterizzazione_generica: {
      label: "Caratterizzazione lesione focale (non cirrotico)",
      promptRules: [
        "NON assegnare categorie LI-RADS. Caratterizzare la lesione secondo la semeiotica RM standard (angioma, FNH, adenoma, cisti, metastasi)."
      ]
    }
  }
});
