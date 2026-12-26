window.XWAY_TEMPLATES_INDEX.register({
  id: "tc_total_body",
  modality: "TC",
  label: "TC Total Body con MdC (Encefalo / Torace / Addome Completo / Scheletro)",
  badge: "Master",
  hasContrast: true,
  defaultReportTemplate: {
    tecnica:
      "Eseguito esame TC prima (sull'encefalo) e durante somministrazione e.v. di mezzo di contrasto iodato (es. Iopamiro 370, 130 ml a flusso 3 ml/sec) con acquisizione in fase arteriosa sull'addome superiore, venosa su torace-addome completo e tardiva sull'encefalo, completato con ricostruzioni multiplanari (MPR). Qualità diagnostica: adeguata. [Esame confrontato con il precedente TC del ...].",
    reperti:
      "TC ENCEFALO\n" +
      "Non si evidenziano spontanee iperdensità da riferire a lesioni emorragiche in sede intra- ed extra-assiale, sovra- e sottotentoriale. Dopo MdC non si dimostrano patologiche impregnazioni contrastografiche. Strutture della linea mediana in asse. Sistema ventricolare (SV) e spazi subaracnoidei (SSA) nei limiti per età. Non lesioni ossee focali alla teca cranica.\n\n" +
      "TC TORACE\n" +
      "Non linfoadenomegalie mediastiniche, ascellari né lungo le catene mammarie interne bilateralmente. Non lesioni parenchimali polmonari con carattere di attività o sospette per secondarietà. Non versamento pleurico bilaterale né pericardico. Trachea e grossi bronchi pervi.\n\n" +
      "TC ADDOME E PELVI\n" +
      "Non alterazioni TDM a carico di fegato, pancreas, milza, reni e surreni. Colecisti normodistesa, a pareti regolari e alitiasica alla TC. Non dilatazione delle vie biliari intraepatiche (VBI) e della via biliare principale (VBP). Non linfoadenomegalie addomino-pelviche o retroperitoneali significative. Non falde di liquido libero endoaddominale.\n\n" +
      "SCHELETRO\n" +
      "Non lesioni ossee focali sospette per secondarietà ai segmenti scheletrici compresi in esame.",
    conclusioni:
      "Assenza di lesioni focali sospette per secondarietà o malattia attiva in ambito encefalico, toracico, addomino-pelvico e scheletrico nei segmenti esplorati."
  },
  requiredParameters: [
    "Tipo e quantità di mezzo di contrasto iodato (es. Iopamiro 370, 130 ml a 3 ml/sec) e fasi di acquisizione eseguite",
    "Data dell'eventuale esame TC precedente per il confronto (disponibile con data vs non disponibile)",
    "Per ogni lesione focale sospetta (encefalica, polmonare, epatica, addomino-pelvica, ossea o linfonodale): sede anatomica precisa (lobo/segmento/stazione), dimensioni massime sul piano assiale (mm/cm; asse corto per i linfonodi), caratteristiche densitometriche/contrastografiche e variazione rispetto al precedente (stabile, in riduzione, in crescita, nuova)",
    "In caso di esiti chirurgici (es. colecistectomia, resezioni viscerali, stabilizzazioni): sede dell'intervento e presenza/assenza di recidiva locale",
    "Eventuali versamenti pleurici, pericardici o falde di liquido libero endoaddominale (sede ed entità)"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "In caso di confronto con precedente esame TC (follow-up oncologico), indicare sempre la data del precedente ed esplicitare stabilità, comparsa di nuove lesioni o variazioni dimensionali (eventualmente secondo criteri RECIST 1.1 se richiesto).",
    "Per ogni eventuale lesione focale sospetta (polmonare, epatica, encefalica, ossea o linfonodale) riportare sempre: sede anatomica precisa (lobo/segmento), dimensioni massime sul piano assiale (mm/cm, o asse corto per i linfonodi), caratteristiche densitometriche/contrastografiche e confronto con il precedente.",
    "In caso di esiti chirurgici (es. colecistectomia, resezioni viscerali o stabilizzazioni), rimuovere la descrizione dell'organo normoconformato e segnalare l'esito chirurgico e l'eventuale assenza di recidiva locale.",
    "Ricordare che la TC con MdC ha sensibilità inferiore alla RM per le piccole lesioni focali encefaliche o epatiche; in presenza di forte sospetto clinico/oncologico, raccomandare eventuale approfondimento mirato.",
    "Nelle Conclusioni rimuovere sempre 'Assenza di lesioni focali sospette' se negli appunti sono presenti secondarietà, linfoadenomegalie patologiche o segni di malattia attiva."
  ],
  indications: {
    stadiazione_primaria: {
      label: "Stadiazione oncologica primaria",
      promptRules: [
        "Focalizzare prioritariamente su lesione primitiva, linfonodi locoregionali/a distanza e ricerca di secondarietà encefaliche, toraciche, epatiche, addomino-pelviche e scheletriche."
      ]
    },
    follow_up_oncologico: {
      label: "Follow-up oncologico / Confronto (RECIST)",
      promptRules: [
        "Confrontare sistematicamente tutte le lesioni target e non-target con la TC precedente, indicando variazioni dimensionali, risposta al trattamento o eventuale comparsa di nuove lesioni."
      ]
    }
  }
});
