window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_prostata",
  modality: "RMN",
  label: "RM Prostata Multiparametrica (PI-RADS v2.1)",
  badge: "PI-RADS v2.1",
  hasContrast: true,
  defaultReportTemplate: {
    tecnica:
      "Esame RM multiparametrico (mpMRI) della prostata eseguito con bobina di superficie multicanale in accordo alle linee guida PI-RADS v2.1, comprendente sequenze T2-pesate ad alta risoluzione (assiale, sagittale, coronale), sequenze di diffusione (DWI con mappa ADC e alto valore b >= 1400 s/mm2) e studio dinamico con mezzo di contrasto paramagnetico e.v. (DCE). Qualità diagnostica (PI-QUAL): adeguata.",
    reperti:
      "Volume prostatico e PSA density: prostata di dimensioni [AP x LL x CC mm], volume stimato circa [XX] cc. PSA totale: [X,X] ng/ml (PSA density: [0,XX] ng/ml/cc).\n\n" +
      "Zona di transizione (TZ): note di iperplasia prostatica benigna (IPB) con noduli capsulati tipici, in assenza di lesioni focali sospette per neoplasia clinicamente significativa.\n\n" +
      "Zona periferica (PZ): regolare e omogeneo segnale T2-pesato bilateralmente, in assenza di restrizione focale della diffusione (DWI/ADC) o potenziamento precoce asimmetrico allo studio DCE.\n\n" +
      "Capsula prostatica, vescicole seminali e fasci neurovascolari: profilo capsulare regolare e continuo, privo di segni di estensione extraprostatica (EPE). Vescicole seminali simmetriche e normodistese. Fasci neurovascolari liberi.\n\n" +
      "Linfonodi e strutture ossee pelviche: assenza di linfoadenomegalie pelviche/otturatorie o lesioni focali ossee sospette nei segmenti scheletrici inclusi. Regolare aspetto della vescica per quanto visualizzabile.",
    conclusioni:
      "Esame RM multiparametrico della prostata negativo per lesioni focali sospette per neoplasia clinicamente significativa (PI-RADS v2.1: 1-2)."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Applicare rigorosamente i criteri PI-RADS v2.1: nella Zona Periferica (PZ) la sequenza dominante è la DWI/ADC (con ruolo ancillare della DCE per il passaggio da PI-RADS 3 a PI-RADS 4); nella Zona di Transizione (TZ) la sequenza dominante è la T2W (con ruolo ancillare della DWI per il passaggio da PI-RADS 3 a PI-RADS 4 in caso di DWI >= 4).",
    "Per ogni lesione target (PI-RADS >= 3), riportare sempre in modo ordinato: sede anatomica precisa (lobo dx/sn, zona PZ/TZ/CZ/AFS, livello base/zona media/apice, anteriore/posteriore/laterale/mediale), diametro massimo in mm, punteggio T2, DWI/ADC (con valore ADC se fornito), esito DCE (positiva/negativa), punteggio PI-RADS v2.1 finale e rapporto con la capsula prostatica (eventuale contatto capsulare >= 10 mm o EPE franca).",
    "Riportare sempre volume prostatico e PSA density (PSAD) se i dati sono forniti dal medico; non inventare valori numerici mancanti, lasciare il segnaposto pulito.",
    "In caso di lesioni sospette, valutare sempre eventuale invasione delle vescicole seminali (SVI), dei fasci neurovascolari, dello sfintere uretrale esterno, del collo vescicale e dei linfonodi pelvici/otturatori."
  ],
  indications: {
    biopsia_naive: {
      label: "PSA elevato / Paziente biopsy-naive",
      promptRules: [
        "Focalizzare sull'identificazione di eventuali lesioni target PI-RADS >= 3, riportando il settore anatomico esatto per guidare il campionamento mirato e il calcolo della PSA density."
      ]
    },
    sorveglianza_attiva: {
      label: "Sorveglianza attiva / Precedente biopsia negativa",
      promptRules: [
        "Confrontare con eventuali RM precedenti descrivendo variazioni dimensionali, di restrizione alla diffusione o di categoria (PRECISE se applicabile)."
      ]
    },
    stadiazione: {
      label: "Stadiazione locale di neoplasia nota",
      promptRules: [
        "Evidenziare prioritariamente l'estensione extraprostatica (EPE), il contatto capsulare, l'invasione delle vescicole seminali (SVI), dei fasci neurovascolari e lo stato linfonodale/osseo."
      ]
    }
  }
});
