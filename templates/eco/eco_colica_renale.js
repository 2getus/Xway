window.XWAY_TEMPLATES_INDEX.register({
  id: "eco_colica_renale",
  modality: "ETG",
  label: "Ecografia Colica Renale / Apparato Urinario",
  badge: "Urgenza",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame ecografico dell'apparato urinario eseguito con sonda convex (e modulo color-Doppler ove indicato) in regime [elettivo / di urgenza].",
    reperti:
      "Rene destro: in sede, di regolari dimensioni, morfologia e spessore corticale. Assenza di idronefrosi o dilatazione dei calici e della pelvi renale. Assenza di formazioni litiasiche ecograficamente evidenti o lesioni focali solide/cistiche complesse. Uretere prossimale non dilatato.\n\n" +
      "Rene sinistro: in sede, di regolari dimensioni, morfologia e spessore corticale. Assenza di idronefrosi o dilatazione dei calici e della pelvi renale. Assenza di formazioni litiasiche ecograficamente evidenti o lesioni focali solide/cistiche complesse. Uretere prossimale non dilatato.\n\n" +
      "Vescica e meati ureterali: vescica adeguatamente distesa, a pareti sottili e regolari, priva di formazioni litiasiche endoluminali o aggetti parietali. Assenza di litiasi in corrispondenza degli osti ureterali visualizzabili.\n\n" +
      "Spazi perirenali e peritoneo: assenza di falde fluide perirenali o versamento libero endoperitoneale nei recessi esplorabili.",
    conclusioni:
      "Assenza di segni ecografici di idronefrosi, litiasi urinaria o raccolte perirenali bilateralmente."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Descrivere sempre rene destro e rene sinistro separatamente, riportando eventuale grado di idronefrosi (lieve/I grado, moderata/II grado, severa/III-IV grado) e la presenza di uretere prossimale o distale/iuxtavescicale dilatato.",
    "Per ogni calcolo identificato, indicare sede esatta (calice superiore/medio/inferiore, pelvi, giunto pielo-ureterale, uretere prossimale/distale/meato ureterale, vescica), dimensione in mm e presenza di cono d'ombra acustico posteriore o artefatto twinkle al color-Doppler.",
    "Segnalare sempre eventuali falde fluide perirenali (segno indiretto di stravaso/fornice) e lo stato dei jet ureterali al color-Doppler se valutati.",
    "Ricordare esplicitamente eventuali limiti di esplorabilità dovuti a meteorismo intestinale o scarsa distensione vescicale."
  ],
  indications: {
    colica_acuta: {
      label: "Colica renale acuta (PS / Urgenza)",
      promptRules: [
        "Evidenziare prioritariamente la presenza/assenza di idronefrosi, il calcolo responsabile (se visibile), eventuale falda fluida perirenale e l'eventuale indicazione a TC addome SMDC a basso dosaggio se il reperto è dubbio o persistente."
      ]
    },
    controllo_litiasi: {
      label: "Controllo nefrolitiasi nota",
      promptRules: [
        "Confrontare con eventuali esami precedenti specificando variazioni di numero, sede o diametro dei calcoli e risoluzione/persistenza della dilatazione calico-pielica."
      ]
    }
  }
});
