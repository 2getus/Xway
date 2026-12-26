window.XWAY_TEMPLATES_INDEX.register({
  id: "tc_colonna_cervicale",
  modality: "TC",
  label: "TC Colonna Cervicale SMDC",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame TC della colonna cervicale eseguito senza somministrazione di mezzo di contrasto e.v., con acquisizione volumetrica spirale e ricostruzioni multiplanari (MPR) secondo i piani ortogonali e algoritmo per osso e parti molli.",
    reperti:
      "Allineamento e curve fisiologiche: conservato l'allineamento dei muri somatici posteriori lungo il rachide cervicale. Conservata la fisiologica lordosi cervicale.\n\n" +
      "Corpi vertebrali ed elementi posteriori: regolare morfologia, altezza e densità ossea dei corpi vertebrali esaminati (C1-C7 e passaggio cervico-dorsale). Assenza di rime di frattura o lesioni focali osteoaddensanti/osteolitiche di significato patologico. Regolare morfologia delle articolazioni atlo-assiale e atlo-occipitale.\n\n" +
      "Spazi discali e canale vertebrale: regolare ampiezza degli spazi intersomatici. Assenza di ernie discali o protrusioni posteriori significative improntanti il sacco durale o il midollo spinale. Canale vertebrale di normale ampiezza.\n\n" +
      "Forami di coniugazione e articolazioni interapofisarie/uncovertebrali: pervi i forami di coniugazione bilateralmente. Regolari le articolazioni interapofisarie e uncovertebrali.\n\n" +
      "Tessuti molli paravertebrali: assenza di alterazioni dei tessuti molli paravertebrali o prevertebrali.",
    conclusioni:
      "Assenza di lesioni ossee traumatiche acute, alterazioni dell'allineamento o significative stenosi del canale vertebrale/forami di coniugazione ai livelli esaminati."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "In caso di patologia degenerativa (spondiloartrosi/uncoartrosi), specificare sempre i livelli esatti (es. C5-C6, C6-C7), la riduzione in altezza degli spazi discali, la presenza di osteofiti somatici posteriori/uncovertebrali e l'eventuale impronta sul sacco durale o restringimento dei forami di coniugazione (destro, sinistro o bilaterale).",
    "In caso di protrusioni o ernie discali, indicare livello, sede (mediana, paramediana dx/sn, intraforaminale, extraforaminale) ed eventuale contatto/compressione radicolare o midollare.",
    "Valutare sempre la cerniera cranio-cervicale (C0-C1-C2) e il passaggio cervico-dorsale (C7-D1)."
  ],
  indications: {
    trauma: {
      label: "Trauma cervicale (PS / Urgenza)",
      promptRules: [
        "Focalizzare prioritariamente su eventuali rime di frattura (corpi, archi, apofisi odontoide, masse laterali), lussazioni/sublussazioni interapofisarie, allargamento della distanza atlo-odontoidale e tumefazione dei tessuti molli prevertebrali.",
        "Segnalare esplicitamente se il passaggio C7-D1 è adeguatamente incluso e valutabile."
      ]
    },
    degenerativo: {
      label: "Cervicalgia / Cervicobrachialgia",
      promptRules: [
        "Evidenziare la sede esatta delle discopatie, dell'uncoartrosi e delle stenosi foraminali o canalari correlabili alla sintomatologia clinica."
      ]
    }
  }
});
