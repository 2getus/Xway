window.XWAY_TEMPLATES_INDEX.register({
  id: "angio_tc_tep",
  modality: "TC",
  label: "Angio-TC Torace / TEP (Urgenza)",
  badge: "Urgenza",
  hasContrast: true,
  defaultReportTemplate: {
    tecnica:
      "Esame Angio-TC del torace eseguito in regime di urgenza prima e dopo somministrazione e.v. di mezzo di contrasto iodato ad alto flusso con acquisizione volumetrica sincronizzata sul picco di opacizzazione dell'arteria polmonare e ricostruzioni multiplanari (MPR/MIP). Qualità diagnostica e opacizzazione del circolo polmonare: adeguata.",
    reperti:
      "Circolo arterioso polmonare: tronco comune dell'arteria polmonare, rami principali destro e sinistro, rami lobari e segmentari bilateralmente pervi, di regolare calibro e privi di difetti di opacizzazione endoluminale riferibili a tromboembolia polmonare (TEP).\n\n" +
      "Cuore e grossi vasi toracici: normali dimensioni delle cavità cardiache; assenza di segni TC di sovraccarico ventricolare destro (rapporto VD/VS nella norma, setto interventricolare non rettilineo né bombato verso sinistra). Assenza di versamento pericardico. Aorta toracica di calibro e decorso regolari, priva di segni di dissecazione o aneurisma.\n\n" +
      "Parenchima polmonare e vie aeree: assenza di addensamenti parenchimali focali di tipo flogistico o infartuale, lesioni nodulari sospette o alterazioni dell'interstizio. Trachea e grossi bronchi pervi e in asse.\n\n" +
      "Pleura e mediastino: assenza di versamento pleurico e di pneumotorace bilateralmente. Assenza di linfoadenomegalie mediastiniche o ilari significative.",
    conclusioni:
      "Assenza di segni TC di tromboembolia polmonare acuta a carico del circolo principale, lobare e segmentario bilateralmente."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "In presenza di difetti di opacizzazione riferibili a TEP, specificarne sempre il livello più prossimale (a sella, tronco comune, rami principali, lobari, segmentari o subsegmentari) e la lateralità.",
    "In caso di TEP positiva, riportare obbligatoriamente i segni di eventuale disfunzione/sovraccarico del ventricolo destro: rapporto VD/VS (normale vs >= 1.0), rettilineizzazione o bombatura del setto interventricolare verso sinistra, eventuale reflusso di mezzo di contrasto nella vena cava inferiore e nelle vene sovraepatiche.",
    "Segnalare sempre eventuali reperti alternativi in grado di spiegare dispnea o dolore toracico (addensamento polmonare/polmonite, versamento pleurico, pneumotorace, edema polmonare, dissecazione aortica, versamento pericardico)."
  ],
  indications: {
    urgenza_tep: {
      label: "Sospetta TEP / Dispnea acuta (PS)",
      promptRules: [
        "Evidenziare prioritariamente l'eventuale presenza o assenza di TEP, il grado di opacizzazione del circolo polmonare (segnalando se i rami subsegmentari sono o meno valutabili per artefatti/timing) e il rapporto VD/VS."
      ]
    },
    dolore_toracico: {
      label: "Dolore toracico acuto (rule-out TEP / Aorta)",
      promptRules: [
        "Valutare con uguale attenzione sia il circolo arterioso polmonare sia l'aorta toracica (eventuale flap intimale, ematoma intramurale, ulcera penetrante) e il pericardio."
      ]
    }
  }
});
