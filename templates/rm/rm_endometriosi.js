window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_endometriosi",
  modality: "RMN",
  label: "RM Pelvi Femminile — Endometriosi (DIE / Mappatura Compartimenti)",
  badge: "Endometriosi",
  hasContrast: true,
  defaultReportTemplate: {
    tecnica:
      "Esame RM della pelvi femminile eseguito con protocollo dedicato per lo studio dell'endometriosi (previa preparazione intestinale e somministrazione di antispastico, ove indicato; eventuale gel vaginale/rettale), mediante sequenze T2-pesate ad alta risoluzione nei tre piani ortogonali, T1-pesate con soppressione del grasso (per la ricerca di foci emorragici/endometriomi), DWI/ADC e studio dinamico dopo somministrazione e.v. di mezzo di contrasto paramagnetico se indicato clinicamente. Qualità diagnostica: adeguata.",
    reperti:
      "Utero: [dimensioni, posizione (antiverso/retroverso-flesso), giunzione miometriale (JZ) regolare o ispessita per adenomiosi focale/diffusa].\n\n" +
      "Annessi ed endometriomi: ovaie in sede, di regolari dimensioni, con normale stroma e follicoli fisiologici; assenza di endometriomi (cisti iperintense in T1 fat-sat con 'T2 shading') o di masse annessiali sospette (eventuali lesioni annessiali caratterizzate secondo O-RADS MRI). Tube non dilatate (non idro-/ematosalpinge).\n\n" +
      "Compartimento anteriore: vescica adeguatamente distesa a pareti regolari, senza noduli endometriosici della parete vescicale né obliterazione dello spazio vescico-uterino. Ureteri pelvici non dilatati.\n\n" +
      "Compartimento medio: legamenti uterosacrali (LUS), legamenti rotondi, torus uterinus e fornici vaginali regolari, senza ispessimenti fibrotici o noduli di endometriosi profonda infiltrante (DIE). Setto retto-vaginale integro.\n\n" +
      "Compartimento posteriore: parete anteriore del retto-sigma e giunzione retto-sigmoidea regolari, senza ispessimenti parietali, noduli infiltranti la muscolare propria o aderenze/obliterazione del cavo del Douglas.\n\n" +
      "Strutture extra-pelviche e linfonodi: assenza di foci endometriosici a livello della parete addominale (cicatrici chirurgiche/ombelico) o della fossa iliaca destra/appendice. Non linfoadenomegalie pelviche né versamento libero patologico.",
    conclusioni:
      "Esame RM della pelvi femminile nei limiti della norma, in assenza di endometriomi ovarici, adenomiosi o segni di endometriosi profonda infiltrante (DIE) nei compartimenti anteriore, medio e posteriore."
  },
  requiredParameters: [
    "Ovaie e annessi: presenza di endometriomi (lato, numero, dimensioni in mm, T2 shading) e classificazione O-RADS MRI per eventuali lesioni atipiche o sospette",
    "Utero: eventuale adenomiosi (spessore giunzione miometriale JZ, cisti miometriali, focolai emorragici T1)",
    "Compartimento anteriore: spazio vescico-uterino, parete vescicale (infiltrazione muscolare/mucosa) e ureteri distali (eventuale idroureteronefrosi)",
    "Compartimento medio: torus uterinus, legamenti uterosacrali (dx/sx), fornice vaginale posteriore e setto retto-vaginale",
    "Compartimento posteriore: coinvolgimento della parete retto-sigmoidea (sierosa vs muscolare propria vs sottomucosa), distanza dalla rima anale, lunghezza longitudinale (mm), circonferenza interessata e obliterazione del cavo del Douglas",
    "Eventuali segni di complicanze: idrosalpinge/ematosalpinge, idronefrosi da compressione ureterale, noduli di parete/cicatrice"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Strutturare sempre i Reperti per compartimenti anatomici: Utero/Adenomiosi, Annessi/Ovaie, Compartimento anteriore, Compartimento medio, Compartimento posteriore.",
    "In presenza di lesioni annessiali o endometriomi con componenti solide/noduli murali o in post-menopausa, richiamare la stratificazione O-RADS MRI.",
    "Per l'endometriosi profonda retto-sigmoidea, specificare sempre: distanza dal margine anale (o giunzione ano-rettale), estensione craniocaudale in mm, coinvolgimento della muscolare propria e percentuale di circonferenza interessata.",
    "Segnalare sempre eventuali reperti urgenti/funzionali (idronefrosi/dilatazione ureterale, ematosalpinge).",
    "Nelle Conclusioni rimuovere sempre 'nei limiti della norma' se sono presenti reperti patologici."
  ],
  indications: {
    mappatura_die: {
      label: "Mappatura endometriosi profonda (DIE) pre-chirurgica",
      promptRules: [
        "Massimo dettaglio su torus uterinus, legamenti uterosacrali, setto retto-vaginale, parete vescicale, ureteri e distanza/estensione del coinvolgimento retto-sigmoideo."
      ]
    },
    follow_up_endometrioma: {
      label: "Follow-up endometriomi / Dolore pelvico",
      promptRules: [
        "Confrontare le dimensioni degli endometriomi rispetto ai precedenti e verificare l'assenza di nuovi noduli solidi con enhancement (O-RADS MRI)."
      ]
    },
    adenomiosi_infertilita: {
      label: "Sospetta adenomiosi / Infertilità",
      promptRules: [
        "Focalizzare su spessore della zona di giunzione (JZ), focolai iperintensi T1/T2 intramiometriali, pervietà/dilatazione tubarica (idrosalpinge) e morfologia uterina."
      ]
    }
  }
});
