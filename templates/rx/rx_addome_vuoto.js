window.XWAY_TEMPLATES_INDEX.register({
  id: "rx_addome_vuoto",
  modality: "RX",
  label: "RX Addome a Vuoto",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame radiografico dell'addome a vuoto eseguito in [ortostatismo e clinostatismo / sola proiezione supina al letto del paziente] in regime [elettivo / di urgenza].",
    reperti:
      "Distribuzione meteorica e anse intestinali: regolare distribuzione del meteorismo intestinale lungo il colon e nelle anse del tenue. Assenza di significativa distensione di anse intestinali o di livelli idroaerei di significato patologico.\n\n" +
      "Aria libera sottodiaframmatica: assenza di falde di aria libera sottodiaframmatica (pneumoperitoneo) apprezzabili nella proiezione in ortostatismo.\n\n" +
      "Calcificazioni e radiopacità: assenza di immagini radiopache riferibili a calcoli nelle logge renali, lungo il decorso anatomico degli ureteri, in scavo pelvico o in sede ipocondriaca destra.\n\n" +
      "Strutture ossee e profili parenchimali: regolari i profili degli psoas per quanto visualizzabili. Assenza di lesioni focali ossee o rime di frattura nei tratti scheletrici inclusi.",
    conclusioni:
      "Reperto radiografico dell'addome a vuoto nei limiti della norma, in assenza di segni radiografici di occlusione intestinale, pneumoperitoneo o calcificazioni patologiche."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Specificare sempre se l'esame è stato eseguito in ortostatismo (valutabile per pneumoperitoneo e livelli idroaerei) oppure solo in clinostatismo/supino (ricordando il limite nella valutazione dell'aria libera e dei livelli).",
    "In presenza di livelli idroaerei o distensione d'ansa, indicarne sede prevalente (tenue vs colon), distribuzione (centrali vs periferici) ed eventuale coprostasi rettale/colica.",
    "Segnalare sempre eventuali immagini radiopache sospette per litiasi (renale, ureterale, vescicale, colecistica) distinguendole dai fleboliti pelvici.",
    "In caso di dispositivi medicali o corpi estranei (SNG, stent ureterali doppio J, protesi, clip chirurgiche), descriverne presenza e posizione."
  ],
  indications: {
    urgenza_occlusione: {
      label: "Sospetta occlusione / Perforazione (PS)",
      promptRules: [
        "Focalizzare prioritariamente su livelli idroaerei (numero, sede e calibro delle anse), eventuale falda di aria libera sottodiaframmatica e assenza/presenza di gas nel retto."
      ]
    },
    controllo_stent_litiasi: {
      label: "Controllo litiasi / Stent doppio J / Coprostasi",
      promptRules: [
        "Evidenziare eventuale posizione degli stent ureterali o di formazioni litiasiche radiopache rispetto a precedenti radiogrammi."
      ]
    }
  }
});
