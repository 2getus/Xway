window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_caviglia",
  modality: "RMN",
  label: "RM Caviglia (MSK)",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame RM della caviglia [destra / sinistra] eseguito con bobina dedicata sui piani assiale, coronale e sagittale mediante sequenze TSE/FSE DP-pesate (con e senza soppressione del grasso), T1-pesate e T2-pesate.",
    reperti:
      "Articolazione tibio-tarsica e sotto-astragalica: conservati i rapporti articolari e la congruenza delle superfici condrali. Assenza di lesioni osteocondrali della cupola astragalica. Assenza di significativo versamento articolare o ipertrofia sinoviale.\n\n" +
      "Compartimento legamentoso laterale e mediale: legamento peroneo-astragalico anteriore (LPAA), peroneo-calcaneale (LPC) e peroneo-astragalico posteriore (LPAP) continui e di regolare segnale. Legamento deltoideo e sindesmosi tibio-peroneale distale (legamenti tibio-peroneali anteriore e posteriore) integri.\n\n" +
      "Tendini: tendine d'Achille continuo, di regolare calibro e segnale, privo di tendinopatia o lesioni; regolare il triangolo adiposo di Kager e la borsa retrocalcaneare. Regolari i tendini peronei (lungo e breve), il tibiale posteriore, il flessore lungo delle dita, il flessore lungo dell'alluce e i tendini del compartimento anteriore.\n\n" +
      "Fascia plantare e midollare ossea: fascia plantare di regolare spessore e segnale all'inserzione calcaneare. Regolare intensità di segnale della midollare ossea di tibia distale, perone distale, astragalo, calcagno e ossa tarsali incluse, in assenza di aree di edema spongioso o rime di frattura.",
    conclusioni:
      "Esame RM della caviglia nei limiti della norma, in assenza di lesioni legamentose, tendinee, osteocondrali o edema osseo significativo."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Specificare sempre la lateralità (destra/sinistra).",
    "In presenza di trauma distorsivo, valutare e descrivere sistematicamente i legamenti laterali (LPAA, LPC, LPAP), la sindesmosi tibio-peroneale e il legamento deltoideo (distinguendo tra stiramento/lesione di grado I, lesione parziale grado II e rottura completa grado III).",
    "Verificare sempre la cupola astragalica (mediale e laterale) per eventuali lesioni osteocondrali (riportando dimensioni in mm, stabilità/presenza di orletto fluido o frammento staccato ed edema subcondrale).",
    "Per i tendini (Achille, peronei, tibiale posteriore), segnalare eventuale tendinopatia, tenosinovite (fluido nella guaina), lesioni parziali longitudinali (split) o rotture complete.",
    "In caso di talalgia, descrivere sempre lo spessore (> 4 mm) e l'eventuale edema della fascia plantare all'inserzione calcaneare."
  ],
  indications: {
    trauma_distorsivo: {
      label: "Trauma distorsivo / Instabilità / Sospetta lesione legamentosa",
      promptRules: [
        "Focalizzare prioritariamente su LPAA, LPC, LPAP, sindesmosi, legamento deltoideo, eventuali lesioni osteocondrali dell'astragalo e bone bruise."
      ]
    },
    dolore_tendineo: {
      label: "Dolore tendineo (Achille / Peronei / Tibiale post.) o Fascite",
      promptRules: [
        "Evidenziare spessore, segnale e continuità del tendine interessato, eventuale tenosinovite, borsite retrocalcaneare e spessore della fascia plantare."
      ]
    }
  }
});
