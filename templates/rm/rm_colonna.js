window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_colonna",
  modality: "RMN",
  label: "RM Colonna (Cervicale / Dorsale / Lombo-Sacrale)",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame RM della colonna [cervicale / dorsale / lombo-sacrale] eseguito sui piani sagittale ed assiale mediante sequenze TSE/FSE T1-pesate, T2-pesate e STIR [eventualmente completato dopo somministrazione e.v. di mezzo di contrasto paramagnetico].",
    reperti:
      "Allineamento e corpi vertebrali: regolare allineamento dei muri somatici posteriori, con conservate le fisiologiche curve sul piano sagittale. Corpi vertebrali di regolare altezza, morfologia e intensità di segnale midollare ossea, in assenza di aree di edema spongioso o lesioni focali sospette.\n\n" +
      "Dischi intersomatici e canale vertebrale: regolare altezza e idratazione dei dischi intersomatici ai livelli esaminati. Assenza di protrusioni o ernie discali significative; libero e di regolare ampiezza il canale vertebrale e i forami di coniugazione bilateralmente.\n\n" +
      "Midollo spinale / Cono midollare e cauda equina: [cervicale/dorsale: regolare calibro, morfologia e segnale del midollo spinale nei tratti esplorati, in assenza di aree di mielopatia o alterazioni focali di segnale] / [lombo-sacrale: regolare sede, morfologia e segnale del cono midollare (in sede L1/D12-L1) e regolare distribuzione delle radici della cauda equina].\n\n" +
      "Tessuti molli paravertebrali: regolari le strutture muscolo-legamentose e i tessuti molli paravertebrali.",
    conclusioni:
      "Esame RM della colonna nei limiti della norma, in assenza di ernie discali significative, stenosi del canale vertebrale o alterazioni di segnale del midollo spinale / cono midollare."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Specificare sempre il tratto esaminato (cervicale, dorsale o lombo-sacrale) ed eventuali esami eseguiti con o senza mezzo di contrasto.",
    "Descrivere i livelli patologici in modo ordinato (es. L4-L5, L5-S1; C5-C6, C6-C7), distinguendo chiaramente tra bulging circonferenziale, protrusione focale ed ernia (estrusa/migrata cranialmente o caudalmente), riportando la sede (mediana, paramediana dx/sn, intraforaminale, extraforaminale) e l'eventuale conflitto o compressione sulle radici nervose emergenti/discese o sul sacco durale.",
    "In presenza di cedimenti somatici, distinguere sempre tra edema midollare osseo in STIR (frattura recente/acuta) e assenza di edema (frattura cronica/inveterata), segnalando eventuale retropulsione del muro posteriore.",
    "In presenza di spondilolistesi, indicare livello, direzione (anterolistesi/retrolistesi), grado ed eventuale lisi istmica associata."
  ],
  indications: {
    ernia_radicolopatia: {
      label: "Lombosciatalgia / Cervicobrachialgia / Sospetta ernia",
      promptRules: [
        "Focalizzare prioritariamente su livello, sede e tipo di ernia/protrusione discale, eventuale conflitto radicolare specifico e ampiezza del canale vertebrale e dei forami."
      ]
    },
    crollo_oncologico: {
      label: "Sospetto cedimento somatico / Stadiazione ossea",
      promptRules: [
        "Evidenziare la presenza/assenza di edema osseo in STIR, i criteri differenziali tra frattura benigna e patologica (muro posteriore convesso, peduncoli, massa epidurale/paravertebrale) e l'eventuale enhancement post-contrastografico."
      ]
    },
    mielopatia_controllo: {
      label: "Sospetta mielopatia / Stenosi / Controllo post-op",
      promptRules: [
        "Descrivere con attenzione il segnale del midollo spinale/cono midollare (eventuale iperintensità T2 da mielopatia), il grado di stenosi del canale e, nei post-operatori, eventuali esiti cicatriziali rispetto a recidiva erniaria."
      ]
    }
  }
});
