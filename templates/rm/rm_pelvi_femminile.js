window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_pelvi_femminile",
  modality: "RMN",
  label: "RM Pelvi Femminile (Utero / Annessi / O-RADS MRI)",
  badge: "O-RADS",
  hasContrast: true,
  defaultReportTemplate: {
    tecnica:
      "Esame RM della pelvi femminile eseguito con bobina phased-array mediante sequenze TSE/FSE T2-pesate ad alta risoluzione sui piani sagittale, assiale e coronale (anche orientate lungo l'asse uterino), sequenze T1-pesate (con e senza soppressione del grasso), studio in diffusione (DWI) con calcolo delle mappe ADC e acquisizione dinamica T1-pesata dopo somministrazione e.v. di mezzo di contrasto paramagnetico.",
    reperti:
      "Utero: posizione [antiversoflesso / retroversoflesso], dimensioni regolari [X x Y x Z cm]. Miometrio di regolare intensità di segnale, privo di formazioni leiomiomatose o segni di adenomiosi. Zona giunzionale di spessore conservato (< 12 mm). Rima endometriale regolare, di spessore compatibile con la fase ormonale/stato menopausale.\n\n" +
      "Annessi: ovaie [bilateralmente] in sede regolare, di normali dimensioni ed aspetto morfologico. Assenza di lesioni cistiche complesse, vegetazioni papillari o componenti solide sospette.\n\n" +
      "Cavo del Douglas e peritoneo: assenza di falde fluide patologiche o di noduli peritoneali. Assenza di linfoadenomegalie pelviche significative.\n\n" +
      "Vescica e retto: pareti vescicali regolari; regolare aspetto del retto-sigma incluso nei piani di scansione.",
    conclusioni:
      "Esame RM della pelvi femminile nei limiti della norma, in assenza di lesioni uterine o annessiali sospette."
  },
  requiredParameters: [
    "Stato menopausale della paziente (pre-menopausale vs post-menopausale)",
    "Lateralità e sede della lesione annessiale (ovaio destro/sinistro/bilaterale o extraovarica)",
    "Dimensione massima della lesione in mm o cm",
    "Morfologia (uniloculare/biloculare/multiloculare, pareti lisce/irregolari, presenza di setti o proiezioni papillari)",
    "Contenuto (liquido semplice, ematico/endometrioma, grasso/dermoide, componente solida >= 3 mm)",
    "Segnale DWI/ADC e comportamento dopo mezzo di contrasto (DCE / curva di enhancement o assenza di enhancement della componente solida)",
    "Presenza/assenza di ascite o noduli peritoneali"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Specificare sempre lo stato menopausale se fornito negli appunti.",
    "Per ogni lesione annessiale riportare sempre: sede (dx/sn/extraovarica), dimensioni massime, morfologia (uni/bi/multiloculare, pareti lisce o irregolari), contenuto (semplice, ematico, adiposo, solido) ed eventuale presenza di proiezioni papillari (>= 3 mm di altezza, circondate da fluido su 3 lati) o componente solida (>= 80% solida).",
    "Ricordare che nei criteri O-RADS il termine 'smooth' o 'irregular' si riferisce alle pareti interne/setti per le lesioni cistiche e al contorno esterno per le lesioni solide; lo shadowing deve essere diffuso o ampio (escludere artefatti refrattivi).",
    "Se negli appunti è presente un punteggio O-RADS US o O-RADS MRI (0-5), riportarlo esplicitamente nelle Conclusioni insieme alla raccomandazione gestionale coerente (es. O-RADS 2 generalmente benigno; O-RADS 3 basso rischio / follow-up o specialista; O-RADS 4 rischio intermedio / RM o consulenza ginecologico-oncologica; O-RADS 5 alto rischio / ginecologo-oncologo).",
    "Segnalare sempre l'eventuale presenza di ascite o impianti/noduli peritoneali (che elevano immediatamente il sospetto a O-RADS 5).",
    "Nelle Conclusioni rimuovere sempre 'nei limiti della norma' se sono presenti lesioni uterine (es. miomi, adenomiosi, polipi) o annessiali."
  ],
  indications: {
    caratterizzazione_annessi: {
      label: "Caratterizzazione massa annessiale (O-RADS MRI / US)",
      promptRules: [
        "Focalizzare prioritariamente su morfologia, contenuto (grasso/sangue/fluido), proiezioni papillari, componente solida, DWI/DCE, categoria O-RADS finale e presenza/assenza di ascite o noduli peritoneali."
      ]
    },
    utero_endometrio: {
      label: "Patologia uterina (miomi / adenomiosi / endometrio)",
      promptRules: [
        "Descrivere numero, sede (sottomucoso, intramurale, sottosieroso) e dimensioni di eventuali miomi, spessore della zona giunzionale per adenomiosi e spessore/omogeneità dell'endometrio."
      ]
    }
  }
});
