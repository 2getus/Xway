window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_encefalo",
  modality: "RMN",
  label: "RM Encefalo (con / senza MdC)",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame RM dell'encefalo eseguito sui piani ortogonali mediante sequenze TSE/FSE T2-pesate, FLAIR, T1-pesate, DWI con mappa ADC e SWI/GRE [eventualmente completato dopo somministrazione e.v. di mezzo di contrasto paramagnetico con sequenze T1-pesate multiplanari / 3D].",
    reperti:
      "Parenchima cerebrale e cerebellare: normale rappresentazione e differenziazione tra sostanza grigia e bianca sovra- e sottotentoriale. Assenza di alterazioni focali di segnale in T2/FLAIR o di aree di restrizione della diffusione (DWI/ADC) riferibili a lesioni ischemiche acute/subacute. Assenza di alterazioni di segnale alla sequenza SWI/GRE riferibili a depositi emosiderinici o microemorragie.\n\n" +
      "Potenziamento contrastografico (se eseguito MdC): assenza di aree di patologico enhancement parenchimale o leptomeningeo.\n\n" +
      "Sistema liquorale e strutture mediane: strutture della linea mediana in asse. Sistema ventricolare sovra- e sottotentoriale di regolare morfologia, dimensioni e simmetria. Spazi subaracnoidei della volta e della base regolarmente rappresentati.\n\n" +
      "Tronco encefalico, angolo ponto-cerebellare e vasi: regolari il tronco encefalico e le regioni dell'angolo ponto-cerebellare. Conservati i fisiologici flussi di vuoto a carico dei principali vasi arteriosi intracranici della base e dei seni venosi durali. Normali i seni paranasali e le celle mastoidee per quanto visualizzabili.",
    conclusioni:
      "Esame RM dell'encefalo nei limiti della norma, in assenza di lesioni focali parenchimali acute, alterazioni di segnale significative o processi espansivi intracranici."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Specificare sempre se l'esame è stato eseguito senza mezzo di contrasto (SMDC) oppure con mezzo di contrasto paramagnetico (CMDC).",
    "In presenza di alterazioni vascolari croniche (gliosi/leucoaraiosi), descriverne distribuzione (periventricolare, sostanza bianca profonda/sottocorticale, ponte) ed entità (es. scala di Fazekas se opportuno).",
    "In caso di ischemia acuta/subacuta, riportare sempre il territorio vascolare interessato, la presenza di restrizione DWI/ADC e l'eventuale corrispondenza in FLAIR.",
    "In presenza di lesioni focali/espansive o demielinizzanti, riportare sede anatomica esatta, dimensioni in mm, edema perilesionale, effetto massa/shift della linea mediana, eventuale restrizione DWI/ADC ed enhancement post-contrastografico.",
    "In caso di controllo per patologia nota (es. SM o neoplasia), confrontare esplicitamente con esami precedenti segnalando eventuali nuove lesioni o variazioni dimensionali/contrastografiche."
  ],
  indications: {
    cefalea_screening: {
      label: "Cefalea / Vertigini / Screening",
      promptRules: [
        "Escludere prioritariamente processi espansivi, idrocefalo, lesioni vascolari acute e malformazioni della cerniera cranio-cervicale."
      ]
    },
    vascolare_acuto: {
      label: "Sospetta ischemia / Deficit focale",
      promptRules: [
        "Focalizzare prioritariamente su DWI/ADC, territorio vascolare, SWI/GRE (eventuale emorragia o trombo endoluminale) e pervietà dei principali assi vascolari alla base."
      ]
    },
    demielinizzante_sm: {
      label: "Sospetta malattia demielinizzante / Controllo SM",
      promptRules: [
        "Descrivere la distribuzione delle placche (periventricolari, iuxtacorticali/corticali, infratentoriali), il numero/carico lesionale, eventuali lesioni attive (enhancement) e il confronto con RM precedenti."
      ]
    }
  }
});
