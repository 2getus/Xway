window.XWAY_TEMPLATES_INDEX.register({
  id: "rx_diretta_addome",
  modality: "RX",
  label: "RX Diretta Addome",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame radiografico diretto dell'addome eseguito in [ortostasi / decubito supino]. Qualità diagnostica: adeguata.",
    reperti:
      "Distribuzione gassosa intestinale: normale meteorismo colico e ileale, in assenza di distensione patologica di anse del piccolo o grosso intestino e di livelli idroaerei significativi.\n\n" +
      "Aria libera sottodiaframmatica: assente.\n\n" +
      "Calcificazioni e radiopacità: assenza di immagini radiopache patologiche lungo le logge renali, il decorso ureterale, l'ipocondrio destro o la pelvi.\n\n" +
      "Piani adiposi e profili muscolari: profili degli psoas conservati; assenza di masse evidenti dei tessuti molli.\n\n" +
      "Strutture ossee: regolari i segmenti rachidei e pelvici inclusi.",
    conclusioni:
      "Esame radiografico diretto dell'addome nei limiti della norma, in assenza di segni di occlusione o perforazione intestinale."
  },
  requiredParameters: [
    "Proiezione eseguita (ortostasi, supino, decubito laterale sinistro)",
    "Presenza/assenza di livelli idroaerei e di distensione di anse (piccolo intestino vs colon) con calibro stimato",
    "Presenza/assenza di aria libera sottodiaframmatica o pneumoperitoneo",
    "Presenza/assenza, sede e dimensioni di eventuali calcificazioni/litiasi radiopache",
    "Eventuale presenza di corpi estranei radiopachi o coprostasi marcata"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Specificare sempre se l'esame è stato eseguito in ortostasi o in decubito supino (influenza la sensibilità per livelli idroaerei e aria libera).",
    "In presenza di segni di occlusione/subocclusione intestinale descrivere: anse coinvolte (tenue vs colon), grado di distensione, numero/disposizione dei livelli idroaerei ed eventuale assenza di gas in ampolla rettale.",
    "In presenza di sospetta perforazione segnalare chiaramente la presenza o assenza di aria libera sottodiaframmatica.",
    "Nelle Conclusioni rimuovere sempre 'nei limiti della norma' se sono presenti livelli idroaerei, distensione, aria libera o litiasi."
  ],
  indications: {
    sospetta_occlusione: {
      label: "Sospetta occlusione / Perforazione",
      promptRules: [
        "Focalizzare prioritariamente su livelli idroaerei, calibro delle anse intestinali e presenza/assenza di aria libera sottodiaframmatica."
      ]
    },
    ricerca_litiasi: {
      label: "Sospetta litiasi renale / ureterale",
      promptRules: [
        "Ricercare immagini radiopache lungo le logge renali, i decorsi ureterali e la vescica, segnalando sede e dimensioni approssimative."
      ]
    }
  }
});
