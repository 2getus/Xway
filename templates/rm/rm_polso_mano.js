window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_polso_mano",
  modality: "RMN",
  label: "RM Polso / Mano (MSK)",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame RM del polso e/o della mano [destra / sinistra] eseguito con bobina dedicata sui piani coronale, assiale e sagittale mediante sequenze TSE/FSE DP-pesate (con e senza soppressione del grasso), T1-pesate e T2-pesate [eventualmente completato dopo somministrazione e.v. di mezzo di contrasto paramagnetico].",
    reperti:
      "Articolazioni radio-carpica, radio-ulnare distale e intercarpiche: conservati i rapporti articolari e l'allineamento delle filiere carpali. Conservato lo spessore delle rime articolari e del rivestimento condrale. Assenza di significativo versamento articolare o ipertrofia sinoviale.\n\n" +
      "Complesso della fibrocartilagine triangolare (TFCC) e legamenti intrinseci: nei limiti di un esame eseguito senza artro-RM, regolare aspetto e continuità del complesso della fibrocartilagine triangolare (TFCC). Regolari i legamenti interossei scafo-lunato e luno-piramidale.\n\n" +
      "Tendini estensori e flessori: regolari i tendini estensori nei sei compartimenti dorsali e i tendini flessori nel canale carpale, in assenza di tenosinovite o lesioni significative.\n\n" +
      "Tunnel carpale e canale di Guyon: regolare calibro, decorso e intensità di segnale del nervo mediano all'interno del tunnel carpale e del nervo ulnare nel canale di Guyon, in assenza di masse occupanti spazio o compressioni.\n\n" +
      "Midollare ossea e tessuti molli: regolare intensità di segnale della midollare ossea di radio distale, ulna distale, ossa del carpo e basi metacarpali, in assenza di edema spongioso, fratture occulte o segni di osteonecrosi (es. scafoide o semilunare). Assenza di cisti artrogene/gangli.",
    conclusioni:
      "Esame RM del polso/mano nei limiti della norma, in assenza di fratture occulte, edema osseo, lesioni tendinee, cisti artrogene o segni di sinovite attiva."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Specificare sempre la lateralità (destra/sinistra) e il distretto principale (polso, mano o dita).",
    "In presenza di trauma, esaminare attentamente lo scafoide e le altre ossa carpali per escludere fratture occulte (edema osseo in STIR/DP-FS ed eventuale rima ipointensa in T1) o segni di osteonecrosi avascolare (scafoide prossimale o semilunare/malattia di Kienböck).",
    "Valutare il complesso della fibrocartilagine triangolare (TFCC) e i legamenti intrinseci (scafo-lunato e luno-piramidale), segnalando eventuale disallineamento carpale (DISI/VISI) e ricordando il limite della RM standard senza artro-RM per le piccole perforazioni centrali.",
    "Per i tendini, segnalare sempre eventuali segni di tenosinovite (in particolare del 1° compartimento estensorio per De Quervain o del 6° compartimento per l'estensore ulnare del carpo - ECU) o lesioni della placca volare/legamenti collaterali (es. pollice dello sciatore).",
    "In caso di tumefazione o sospetta sindrome canalicolare, descrivere sede e dimensioni (mm) di eventuali cisti gangliari/artrogene e lo stato del nervo mediano nel tunnel carpale (calibro, appiattimento, iperintensità T2, bombamento del retinacolo dei flessori)."
  ],
  indications: {
    trauma_scafoide: {
      label: "Trauma / Sospetta frattura scafoide o lesione legamentosa",
      promptRules: [
        "Focalizzare prioritariamente su midollare ossea dello scafoide e del carpo, rime di frattura occulte, TFCC, legamento scafo-lunato e versamento articolare."
      ]
    },
    tendinopatia_ganglio: {
      label: "Tendinopatia (De Quervain / ECU) / Cisti / Tunnel carpale",
      promptRules: [
        "Evidenziare spessore e fluido nelle guaine tendinee, sede/dimensioni di eventuali cisti artrogene e morfologia/segnale del nervo mediano nel tunnel carpale."
      ]
    }
  }
});
