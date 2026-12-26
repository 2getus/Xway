window.XWAY_TEMPLATES_INDEX.register({
  id: "uro_tc",
  modality: "TC",
  label: "Uro-TC con MdC (Vie Escretrici Alte e Basse)",
  badge: "Master",
  hasContrast: true,
  defaultReportTemplate: {
    tecnica:
      "Esame Uro-TC eseguito prima e dopo somministrazione e.v. di mezzo di contrasto iodato con acquisizioni trifasiche (basale, corticomidollare/nefrografica e fase tardiva escretoria per lo studio delle vie escretrici superiori ed inferiori) e ricostruzioni multiplanari (MPR/MIP). Qualità diagnostica e distensione pielo-uretero-vescicale: adeguate.",
    reperti:
      "Reni: in sede anatomica regolare, di normali dimensioni e morfologia, con spessore corticomidollare conservato bilateralmente e simmetrica impregnazione e secrezione contrastografica. Assenza di litiasi radiopaca allo studio basale. [Assenza di lesioni focali renali / Si segnala la presenza di rare cisti corticali semplici (Bosniak I) bilateralmente, la maggiore di ... mm al ...]. Assenza di raccolte fluide perirenali.\n\n" +
      "Vie escretrici superiori (pelvi, calici e ureteri): cavità calicopieliche non dilatate bilateralmente. In fase escretoria tardiva regolare e simmetrica opacizzazione della pelvi renale, dei calici e degli ureteri lungo tutto il decorso fino alla giunzione uretero-vescicale bilateralmente, in assenza di difetti di riempimento endoluminali, ispessimenti parietali sospetti o stenosi.\n\n" +
      "Vescica (via escretrice inferiore): adeguatamente distesa e omogeneamente opacizzata nella fase escretoria tardiva, a pareti regolari e sottili, priva di vegetazioni, ispessimenti focali o difetti di riempimento endoluminali.\n\n" +
      "Peduncoli vascolari, surreni e retroperitoneo: arterie e vene renali pervie. Surreni nei limiti. Assenza di linfoadenomegalie retroperitoneali o pelviche significative. Regolari gli organi pelvici adiacenti [prostata e vescicole seminali / utero e annessi] nei limiti dell'esame TC.",
    conclusioni:
      "Esame Uro-TC nei limiti della norma, in assenza di litiasi, urostasi o difetti di riempimento delle vie escretrici superiori ed inferiori."
  },
  requiredParameters: [
    "Fasi eseguite (basale, nefrografica, tardiva escretoria) e grado di opacizzazione/distensione delle vie escretrici",
    "Presenza/assenza di litiasi radiopaca (sede esatta, lato, dimensioni in mm e densità UH se misurata)",
    "Eventuali cisti renali semplici (Bosniak I: lato, sede, diametro massimo) o lesioni complesse/solide (in tal caso rimandare a classificazione Bosniak v2019 / R.E.N.A.L.)",
    "Presenza/assenza di dilatazione calicopielica o ureterale (grado: lieve, moderata, severa) e causa ostruttiva",
    "Presenza/assenza di difetti di riempimento o ispessimenti parietali lungo calici, pelvi, ureteri e vescica nella fase escretoria tardiva"
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Specificare sempre nella Tecnica la presenza della fase tardiva escretoria e il grado di opacizzazione/distensione di pelvi, ureteri e vescica.",
    "Se sono presenti solo cisti renali semplici (parete sottile <= 2 mm, assenza di setti o enhancement), riportarle brevemente come cisti semplici (Bosniak I) senza sovraccaricare il referto.",
    "In presenza di cisti complesse (>= Bosniak II) o masse renali solide, rimuovere la frase di normalità e descrivere le caratteristiche per Bosniak v2019 e/o R.E.N.A.L. score.",
    "In presenza di litiasi, specificare sempre: lateralità, sede esatta (calice, pelvi, giunto pielo-ureterale, uretere prossimale/medio/distale/meato, vescica), dimensioni massime in mm, eventuale densità in UH e grado di idroureteronefrosi a monte.",
    "In presenza di difetti di riempimento o ispessimenti parietali nella via escretrice (alta o bassa), specificare sempre sede anatomica esatta, estensione, eventuale enhancement e coinvolgimento dei meati ureterali o del grasso perivescicale/peripielico.",
    "Nelle Conclusioni rimuovere sempre 'nei limiti della norma' se negli appunti sono presenti litiasi, idronefrosi, cisti complesse, masse o difetti di riempimento."
  ],
  indications: {
    ematuria: {
      label: "Ematuria macro/microscopica",
      promptRules: [
        "Focalizzare prioritariamente su ricerca di litiasi (fase basale), masse renali (fase nefrografica) e difetti di riempimento o ispessimenti parietali di calici, pelvi, ureteri e vescica (fase escretoria tardiva)."
      ]
    },
    controllo_uroteliale: {
      label: "Follow-up neoplasia uroteliale / Vie escretrici",
      promptRules: [
        "Confrontare con eventuali esami precedenti segnalando la comparsa di nuovi difetti di riempimento, ispessimenti uroteliali, linfoadenomegalie retroperitoneali/pelviche o segni di recidiva."
      ]
    },
    colica_litiasi: {
      label: "Studio litiasi / Idronefrosi",
      promptRules: [
        "Descrivere numero, sede, dimensioni (mm) e densità (UH) dei calcoli, l'eventuale edema/ispessimento periureterale e il ritardo di secrezione contrastografica."
      ]
    }
  }
});
