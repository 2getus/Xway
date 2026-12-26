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
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Applicare i criteri LI-RADS CEUS v2027 solo nei pazienti ad alto rischio per HCC (cirrosi, epatite cronica B o pregresso/attuale HCC); negli altri pazienti caratterizzare la lesione secondo la semeiotica CEUS standard senza assegnare categorie LI-RADS.",
    "Specificare sempre il tipo di mezzo di contrasto utilizzato: BPA (pure blood-pool agent) oppure KCA (Kupffer-cell agent). Con KCA, nella prima fase (entro 1 min) la ritenzione delle cellule di Kupffer è trascurabile e valgono i criteri BPA; l'ipoenhancement in fase di Kupffer che compare >= 10 min (assente a 5 min) va usato SOLO come ancillary feature per eventuale upgrade a LR-3 o LR-4, mai come major feature per LR-5.",
    "Per ogni nodulo non trattato riportare sempre: identificativo univoco (es. Nodulo 1), segmento epatico, dimensioni in mm, pattern di APHE (non-rim diffuso/parziale, rim, periferico discontinuo nodulare), tempo di insorgenza del washout in secondi e grado (lieve vs marcato entro 2 min). Ricordare che il washout precoce (< 60 s) o marcato (< 2 min) orienta per CEUS LR-M.",
    "In assenza di nodulo visibile al B-mode pre-contrasto (osservazione nota solo a TC/RM), applicare l'Occult Nodule Algorithm: se presente enhancement masslike ma il nodulo resta non identificabile in B-mode, non assegnare categoria LR e segnalare alta probabilità di malignità con indicazione a discussione multidisciplinare (MDD).",
    "In presenza di trombosi neoplastica vascolare (CEUS LR-TIV), riportare i vasi coinvolti e la probabile eziologia (HCC vs non-HCC vs dubbia).",
    "Se la lesione è stata sottoposta a terapia locoregionale non-radiante (es. termoablazione, TACE, TAE, PEA), applicare LI-RADS CEUS Nonradiation TRA v2024 valutando separatamente la vitalità intralesionale e perilesionale (Assente, Incerta, Presente) e conciliando le due con la regola della categoria più alta (LR-TR Nonviable, LR-TR Equivocal, LR-TR Viable)."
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
```[cite: 4, 5]

---

Fammi sapere quando l'hai creato su GitHub con un **`ok`** / **`avanti`**: al prossimo passaggio creiamo **`templates/eco/eco_sorveglianza_hcc_lirads.js`** (basato su **LI-RADS® US Surveillance v2024** con US-1/2/3 e VIS-A/B/C)[cite: 6].
