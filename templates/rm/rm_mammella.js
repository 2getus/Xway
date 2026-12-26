window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_mammella",
  modality: "RMN",
  label: "RM Mammella Bilaterale con MdC (BI-RADS)",
  badge: "BI-RADS",
  hasContrast: true,
  defaultReportTemplate: {
    tecnica:
      "Esame RM bilaterale della mammella eseguito con bobina dedicata in posizione prona mediante sequenze T2-pesate (con e senza soppressione del grasso), studio in diffusione (DWI) e acquisizione dinamica T1-pesata ad alta risoluzione prima e dopo somministrazione e.v. di mezzo di contrasto paramagnetico, con relative sottrazioni, ricostruzioni MIP e curve cinetiche intensità-tempo.",
    reperti:
      "Composizione mammaria (ACR): [A: quasi interamente adiposa / B: sparse aree di tessuto fibroglandolare / C: eterogeneamente densa / D: estremamente densa].\n\n" +
      "Background parenchymal enhancement (BPE): [minimo / lieve / moderato / marcato], simmetrico.\n\n" +
      "Mammella destra: assenza di aree di enhancement patologico di tipo mass o non-mass, foci sospetti o distorsioni architetturali.\n\n" +
      "Mammella sinistra: assenza di aree di enhancement patologico di tipo mass o non-mass, foci sospetti o distorsioni architetturali.\n\n" +
      "Cavi ascellari e catene mammarie interne: assenza di linfoadenomegalie patologiche.",
    conclusioni:
      "Esame RM bilaterale della mammella negativo per reperti sospetti: Categoria BI-RADS 1 (Negativo). Raccomandazione: proseguire con i controlli periodici programmati secondo rischio clinico."
  },
  requiredParameters: [
    "Composizione mammaria ACR (a/b/c/d) e grado di Background Parenchymal Enhancement (BPE: minimo, lieve, moderato, marcato)",
    "Lateralità e sede anatomica della lesione (quadrante, posizione oraria, profondità: anteriore/media/posteriore, distanza dal capezzolo o dalla parete toracica)",
    "Tipo di reperto (Focus, Mass o Non-Mass Enhancement - NME)",
    "Dimensione massima della lesione in mm o cm",
    "Per Mass: forma (ovale/rotonda/irregolare), margini (circoscritti/irregolari/spiculati) ed enhancement interno (omogeneo/eterogeneo/rim/setti interni ipointensi)",
    "Per NME: distribuzione (focale/lineare/duttale/segmentale/regionale/diffusa) ed enhancement interno (omogeneo/eterogeneo/clumped/clustered ring)",
    "Cinetica di enhancement (fase iniziale: lento/medio/rapido; fase tardiva: persistente Tipo 1, plateau Tipo 2, washout Tipo 3)",
    "Stato dei linfonodi ascellari e della catena mammaria interna",
    "Categoria finale BI-RADS (0, 1, 2, 3, 4A, 4B, 4C, 5, 6) e raccomandazione di gestione"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Specificare sempre la composizione tissutale (ACR A-D) e il Background Parenchymal Enhancement (BPE: minimo, lieve, moderato, marcato; simmetrico o asimmetrico).",
    "Per ogni lesione sospetta riportare sempre: lateralità (destra/sinistra), sede esatta (quadrante, ore, profondità, distanza dal capezzolo), tipo (Focus, Mass o Non-Mass Enhancement), dimensione massima in mm/cm, descrittori morfologici BI-RADS (forma, margini, enhancement interno per Mass; distribuzione ed enhancement interno per NME) e cinetica (curva Tipo 1 persistente, Tipo 2 plateau, Tipo 3 washout).",
    "Segnalare sempre eventuali reperti associati (retrazione cutanea o del capezzolo, edema, invasione del muscolo pettorale o della parete toracica) e lo stato dei cavi ascellari.",
    "Nelle Conclusioni rimuovere sempre 'BI-RADS 1 (Negativo)' se è presente un reperto sospetto e riportare chiaramente la categoria BI-RADS complessiva con la relativa raccomandazione (es. BI-RADS 3 -> follow-up a 6 mesi; BI-RADS 4/5 -> approfondimento bioptico/istologico)."
  ],
  indications: {
    screening_alto_rischio: {
      label: "Screening ad alto rischio / Follow-up",
      promptRules: [
        "Valutare prioritariamente la presenza di nuovi enhancement sospetti rispetto ai controlli precedenti, riportando BPE, eventuale categoria BI-RADS e tempistica di follow-up."
      ]
    },
    stadiazione_preoperatoria: {
      label: "Stadiazione locale pre-operatoria / Risposta NAC",
      promptRules: [
        "Descrivere estensione esatta del tumore indice, distanza da capezzolo/cute/pettorale, eventuale multifocalità, multicentricità o bilateralità e risposta alla chemioterapia neoadiuvante."
      ]
    }
  }
});
