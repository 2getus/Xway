window.XWAY_TEMPLATES_INDEX.register({
  id: "ceus_fegato_lirads",
  modality: "ETG",
  label: "CEUS Fegato (LI-RADS CEUS v2027 / TRA v2024)",
  badge: "LI-RADS CEUS v2027",
  hasContrast: true,
  defaultReportTemplate: {
    tecnica:
      "Esame ecografico con mezzo di contrasto (CEUS) del fegato eseguito previa valutazione B-mode basale e Color-Doppler, dopo somministrazione e.v. in bolo di mezzo di contrasto ecografico di II generazione [BPA - pure blood-pool agent / KCA - Kupffer-cell agent], seguito da flush di soluzione fisiologica e acquisizione nelle fasi arteriosa (10-40 s), portale-venosa (1-2 min) e tardiva/transizionale (2-5 min) [e fase di Kupffer >= 10 min se KCA]. Qualità diagnostica: adeguata.",
    reperti:
      "Contesto clinico e quadro B-mode basale: paziente ad alto rischio per HCC ([cirrosi / epatite cronica B / pregresso o attuale HCC]). Parenchima epatico di ecostruttura [omogenea / disomogenea], margini [regolari / bozzuti].\n\n" +
      "Osservazione / Nodulo target: assenza di noduli focali sospetti visibili in B-mode basale e privi di enhancement patologico.\n\n" +
      "Circolo portale e sovraepatico: vena porta e principali rami intraepatici pervi e privi di trombosi tumorale vascolare (assenza di CEUS LR-TIV).",
    conclusioni:
      "Esame CEUS epatico eseguito secondo criteri LI-RADS CEUS v2027: assenza di reperti focali sospetti per HCC."
  },
  requiredParameters: [
    "Contesto di alto rischio per HCC (cirrosi, epatite cronica B o pregresso HCC)",
    "Agente di contrasto utilizzato (BPA pure blood-pool agent o KCA Kupffer-cell agent)",
    "Identificativo univoco del nodulo (es. Nodulo #1) e segmento epatico",
    "Dimensione massima del nodulo in mm",
    "Pattern di APHE (assente, non-rim diffuso/parziale, rim, periferico discontinuo nodulare)",
    "Presenza, tempo di insorgenza (in secondi) e grado di washout (lieve vs marcato entro 2 min)",
    "Per noduli post-LRT non radiante: vitalità intralesionale e perilesionale (Absent / Uncertain / Present)"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Applicare i criteri LI-RADS CEUS v2027 solo nei pazienti ad alto rischio per HCC (cirrosi, epatite cronica B o pregresso/attuale HCC); negli altri pazienti descrivere la semeiotica CEUS standard senza assegnare categorie LI-RADS.",
    "Specificare sempre il tipo di mezzo di contrasto (BPA o KCA). Con KCA, nel primo minuto dopo l'iniezione la ritenzione di Kupffer è trascurabile e valgono i criteri BPA; tra 1 e 5 minuti si valuta l'ipoenhancement in fase transizionale precoce (insorgenza e grado).",
    "Per ogni nodulo non trattato riportare sempre: identificativo univoco (Nodulo #1), segmento epatico, dimensioni in mm, pattern di APHE (non-rim diffuso/parziale, rim, periferico discontinuo nodulare), tempo di insorgenza del washout in secondi e grado (lieve vs marcato entro 2 min). Il washout precoce (< 60 s) o marcato (< 2 min) orienta per CEUS LR-M.",
    "Se un nodulo è già stato biopsiato con diagnosi patologica incerta o di precursore (nodulo rigenerativo o displastico), riportare sia la categoria LI-RADS sia la diagnosi istologica.",
    "Se il nodulo noto da TC/RM non è visibile in B-mode pre-contrasto, applicare l'Occult Nodule Algorithm e riportarlo nelle Conclusioni.",
    "In presenza di definite tumor in vein (CEUS LR-TIV), descrivere sempre i vasi coinvolti e la probabile eziologia (HCC, non-HCC o dubbia).",
    "Se la lesione è già stata trattata con terapia locoregionale non-radiante (RFA, MWA, PEA, TAE, cTACE, DEB-TACE o resezione chirurgica), applicare LI-RADS CEUS Nonradiation TRA v2024: valutare separatamente la vitalità intralesionale (Absent = nessun enhancement; Uncertain = ipoenhancement arterioso; Present = APHE o isoenhancement arterioso) e quella perilesionale (Absent = simile al parenchima; Uncertain = APHE senza washout / isoenhancement con washout / ipoenhancement; Present = APHE con washout), applicando il tie-breaking verso la minore certezza e conciliando con la categoria più alta (LR-TR Nonviable, LR-TR Equivocal, LR-TR Viable).",
    "Nelle Conclusioni rimuovere sempre la dicitura 'assenza di reperti focali sospetti' quando è presente un nodulo, riportando categoria CEUS LR finale (o LR-TR) e relativa raccomandazione di gestione."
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
        "Seguire l'Occult Nodule Algorithm: specificare se il nodulo diventa visibile al B-mode dopo l'enhancement o se resta occulto."
      ]
    },
    controllo_post_lrt: {
      label: "Controllo post-trattamento non-radiante (CEUS TRA v2024)",
      promptRules: [
        "Valutare esplicitamente vitalità intralesionale e perilesionale (Absent/Uncertain/Present), applicare la matrice di riconciliazione e assegnare un'unica categoria LR-TR finale."
      ]
    }
  }
});
