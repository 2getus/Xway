window.XWAY_TEMPLATES_INDEX.register({
  id: "tc_torace_lungrads",
  modality: "TC",
  label: "TC Torace Screening / Noduli Polmonari (Lung-RADS v2026)",
  badge: "Lung-RADS v2026",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame TC del torace eseguito in regime elettivo mediante scansione volumetrica a bassa dose (LDCT) senza somministrazione e.v. di mezzo di contrasto, con ricostruzioni ad alta risoluzione per parenchima polmonare (spessore sottile) e mediastino, inclusa analisi MIP.",
    reperti:
      "Confronto con esami precedenti: [non disponibile / rispetto alla TC del DD/MM/YYYY].\n\n" +
      "Parenchima polmonare e noduli: assenza di noduli polmonari solidi, parzialmente solidi o ground-glass sospetti. Assenza di consolidazioni parenchimali, versamento pleurico o pneumotorace.\n\n" +
      "Vie aeree: trachea e bronchi principali, lobari e segmentari pervi e di regolare calibro, privi di noduli endoluminali sospetti.\n\n" +
      "Mediastino, cuore e vasi: assenza di linfoadenomegalie mediastiniche o ilari significative. Regolari dimensioni delle camere cardiache e dell'aorta toracica (eventuali calcificazioni coronariche o reperti collaterali rilevanti da riportare con modificatore S se clinicamente significativi).\n\n" +
      "Strutture ossee e tessuti molli della parete toracica: regolari i segmenti ossei inclusi, in assenza di lesioni focali sospette.",
    conclusioni:
      "Esame TC del torace eseguito secondo criteri Lung-RADS v2026: Categoria 1 (Negativo). Raccomandazione: proseguire con TC di screening a 12 mesi."
  },
  requiredParameters: [
    "Confronto con eventuale TC torace precedente (disponibile/non disponibile e variazione: stabile, lenta crescita, crescita, nuovo)",
    "Sede anatomica del nodulo (lobo e segmento)",
    "Morfologia del nodulo (solido, parzialmente solido, ground-glass, cisti polmonare atipica, nodulo delle vie aeree o giustapleurico)",
    "Diametro medio totale in mm (e diametro medio della componente solida se parzialmente solido)",
    "Categoria Lung-RADS v2026 assegnata (0, 1, 2, 3, 4A, 4B, 4X) ed eventuale modificatore S"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Applicare rigorosamente i criteri Lung-RADS v2026 riportando la categoria complessiva basata sul reperto più sospetto (0, 1, 2, 3, 4A, 4B, 4X) e l'eventuale modificatore S per reperti clinicamente significativi non correlati al tumore polmonare.",
    "Per ogni nodulo rilevante specificare sempre: sede anatomica esatta (lobo e segmento), morfologia (solido, parzialmente solido, ground-glass, cisti polmonare atipica, nodulo delle vie aeree o giustapleurico), diametro medio in mm (e diametro medio della componente solida se parzialmente solido) e variazione dimensionale rispetto al controllo precedente (stabile, a lenta crescita, in crescita >= 2 mm in 12 mesi, nuovo).",
    "Non usare la Categoria 0 per noduli ground-glass o parzialmente solidi né su due esami consecutivi; usarla (con raccomandazione LDCT a 1-3 mesi) per esami incompleti, confronto in attesa oppure consolidazioni segmentarie/lobari o noduli solidi >= 8 mm ad alto sospetto infettivo/infiammatorio.",
    "In caso di nuovo nodulo solido comparso al controllo a 1-3 mesi dopo un Lung-RADS 0, applicare il downgrade a Lung-RADS 2.",
    "Riportare sempre la raccomandazione gestionale coerente con la categoria assegnata: 12 mesi per Cat 1 e 2; 6 mesi LDCT per Cat 3; 3 mesi LDCT e/o valutazione clinica per Cat 4A; valutazione diagnostica (PET/CT se componente solida >= 8 mm, biopsia e/o valutazione clinica) per Cat 4B e 4X.",
    "Nelle Conclusioni rimuovere sempre 'Categoria 1 (Negativo)' se negli appunti sono presenti noduli sospetti o reperti rilevanti."
  ],
  indications: {
    screening_ldct: {
      label: "Screening polmonare (LDCT / Lung-RADS v2026)",
      promptRules: [
        "Focalizzare sulla classificazione precisa di ogni nodulo (basale vs nuovo vs in crescita), assegnando la categoria Lung-RADS v2026 finale e la relativa tempistica di follow-up."
      ]
    },
    controllo_noduli: {
      label: "Controllo noduli polmonari noti / Confronto",
      promptRules: [
        "Confrontare sempre con la TC precedente specificando stabilità, riduzione, crescita lenta o crescita franca e aggiornando la categoria Lung-RADS."
      ]
    }
  }
});
