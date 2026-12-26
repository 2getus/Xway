window.XWAY_RADS_MODULES = window.XWAY_RADS_MODULES || {};
window.XWAY_RADS_MODULES.bosniak = {
  id: "bosniak",
  version: "Bosniak Classification v2019 + R.E.N.A.L. Nephrometry Score",
  organLabel: "Rene — Masse Cistiche e Solide (TC / RMN)",
  isRads: true,
  defaultReportTemplate: {
    tecnica:
      "Esame diagnostico dei reni eseguito prima e dopo somministrazione e.v. di mezzo di contrasto in fase corticomidollare, nefrografica ed escretoria.",
    reperti:
      "Rene destro: [morfologia, dimensioni e spessore corticale; descrizione eventuali formazioni cistiche/solide con sede polare/mesorenale, diametro maggiore in mm/cm, caratteristiche Bosniak (spessore parete/setti, numero setti, enhancement, noduli murali) e parametri R.E.N.A.L. (diametro, componente esofitica/endofitica, distanza dal seno/sistema collettore, faccia anteriore/posteriore, posizione rispetto alle linee polari, rapporto con i vasi ilari)].\nRene sinistro: [regolare / descrizione reperti].\nVie escretrici e peduncoli vascolari: [non idronefrosi; arterie e vene renali pervie].\nSurreni e linfonodi retroperitoneali: [nei limiti].",
    conclusioni:
      "Massa cistica renale classificabile secondo Bosniak v2019 come: [Proposta Bosniak]. Valutazione nefrometrica secondo R.E.N.A.L. Score (se massa solida o cistica >= Bosniak III/IV): [R+E+N+A+L = punteggio totale (4-6 bassa / 7-9 moderata / 10-12 alta complessità chir.) + eventuale suffisso 'h' se ilare]."
  },
  requiredParameters: [
    { key: "parete_setti_mm", label: "Spessore parete/setti", quickChoices: ["Sottili <= 2 mm", "Minimamente ispessiti 3 mm", "Ispessiti >= 4 mm"] },
    { key: "numero_setti", label: "Numero setti", quickChoices: ["0 setti", "1–3 setti", ">= 4 setti"] },
    { key: "nodulo_murale", label: "Nodulo murale con enhancement", quickChoices: ["Assente", "Convessità ottusa <= 3 mm", "Nodulo >= 4 mm o margini acuti"] },
    { key: "mdc_eseguito", label: "Studio con MdC", quickChoices: ["Con MdC completo", "Senza MdC (non classificabile completamente)"] },
    { key: "renal_r_radius", label: "R — Diametro massimo (R.E.N.A.L.)", quickChoices: ["<= 4 cm (1 pt)", "> 4 e < 7 cm (2 pt)", ">= 7 cm (3 pt)"] },
    { key: "renal_e_exophytic", label: "E — Componente esofitica/endofitica", quickChoices: [">= 50% esofitica (1 pt)", "< 50% esofitica (2 pt)", "Completamente endofitica (3 pt)"] },
    { key: "renal_n_nearness", label: "N — Distanza dal sistema collettore/seno", quickChoices: [">= 7 mm (1 pt)", "> 4 e < 7 mm (2 pt)", "<= 4 mm (3 pt)"] },
    { key: "renal_a_anterior", label: "A — Faccia (descrittore)", quickChoices: ["a (anteriore)", "p (posteriore)", "x (non determinabile)"] },
    { key: "renal_l_location", label: "L — Posizione rispetto alle linee polari", quickChoices: ["Completamente sopra/sotto linea polare (1 pt)", "Attraversa la linea polare (2 pt)", "> 50% oltre la linea polare / tra le due linee (3 pt)"] },
    { key: "renal_h_hilar", label: "Suffisso h (contatto vasi ilari)", quickChoices: ["No", "Sì ('h' — a contatto con l'ilo renale)"] }
  ],
  promptRules: [
    "Non inserire markdown, grassetti o tabelle nel testo finale (plain text pulito per il RIS).",
    "Applica rigorosamente i criteri quantitativi Bosniak v2019 per le masse cistiche:",
    "1. Bosniak I: parete sottile <= 2 mm, 0 setti, contenuto liquido semplice, nessun enhancement.",
    "2. Bosniak II: 1–3 setti sottili <= 2 mm con o senza enhancement, oppure cisti omogenea iperdensa >= 70 UH (TC) o marcatamente iperintensa in T1/T2 senza enhancement (RMN).",
    "3. Bosniak IIF: parete o setti minimamente ispessiti (3 mm) con enhancement, oppure >= 4 setti sottili (<= 2 mm) con enhancement.",
    "4. Bosniak III: parete o setti ispessiti >= 4 mm con enhancement, oppure convessità ottusa <= 3 mm con enhancement.",
    "5. Bosniak IV: uno o più noduli con enhancement >= 4 mm oppure convessità con margini acuti di qualsiasi dimensione.",
    "6. Per le masse cistiche, se mancano spessore parete/setti, numero setti o valutazione post-contrastografica (noduli), imposta scoreCalculable = false.",
    "Per le masse renali solide oppure cistiche di grado >= Bosniak III/IV (o quando richiesto per planning chirurgico/ablativo), calcola e riporta esplicitamente il R.E.N.A.L. Nephrometry Score:",
    "7. R (Radius / diametro massimo): <= 4 cm = 1 pt; > 4 cm e < 7 cm = 2 pt; >= 7 cm = 3 pt.",
    "8. E (Exophytic/Endophytic): >= 50% esofitica = 1 pt; < 50% esofitica = 2 pt; interamente endofitica = 3 pt.",
    "9. N (Nearness al sistema collettore o al seno renale): >= 7 mm = 1 pt; > 4 mm e < 7 mm = 2 pt; <= 4 mm = 3 pt.",
    "10. A (Anterior/Posterior): descrittore senza punti ('a' anteriore, 'p' posteriore, 'x' indeterminato).",
    "11. L (Location rispetto alle linee polari): interamente sopra/sotto le linee polari = 1 pt; lesione che attraversa una linea polare = 2 pt; > 50% oltre la linea polare, attraverso la linea assiale mediana o interamente tra le due linee polari = 3 pt.",
    "12. Suffisso 'h' (hilar): aggiungere 'h' se la massa è in contatto diretto con i vasi dell'ilo renale (arteria o vena renale principale).",
    "13. Somma e classe di complessità (R+E+N+L): 4–6 = bassa complessità; 7–9 = moderata complessità; 10–12 = alta complessità (es. formato finale: R.E.N.A.L. score 1+2+3+p+2 = 8p, moderata complessità).",
    "14. Per le masse renali solide/chirurgiche, se mancano diametro massimo, rapporto esofitico/endofitico, distanza dal seno/sistema collettore o posizione rispetto alle linee polari, segnala i dati mancanti per completare il R.E.N.A.L. score."
  ]
};
