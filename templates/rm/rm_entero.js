window.XWAY_TEMPLATES_INDEX.register({
  id: "rm_entero",
  modality: "RMN",
  label: "Entero-RM (MR Enterography)",
  badge: "ECCO-ESGAR",
  hasContrast: true,
  defaultReportTemplate: {
    tecnica:
      "Esame eseguito previa distensione orale con soluzione iso-osmotica di PEG/mannitolo (1.000-1.500 ml nei 45-60 min precedenti) e ipotonizzazione farmacologica e.v., su apparecchiatura ad alto campo (1,5 T / 3 T) con sequenze TrueFISP/FIESTA coronali e assiali, cine-RM, HASTE T2 con e senza fat-sat, DWI con mappa ADC e 3D T1 fat-sat dinamiche pre- e post-MdC paramagnetico e.v. Distensione luminale e qualità diagnostica: adeguata.",
    reperti:
      "Duodeno e digiuno: regolare calibro, distensione e spessore parietale (< 3 mm), senza enhancement patologico.\n\n" +
      "Ileo prossimale e medio: nei limiti per calibro, spessore di parete e segnale.\n\n" +
      "Ileo terminale / neoterminale: regolare spessore parietale (< 3 mm), assenza di edema T2, restrizione DWI, iperenhancement o stenosi.\n\n" +
      "Colon e retto (nei limiti della distensione non ottimale in corso di Entero-RM): non grossolani ispessimenti parietali o iperenhancement sospetti.\n\n" +
      "Complicanze penetranti ed extraintestinali: assenza di fistole, seni a fondo cieco o raccolte ascessuali. Non linfoadenomegalie mesenteriche significative né liquido libero. Organi parenchimatosi inclusi e articolazioni sacro-iliache nei limiti.",
    conclusioni:
      "Assenza di segni RM di malattia infiammatoria attiva o complicanze stenosanti/penetranti a carico dell'intestino tenue."
  },
  requiredParameters: [],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Per ogni segmento patologico riportare: lunghezza (cm), distanza dalla valvola ileo-cecale/anastomosi, spessore parietale (> 3 mm), edema T2 FS, pattern di enhancement (stratificato/attivo vs progressivo/fibrotico), restrizione DWI/ADC, stenosi e dilatazione pre-stenotica (> 3 cm), comb sign, creeping fat e ulcere.",
    "Segnalare sempre eventuali fistole, seni o ascessi e la qualità di distensione per singolo tratto (dichiarando se anse collabite limitano la valutazione).",
    "Esplicitare i limiti intrinseci per le lesioni mucose superficiali (afte) e per il colon-retto in assenza di preparazione dedicata; raccomandare correlazione con PCR, calprotectina fecale, endoscopia e IBD team."
  ],
  indications: {
    crohn_attivita: {
      label: "Morbo di Crohn / Valutazione attività e complicanze",
      promptRules: [
        "Focalizzare prioritariamente su lunghezza e spessore dei segmenti colpiti, segni di attività (edema T2 FS, iperenhancement stratificato, restrizione DWI, comb sign) e complicanze stenosanti o penetranti (fistole, seni, ascessi)."
      ]
    },
    controllo_postop: {
      label: "Controllo post-chirurgico (ileo neoterminale / anastomosi)",
      promptRules: [
        "Valutare in modo dedicato il segmento anastomizzato e l'ileo neoterminale riportando eventuale recidiva infiammatoria o stenosi anastomotica con dilatazione a monte."
      ]
    }
  }
});
