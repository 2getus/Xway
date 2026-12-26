window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_fegato",
  modality: "RMN",
  label: "RM Fegato Multiparametrica (LI-RADS / TRA v2024)",
  badge: "LI-RADS",
  hasContrast: true,
  defaultReportTemplate: {
    tecnica:
      "Esame RM dell'addome superiore / fegato eseguito con bobina phased-array mediante sequenze T2-pesate (con e senza soppressione del grasso), T1-pesate dual-echo (in-phase e out-of-phase), studio in diffusione (DWI/ADC) e acquisizione dinamica multifasica T1-pesata prima e dopo somministrazione e.v. di mezzo di contrasto paramagnetico [extracellulare / epatospecifico].",
    reperti:
      "Parenchima epatico: fegato di dimensioni [normali / aumentate / ridotte], margini [regolari / lievemente bozzuti], intensità di segnale conservata in assenza di significativa steatosi o sovraccarico marziale.\n\n" +
      "Osservazioni focali: assenza di lesioni focali sospette per HCC o di nuovo riscontro.\n\n" +
      "Circolo portale e sovraepatico: vena porta e principali rami intraepatici pervi, privi di trombosi tumorale vascolare (assenza di LR-TIV). Vie biliari intra- ed extraepatiche non dilatate. Assenza di ascite significativa.",
    conclusioni:
      "Esame RM multiparametrico del fegato nei limiti della norma, in assenza di osservazioni focali sospette."
  },
  requiredParameters: [
    "Contesto di alto rischio per HCC e tipo di trattamento eseguito (non-radiante: ablazione/TACE/TAE/PEA/chirurgia vs radiante: SBRT/TARE)",
    "Presenza di masslike enhancement nella lesione trattata o lungo il margine",
    "Per trattamenti radianti: andamento dell'enhancement rispetto al controllo precedente (nuovo/in crescita vs stabile/in riduzione)",
    "Categoria finale (LR-TR Nonevaluable, Nonviable, Equivocal, Nonprogressing o Viable)"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "In pazienti ad alto rischio per HCC con lesioni non trattate, applicare i criteri diagnostici LI-RADS CT/MRI (APHE, dimensioni in mm, washout, capsula, crescita soglia) e la regola di tie-breaking diagnostica (minore certezza).",
    "Per lesioni già trattate, distinguere nettamente tra trattamento non-radiante (RFA, MWA, PEA, TACE, TAE o margine chirurgico) e trattamento radiante (SBRT, TARE) secondo LI-RADS CT/MRI TRA v2024.",
    "Nei trattamenti non-radianti: assenza di masslike enhancement -> LR-TR Nonviable; presenza di masslike enhancement -> LR-TR Viable; dubbio tra Nonviable ed Equivocal -> LR-TR Equivocal.",
    "Nei trattamenti radianti: assenza di masslike enhancement -> LR-TR Nonviable; masslike enhancement stabile o in riduzione nel tempo -> LR-TR Nonprogressing; masslike enhancement nuovo o in crescita nel tempo -> LR-TR Viable.",
    "Applicare la regola di tie-breaking TRA per i trattamenti radianti: LR-TR Nonprogressing vs LR-TR Nonviable -> LR-TR Nonprogressing; LR-TR Nonprogressing vs LR-TR Viable -> LR-TR Nonprogressing.",
    "Riportare sempre la raccomandazione di follow-up coerente: LR-TR Nonevaluable -> ripetere imaging <= 3 mesi; LR-TR Nonviable / Nonprogressing -> continuare monitoraggio a circa 3 mesi; LR-TR Viable -> discussione multidisciplinare (MDD) per gestione/ritrattamento."
  ],
  indications: {
    caratterizzazione_hcc: {
      label: "Caratterizzazione lesione epatica (LI-RADS)",
      promptRules: [
        "Focalizzare su APHE, washout, capsula, restrizione DWI, eventuale fase epatobiliare e assegnazione categoria LR finale."
      ]
    },
    controllo_tra_v2024: {
      label: "Controllo post-trattamento (LI-RADS CT/MRI TRA v2024)",
      promptRules: [
        "Specificare tipo di trattamento (non-radiante vs radiante), presenza/andamento del masslike enhancement, categoria LR-TR finale e tempistica di monitoraggio."
      ]
    }
  }
});
