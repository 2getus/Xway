window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_ginocchio",
  modality: "RMN",
  label: "RM Ginocchio (MSK)",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame RM del ginocchio [destro / sinistro] eseguito con bobina dedicata sui piani sagittale, coronale ed assiale mediante sequenze TSE/FSE DP-pesate (con e senza soppressione del grasso), T1-pesate e T2-pesate.",
    reperti:
      "Menischi: menisco mediale e menisco laterale di regolare morfologia, volume e intensità di segnale, privi di rime di lesione intrameniscali raggiungenti le superfici articolari o di estrusione dal profilo articolare.\n\n" +
      "Legamenti crociati e collaterali: legamento crociato anteriore (LCA) e legamento crociato posteriore (LCP) continui, di regolare spessore, tensione e segnale. Legamento collaterale mediale (LCM) e complesso legamentoso postero-laterale (LCL, tendine popliteo) integri e normorappresentati.\n\n" +
      "Apparato estensore e articolazione femoro-rotulea: tendine quadricipitale e tendine rotuleo continui e di regolare segnale. Rotula sostanzialmente centrata nella troclea femorale; conservati i retinacoli rotulei. Regolare spessore e segnale della cartilagine articolare femoro-rotulea.\n\n" +
      "Cartilagine femoro-tibiale e midollare ossea: conservato il rivestimento condrale dei compartimenti femoro-tibiale mediale e laterale, in assenza di difetti condrali focali a tutto spessore o edema subcondrale. Regolare intensità di segnale della midollare ossea, in assenza di aree di edema osseo post-traumatico (bone bruise) o rime di frattura.\n\n" +
      "Versamento articolare e cavo popliteo: assenza di significativo versamento articolare o ipertrofia sinoviale. Assenza di cisti di Baker o raccolte fluide nel cavo popliteo. Regolare aspetto del corpo adiposo di Hoffa.",
    conclusioni:
      "Esame RM del ginocchio nei limiti della norma, in assenza di lesioni meniscali, legamentose, condrali significative o versamento articolare."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Specificare sempre la lateralità (destro/sinistro).",
    "Per i menischi (mediale e laterale), distinguere chiaramente tra degenerazione intrameniscale (non affiorante) e rottura/lesione meniscale (specificando corno anteriore, corpo o corno posteriore, radice meniscale, decorso longitudinale/radiale/orizzontale/complesso/a manico di secchio ed eventuale estrusione o cisti parameniscale).",
    "Per i legamenti (LCA, LCP, LCM, LCL), specificare sempre se integri, stirati/lesione di basso grado, lesione parziale o rottura completa (eventuale edema osseo tipico da pivot-shift in sede condilare laterale e piatto tibiale postero-laterale).",
    "Per la cartilagine (femoro-rotulea e femoro-tibiale), segnalare eventuale condropatia (grado I-IV / spessore parziale vs completo), osteofitosi marginale ed edema midollare osseo subcondrale.",
    "Segnalare sempre l'entità dell'eventuale versamento articolare (minimo, lieve, moderato, abbondante) e la presenza/dimensioni di una eventuale cisti di Baker nel cavo popliteo."
  ],
  indications: {
    trauma_menisco_lca: {
      label: "Trauma distorsivo / Sospetta lesione meniscale o LCA",
      promptRules: [
        "Focalizzare prioritariamente su menischi (radici comprese), LCA/LCP, legamenti collaterali, edema osseo (bone bruise) da impatto/frattura occulta ed emartro/versamento articolare."
      ]
    },
    dolore_condropatia: {
      label: "Gonalgia cronica / Sospetta condropatia o artrosi",
      promptRules: [
        "Evidenziare la sede e il grado di condropatia nei tre compartimenti (mediale, laterale, femoro-rotuleo), l'assetto rotuleo, eventuali fenomeni di sublussazione/edema subcondrale e lesioni meniscali degenerative."
      ]
    }
  }
});
