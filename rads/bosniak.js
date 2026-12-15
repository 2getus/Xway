window.XWAY_RADS_MODULES = window.XWAY_RADS_MODULES || {};
window.XWAY_RADS_MODULES.bosniak = {
  id: "bosniak",
  version: "Bosniak Classification v2019",
  organLabel: "Rene — Masse Cistiche (TC / RMN)",
  isRads: true,
  defaultReportTemplate: {
    tecnica:
      "Esame diagnostico dei reni eseguito prima e dopo somministrazione e.v. di mezzo di contrasto in fase corticomidollare, nefrografica ed escretoria.",
    reperti:
      "Rene destro: [morfologia, dimensioni e spessore corticale; descrizione eventuali formazioni cistiche con sede polare/mesorenale, diametro maggiore in mm, spessore di parete e setti in mm, numero dei setti, presenza/assenza di enhancement e noduli murali].\nRene sinistro: [regolare / descrizione reperti].\nVie escretrici e peduncoli vascolari: [non idronefrosi; vene renali pervie].\nSurreni e linfonodi retroperitoneali: [nei limiti].",
    conclusioni:
      "Massa cistica renale classificabile secondo Bosniak v2019 come: [Proposta Bosniak]."
  },
  requiredParameters: [
    { key: "parete_setti_mm", label: "Spessore parete/setti", quickChoices: ["Sottili <= 2 mm", "Minimamente ispessiti 3 mm", "Ispessiti >= 4 mm"] },
    { key: "numero_setti", label: "Numero setti", quickChoices: ["0 setti", "1–3 setti", ">= 4 setti"] },
    { key: "nodulo_murale", label: "Nodulo murale con enhancement", quickChoices: ["Assente", "Convessità ottusa <= 3 mm", "Nodulo >= 4 mm o margini acuti"] },
    { key: "mdc_eseguito", label: "Studio con MdC", quickChoices: ["Con MdC completo", "Senza MdC (non classificabile completamente)"] }
  ],
  promptRules: [
    "Applica rigorosamente i criteri quantitativi Bosniak v2019:",
    "1. Bosniak I: parete sottile <= 2 mm, 0 setti, contenuto liquido semplice, nessun enhancement.",
    "2. Bosniak II: 1–3 setti sottili <= 2 mm con o senza enhancement, oppure cisti omogenea iperdensa >= 70 UH (TC) o marcatamente iperintensa in T1/T2 senza enhancement (RMN).",
    "3. Bosniak IIF: parete o setti minimamente ispessiti (3 mm) con enhancement, oppure >= 4 setti sottili (<= 2 mm) con enhancement.",
    "4. Bosniak III: parete o setti ispessiti >= 4 mm con enhancement, oppure convessità ottusa <= 3 mm con enhancement.",
    "5. Bosniak IV: uno o più noduli con enhancement >= 4 mm oppure convessità con margini acuti di qualsiasi dimensione.",
    "6. Se mancano spessore parete/setti, numero setti o valutazione post-contrastografica (noduli), imposta scoreCalculable = false."
  ]
};
