window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_prostata",
  modality: "RMN",
  label: "RM Prostata Multiparametrica (PI-RADS v2.1)",
  badge: "PI-RADS v2.1",
  hasContrast: true,
  defaultReportTemplate: {
    tecnica:
      "Esame RM multiparametrico (mpMRI) della prostata eseguito in conformità ai criteri PI-RADS v2.1 con bobina phased-array mediante sequenze TSE T2-pesate sui piani assiale, coronale e sagittale, sequenze T1-pesate assiali per valutazione di eventuali fenomeni emorragici e linfoadenopatie, studio in diffusione (DWI) con calcolo delle mappe ADC e acquisizione dinamica perfusionale (DCE) dopo somministrazione e.v. di mezzo di contrasto paramagnetico.",
    reperti:
      "Volume e morfologia ghiandolare: prostata di dimensioni [X x Y x Z] cm, volume stimato [X] cc (densità PSA da correlare clinicamente). Qualità diagnostica adeguata. Assenza di significativi fenomeni emorragici intra-ghiandolari nelle sequenze T1-pesate.\n\n" +
      "Zona Periferica (PZ): segnale omogeneamente iperintenso nelle sequenze T2-pesate, privo di aree focali sospette con restrizione della diffusione o enhancement precoce focale (PI-RADS 1).\n\n" +
      "Zona di Transizione (TZ): modesta iperplasia stromale/ghiandolare benigna con noduli ben capsulati (typical nodules), privi di reperti atipici o restrizione significativa della diffusione (PI-RADS 1/2).\n\n" +
      "Capsula prostatica, fasci neurovascolari e vescicole seminali: regolare profilo della capsula prostatica, privo di segni di estensione extraprostatica. Fasci neurovascolari liberi. Vescicole seminali simmetriche e di regolare segnale.\n\n" +
      "Linfonodi e scheletro pelvico: assenza di linfoadenomegalie pelviche significative. Regolare intensità di segnale della midollare ossea dei segmenti pelvici inclusi.",
    conclusioni:
      "Esame RM multiparametrico della prostata secondo criteri PI-RADS v2.1: Categoria complessiva PI-RADS 1/2 (probabilità molto bassa/bassa di neoplasia prostatica clinicamente significativa)."
  },
  requiredParameters: [
    "Sede anatomica della lesione secondo mappa settoriale (Base / Midgland / Apex; lato dx/sn; zona PZ a/pm/pl, TZ a/p, CZ o AFS)",
    "Dimensione massima della lesione in mm o cm (soglia critica 1,5 cm per PI-RADS 4 vs 5)",
    "Punteggio T2W (1-5), critico per la Zona di Transizione (TZ)",
    "Punteggio DWI/ADC (1-5), critico per la Zona Periferica (PZ) e per l'upgrade TZ (T2W=2 + DWI>=4 -> PI-RADS 3)",
    "Esito DCE (Positivo vs Negativo, rilevante per PZ score 3)",
    "Valutazione di estensione extraprostatica (EPE), fasci neurovascolari (NVB) e vescicole seminali (SVI)"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Indicare esplicitamente nella Tecnica che l'esame è conforme ai criteri PI-RADS v2.1.",
    "Riportare sempre dimensioni (L x W x H cm), volume in cc ed eventuale densità PSA se fornita negli appunti, oltre alla presenza/assenza di emorragia post-bioptica in T1.",
    "Elencare le lesioni in ordine di severità (punteggio più alto, poi dimensione maggiore) utilizzando la nomenclatura settoriale PI-RADS v2.1 (Base, Midgland, Apex; destra/sinistra; PZ anteriore/postero-mediale/postero-laterale, TZ anteriore/posteriore, CZ, AFS).",
    "Per ogni lesione focale riportare sempre: sede anatomica precisa, dimensione massima in mm o cm (soglia >= 1,5 cm per PI-RADS 5), punteggio T2W (1-5), punteggio DWI/ADC (1-5), esito DCE (Positivo se enhancement focale precoce o contemporaneo al parenchima sano corrispondente a lesione T2/DWI; Negativo altrimenti) e stato del margine prostatico.",
    "Applicare correttamente l'upgrade della Zona di Transizione (TZ): un nodulo atipico T2W = 2 (incompletamente o quasi completamente capsulato) passa a PI-RADS 3 se presenta DWI >= 4.",
    "Per la Zona Periferica (PZ), la sequenza dominante è la DWI; se DWI = 3, un'area DCE positiva fa salire la categoria complessiva a PI-RADS 4.",
    "Esplicitare sempre il coinvolgimento o la distanza (in cm/mm) dai fasci neurovascolari (NVB, posizioni ore 5 e 7), lo stato dell'angolo retto-prostatico e l'eventuale invasione delle vescicole seminali (SVI).",
    "Nelle Conclusioni rimuovere sempre 'PI-RADS 1/2' se sono presenti lesioni >= PI-RADS 3 e riportare la categoria PI-RADS complessiva."
  ],
  indications: {
    biopsia_naive: {
      label: "Paziente biopsy-naive / PSA elevato",
      promptRules: [
        "Indicare chiaramente le lesioni PI-RADS >= 3 da sottoporre a eventuale biopsia mirata fusion, specificando sede esatta (mappa settoriale) e dimensione massima."
      ]
    },
    sorveglianza_attiva: {
      label: "Sorveglianza attiva / Rivalutazione",
      promptRules: [
        "Confrontare le dimensioni e il punteggio PI-RADS rispetto al controllo precedente segnalando eventuale stabilità o progressione."
      ]
    }
  }
});
