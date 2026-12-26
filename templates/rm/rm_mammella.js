window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_mammella",
  modality: "RMN",
  label: "RM Mammella Bilaterale con MdC (BI-RADS)",
  badge: "BI-RADS",
  hasContrast: true,
  defaultReportTemplate: {
    tecnica:
      "Esame RM bilaterale della mammella eseguito con bobina dedicata in posizione prona, prima e dopo somministrazione e.v. di mezzo di contrasto paramagnetico, comprendente sequenze T2-pesate, DWI con mappa ADC (ove applicabile) e studio dinamico T1-pesato ad alta risoluzione con soppressione del grasso e immagini sottratte (MIP e curve intensità/tempo).",
    reperti:
      "Composizione mammaria (FGT) ed enhancement parenchimale di fondo (BPE): tessuto fibroghiandolare [a: quasi interamente adiposo / b: con sparse aree fibroghiandolari / c: eterogeneamente fibroghiandolare / d: estremamente fibroghiandolare]. Enhancement parenchimale di fondo (BPE): [minimo / lieve / moderato / marcato], simmetrico.\n\n" +
      "Mammella destra: assenza di aree di enhancement focale (focus), masse o enhancement non di massa (NME) sospetti per patologia neoplastica in tutti i quadranti e nella regione retroareolare. Regolare il complesso areola-capezzolo e il profilo cutaneo. Assenza di linfoadenomegalie ascellari o della catena mammaria interna.\n\n" +
      "Mammella sinistra: assenza di aree di enhancement focale (focus), masse o enhancement non di massa (NME) sospetti per patologia neoplastica in tutti i quadranti e nella regione retroareolare. Regolare il complesso areola-capezzolo e il profilo cutaneo. Assenza di linfoadenomegalie ascellari o della catena mammaria interna.",
    conclusioni:
      "Esame RM bilaterale della mammella negativo per reperti sospetti di malignità (BI-RADS 1 - Negativo)."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Riportare sempre la composizione del tessuto fibroghiandolare (a, b, c, d) e il grado di enhancement parenchimale di fondo (BPE: minimo, lieve, moderato, marcato) e la sua simmetria.",
    "Descrivere sempre mammella destra e mammella sinistra separatamente.",
    "Per ogni reperto rilevante, classificare secondo la terminologia BI-RADS: Focus, Massa (forma, margini, enhancement interno) o Enhancement non di massa / NME (distribuzione: focale, lineare, segmentale, regionale, multipla regionale, diffusa; pattern interno: omogeneo, eterogeneo, clumped, clustered ring). Riportare sempre sede esatta (quadrante, posizione a ore, profondità ant/media/post e distanza dal capezzolo/fascia pettorale in mm), dimensioni in mm e cinetica di impregnazione (curva tipo I persistente, tipo II a plateau, tipo III washout).",
    "Assegnare la categoria BI-RADS finale (da 0 a 6) per ciascuna mammella e globalmente, indicando chiaramente la raccomandazione gestionale (controllo di routine, second-look ecografico, biopsia RM-guidata o valutazione multidisciplinare).",
    "In presenza di protesi mammarie, verificare sempre l'integrità capsulare (segni di rottura intracapsulare come linguine sign o extracapsulare con silicone libero)."
  ],
  indications: {
    screening_alto_rischio: {
      label: "Screening alto rischio / Controllo",
      promptRules: [
        "Confrontare con eventuali esami precedenti (RM, mammografia, ecografia) descrivendo stabilità o comparsa di nuovi reperti."
      ]
    },
    stadiazione_preop: {
      label: "Stadiazione locale pre-operatoria",
      promptRules: [
        "Evidenziare multifocalità, multicentricità, bilateralità, eventuale interessamento cutaneo/capezzolo/fascia pettorale e stato dei linfonodi ascellari e della mammaria interna."
      ]
    },
    risposta_nac: {
      label: "Valutazione risposta a chemioterapia neoadiuvante (NAC)",
      promptRules: [
        "Confrontare le dimensioni della lesione index rispetto alla RM basale e segnalare l'eventuale risposta radiologica completa (rCR), parziale o malattia residua."
      ]
    }
  }
});
