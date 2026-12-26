window.XWAY_TEMPLATES_INDEX.register({
  id: "tc_orecchio",
  modality: "TC",
  label: "TC Orecchio / Rocche Petrose SMDC",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame TC delle rocche petrose e dell'orecchio eseguito senza somministrazione di mezzo di contrasto e.v., con acquisizione volumetrica ad alta risoluzione e ricostruzioni multiplanari (MPR) secondo i piani ortogonali e dedicati per osso.",
    reperti:
      "Orecchio destro\n" +
      "Condotto uditivo esterno: pervio e di regolare calibro, privo di alterazioni parietali o materiale endoluminale. Membrana timpanica sottile e regolare.\n" +
      "Cavo del timpano e mastoide: cavo del timpano, epitimpano, antro e celle mastoidee normopneumatizzate e prive di tessuto patologico o livello fluido. Muro della loggetta (scutum) integro.\n" +
      "Catena ossiculare: martello, incudine e staffa normomorfologici, in regolare rapporto articolare e privi di erosioni.\n" +
      "Orecchio interno e CAI: coclea, vestibolo e canali semicircolari regolarmente conformati; conservato il tetto osseo del canale semicircolare superiore. Condotto uditivo interno di regolare calibro e morfologia. Acquedotto del vestibolo di normale ampiezza.\n" +
      "Canale del nervo facciale e tegmen: canale del facciale e tegmen tympani/antri integri. Regolare decorso della carotide interna e del bulbo giugulare.\n\n" +
      "Orecchio sinistro\n" +
      "Condotto uditivo esterno: pervio e di regolare calibro, privo di alterazioni parietali o materiale endoluminale. Membrana timpanica sottile e regolare.\n" +
      "Cavo del timpano e mastoide: cavo del timpano, epitimpano, antro e celle mastoidee normopneumatizzate e prive di tessuto patologico o livello fluido. Muro della loggetta (scutum) integro.\n" +
      "Catena ossiculare: martello, incudine e staffa normomorfologici, in regolare rapporto articolare e privi di erosioni.\n" +
      "Orecchio interno e CAI: coclea, vestibolo e canali semicircolari regolarmente conformati; conservato il tetto osseo del canale semicircolare superiore. Condotto uditivo interno di regolare calibro e morfologia. Acquedotto del vestibolo di normale ampiezza.\n" +
      "Canale del nervo facciale e tegmen: canale del facciale e tegmen tympani/antri integri. Regolare decorso della carotide interna e del bulbo giugulare.",
    conclusioni:
      "Regolare reperto TC delle rocche petrose e dell'orecchio medio ed interno bilateralmente, in assenza di tessuto patologico o alterazioni erosive."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Descrivere sempre orecchio destro e orecchio sinistro in modo separato e simmetrico.",
    "In presenza di materiale/tessuto nell'orecchio medio o nella mastoide, specificarne sede esatta (mesotimpano, epitimpano/spazio di Prussak, ipotimpano, antro, celle mastoidee), eventuali segni di erosione ossea (muro della loggetta/scutum, catena ossiculare, tegmen tympani/antri, parete del canale semicircolare laterale, canale del nervo facciale).",
    "In caso di otosclerosi sospetta, verificare specificamente la fissula ante fenestram e il contorno cocleare/labirintico.",
    "Verificare sempre eventuali varianti anatomiche chirurgicamente rilevanti (es. bulbo giugulare alto/deiscente, decorso aberrante della carotide interna, deiscenza del canale del facciale o del canale semicircolare superiore)."
  ],
  indications: {
    otite_colesteatoma: {
      label: "Otite cronica / Sospetto colesteatoma",
      promptRules: [
        "Focalizzare sulla valutazione di eventuale erosione dello scutum, della catena ossiculare, del tegmen e della parete del canale semicircolare laterale.",
        "Segnalare sempre il grado di pneumatizzazione mastoidea."
      ]
    },
    ipoacusia_acufeni: {
      label: "Ipoacusia / Acufeni / Sospetta otosclerosi",
      promptRules: [
        "Valutare con particolare attenzione la fissula ante fenestram, la capsula otica, la catena ossiculare, il canale uditivo interno e le eventuali varianti vascolari (bulbo giugulare alto o deiscente)."
      ]
    },
    trauma: {
      label: "Trauma / Sospetta frattura della rocca",
      promptRules: [
        "Evidenziare eventuali rime di frattura (longitudinale, trasversa o mista), coinvolgimento della capsula otica, della catena ossiculare o del canale del nervo facciale ed eventuale emotimpano/emomastoide."
      ]
    }
  }
});
