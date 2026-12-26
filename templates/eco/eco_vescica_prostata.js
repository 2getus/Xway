window.XWAY_TEMPLATES_INDEX.register({
  id: "eco_vescica_prostata",
  modality: "ETG",
  label: "Ecografia Vescico-Prostatica Sovrapubica (con RPM)",
  badge: "RPM",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame ecografico vescico-prostatico eseguito per via sovrapubica con sonda convex, in condizioni di adeguata distensione vescicale, seguito da valutazione del residuo post-minzionale (RPM).",
    reperti:
      "Vescica: adeguatamente distesa, a pareti sottili e regolari, priva di ispessimenti parietali focali, diverticoli, aggetti endoluminali o formazioni litiasiche. Osti ureterali bilateralmente regolari per quanto apprezzabile.\n\n" +
      "Prostata: in sede, di dimensioni regolari (diametri [X] x [Y] x [Z] mm, volume stimato circa [XX] cc), a margini regolari ed ecostruttura sostanzialmente omogenea, priva di significativo aggetto del lobo medio nel lume vescicale.\n\n" +
      "Vescicole seminali: nei limiti della metodica, simmetriche e regolari per quanto esplorabile per via sovrapubica.\n\n" +
      "Residuo post-minzionale (RPM): [assente / minimo / pari a circa XX cc].",
    conclusioni:
      "Vescica priva di alterazioni parietali o endoluminali ecograficamente evidenti. Prostata nei limiti dimensionali per l'età; residuo post-minzionale [assente / non significativo / pari a XX cc]."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Riportare sempre il grado di riempimento vescicale iniziale (es. adeguatamente distesa, scarsamente distesa), lo spessore delle pareti, l'eventuale ipertrofia detrusoriale/trabecolatura, diverticoli o calcoli vescicali.",
    "Per la prostata, riportare sempre i diametri o il volume stimato (in cc) se forniti dal medico e l'eventuale presenza di lobo medio aggettante nel lume vescicale (specificando i mm se dettati).",
    "Riportare sempre il residuo post-minzionale (RPM) in cc/ml se valutato; non inventare valori numerici mancanti, lasciare il segnaposto pulito.",
    "Ricordare se l'esplorabilità è limitata da scarso riempimento vescicale o meteorismo intestinale."
  ],
  indications: {
    ipertrofia_luts: {
      label: "IPB / LUTS / Valutazione RPM",
      promptRules: [
        "Focalizzare sul volume prostatico, sulla presenza di lobo medio aggettante, su eventuali segni di vescica da sforzo (pareti ispessite/trabecolate, diverticoli) e sul residuo post-minzionale."
      ]
    },
    ematuria_controllo: {
      label: "Ematuria / Controllo vescicale",
      promptRules: [
        "Evidenziare con massima attenzione la presenza o assenza di aggetti parietali endoluminali, calcoli o coaguli."
      ]
    }
  }
});
