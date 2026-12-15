window.XWAY_RADS_MODULES = window.XWAY_RADS_MODULES || {};
window.XWAY_RADS_MODULES.pirads = {
  id: "pirads",
  version: "ACR PI-RADS v2.1",
  organLabel: "Prostata (RMN Multiparametrica)",
  isRads: true,
  defaultReportTemplate: {
    tecnica:
      "Esame RM della prostata eseguito con bobina phased-array mediante sequenze morfologiche T2-pesate nei tre piani dello spazio, sequenze pesate in diffusione (DWI con mappa ADC) e studio dinamico perfusivo (DCE) dopo somministrazione e.v. di mezzo di contrasto paramagnetico.",
    reperti:
      "Volume prostatico: [__] cc (diametri [__] x [__] x [__] mm). PSA dichiarato: [__] ng/ml (PSA density: [__] ng/ml/cc).\nZona di transizione (TZ): [ipertrofia adenomiomatosa nodulare / assenza di lesioni focali sospette].\nZona periferica (PZ): [regolare intensità di segnale / descrizione eventuale lesione focale con sede anatomica secondo mappa a 41 settori, dimensioni in mm, punteggio T2, DWI/ADC e DCE].\nCapsula prostatica e vescicole seminali: [profilo capsulare regolare, angoli retto-prostatici conservati, vescicole seminali simmetriche e distese].\nLinfonodi pelvici e strutture ossee incluse: [non linfoadenopatie né alterazioni focali ossee sospette].",
    conclusioni:
      "Quadro RM prostatico classificabile secondo ACR PI-RADS v2.1 come: [Proposta PI-RADS]."
  },
  requiredParameters: [
    { key: "zona", label: "Zona anatomica (PZ / TZ)", quickChoices: ["Zona Periferica (PZ)", "Zona di Transizione (TZ)"] },
    { key: "t2", label: "Punteggio T2W (1-5)", quickChoices: ["T2: 2", "T2: 3", "T2: 4", "T2: 5"] },
    { key: "dwi", label: "Punteggio DWI/ADC (1-5)", quickChoices: ["DWI: 2", "DWI: 3", "DWI: 4", "DWI: 5"] },
    { key: "dce", label: "DCE (Positivo / Negativo)", quickChoices: ["DCE Positivo (+)", "DCE Negativo (-)"] },
    { key: "dimensioni_mm", label: "Diametro maggiore (mm)", quickChoices: ["8 mm", "12 mm", "16 mm"] }
  ],
  promptRules: [
    "Applica rigorosamente le regole ufficiali ACR PI-RADS v2.1:",
    "1. Zona Periferica (PZ): la sequenza dominante è DWI/ADC. Se DWI = 3, il DCE decide: DCE positivo (+) -> PI-RADS 4; DCE negativo (-) -> PI-RADS 3. Se DWI = 4 e diametro >= 15 mm -> PI-RADS 5; se < 15 mm -> PI-RADS 4.",
    "2. Zona di Transizione (TZ): la sequenza dominante è T2W. Se T2 = 3, DWI decide: DWI <= 4 -> PI-RADS 3; DWI = 5 -> PI-RADS 4. Se T2 = 4 e diametro >= 15 mm -> PI-RADS 5.",
    "3. Se la lesione è nella PZ con DWI = 3 e il radiologo NON ha specificato il DCE (o se manca la zona anatomica / i punteggi T2-DWI / le dimensioni per discriminare >= 15 mm), NON inventare il dato: imposta scoreCalculable = false e inserisci i parametri mancanti in missingParameters."
  ]
};
