window.XWAY_TEMPLATES_INDEX.register({
  id: "tc_massiccio_facciale",
  modality: "TC",
  label: "TC Massiccio Facciale / Seni Paranasali SMDC",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame TC del massiccio facciale e dei seni paranasali eseguito senza somministrazione di mezzo di contrasto e.v., con acquisizione volumetrica ad alta risoluzione e ricostruzioni multiplanari (MPR) secondo i piani assiale, coronale e sagittale con algoritmi per osso e parti molli.",
    reperti:
      "Seni paranasali: seni frontali, celle etmoidali anteriori e posteriori, seni mascellari e seni sfenoidali regolarmente conformati, normopneumatizzati e privi di ispessimenti mucosi significativi o livelli idroaerei.\n\n" +
      "Complessi osteo-meatali e recessi di drenaggio: pervi i complessi osteo-meatali (infundiboli etmoidali, osti mascellari, meati medi), i recessi frontali e i recessi sfeno-etmoidali bilateralmente.\n\n" +
      "Setto nasale e turbinati: setto nasale sostanzialmente in asse (o lievemente deviato senza significative speroni ossei improntanti). Regolare trofismo dei turbinati nasali inferiori, medi e superiori; pervie le fosse nasali e le coane.\n\n" +
      "Strutture ossee e lamine critiche: integre le pareti ossee dei seni paranasali, le lamine papiracee, la lamina cribra e il tetto etmoidale (fovea ethmoidalis), le pareti dei seni sfenoidali e dei canali ottici/carotidei. Assenza di rime di frattura o lesioni focali ossee.\n\n" +
      "Cavità orbitarie e tessuti molli periorbitari: regolari i globi oculari, i muscoli estrinseci, i nervi ottici e il tessuto adiposo retrobulbare bilateralmente. Regolari i tessuti molli facciali e del rinofaringe.",
    conclusioni:
      "Regolare pneumatizzazione dei seni paranasali e pervietà dei complessi osteo-meatali bilateralmente, in assenza di segni di sinusopatia acuta/cronica o lesioni ossee traumatiche."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "In caso di sinusopatia, specificare sempre i seni coinvolti (frontale, etmoidale ant/post, mascellare, sfenoidale) e la lateralità, distinguendo tra ispessimento mucoso, opacamento completo, cisti da ritenzione mucosa e livelli idroaerei.",
    "Descrivere sempre la pervietà o l'obliterazione dei complessi osteo-meatali (COM), dei recessi frontali e dei recessi sfeno-etmoidali.",
    "Segnalare sempre eventuali deviazioni del setto nasale (con o senza sperone osseo a contatto con i turbinati) e varianti anatomiche chirurgicamente rilevanti (concha bullosa, cella di Haller, cella di Onodi, cellule di Agger Nasi, asimmetria del tetto etmoidale/Keros, deiscenza della lamina papiracea o del canale carotideo/ottico)."
  ],
  indications: {
    sinusite: {
      label: "Sinusite / Studio pre-operatorio FESS",
      promptRules: [
        "Focalizzare sulla pervietà dei complessi osteo-meatali, sulla classificazione delle varianti anatomiche pre-FESS (Keros, Onodi, Haller, concha bullosa) e sull'integrità di lamina papiracea e lamina cribra."
      ]
    },
    trauma: {
      label: "Trauma facciale (PS / Urgenza)",
      promptRules: [
        "Evidenziare prioritariamente rime di frattura (ossa proprie del naso, pavimento/parete mediale dell'orbita, arco zigomatico, complesso zigomatico-mascellare, Le Fort), eventuale erniazione del grasso o dei muscoli orbitari, enfisema sottocutaneo/orbitario ed emoseno."
      ]
    }
  }
});
