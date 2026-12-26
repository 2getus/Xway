window.XWAY_TEMPLATES_INDEX.register({
  id: "angio_tc_tep",
  modality: "TC",
  label: "Angio-TC Torace / TEP (PE-RADS v2026 / Urgenza)",
  badge: "PE-RADS v2026",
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
  requiredParameters: [
    "Qualità diagnostica e opacizzazione del circolo polmonare (segnalare se rami subsegmentari valutabili o non valutabili per artefatti/timing)",
    "In caso di TEP positiva: livello anatomico più prossimale del trombo (a sella, tronco comune, rami principali, lobari, segmentari o subsegmentari) e lateralità (destra/sinistra/bilaterale)",
    "Segni TC di disfunzione/sovraccarico del ventricolo destro (RV+): rapporto VD/VS (normale vs >= 1.0), posizione del setto interventricolare (normale, rettilineizzato o bombato verso sinistra) ed eventuale reflusso di MdC in vena cava inferiore/vene sovraepatiche",
    "Categoria PE-RADS (in caso di TEP acuta presente: PE-RADS 4; con segni di sovraccarico VD: PE-RADS 4 RV+)",
    "Stato dell'aorta toracica (eventuale dissecazione, ematoma intramurale, ulcera penetrante, aneurisma) e del pericardio",
    "Eventuali reperti alternativi causa di dispnea o dolore toracico (polmonite, versamento pleurico, pneumotorace, edema polmonare, infarto polmonare)"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "In presenza di difetti di opacizzazione riferibili a TEP, specificarne sempre il livello più prossimale (a sella, tronco comune, rami principali, lobari, segmentari o subsegmentari) e la lateralità.",
    "In caso di TEP positiva, riportare obbligatoriamente i segni di eventuale disfunzione/sovraccarico del ventricolo destro: rapporto VD/VS (normale vs >= 1.0), rettilineizzazione o bombatura del setto interventricolare verso sinistra, eventuale reflusso di mezzo di contrasto nella vena cava inferiore e nelle vene sovraepatiche.",
    "In presenza di TEP acuta, assegnare e riportare esplicitamente la categoria PE-RADS 4 (o PE-RADS 4 RV+ se presenti segni di sovraccarico ventricolare destro) con le raccomandazioni gestionali coerenti: valutazione del rischio anticoagulante/emorragico e stratificazione del rischio; in caso di RV+, segnalare inoltre necessità di valutazione clinica per segni di scompenso VD/instabilità emodinamica, eventuale terapia riperfusiva, consulenza specialistica PE e valutazione cardiovascolare dedicata (es. ecocardiogramma ed ECG).",
    "Segnalare sempre eventuali reperti alternativi in grado di spiegare dispnea o dolore toracico (addensamento polmonare/polmonite, versamento pleurico, pneumotorace, edema polmonare, dissecazione aortica, versamento pericardico).",
    "Nelle Conclusioni rimuovere sempre 'Assenza di segni TC di tromboembolia polmonare acuta' se negli appunti sono presenti difetti di opacizzazione o reperti acuti alternativi."
  ],
  indications: {
    urgenza_tep: {
      label: "Sospetta TEP / Dispnea acuta (PS)",
      promptRules: [
        "Evidenziare prioritariamente l'eventuale presenza o assenza di TEP, il grado di opacizzazione del circolo polmonare (segnalando se i rami subsegmentari sono o meno valutabili per artefatti/timing), il rapporto VD/VS e la categoria PE-RADS 4 / PE-RADS 4 RV+."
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
