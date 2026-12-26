window.XWAY_TEMPLATES_INDEX.register({
  id: "angio_tc_aorta_aaii",
  modality: "TC",
  label: "Angio-TC Aorta Addominale e Arterie Arti Inferiori",
  badge: "Master",
  hasContrast: true,
  defaultReportTemplate: {
    tecnica:
      "Esame Angio-TC dell'aorta addominale e del circolo arterioso degli arti inferiori eseguito in regime [elettivo / di urgenza], prima e dopo somministrazione e.v. di mezzo di contrasto iodato ad alto flusso (es. Iopamiro 370, 90 ml a 3,5 ml/s) con ricostruzioni multiplanari (MPR/MIP/VR). Qualità diagnostica e opacizzazione arteriosa: adeguata.",
    reperti:
      "Aorta addominale: regolare calibro e decorso dell'aorta addominale sopra- e sottorenale, senza dilatazioni aneurismatiche, dissecazioni, apposizioni trombotiche parietali significative o alterazioni del tessuto adiposo periaortico. Regolare emergenza dei vasi splancnici e delle arterie renali.\n\n" +
      "ASSE ARTERIOSO DESTRO\n" +
      "Arterie iliaca comune, iliaca interna ed iliaca esterna: pervie, di calibro regolare e prive di stenosi significative.\n" +
      "Arterie femorale comune, femorale profonda e femorale superficiale: pervie e prive di stenosi significative.\n" +
      "Arteria poplitea (tratti sovra-articolare, articolare e sotto-articolare): pervia, di regolare calibro e priva di dilatazioni aneurismatiche.\n" +
      "Vasi di gamba: arteria tibiale anteriore, tronco tibio-peroneo, arteria interossea (peroniera) e arteria tibiale posteriore pervie e prive di stenosi significative.\n\n" +
      "ASSE ARTERIOSO SINISTRO\n" +
      "Arterie iliaca comune, iliaca interna ed iliaca esterna: pervie, di calibro regolare e prive di stenosi significative.\n" +
      "Arterie femorale comune, femorale profonda e femorale superficiale: pervie e prive di stenosi significative.\n" +
      "Arteria poplitea (tratti sovra-articolare, articolare e sotto-articolare): pervia, di regolare calibro e priva di dilatazioni aneurismatiche.\n" +
      "Vasi di gamba: arteria tibiale anteriore, tronco tibio-peroneo, arteria interossea (peroniera) e arteria tibiale posteriore pervie e prive di stenosi significative.\n\n" +
      "Tessuti molli e reperti addomino-pelvici collaterali: regolari i tessuti molli degli arti inferiori. Nei tratti addomino-pelvici compresi assenza di raccolte fluide, ispessimenti parietali intestinali o linfoadenomegalie significative.",
    conclusioni:
      "Pervietà dell'aorta addominale e dell'asse arterioso iliaco-femoro-popliteo e distale bilateralmente, in assenza di dilatazioni aneurismatiche o stenosi emodinamicamente significative."
  },
  requiredParameters: [
    "Regime dell'esame (elettivo vs urgenza), tipo/volume/flusso di MdC iodato e qualità dell'opacizzazione arteriosa",
    "In caso di aneurisma dell'aorta sottorenale: diametri assiali massimi (APxLL in mm/cm), estensione cranio-caudale (CC), lunghezza del colletto prossimale (dall'arteria renale più bassa) e del colletto distale (fino al carrefour), spessore massimo del trombo ed eventuale addensamento periaortico",
    "Per ciascun asse arterioso (destro e sinistro separatamente): stato di pervietà, stenosi (sede ed entità %), occlusioni (lunghezza in cm e riabitazione a valle) ed eventuali ectasie/aneurismi (es. poplitei) con diametri totali e lume circolante",
    "In caso di dissecazione o rottura/fissurazione aneurismatica: estensione del flap intimale, stato del vero/falso lume, ematoma retroperitoneale o stravaso attivo di MdC",
    "Eventuali reperti collaterali rilevanti dei tessuti molli (edema, ectasie venose) e addomino-pelvici"
  ],
  promptRules: [
    "In caso di premedicazione antiallergica eseguita per allergie ad altri farmaci (non MdC), integrare la nota medico-legale SIRM: 'la pregressa reazione allergica ad altre categorie di farmaci non costituisce fattore di rischio per insorgenza di reazione avversa alla somministrazione di MdC (Raccomandazioni SIRM-SIAARTI 2019, Documento di Consenso SIRM-SIAAIC 2018)'.",
    "In caso di aneurisma dell'aorta sottorenale: riportare sempre diametri assiali massimi (APxLL in mm/cm), estensione cranio-caudale (CC), lunghezza del colletto prossimale dall'arteria renale più bassa (es. renale sinistra) e del colletto distale (fino al carrefour), spessore massimo dell'apposizione trombotica ed eventuale addensamento del tessuto adiposo periaortico con linfonodi reattivi (segno di flogosi/peri-aneurisma o fissurazione).",
    "Per ogni distretto degli arti inferiori (destro e sinistro separatamente), descrivere in ordine: iliaca comune, interna, esterna, femorale comune, profonda, superficiale, poplitea (sovra-/articolare/sotto-articolare), tibiale anteriore, tronco tibio-peroneo, interossea (peroniera) e tibiale posteriore. Segnalare placche fibrocalcifiche, occlusioni (lunghezza in cm e riabitazione a valle), ectasie/aneurismi (diametri totali, estensione CC, lume circolante e segni di irregolarità parietale/peri-rottura/flogosi).",
    "In caso di ritardo di opacizzazione asimmetrico di un asse arterioso senza placche/stenosi locali, segnalarlo esplicitamente (es. possibile basso flusso/shunt o timing contrastografico).",
    "Segnalare sempre eventuali reperti collaterali dei tessuti molli (edema diffuso, ectasie venose) e addomino-pelvici (esiti chirurgici/anastomosi, ispessimenti parietali intestinali, raccolte ascessuali/perforazioni coperte, dilatazione d'ansa, linfonodi reattivi).",
    "Nelle Conclusioni rimuovere sempre 'in assenza di dilatazioni aneurismatiche o stenosi' se negli appunti sono presenti aneurismi, stenosi significative, occlusioni o segni di rottura/ischemia acuta.",
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS)."
  ],
  indications: {
    elettivo: {
      label: "Studio elettivo / Aneurisma / AOCP",
      promptRules: [
        "Evidenziare eventuale candidabilità a trattamento endovascolare/chirurgico riportando lunghezze dei colletti e calibri degli accessi iliaci."
      ]
    },
    urgenza: {
      label: "Urgenza / Sospetta ischemia acuta o rottura",
      promptRules: [
        "Evidenziare prioritariamente segni di rottura/fissurazione aneurismatica, ematoma retroperitoneale, dissecazione o occlusione acuta tromboembolica."
      ]
    }
  }
});
