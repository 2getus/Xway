window.XWAY_TEMPLATES_INDEX.register({
  id: "rx_colonna",
  modality: "RX",
  label: "RX Colonna (Cervicale / Dorsale / Lombo-Sacrale)",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame radiografico della colonna [cervicale / dorsale / lombo-sacrale] eseguito nelle due proiezioni ortogonali standard (AP e LL) [in ortostatismo / in clinostatismo] in regime [elettivo / di urgenza].",
    reperti:
      "Allineamento e curve fisiologiche: rachide sostanzialmente in asse sul piano frontale. Conservate le fisiologiche curve sul piano sagittale, con regolare allineamento dei muri somatici posteriori.\n\n" +
      "Corpi vertebrali: regolare morfologia, altezza e densità ossea dei corpi vertebrali esaminati. Assenza di cedimenti somatici, rime di frattura o lesioni focali osteolitiche/osteoaddensanti radiograficamente apprezzabili.\n\n" +
      "Spazi intersomatici e articolazioni posteriori: conservata ampiezza degli spazi discali. Assenza di significativa osteofitosi marginale o alterazioni spondiloartrosiche delle articolazioni interapofisarie.\n\n" +
      "Tessuti molli paravertebrali: assenza di alterazioni apprezzabili dei profili paravertebrali.",
    conclusioni:
      "Reperto radiografico della colonna nei limiti della norma, in assenza di cedimenti somatici, rime di frattura o alterazioni degenerative significative."
  },
  requiredParameters: [
    "Tratto esaminato (cervicale, dorsale, lombo-sacrale o in toto), proiezioni eseguite e decubito (ortostatismo vs clinostatismo)",
    "Regime dell'esame (elettivo vs urgenza / PS)",
    "Allineamento e curve fisiologiche (conservate, rettilineizzazione, iperlordosi/ipercifosi; in caso di scoliosi: tratto, convessità destro/sinistro-convessa ed eventuale angolo di Cobb)",
    "In caso di cedimenti somatici o fratture: metamero esatto, sede della riduzione in altezza (muro anteriore, limitante superiore/inferiore, biconcavo), grado approssimativo ed eventuale retropulsione del muro posteriore",
    "In caso di spondilolistesi: livello esatto, direzione (anterolistesi/retrolistesi) e grado (es. I-IV secondo Meyerding)",
    "In caso di spondiloartrosi/discopatia: livelli esatti della riduzione degli spazi intersomatici, dell'osteofitosi marginale e dell'artrosi interapofisaria",
    "Eventuali mezzi di sintesi / esiti chirurgici (tipo, livelli interessati, allineamento e segni di mobilizzazione)"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Specificare sempre il tratto esaminato (cervicale, dorsale o lombo-sacrale) e se l'esame è stato eseguito in ortostatismo o clinostatismo.",
    "In presenza di deviazioni scoliotiche o atteggiamento scoliotico, indicarne sempre la convessità (destro- o sinistro-convessa) e il tratto interessato (eventuale angolo di Cobb se misurato).",
    "In caso di cedimenti somatici/crolli vertebrali, indicare sempre il metamero esatto, la sede prevalente della riduzione in altezza (muro anteriore, limitante superiore/inferiore, biconcavo) ed eventuale retropulsione del muro posteriore.",
    "In caso di spondilolistesi, indicare livello, direzione (anterolistesi/retrolistesi) e grado (es. I grado secondo Meyerding).",
    "In presenza di spondiloartrosi/discopatia, riportare i livelli esatti della riduzione in altezza degli spazi intersomatici, degli osteofiti marginali e dell'artrosi interapofisaria.",
    "In presenza di mezzi di sintesi o esiti di stabilizzazione/artrodesi/vertebroplastica, specificare sempre i metameri coinvolti, il corretto posizionamento e l'eventuale assenza/presenza di segni di mobilizzazione.",
    "Nelle Conclusioni rimuovere sempre 'nei limiti della norma' se negli appunti sono presenti cedimenti somatici, fratture, listesi, scoliosi significativa o alterazioni degenerative marcate."
  ],
  indications: {
    trauma_crollo: {
      label: "Trauma / Sospetto crollo vertebrale (PS)",
      promptRules: [
        "Focalizzare prioritariamente su eventuali cedimenti somatici, rime di frattura, allineamento dei muri posteriori e integrità dei peduncoli; ricordare l'eventuale indicazione a TC o RM in caso di dubbio clinico persistente."
      ]
    },
    dolore_degenerativo: {
      label: "Cervicalgia / Dorsalgia / Lombalgia",
      promptRules: [
        "Evidenziare con precisione i livelli di discopatia, osteofitosi marginale, artrosi interapofisaria ed eventuali spondilolistesi o rettilineizzazione della fisiologica lordosi."
      ]
    },
    scoliosi_assetto: {
      label: "Controllo scoliosi / Assetto del rachide",
      promptRules: [
        "Descrivere le curve sul piano frontale e sagittale, eventuali rotazioni vertebrali, obliquità pelvica e l'eventuale angolo di Cobb fornito dal medico."
      ]
    }
  }
});
