window.XWAY_TEMPLATES_INDEX.register({
  id: "tc_pancreas",
  modality: "TC",
  label: "TC Pancreas Trifasica con MdC (Massa / Pancreatite / Cisti)",
  badge: "Pancreas",
  hasContrast: true,
  defaultReportTemplate: {
    tecnica:
      "Esame TC dell'addome eseguito con protocollo dedicato per lo studio del pancreas prima e dopo somministrazione e.v. di mezzo di contrasto iodato con acquisizioni trifasiche (basale, fase pancreatica tardiva arteriosa a ~35-40 s e fase portale a ~65-70 s), completato con ricostruzioni multiplanari (MPR/Curved MPR/MIP). Qualità diagnostica: adeguata.",
    reperti:
      "Pancreas: di normali dimensioni, morfologia e profili lobulari conservati. Omogenea impregnazione contrastografica in fase pancreatica e portale, in assenza di lesioni focali solide o cistiche. Dotto pancreatico principale (Wirsung) di calibro regolare (non dilatato), senza calcoli o stenosi. Non segni di flogosi acuta né raccolte fluide peripancreatiche.\n\n" +
      "Rapporti vascolari (arterie e vene peripancreatiche): tronco celiaco, arteria epatica comune, arteria mesenterica superiore e arteria splenica pervie e libere da contatto patologico. Vena porta, vena mesenterica superiore e vena splenica pervie, senza stenosi, trombosi o infiltrazione di parete.\n\n" +
      "Vie biliari e fegato: via biliare principale (coledoco) e vie biliari intraepatiche non dilatate. Fegato di normali dimensioni e densitometria, privo di lesioni focali sospette per secondarismi.\n\n" +
      "Linfonodi e peritoneo: assenza di linfoadenomegalie locoregionali o retroperitoneali significative. Non versamento libero endoaddominale né noduli peritoneali. Milza, surreni e reni nei limiti della norma.",
    conclusioni:
      "Esame TC del pancreas nei limiti della norma, in assenza di lesioni focali solide o cistiche, dilatazione del dotto di Wirsung o segni di pancreatite acuta."
  },
  requiredParameters: [
    "Sede della lesione (testa/processo uncinato, istmo, corpo, coda), dimensioni nei 3 assi (mm) e densità rispetto al parenchima in fase pancreatica",
    "Calibro del dotto pancreatico principale (Wirsung) e della via biliare principale (coledoco / segno del doppio dotto)",
    "Rapporti vascolari per stadiazione (NCCN): contatto <180° (abutment) vs >=180° (encasement) con tronco celiaco, arteria epatica comune, AMS, vena porta e VMS",
    "In caso di pancreatite acuta: necrosi parenchimale/peripancreatica, estensione, raccolte fluide (APFC/pseudocisti/ANC/WON) e trombosi della vena splenica",
    "In caso di lesione cistica (es. IPMN): dimensioni, comunicazione con il Wirsung, setti, noduli murali con enhancement, ispessimento di parete",
    "Eventuali metastasi epatiche, linfoadenomegalie locoregionali o carcinosi peritoneale"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "In caso di massa solida pancreatica, esplicitare sempre i rapporti vascolari arteriosi (TC, AEC, AMS) e venosi (VP, VMS, VS) specificando l'angolo di contatto (<180° abutment vs >=180° encasement) e l'eventuale irregolarità di profilo.",
    "Riportare sempre lo stato del dotto di Wirsung e del coledoco (dilatati o regolari) e la presenza di eventuali lesioni focali epatiche.",
    "In caso di pancreatite acuta, descrivere la presenza/assenza di aree di necrosi parenchimale, raccolte fluide peripancreatiche e la pervietà della vena splenica.",
    "Nelle Conclusioni rimuovere sempre 'nei limiti della norma' se sono presenti reperti patologici."
  ],
  indications: {
    massa_pancreas: {
      label: "Sospetta neoplasia / Stadiazione",
      promptRules: [
        "Focalizzare prioritariamente su dimensioni della lesione, dotto di Wirsung/coledoco, contatti vascolari arteriosi/venosi (abutment vs encasement) e secondarismi epatici/linfonodali."
      ]
    },
    pancreatite: {
      label: "Pancreatite acuta / Complicanze",
      promptRules: [
        "Descrivere edema, necrosi parenchimale, raccolte fluide/necrotiche e pervietà della vena splenica/porta."
      ]
    },
    cisti_ipmn: {
      label: "Lesione cistica / Follow-up IPMN",
      promptRules: [
        "Specificare sede, dimensioni, comunicazione con il Wirsung, calibro del dotto principale ed eventuali segni di allarme (noduli murali con enhancement, ispessimento di parete)."
      ]
    }
  }
});
