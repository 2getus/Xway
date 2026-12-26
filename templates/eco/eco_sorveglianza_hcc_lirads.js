window.XWAY_TEMPLATES_INDEX.register({
  id: "eco_sorveglianza_hcc_lirads",
  modality: "ETG",
  label: "Ecografia Sorveglianza HCC (LI-RADS US Surveillance v2024)",
  badge: "LI-RADS US v2024",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame ecografico dell'addome superiore / fegato eseguito in regime ambulatoriale per sorveglianza HCC in paziente ad alto rischio, con sonda convex a bassa frequenza e valutazione B-mode e Color-Doppler.",
    reperti:
      "Contesto clinico e qualità di visualizzazione (Visualization Score): paziente ad alto rischio per HCC ([cirrosi / epatite cronica B]). Score di visualizzazione ecografica: [VIS-A: nessuna o minime limitazioni / VIS-B: limitazioni moderate / VIS-C: limitazioni severe].\n\n" +
      "Parenchima epatico: fegato di dimensioni [normali / ridotte / aumentate], ecostruttura [omogenea / finemente o grossolanamente disomogenea], margini [regolari / lievemente bozzuti].\n\n" +
      "Osservazioni focali epatiche: assenza di osservazioni focali sospette >= 10 mm o di noduli chiaramente benigni di nuovo riscontro.\n\n" +
      "Circolo portale e vie biliari: vena porta e principali rami intraepatici pervi, di regolare calibro, privi di trombi endoluminali sospetti (assenza di trombosi neoplastica vascolare). Vie biliari intra- ed extraepatiche non dilatate. Assenza di ascite significativa.",
    conclusioni:
      "Esame ecografico di sorveglianza HCC secondo LI-RADS US Surveillance v2024: Categoria US-1 (Negativo), Visualization Score [VIS-A / VIS-B / VIS-C]. Raccomandazione: proseguire la sorveglianza ecografica standard secondo protocollo clinico."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Applicare LI-RADS US Surveillance v2024 esclusivamente nei pazienti ad alto rischio per HCC (cirrosi di qualsiasi eziologia o epatite cronica B anche in assenza di cirrosi).",
    "Assegnare sempre sia la categoria di sorveglianza (US-1 Negativo, US-2 Subthreshold < 10 mm non chiaramente benigno, US-3 Positivo >= 10 mm o nuovo trombo venoso) sia il Visualization Score (VIS-A: nessuna o minime limitazioni; VIS-B: limitazioni moderate che possono oscurare lesioni < 10 mm; VIS-C: limitazioni severe che riducono significativamente la sensibilità, es. > 50% del lobo dx/sn o del diaframma non visualizzato).",
    "Applicare la regola di tie-breaking della sorveglianza (massimizzare la sensibilità): in caso di dubbio tra due categorie scegliere sempre quella a maggior sospetto (es. US-1 vs US-2 -> US-2; US-2 vs US-3 -> US-3).",
    "Se VIS-C associato a US-1 o US-2: verificare i fattori di rischio per VIS-C ripetuto (cirrosi MASH/EtOH, classe Child-Turcotte-Pugh B o C, BMI >= 35 kg/m2). In assenza di fattori di rischio raccomandare ripetizione US entro 3 mesi; in presenza di uno o più fattori di rischio raccomandare strategia di sorveglianza alternativa (es. RM abbreviata o TC multifasica).",
    "Se US-3 (con qualsiasi VIS): raccomandare richiamo per diagnostica multifasica con TC/RM o CEUS secondo i relativi algoritmi diagnostici LI-RADS.",
    "Se AFP positiva ma categoria US non US-3: segnalare che la CEUS è poco utile in assenza di un correlato ecografico e raccomandare approfondimento con RM o TC diagnostica."
  ],
  indications: {
    sorveglianza_standard: {
      label: "Sorveglianza HCC semestrale (US-1 / US-2 / US-3)",
      promptRules: [
        "Riportare sempre categoria US (1/2/3), Visualization Score (VIS-A/B/C) e raccomandazione di follow-up coerente con la combinazione."
      ]
    },
    afp_positiva: {
      label: "Sorveglianza con AFP elevata / positiva",
      promptRules: [
        "In assenza di un chiaro nodulo US-3, raccomandare direttamente TC o RM diagnostica multifasica invece della CEUS."
      ]
    }
  }
});
