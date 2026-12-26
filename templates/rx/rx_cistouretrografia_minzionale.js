window.XWAY_TEMPLATES_INDEX.register({
  id: "rx_cistouretrografia_minzionale",
  modality: "RX",
  label: "RX Cistouretrografia Minzionale (CUM)",
  badge: "MdC",
  hasContrast: true,
  defaultReportTemplate: {
    tecnica:
      "Esame radiografico di cistouretrografia minzionale eseguito previo posizionamento di catetere vescicale in condizioni di asepsi, con riempimento retrogrado lento di mezzo di contrasto iodato idrosolubile diluito sotto controllo fluoroscopico/radiografico fino al raggiungimento della normale capacità vescicale e successiva fase minzionale e post-minzionale.",
    reperti:
      "Fase di riempimento: vescica regolarmente distensibile, di normale morfologia, capacità e posizione. Pareti vescicali lisce e regolari, in assenza di diverticoli, trabecolature o difetti di riempimento endoluminali. Assenza di reflusso vescico-ureterale (RVU) passivo bilateralmente.\n\n" +
      "Fase minzionale: regolare apertura del collo vescicale. Uretra [maschile: posteriore e anteriore / femminile] di regolare calibro, decorso e morfologia, in assenza di stenosi, valvole, diverticoli o stravasi extraluminali di mezzo di contrasto. Assenza di reflusso vescico-ureterale (RVU) attivo bilateralmente durante la minzione.\n\n" +
      "Fase post-minzionale: regolare e completo svuotamento vescicale, in assenza di significativo residuo post-minzionale di mezzo di contrasto.",
    conclusioni:
      "Cistouretrografia minzionale nei limiti della norma, in assenza di reflusso vescico-ureterale attivo o passivo, stenosi uretrali o residuo post-minzionale significativo."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Descrivere sempre le tre fasi in ordine: fase di riempimento (capacità, pareti, diverticoli, RVU passivo), fase minzionale (collo vescicale, calibro/decorso dell'uretra, eventuali stenosi/stravasi, RVU attivo) e fase post-minzionale (svuotamento/residuo).",
    "In presenza di reflusso vescico-ureterale (RVU), specificare sempre lateralità (destro, sinistro o bilaterale), se passivo o attivo, e il grado (dal I al V grado secondo la classificazione internazionale).",
    "In caso di stenosi uretrale, indicarne sempre la sede anatomica esatta (es. uretra bulbare, membranosa, prostatica, peniena), l'estensione approssimativa in cm/mm e la dilatazione a monte."
  ],
  indications: {
    rvu_infezioni: {
      label: "Sospetto RVU / Infezioni urinarie ricorrenti",
      promptRules: [
        "Focalizzare prioritariamente su presenza, lateralità, fase (passivo/attivo) e grado (I-V) di eventuale reflusso vescico-ureterale, e sul completo svuotamento vescicale."
      ]
    },
    stenosi_uretra: {
      label: "Sospetta stenosi uretrale / Post-operatorio",
      promptRules: [
        "Evidenziare la sede e la lunghezza di eventuali restringimenti uretrali, la morfologia del collo vescicale e l'eventuale presenza di fistole o stravasi di MdC."
      ]
    }
  }
});
