window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_colangio",
  modality: "RMN",
  label: "Colangio-RM (MRCP)",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame di colangiopancreatografia in risonanza magnetica (Colangio-RM / MRCP) eseguito con bobina di superficie multicanale mediante sequenze fortemente T2-pesate 2D/3D (MIP/radial) e sequenze assiali e coronali T1-pesate e T2-pesate (anche con soppressione del grasso) e DWI con mappa ADC [senza / con somministrazione e.v. di mezzo di contrasto paramagnetico].",
    reperti:
      "Vie biliari intraepatiche: di regolare calibro, decorso e morfologia bilateralmente, prive di dilatazioni focali o diffuse, stenosi o difetti di riempimento endoluminali riferibili a calcoli.\n\n" +
      "Via biliare principale (VBP / coledoco): di regolare calibro (diametro massimo [X] mm), decorso e sbocco in sede papillare, priva di stenosi o formazioni litiasiche endoluminali.\n\n" +
      "Colecisti e dotto cistico: colecisti normodistesa, a pareti sottili e regolari, priva di formazioni litiasiche o fango biliare endoluminale. Regolare inserzione e pervietà del dotto cistico.\n\n" +
      "Dotto pancreatico principale (Wirsung): di regolare calibro, decorso e profilo lungo tutto il parenchima pancreatico (testa, corpo, coda), privo di dilatazioni, stenosi, interruzioni o difetti di riempimento. Assenza di lesioni cistiche pancreatiche comunicanti con il dotto principale.\n\n" +
      "Parenchima epato-pancreatico e strutture adiacenti: nei limiti della sequenza e della risoluzione panoramica, regolare aspetto del parenchima epatico, pancreatico e splenico. Assenza di versamento fluido libero peripancreatico o endoperitoneale.",
    conclusioni:
      "Esame di Colangio-RM nei limiti della norma, in assenza di dilatazione delle vie biliari intra- ed extraepatiche, litiasi coledocica o alterazioni del dotto pancreatico principale."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Riportare sempre il calibro massimo della via biliare principale (coledoco) in mm e segnalare eventuali dilatazioni delle vie biliari intraepatiche (diffuse, lobari o segmentarie).",
    "In presenza di calcoli (colecisti o VBP), indicarne numero approssimativo, sede esatta (fondo/infundibolo colecisti, dotto cistico, tratto medio/distale/prepampollare del coledoco) e dimensioni in mm.",
    "In caso di stenosi biliare, descriverne sede, estensione in mm, morfologia (regolare/brusca/a becco di flauto vs irregolare/eccentrica) ed eventuale massa associata.",
    "Segnalare sempre eventuali varianti anatomiche di rilievo chirurgico (es. dotto epatico destro aberrante, inserzione bassa/mediale del dotto cistico, pancreas divisum).",
    "In presenza di lesioni cistiche pancreatiche (es. IPMN), riportarne sede, numero, dimensioni in mm, eventuale comunicazione con il dotto di Wirsung ed eventuali segni di allarme (nodulo murale, calibro del Wirsung)."
  ],
  indications: {
    litiasi_colestasi: {
      label: "Sospetta litiasi coledocica / Colestasi",
      promptRules: [
        "Focalizzare prioritariamente sul calibro del coledoco, su eventuali difetti di riempimento endoluminali (distinguendoli da artefatti da flusso o bolle d'aria) e sulla litiasi della colecisti."
      ]
    },
    cisti_pancreas: {
      label: "Follow-up cisti pancreatiche / IPMN",
      promptRules: [
        "Evidenziare le dimensioni delle cisti, la comunicazione con il Wirsung, il calibro del dotto pancreatico principale e l'assenza/presenza di noduli murali o segni di allarme."
      ]
    },
    stenosi_biliare: {
      label: "Stenosi biliare / Colangite / Pre-operatorio",
      promptRules: [
        "Descrivere la distribuzione delle stenosi/dilatazioni (es. aspetto a corona di rosario nella colangite sclerosante), l'anatomia biliare (varianti) e l'eventuale estensione ilare."
      ]
    }
  }
});
