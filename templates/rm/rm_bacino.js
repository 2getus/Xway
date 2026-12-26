window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_bacino",
  modality: "RMN",
  label: "RM Bacino / Anche (MSK)",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame RM del bacino e delle articolazioni coxo-femorali eseguito sui piani coronale, assiale ed eventualmente sagittale mediante sequenze TSE/FSE T1-pesate, T2-pesate e STIR / DP-pesate con soppressione del grasso.",
    reperti:
      "Articolazioni coxo-femorali: regolare sfericità e congruenza delle teste femorali e delle cavità acetabolari bilateralmente. Conservato lo spessore delle rime articolari e il rivestimento condrale. Assenza di versamento articolare significativo. Nei limiti di un esame standard senza artro-RM, regolare aspetto del labbro acetabolare.\n\n" +
      "Midollare ossea: regolare intensità di segnale della midollare ossea del bacino, del sacro e dei femori prossimali, in assenza di aree di edema spongioso, segni di osteonecrosi (necrosi avascolare) della testa femorale o rime di frattura.\n\n" +
      "Articolazioni sacro-iliache e sinfisi pubica: regolari i capi articolari e le rime sacro-iliache bilateralmente, in assenza di edema subcondrale (sacroileite attiva), erosioni o sclerosi significativa. Regolare la sinfisi pubica.\n\n" +
      "Strutture muscolo-tendinee e borse: regolari i tendini glutei (piccolo e medio gluteo), ileo-psoas, retto femorale, adduttori e ischio-crurali alle inserzioni prossimali, in assenza di lesioni significative o distensione fluida della borsa trocanterica.",
    conclusioni:
      "Esame RM del bacino e delle anche nei limiti della norma, in assenza di edema osseo, segni di necrosi avascolare, versamento articolare o alterazioni sacro-iliache significative."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Descrivere sempre entrambe le articolazioni coxo-femorali e le sacro-iliache (evidenziando eventuali asimmetrie).",
    "In presenza di dolore d'anca, verificare e descrivere esplicitamente segni di conflitto femoro-acetabolare (morfologia cam/pincer), edema osseo subcondrale, geodi e segni precoci di osteonecrosi avascolare della testa femorale (banda ipointensa in T1/double line sign in T2).",
    "In caso di sospetta spondiloartrite, segnalare chiaramente la presenza/assenza di edema osseo subcondrale in STIR (segno di sacroileite attiva) distinto da alterazioni croniche (sclerosi, erosioni, metaplasia adiposa).",
    "Per le strutture periarticolari, segnalare eventuali tendinopatie/lesioni dei glutei, borsite trocanterica o pubalgia (edema del pube/lesione dell'aponeurosi comune retto addominale-adduttore lungo)."
  ],
  indications: {
    coxalgia_nav: {
      label: "Coxalgia / Sospetta necrosi avascolare o artrosi",
      promptRules: [
        "Focalizzare prioritariamente su sfericità della testa femorale, edema osseo, integrità condrale, versamento coxo-femorale e segni di FAI."
      ]
    },
    sacroileite: {
      label: "Sospetta sacroileite / Spondiloartrite",
      promptRules: [
        "Evidenziare la presenza, sede ed estensione dell'edema midollare osseo subcondrale in STIR rispetto alle alterazioni strutturali croniche (erosioni, ponti ossei, sclerosi)."
      ]
    }
  }
});
