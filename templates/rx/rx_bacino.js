window.XWAY_TEMPLATES_INDEX.register({
  id: "rx_bacino",
  modality: "RX",
  label: "RX Bacino (AP / Proiezioni dedicate)",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame radiografico del bacino eseguito in proiezione antero-posteriore (AP) [eventualmente integrato con proiezioni dedicate / assiale d'anca] in regime [elettivo / di urgenza].",
    reperti:
      "Anello pelvico e rime articolari: integrità dell'anello pelvico, delle ali iliache, delle branche ileo- ed ischio-pubiche e della sinfisi pubica. Conservata ampiezza e simmetria delle articolazioni sacro-iliache.\n\n" +
      "Articolazioni coxo-femorali: regolare morfologia, sfericità e congruenza delle teste femorali negli acetaboli bilateralmente. Conservata ampiezza delle rime articolari coxo-femorali, in assenza di osteofitosi marginale significativa, sclerosi subcondrale o geodi.\n\n" +
      "Strutture ossee e tessuti molli: assenza di rime di frattura o lesioni focali osteolitiche/osteoaddensanti radiograficamente evidenti. Assenza di calcificazioni patologiche nei tessuti molli periarticolari.",
    conclusioni:
      "Reperto radiografico del bacino nei limiti della norma, in assenza di rime di frattura o alterazioni artrosiche significative delle articolazioni coxo-femorali."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "In caso di trauma o sospetta frattura del collo femorale/bacino, valutare con massima attenzione l'arco di Shenton, i colli femorali, le regioni pertrocanteriche, le branche ileo- ed ischio-pubiche, la sinfisi pubica (diastasi) e le articolazioni sacro-iliache; in caso di dubbio clinico persistente, ricordare l'indicazione ad approfondimento TC o RM.",
    "In caso di coxartrosi, specificare lateralità, grado (riduzione della rima articolare, osteofitosi marginale, sclerosi subcondrale, geodi) ed eventuali segni di conflitto femoro-acetabolare se evidenti.",
    "In presenza di protesi d'anca (PTA / endoprotesi), descrivere posizionamento, eventuale allineamento/lussazione, zone di osteolisi/mobilizzazione periprotesica e integrità della corticale femorale."
  ],
  indications: {
    trauma: {
      label: "Trauma / Caduta (PS / Urgenza)",
      promptRules: [
        "Focalizzare prioritariamente su rime di frattura (collo femorale, pertrocanterica, branche pubiche, acetabolo, ala iliaca), simmetria dell'anello pelvico e linee di Shenton."
      ]
    },
    artrosi_dolore: {
      label: "Coxalgia / Valutazione coxartrosi",
      promptRules: [
        "Evidenziare l'ampiezza residua delle rime articolari coxo-femorali, l'eventuale sclerosi subcondrale/osteofitosi e la simmetria delle sacro-iliache."
      ]
    },
    controllo_protesi: {
      label: "Controllo protesi d'anca (PTA)",
      promptRules: [
        "Descrivere la posizione e l'allineamento delle componenti protesiche e segnalare eventuali segni di mobilizzazione, osteolisi o frattura periprotesica."
      ]
    }
  }
});
