window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_pelvi_femminile",
  modality: "RMN",
  label: "RM Pelvi Femminile (Utero / Annessi / O-RADS MRI)",
  badge: "O-RADS",
  hasContrast: true,
  defaultReportTemplate: {
    tecnica:
      "Esame RM della pelvi femminile eseguito con bobina di superficie multicanale prima e dopo somministrazione e.v. di mezzo di contrasto paramagnetico, comprendente sequenze TSE/FSE T2-pesate ad alta risoluzione (assiale, sagittale, coronale e oblique sull'asse uterino), T1-pesate (anche con soppressione del grasso), DWI con mappa ADC e studio dinamico/post-contrastografico T1-pesato con soppressione del grasso.",
    reperti:
      "Utero: in sede, [antiverso-antiflesso / retroverso-retroflesso], di dimensioni regolari (diametri [CC x AP x LL mm]). Regolare spessore e intensità di segnale della zona giunzionale e dell'endometrio (spessore endometriale: [X] mm). Miometrio omogeneo, privo di miomi o focolai di adenomiosi significativi. Regolare aspetto della cervice uterina e della vagina.\n\n" +
      "Annessi (ovaie e tube): ovaio destro e sinistro in sede, di regolari dimensioni e morfologia follicolare compatibile con l'età e la fase del ciclo, privi di masse solide o cistiche complesse sospette. Assenza di idrosalpinge o ematosalpinge bilateralmente.\n\n" +
      "Compartimenti pelvici e peritoneo: assenza di placche o noduli di endometriosi profonda a carico dei legamenti uterosacrali, del setto retto-vaginale, del compartimento anteriore (vescica/plica vescico-uterina) o della parete retto-sigmoidea. Assenza di versamento libero patologico nello scavo di Douglas.\n\n" +
      "Vescica, retto, linfonodi e osso: vescica adeguatamente distesa a pareti regolari. Assenza di linfoadenomegalie pelviche/iliache o di lesioni focali ossee sospette nei segmenti scheletrici inclusi.",
    conclusioni:
      "Esame RM della pelvi femminile nei limiti della norma, in assenza di lesioni focali uterine o annessiali sospette, segni di endometriosi profonda o linfoadenomegalie pelviche."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Descrivere sempre la posizione e le dimensioni dell'utero, lo spessore endometriale (correlato con lo stato pre- o post-menopausale se noto), la zona giunzionale (segnalando eventuale ispessimento >= 12 mm per adenomiosi) e gli eventuali miomi (numero, dimensioni in mm, sede secondo classificazione FIGO se opportuno).",
    "In presenza di lesioni annessiali/ovariche indeterminate, applicare i criteri O-RADS MRI riportando: sede (dx/sn), dimensioni in mm, contenuto fluido/ematoso/adiposo/mucinoso, presenza di tessuto solido (segnale T2, DWI e curva di enhancement rispetto al miometrio) e punteggio O-RADS MRI finale (1-5).",
    "In caso di sospetta endometriosi, esaminare sistematicamente: endometriomi ovarici (iperintensi in T1 con T2-shading), ematosalpinge, compartimento anteriore (plica vescico-uterina/vescica), compartimento medio (legamenti uterosacrali, torus uterinus, parametrio) e compartimento posteriore (setto retto-vaginale, parete anteriore del retto-sigma)."
  ],
  indications: {
    endometriosi: {
      label: "Sospetta endometriosi / Dolore pelvico cronico",
      promptRules: [
        "Focalizzare prioritariamente sui compartimenti anteriore, medio e posteriore, sugli endometriomi ovarici e sull'eventuale adenomiosi."
      ]
    },
    massa_annessiale: {
      label: "Caratterizzazione massa annessiale (O-RADS MRI)",
      promptRules: [
        "Applicare rigorosamente la stratificazione O-RADS MRI (da 1 a 5), descrivendo il segnale T1/T2/DWI dell'eventuale componente solida e il pattern di impregnazione rispetto al miometrio."
      ]
    },
    stadiazione_utero: {
      label: "Stadiazione neoplasia endometriale / cervicale",
      promptRules: [
        "Evidenziare la profondità di invasione miometriale (< o >= 50%), l'estensione stromale cervicale o parametrale, i rapporti con vescica/retto e lo stato dei linfonodi pelvici e lombo-aortici."
      ]
    }
  }
});
