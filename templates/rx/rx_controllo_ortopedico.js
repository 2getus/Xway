window.XWAY_TEMPLATES_INDEX.register({
  id: "rx_controllo_ortopedico",
  modality: "RX",
  label: "RX Controllo Ortopedico / Frattura / Mezzi di Sintesi",
  badge: "Master",
  hasContrast: false,
  defaultReportTemplate: {
    tecnica:
      "Esame radiografico di controllo del segmento [specificare segmento osseo/articolazione e lateralità] eseguito nelle due proiezioni ortogonali standard (AP e LL) [in apparecchio gessato / tutore / libero].",
    reperti:
      "Confronto con esame precedente: [non disponibile / rispetto al controllo radiografico del DD/MM/YYYY].\n\n" +
      "Rima di frattura e consolidazione: la nota rima di frattura [sede esatta] appare [inalterata / parzialmente consolidata / in fase di avanzata consolidazione con callo osseo periostale-endostale]. Regolare mantenimento dell'asse e dei rapporti di affrontamento dei monconi di frattura, in assenza di significative scomposizioni secondarie.\n\n" +
      "Mezzi di sintesi / protesi (se presenti): [assenza di mezzi di sintesi / mezzi di sintesi in sede (placche, viti, chiodi endomidollari, fili di Kirschner) integri e ben posizionati, in assenza di segni di mobilizzazione, rottura del materiale o osteolisi periprotesica/perivitale].\n\n" +
      "Rime articolari e tessuti molli: conservati i rapporti articolari nei segmenti inclusi. Assenza di ulteriori lesioni ossee acute radiograficamente evidenti. Tessuti molli nei limiti compatibili con l'esecuzione del controllo.",
    conclusioni:
      "Controllo radiografico sostanzialmente regolare, con mantenimento dei rapporti di allineamento dei monconi di frattura e [mezzi di sintesi in sede / regolare evoluzione del callo osseo]."
  },
  requiredParameters: [
    "Segmento osseo o articolazione esatta e lateralità (destro/sinistro/bilaterale)",
    "Modalità di esecuzione (proiezioni eseguite ed eventuale presenza di apparecchio gessato o tutore)",
    "Confronto con esame precedente (disponibile con data vs non disponibile)",
    "Sede esatta della rima di frattura e stato di consolidazione (inalterata, callo osseo iniziale, parziale, consolidata o ritardo di consolidazione/pseudoartrosi)",
    "Allineamento dei monconi di frattura (mantenuto vs scomposizione secondaria, angolazione, rotazione o accorciamento)",
    "Eventuali mezzi di sintesi o protesi (tipologia: placca, viti, chiodo endomidollare, fili di Kirschner, protesi; integrità del materiale, corretto posizionamento ed eventuale mobilizzazione, alone di osteolisi o protrusione intra-articolare)"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Specificare sempre segmento osseo, lateralità (destro/sinistro) ed eventuale presenza di apparecchio gessato o tutore (ricordando che il gesso riduce la risoluzione per i fini dettagli corticali).",
    "Se presente un esame precedente, confrontare esplicitamente: variazione dell'asse/scomposizione, evoluzione del callo osseo (assente, iniziale, consolidato) e stabilità dei mezzi di sintesi.",
    "In presenza di mezzi di sintesi o protesi, verificare sempre integrità del materiale, eventuale mobilizzazione/alone di radiotrasparenza (osteolisi) o protrusione intra-articolare delle viti.",
    "Non inventare date di esami precedenti: usare solo i riferimenti forniti dal medico; se mancanti, lasciare il segnaposto pulito.",
    "Nelle Conclusioni rimuovere sempre 'sostanzialmente regolare' se negli appunti sono presenti scomposizioni secondarie, ritardi di consolidazione/pseudoartrosi, rotture o segni di mobilizzazione dei mezzi di sintesi."
  ],
  indications: {
    controllo_gesso: {
      label: "Controllo frattura in gesso / tutore",
      promptRules: [
        "Focalizzare su eventuale scomposizione secondaria, angolazione/accorciamento, evoluzione della rima di frattura e presenza di callo osseo."
      ]
    },
    controllo_osteosintesi: {
      label: "Controllo mezzi di sintesi / Protesi",
      promptRules: [
        "Evidenziare la corretta posizione e l'integrità di placche, viti, chiodi o protesi, segnalando eventuali segni di mobilizzazione o infezione/osteolisi."
      ]
    }
  }
});
