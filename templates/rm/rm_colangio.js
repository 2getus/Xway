window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_colangio",
  modality: "RMN",
  label: "Colangio-RM (MRCP)",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame di colangiopancreatografia in risonanza magnetica (MRCP) eseguito mediante sequenze fortemente T2-pesate 2D e 3D ad alta risoluzione sui piani coronali e obliqui con ricostruzioni MIP, associate a sequenze morfologiche T2-pesate (con e senza soppressione del grasso), T1-pesate dual-echo e studio in diffusione (DWI) dell'addome superiore.",
    reperti:
      "Vie biliari intraepatiche: di calibro e decorso regolari, prive di dilatazioni focali o diffuse, stenosi o difetti di riempimento endoluminali.\n\n" +
      "Via biliare principale (VBP / coledoco): di calibro regolare (<= 6-7 mm o compatibile con età/pregressa colecistectomia), a pareti regolari, priva di difetti di riempimento riferibili a litiasi o formazioni espansive.\n\n" +
      "Colecisti: normodistesa, a pareti regolari e sottili, priva di immagini di litiasi endoluminale o fango biliare; dotto cistico pervio e regolare.\n\n" +
      "Dotto pancreatico principale (Wirsung) e dotti secondari: regolare calibro e decorso del dotto di Wirsung, senza dilatazioni, stenosi, salti di calibro o lesioni cistiche comunicanti.\n\n" +
      "Parenchima epatico e pancreatico: regolare intensità di segnale di fegato, milza e pancreas nei limiti dell'esame senza mezzo di contrasto. Assenza di raccolte fluide peripancreatiche o periepatiche.",
    conclusioni:
      "Esame di colangio-RM nei limiti della norma, in assenza di dilatazioni delle vie biliari, litiasi coledocica o alterazioni del dotto pancreatico principale."
  },
  requiredParameters: [
    "Stato della colecisti (normodistesa, contratta, colecistectomizzato) e presenza/assenza di litiasi colecistica o fango biliare",
    "Calibro massimo della via biliare principale (VBP / coledoco) in mm e presenza/assenza di dilatazione delle vie biliari intraepatiche",
    "In caso di litiasi o difetto di riempimento nella VBP: numero, sede (prossimale/medio/distale/prepapillare) e dimensione massima in mm",
    "In caso di stenosi biliare: sede esatta (ilare/epatico comune/coledoco/papilla), lunghezza, morfologia (brusca/regolare/asimmetrica) e grado di dilatazione a monte",
    "Eventuali varianti anatomiche biliari clinicamente rilevanti (es. sbocco basso del cistico, dotto aberrante)",
    "Calibro del dotto pancreatico principale (Wirsung) in mm e presenza/assenza di lesioni cistiche pancreatiche (con eventuale comunicazione con il Wirsung, dimensioni e noduli murali)"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Specificare sempre lo stato della colecisti (presente/normodistesa/litiasica vs esiti di colecistectomia).",
    "Riportare sempre il calibro massimo della via biliare principale (VBP) in mm e distinguere tra assenza di dilatazione e dilatazione intra- e/o extraepatica.",
    "In presenza di calcoli o difetti di riempimento nella VBP, riportare numero, sede esatta (terzo prossimale, medio, distale/ampollare) e dimensione massima in mm.",
    "In presenza di stenosi biliare, descrivere sede, lunghezza, morfologia (sospetta neoplastica vs benigna/infiammatoria) ed eventuale massa o ispessimento parietale associato.",
    "In presenza di lesioni cistiche pancreatiche (es. IPMN), riportare sempre sede (testa/istmo/corpo/coda), dimensione massima in mm, presenza/assenza di comunicazione con il Wirsung, calibro del Wirsung e presenza/assenza di segni d'allarme (noduli murali, ispessimento settale, dilatazione del Wirsung).",
    "Nelle Conclusioni rimuovere sempre 'nei limiti della norma' se sono presenti litiasi, dilatazioni, stenosi o lesioni cistiche pancreatiche."
  ],
  indications: {
    sospetta_litiasi: {
      label: "Sospetta litiasi coledocica / Colica biliare",
      promptRules: [
        "Focalizzare prioritariamente su presenza/assenza di calcoli nella VBP (numero, sede e dimensioni), calibro della VBP, stato della colecisti e segni di infiammazione acuta."
      ]
    },
    stenosi_biliare: {
      label: "Ittero / Studio stenosi biliare",
      promptRules: [
        "Descrivere il livello e le caratteristiche della stenosi (lunghezza, simmetria, brusca interruzione), il grado di dilatazione a monte e l'eventuale indicazione a completamento con RM con mdc o ecoendoscopia."
      ]
    },
    follow_up_ipmn: {
      label: "Follow-up cisti pancreatiche / IPMN",
      promptRules: [
        "Confrontare le dimensioni con l'esame precedente, specificando comunicazione con il Wirsung, calibro del Wirsung ed eventuale comparsa di worrisome features."
      ]
    }
  }
});
