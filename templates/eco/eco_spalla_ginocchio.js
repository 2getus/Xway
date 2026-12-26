window.XWAY_TEMPLATES_INDEX.register({
  id: "eco_spalla_ginocchio",
  modality: "ETG",
  label: "Ecografia Muscolo-Scheletrica (Spalla / Ginocchio)",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame ecografico muscolo-scheletrico del distretto [spalla / ginocchio] [destro / sinistro] eseguito con sonda lineare ad alta frequenza e integrazione color-Doppler e prove dinamiche.",
    reperti:
      "Tendini e strutture mio-tendinee: regolare ecostruttura fibrillare, spessore e continuità dei tendini esaminati, in assenza di lesioni focali a spessore parziale o completo, calcificazioni o iperemia significativa al color-Doppler.\n\n" +
      "Borse sinoviali e recessi articolari: assenza di distensione fluida patologica o ipertrofia sinoviale a carico delle borse esplorabili e dei recessi articolari.\n\n" +
      "Legamenti e tessuti molli periarticolari: nei limiti della metodica, regolari i legamenti superficiali esplorabili e i profili ossei corticali visualizzati. Assenza di masse o raccolte fluide nei tessuti molli periarticolari.",
    conclusioni:
      "Esame ecografico muscolo-scheletrico nei limiti della norma, in assenza di lesioni tendinee, calcificazioni o significative raccolte fluide bursali/articolari."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Specificare sempre la lateralità (destro/sinistro) e distinguere chiaramente tra tendinopatia, lesione a spessore parziale (bursale, articolare o intratendinea) e lesione a tutto spessore (riportando ampiezza e retrazione in mm).",
    "Per la SPALLA, descrivere in ordine: capo lungo del bicipite (CLB, in sede nel solco bicipitale e eventuale versamento nella guaina), sottoscapolare, sovraspinato, infraspinato, borsa subacromion-deltoidea (SAD), articolazione acromion-claveare e prove dinamiche di impingement.",
    "Per il GINOCCHIO, descrivere in ordine: tendine quadricipitale, rotuleo, recesso sovrarotuleo (versamento/sinovite), borse anteriori, legamenti collaterali (LCM, LCL), zampa d'oca e cavo popliteo (esclusione di cisti di Baker).",
    "Segnalare sempre eventuali calcificazioni (dimensioni in mm e fase se descritta) e l'eventuale segnale iperemico al color-Doppler."
  ],
  indications: {
    spalla: {
      label: "Ecografia Spalla (cuffia dei rotatori)",
      promptRules: [
        "Focalizzare su CLB, sottoscapolare, sovraspinato, infraspinato, borsa SAD e articolazione acromion-claveare."
      ]
    },
    ginocchio: {
      label: "Ecografia Ginocchio (recessi / cisti di Baker)",
      promptRules: [
        "Focalizzare su apparato estensore, recesso sovrarotuleo, collaterali, zampa d'oca e cavo popliteo (cisti di Baker / versamento)."
      ]
    }
  }
});
