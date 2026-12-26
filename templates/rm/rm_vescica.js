window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_vescica",
  modality: "RMN",
  label: "RM Vescica Multiparametrica (VI-RADS)",
  badge: "VI-RADS",
  hasContrast: true,
  defaultReportTemplate: {
    tecnica:
      "Esame RM multiparametrico della vescica eseguito con adeguata distensione vescicale, bobina phased-array, mediante sequenze TSE T2-pesate ad alta risoluzione sui piani assiale, coronale e sagittale (anche orientate perpendicolarmente alla parete vescicale in sede di lesione), studio in diffusione (DWI) con calcolo delle mappe ADC e acquisizione dinamica perfusionale (DCE) dopo somministrazione e.v. di mezzo di contrasto paramagnetico.",
    reperti:
      "Distensione e parete vescicale: vescica adeguatamente distesa, con spessore parietale regolare e priva di ispessimenti focali, lesioni vegetanti o alterazioni di segnale sospette per invasione della tonaca muscolare.\n\n" +
      "Meati ureterali e pelvi: regolari i meati ureterali, in assenza di idroureteronefrosi. Grasso perivescicale integro e omogeneo.\n\n" +
      "Organi pelvici adiacenti: regolare aspetto di [prostata e vescicole seminali / utero e vagina] inclusi nei piani di scansione.\n\n" +
      "Linfonodi e scheletro: assenza di linfoadenomegalie pelviche significative. Regolare segnale della midollare ossea dei segmenti pelvici.",
    conclusioni:
      "Esame RM multiparametrico della vescica nei limiti della norma, in assenza di lesioni focali sospette."
  },
  requiredParameters: [
    "Grado di distensione vescicale (adeguata vs scarsa)",
    "Sede anatomica della lesione (parete anteriore, posteriore, laterale dx/sn, cupola, trigono, collo vescicale) e numero delle lesioni",
    "Dimensione massima della lesione in mm o cm e morfologia (esofitica/sessile/peduncolata/piatta)",
    "Punteggio T2W (1-5) per l'integrità dello strato muscolare (ipointenso in T2)",
    "Punteggio DWI/ADC (1-5) e punteggio DCE (1-5)",
    "Categoria finale VI-RADS (1-5) ed eventuale estensione extravescicale o coinvolgimento dei meati ureterali"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Segnalare sempre il grado di distensione vescicale e la presenza di eventuali artefatti da movimento o aria endoluminale.",
    "Per ogni lesione focale sospetta riportare sempre: sede anatomica esatta (parete anteriore, posteriore, laterale dx/sn, cupola, trigono, collo), numero di lesioni, dimensione massima in mm/cm, morfologia (peduncolata, sessile, piatta) e rapporto con i meati ureterali.",
    "Riportare sempre i singoli punteggi strutturali T2W (1-5), DWI/ADC (1-5) e DCE (1-5) e assegnare la categoria complessiva VI-RADS (1: molto improbabile invasione muscolare; 2: improbabile; 3: equivoca; 4: probabile; 5: molto probabile con estensione al grasso perivescicale/strutture adiacenti).",
    "Ricordare che in caso di lesione con peduncolo (stalk) e/o inner layer integro senza interruzione della muscolare propria si orienta per VI-RADS 1-2; l'interruzione chiara dello strato muscolare ipointenso in T2 con segnale DWI/DCE che lo attraversa orienta per VI-RADS 4-5.",
    "Nelle Conclusioni rimuovere sempre 'nei limiti della norma' se è presente una lesione e riportare chiaramente la categoria VI-RADS finale."
  ],
  indications: {
    stadiazione_primaria: {
      label: "Stadiazione primaria / Sospetto tumore vescicale (VI-RADS)",
      promptRules: [
        "Focalizzare prioritariamente su integrità della tonaca muscolare (T2W, DWI, DCE), categoria VI-RADS finale, eventuale coinvolgimento del grasso perivescicale e dei meati ureterali."
      ]
    },
    rivalutazione_post_turbt: {
      label: "Rivalutazione post-TURBT / post-terapia neoadiuvante",
      promptRules: [
        "Descrivere eventuali esiti cicatriziali/infiammatori rispetto a residuo o recidiva di malattia, specificando il limite legato a recenti procedure endoscopiche."
      ]
    }
  }
});
