window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_pancreas",
  modality: "RMN",
  label: "RM Pancreas con MdC e Colangio-RM (Cisti / IPMN / Massa)",
  badge: "Pancreas",
  hasContrast: true,
  defaultReportTemplate: {
    tecnica:
      "Esame RM dell'addome superiore eseguito con protocollo dedicato per lo studio del pancreas e delle vie biliopancreatiche, mediante sequenze T1-pesate (in/out of phase e con soppressione del grasso), T2-pesate assiali e coronali, studio colangiografico RM (MRCP 2D/3D), sequenze di diffusione (DWI/ADC) e studio dinamico trifasico dopo somministrazione e.v. di mezzo di contrasto paramagnetico (fasi arteriosa/pancreatica, portale e tardiva). Qualità diagnostica: adeguata.",
    reperti:
      "Pancreas: di normali dimensioni, morfologia e profili lobulari conservati, con regolare segnale T1/T2 parenchimale (iperintensità T1 conservata). Assenza di aree di restrizione patologica della diffusione in DWI/ADC e di lesioni focali solide o cistiche con enhancement patologico allo studio dinamico.\n\n" +
      "Dotto pancreatico principale (Wirsung) e dotti secondari: alle sequenze Colangio-RM il dotto di Wirsung mostra regolare calibro e decorso senza stenosi, calcoli o dilatazioni patologiche. Assenza di ectasia dei rami secondari o formazioni cistiche comunicanti con l'albero duttale.\n\n" +
      "Vie biliari: coledoco e vie biliari intraepatiche di regolare calibro, privi di difetti di riempimento o stenosi.\n\n" +
      "Rapporti vascolari e parenchimi limitrofi: tronco celiaco, arteria epatica comune, arteria mesenterica superiore, vena porta e vena mesenterica superiore pervie e libere da contatto patologico. Fegato privo di lesioni focali sospette. Milza, surreni e reni nei limiti. Assenza di linfoadenomegalie locoregionali o versamento libero.",
    conclusioni:
      "Esame RM del pancreas e Colangio-RM nei limiti della norma, in assenza di lesioni focali solide o cistiche, dilatazione del dotto di Wirsung o segni di patologia biliopancreatica."
  },
  requiredParameters: [
    "Sede della lesione (testa/processo uncinato, istmo, corpo, coda) e dimensioni nei 3 assi (mm)",
    "Natura della lesione (cistica vs solida vs mista) e segnale T1/T2/DWI (presenza di restrizione in DWI)",
    "In caso di lesione cistica/IPMN: comunicazione con il dotto di Wirsung, calibro del dotto principale (mm), setti, ispessimento di parete o noduli murali con enhancement (segni di allarme / high-risk stigmata)",
    "In caso di lesione solida/sospetto adenocarcinoma o NET: enhancement dinamico (ipovascolare vs ipervascolare), eventuale segno del doppio dotto e rapporti vascolari (arterie/vene peripancreatiche)",
    "Confronto dimensionale con eventuali esami RM/TC precedenti",
    "Stato del fegato (eventuali metastasi), vie biliari e linfonodi locoregionali"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Descrivere sempre il calibro del dotto pancreatico principale (Wirsung) alle sequenze Colangio-RM e la presenza/assenza di comunicazione con eventuali formazioni cistiche.",
    "Per le lesioni cistiche (es. IPMN), segnalare sempre eventuali segni di allarme o high-risk stigmata secondo linee guida (noduli murali con enhancement, calibro Wirsung >= 5 mm o >= 10 mm, pareti ispessite con enhancement, brusco cambio di calibro del dotto).",
    "Per le lesioni solide, descrivere il comportamento in DWI/ADC e allo studio dinamico (ipovascolare suggestivo per adenocarcinoma vs ipervascolare compatibile con NET) e i rapporti con i vasi peripancreatici.",
    "Nelle Conclusioni rimuovere sempre 'nei limiti della norma' se sono presenti reperti patologici."
  ],
  indications: {
    cisti_ipmn: {
      label: "Caratterizzazione / Follow-up Cisti / IPMN",
      promptRules: [
        "Focalizzare su sede, dimensioni in mm, comunicazione con il Wirsung, calibro del dotto principale e presenza/assenza di noduli murali con enhancement o pareti ispessite."
      ]
    },
    massa_solida: {
      label: "Sospetta neoplasia solida / NET",
      promptRules: [
        "Descrivere dimensioni, segnale T1/T2/DWI, comportamento vascolare dinamico (ipo- vs ipervascolare), eventuali lesioni epatiche e rapporti vascolari."
      ]
    },
    pancreatite_cronica: {
      label: "Pancreatite cronica / Autoimmune",
      promptRules: [
        "Valutare ipointensità T1 parenchimale, atrofia, irregolarità del Wirsung e dei rami secondari, eventuale 'sausage-like appearance' o alone peripancreatico."
      ]
    }
  }
});
