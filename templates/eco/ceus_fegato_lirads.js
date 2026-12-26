window.XWAY_TEMPLATES_INDEX.register({
  id: "ceus_fegato_lirads",
  modality: "ETG",
  label: "CEUS Fegato (LI-RADS CEUS v2027 / TRA v2024)",
  badge: "LI-RADS CEUS v2027",
  hasContrast: true,
  defaultReportTemplate: {
    tecnica:
      "Esame ecografico con mezzo di contrasto (CEUS) del fegato eseguito previa valutazione B-mode basale e Color-Doppler, dopo somministrazione e.v. in bolo di mezzo di contrasto ecografico di II generazione [BPA - pure blood-pool agent / KCA - Kupffer-cell agent], seguito da flush di soluzione fisiologica e acquisizione continua/intermittente nelle fasi arteriosa (10-40 s), portale-venosa (1-2 min) e tardiva/transizionale (2-5 min) [e fase di Kupffer >= 10 min se KCA]. Qualità diagnostica: adeguata.",
    reperti:
      "Quadro B-mode basale e contesto clinico: paziente ad alto rischio per HCC ([cirrosi / epatite cronica B / pregresso o attuale HCC]). Parenchima epatico di ecostruttura [omogenea / finemente o grossolanamente disomogenea], margini [regolari / lievemente bozzuti].\n\n" +
      "Osservazione / Nodulo target (se visibile in B-mode): [assenza di noduli focali sospetti / nodulo #1 in segmento S[X], diametro massimo [X] mm, morfologia ed ecogenicità B-mode].\n\n" +
      "Comportamento dinamico CEUS (lesione non trattata): [arterial phase enhancement (APHE): assente / non-rim diffuso o parziale / rim / periferico discontinuo nodulare; washout o ipoenhancement transizionale precoce: assente / tardivo (>= 60 s) e lieve / precoce (< 60 s) o marcato (< 2 min); eventuale fase di Kupffer >= 10 min se KCA]. Categoria LI-RADS CEUS v2027: [CEUS LR-1 / LR-2 / LR-3 / LR-4 / LR-5 / LR-M / LR-NC].\n\n" +
      "Circolo portale e sovraepatico: vena porta e principali rami intraepatici pervi e privi di trombosi tumorale vascolare (assenza di CEUS LR-TIV).",
    conclusioni:
      "Esame CEUS epatico eseguito secondo criteri LI-RADS CEUS v2027 [nessun reperto sospetto per HCC / nodulo #1 in S[X] di [X] mm categorizzato come CEUS LR-[X]]."
  },
  requiredParameters: [
    "Contesto di alto rischio per HCC (cirrosi, epatite cronica B o pregresso HCC)",
    "Agente di contrasto utilizzato (BPA pure blood-pool o KCA Kupffer-cell agent)",
    "Identificativo univoco del nodulo (es. Nodulo #1) e segmento epatico",
    "Dimensione massima del nodulo in mm",
    "Pattern di APHE (assente, non-rim diffuso/parziale, rim, periferico discontinuo nodulare)",
    "Presenza, tempo di insorgenza (in secondi) e grado di washout (lieve vs marcato entro 2 min)",
    "Per noduli post-LRT non radiante: vitalità intralesionale e perilesionale (Assente/Incerta/Presente)"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Applicare i criteri LI-RADS CEUS v2027 solo nei pazienti ad alto rischio per HCC (cirrosi, epatite cronica B o pregresso/attuale HCC); negli altri pazienti caratterizzare la lesione secondo la semeiotica CEUS standard senza assegnare categorie LI-RADS.",
    "Specificare sempre il tipo di mezzo di contrasto utilizzato: BPA (pure blood-pool agent) oppure KCA (Kupffer-cell agent). Con KCA, nel primo minuto dopo l'iniezione la ritenzione delle cellule di Kupffer è trascurabile e valgono i criteri BPA; l'ipoenhancement in fase di Kupffer che compare >= 10 min (assente a 5 min) va usato solo come ancillary feature.",
    "Per ogni nodulo non trattato riportare sempre: identificativo univoco (es. Nodulo #1), segmento epatico, dimensioni in mm, pattern di APHE (non-rim diffuso/parziale, rim, periferico discontinuo nodulare), tempo di insorgenza del washout in secondi e grado (lieve vs marcato entro 2 min). Il rim APHE seguito da washout delle componenti rim, il washout precoce (< 60 s) o marcato BPA (< 2 min) orientano per CEUS LR-M.",
    "Se un nodulo è già stato biopsiato con diagnosi patologica certa (maligna o benigna non epatocellulare), riportare la diagnosi patologica al posto della categoria LI-RADS; se la diagnosi è incerta o è un precursore (nodulo rigenerativo/displastico), riportarle entrambe.",
    "In assenza di nodulo visibile al B-mode pre-contrasto (osservazione nota solo a TC/RM), applicare l'Occult Nodule Algorithm: se presente enhancement masslike ma il nodulo resta non identificabile in B-mode, non assegnare categoria LR e segnalare alta probabilità di malignità con indicazione a discussione multidisciplinare (MDD).",
    "In presenza di trombosi neoplastica vascolare (CEUS LR-TIV), riportare i vasi coinvolti e la probabile eziologia (HCC vs non-HCC vs dubbia).",
    "Se la lesione è stata sottoposta a terapia locoregionale non-radiante (es. RFA, MWA, PEA, TAE, cTACE, DEB-TACE o resezione chirurgica), applicare LI-RADS CEUS Nonradiation TRA v2024 valutando separatamente la vitalità intralesionale (Assente/Incerta/Presente) e perilesionale (Assente/Incerta/Presente) e conciliando le due con la regola della categoria più alta (LR-TR Nonviable, LR-TR Equivocal, LR-TR Viable)."
  ],
  indications: {
    caratterizzazione_nodulo: {
      label: "Caratterizzazione nodulo epatico (LI-RADS CEUS v2027)",
      promptRules: [
        "Focalizzare su APHE, insorgenza (secondi) e grado del washout (lieve vs marcato) e sull'assegnazione della categoria CEUS LR-1/2/3/4/5/M/NC."
      ]
    },
    nodulo_occulto: {
      label: "Nodulo visibile a TC/RM ma occulto in B-mode",
      promptRules: [
        "Seguire l'Occult Nodule Algorithm: specificare se il nodulo diventa visibile al B-mode dopo l'enhancement masslike o se resta occulto (in tal caso non assegnare categoria LR e raccomandare MDD)."
      ]
    },
    controllo_post_lrt: {
      label: "Controllo post-trattamento non-radiante (CEUS TRA v2024)",
      promptRules: [
        "Valutare esplicitamente vitalità intralesionale e perilesionale (Absent/Uncertain/Present) e assegnare un'unica categoria LR-TR finale."
      ]
    }
  }
});
```[cite: 1, 6]

---

### 3. `templates/eco/eco_sorveglianza_hcc_lirads.js`

```javascript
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
  requiredParameters: [
    "Contesto di alto rischio per HCC (cirrosi o epatite cronica B)",
    "Categoria di sorveglianza (US-1 Negativo, US-2 Subthreshold < 10 mm, US-3 Positivo >= 10 mm o nuovo trombo)",
    "Visualization Score (VIS-A, VIS-B o VIS-C)",
    "In caso di VIS-C (con US-1 o US-2): presenza/assenza di fattori di rischio per VIS-C ripetuto (MASH/EtOH, Child-Pugh B/C, BMI >= 35 kg/m2)",
    "Stato della pervietà della vena porta principale (B-mode e Color-Doppler)"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Applicare LI-RADS US Surveillance v2024 esclusivamente nei pazienti ad alto rischio per HCC (cirrosi di qualsiasi eziologia o epatite cronica B anche in assenza di cirrosi).",
    "Assegnare sempre sia la categoria di sorveglianza (US-1 Negativo, US-2 Subthreshold < 10 mm non chiaramente benigno, US-3 Positivo >= 10 mm o nuovo trombo venoso) sia il Visualization Score (VIS-A: nessuna o minime limitazioni; VIS-B: limitazioni moderate che possono oscurare lesioni < 10 mm; VIS-C: limitazioni severe che riducono significativamente la sensibilità, es. > 50% del lobo dx/sn o del diaframma non visualizzato).",
    "Applicare la regola di tie-breaking della sorveglianza (massimizzare la sensibilità): in caso di dubbio tra due categorie scegliere sempre quella a maggior sospetto (es. US-1 vs US-2 -> US-2; US-2 vs US-3 -> US-3).",
    "Se VIS-C associato a US-1 o US-2: verificare i fattori di rischio per VIS-C ripetuto (cirrosi MASH/EtOH, classe Child-Turcotte-Pugh B o C, BMI >= 35 kg/m2). In assenza di fattori di rischio raccomandare ripetizione US entro 3 mesi; in presenza di uno o più fattori di rischio raccomandare strategia di sorveglianza alternativa (es. RM abbreviata o TC multifasica).",
    "Se US-3 (con qualsiasi VIS): raccomandare richiamo per diagnostica multifasica con TC/RM o CEUS secondo i relativi algoritmi diagnostici LI-RADS."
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
```[cite: 7]

---

### 4. `templates/tc/tc_torace_lungrads.js`

```javascript
window.XWAY_TEMPLATES_INDEX.register({
  id: "tc_torace_lungrads",
  modality: "TC",
  label: "TC Torace Screening / Noduli Polmonari (Lung-RADS v2026)",
  badge: "Lung-RADS v2026",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame TC del torace eseguito in regime elettivo mediante scansione volumetrica a bassa dose (LDCT) senza somministrazione e.v. di mezzo di contrasto, con ricostruzioni ad alta risoluzione per parenchima polmonare (spessore sottile) e mediastino, inclusa analisi MIP.",
    reperti:
      "Confronto con esami precedenti: [non disponibile / rispetto alla TC del DD/MM/YYYY].\n\n" +
      "Parenchima polmonare e noduli: assenza di noduli polmonari solidi, parzialmente solidi o ground-glass sospetti. Assenza di consolidazioni parenchimali, versamento pleurico o pneumotorace.\n\n" +
      "Vie aeree: trachea e bronchi principali, lobari e segmentari pervi e di regolare calibro, privi di noduli endoluminali sospetti.\n\n" +
      "Mediastino, cuore e vasi: assenza di linfoadenomegalie mediastiniche o ilari significative. Regolari dimensioni delle camere cardiache e dell'aorta toracica (eventuali calcificazioni coronariche o reperti collaterali rilevanti da riportare con modificatore S se clinicamente significativi).\n\n" +
      "Strutture ossee e tessuti molli della parete toracica: regolari i segmenti ossei inclusi, in assenza di lesioni focali sospette.",
    conclusioni:
      "Esame TC del torace eseguito secondo criteri Lung-RADS v2026: Categoria 1 (Negativo). Raccomandazione: proseguire con TC di screening a 12 mesi."
  },
  requiredParameters: [
    "Confronto con eventuale TC torace precedente (disponibile/non disponibile e variazione: stabile, lenta crescita, crescita, nuovo)",
    "Sede anatomica del nodulo (lobo e segmento)",
    "Morfologia del nodulo (solido, parzialmente solido, ground-glass, cisti polmonare atipica, nodulo delle vie aeree o giustapleurico)",
    "Diametro medio totale in mm (e diametro medio della componente solida se parzialmente solido)",
    "Categoria Lung-RADS v2026 assegnata (0, 1, 2, 3, 4A, 4B, 4X) ed eventuale modificatore S"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Applicare rigorosamente i criteri Lung-RADS v2026 (release novembre 2026) riportando la categoria complessiva basata sul reperto più sospetto (0, 1, 2, 3, 4A, 4B, 4X) e l'eventuale modificatore S per reperti clinicamente significativi non correlati al tumore polmonare.",
    "Per ogni nodulo rilevante specificare sempre: sede anatomica esatta (lobo e segmento), morfologia (solido, parzialmente solido, ground-glass, cisti polmonare atipica, nodulo delle vie aeree o giustapleurico), diametro medio in mm (e diametro medio della componente solida se parzialmente solido), eventuale variazione dimensionale rispetto al controllo precedente (stabile, a lenta crescita, in crescita, nuovo).",
    "Usare la Categoria 0 (con raccomandazione LDCT a 1-3 mesi) per esami incompleti, confronto con precedenti in attesa oppure consolidazioni segmentarie/lobari o noduli solidi >= 8 mm ad alto sospetto infettivo/infiammatorio.",
    "Riportare sempre la raccomandazione gestionale coerente con la categoria assegnata: 12 mesi per Cat 1 e 2; 6 mesi LDCT per Cat 3; 3 mesi LDCT e/o valutazione clinica per Cat 4A; valutazione diagnostica (PET/CT se componente solida >= 8 mm, biopsia e/o valutazione clinica) per Cat 4B e 4X."
  ],
  indications: {
    screening_ldct: {
      label: "Screening polmonare (LDCT / Lung-RADS v2026)",
      promptRules: [
        "Focalizzare sulla classificazione precisa di ogni nodulo (basale vs nuovo vs in crescita), assegnando la categoria Lung-RADS v2026 finale e la relativa tempistica di follow-up."
      ]
    },
    controllo_noduli: {
      label: "Controllo noduli polmonari noti / Confronto",
      promptRules: [
        "Confrontare sempre con la TC precedente specificando stabilità, riduzione, crescita lenta o crescita franca e aggiornando la categoria Lung-RADS."
      ]
    }
  }
});
```[cite: 8]
