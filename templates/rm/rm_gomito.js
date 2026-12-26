window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_gomito",
  modality: "RMN",
  label: "RM Gomito (MSK)",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame RM del gomito [destro / sinistro] eseguito con bobina dedicata sui piani assiale, coronale e sagittale mediante sequenze TSE/FSE DP-pesate (con e senza soppressione del grasso), T1-pesate e T2-pesate.",
    reperti:
      "Articolazione omero-radiale, omero-ulnare e radio-ulnare prossimale: conservati i rapporti articolari e la congruenza delle superfici condrali. Assenza di lesioni osteocondrali del capitellum o della troclea omerale. Assenza di corpi liberi intra-articolari o versamento articolare significativo.\n\n" +
      "Tendini inserzionali: tendine comune degli estensori (all'epicondilo laterale) e tendine comune dei flessori-pronatori (all'epitroclea mediale) di regolare calibro, continuità e intensità di segnale, privi di segni di tendinopatia o lesioni. Tendine distale del bicipite brachiale e tendine del tricipite brachiale continui e di regolare segnale alle rispettive inserzioni.\n\n" +
      "Compartimenti legamentosi: complesso legamentoso collaterale laterale (LCL, compreso il legamento collaterale ulnare laterale - LUCL) e legamento collaterale mediale / ulnare (MCL, fascio anteriore) continui e integri. Regolare il legamento anulare del radio.\n\n" +
      "Nervo ulnare e midollare ossea: nervo ulnare regolarmente alloggiato nel tunnel cubitale, di normale calibro e segnale. Regolare intensità di segnale della midollare ossea dei segmenti scheletrici esaminati, in assenza di aree di edema spongioso o rime di frattura.",
    conclusioni:
      "Esame RM del gomito nei limiti della norma, in assenza di lesioni tendinee, legamentose, osteocondrali o versamento articolare significativo."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Specificare sempre la lateralità (destro/sinistro).",
    "Per i tendini comuni degli estensori (epicondilo laterale) e dei flessori-pronatori (epitroclea mediale), distinguere chiaramente tra tendinopatia/tendinosi (ispessimento e iperintensità intratendinea), lesione parziale (versante profondo/superficiale ed estensione in mm) e rottura completa, segnalando eventuale edema osseo epicondilare/epitrocleare.",
    "Per il tendine distale del bicipite brachiale e del tricipite, specificare integrità, lesione parziale o rottura completa (con eventuale entità della retrazione tendinea in cm/mm e coinvolgimento del lacerto fibroso).",
    "Valutare sistematicamente il complesso legamentoso collaterale ulnare/mediale (MCL) e laterale (LUCL/LCL) segnalando eventuali lesioni acute, avulsioni o segni di instabilità postero-laterale.",
    "Descrivere sempre il nervo ulnare nel tunnel cubitale (calibro, eventuale iperintensità di segnale in T2/DP-FS, sublussazione/lussazione sul solco epitrocleare o compressione da anconeo epitrocleare/gangli)."
  ],
  indications: {
    epicondilite_tendini: {
      label: "Epicondilite / Epitrocleite / Sospetta lesione bicipite distale",
      promptRules: [
        "Focalizzare prioritariamente sul tendine comune degli estensori/flessori, sul bicipite distale (inserzione radiale) e sul coinvolgimento legamentoso associato (LUCL/MCL)."
      ]
    },
    trauma_instabilita: {
      label: "Trauma / Instabilità / Sospetta lesione osteocondrale",
      promptRules: [
        "Evidenziare integrità dei legamenti collaterali, eventuali fratture occulte o bone bruise (capitello radiale, coronoide), lesioni osteocondrali del capitellum e corpi liberi intra-articolari."
      ]
    }
  }
});
