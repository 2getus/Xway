window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_piede",
  modality: "RMN",
  label: "RM Piede / Avampiede (MSK)",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame RM del piede [destro / sinistro] eseguito con bobina dedicata sui piani assiale (lungo l'asse maggiore dei metatarsi), coronale e sagittale mediante sequenze TSE/FSE DP-pesate (con e senza soppressione del grasso), T1-pesate e T2-pesate.",
    reperti:
      "Articolazioni del mesopiede e avampiede: conservati i rapporti articolari e la congruenza delle superfici condrali a livello delle articolazioni intertarsali, tarso-metatarsali (Lisfranc), metatarso-falangee (MTP) e interfalangee. Assenza di significativo versamento articolare o sinovite.\n\n" +
      "Placca plantare e legamento di Lisfranc: integrità del legamento interosseo di Lisfranc (fascio C1-M2) e delle placche plantari a livello delle articolazioni metatarso-falangee.\n\n" +
      "Spazi intermetatarsali: assenza di masse o ispessimenti tissutali nei spazi intermetatarsali riferibili a neuroma di Morton. Assenza di distensione fluida patologica delle borse intermetatarsali.\n\n" +
      "Midollare ossea e sesamoidi: regolare intensità di segnale della midollare ossea delle ossa tarsali, metatarsali, falangi e dei sesamoidi dell'alluce, in assenza di edema spongioso, fratture da stress o segni di osteonecrosi (es. malattia di Freiberg).\n\n" +
      "Tendini e tessuti molli: regolari i tendini flessori ed estensori lungo il loro decorso. Assenza di significative alterazioni edematose o raccolte fluide nei tessuti molli plantari o dorsali.",
    conclusioni:
      "Esame RM del piede nei limiti della norma, in assenza di fratture da stress, edema osseo significativo, lesioni della placca plantare/legamento di Lisfranc o neuroma di Morton."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Specificare sempre la lateralità (destro/sinistro).",
    "In presenza di metatarsalgia, valutare sistematicamente gli spazi intermetatarsali (in particolare 2° e 3° spazio) segnalando eventuale neuroma di Morton (dimensioni in mm, sede, ipointensità T1/T2) o borsite intermetatarsale.",
    "Verificare sempre la presenza di fratture da stress/insufficienza a carico dei metatarsi (tipicamente 2° o 3°) o del navicolare (edema spongioso in STIR/DP-FS ed eventuale rima ipointensa in T1).",
    "Valutare la placca plantare delle articolazioni metatarso-falangee (soprattutto 1° e 2° raggio), i sesamoidi dell'alluce (eventuale sesamoidite/frattura/necrosi) e, in caso di trauma del mesopiede, l'integrità del legamento di Lisfranc."
  ],
  indications: {
    metatarsalgia_morton: {
      label: "Metatarsalgia / Sospetto neuroma di Morton o borsite",
      promptRules: [
        "Focalizzare prioritariamente sugli spazi intermetatarsali (2° e 3°), sulle borse intermetatarsali, sulle placche plantari e sui sesamoidi dell'alluce."
      ]
    },
    frattura_stress_trauma: {
      label: "Dolore osseo / Sospetta frattura da stress o lesione di Lisfranc",
      promptRules: [
        "Evidenziare edema midollare osseo, eventuali rime di frattura trabecolare in T1, integrità del legamento di Lisfranc (C1-M2) e versamenti articolari."
      ]
    }
  }
});
