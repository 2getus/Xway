window.XWAY_RADS_MODULES = window.XWAY_RADS_MODULES || {};
window.XWAY_RADS_MODULES.tirads = {
  id: "tirads",
  version: "ACR TI-RADS 2017",
  organLabel: "Tiroide (Ecografia)",
  isRads: true,
  defaultReportTemplate: {
    tecnica:
      "Esame ecografico della regione cervicale anteriore eseguito con sonda lineare ad alta frequenza.",
    reperti:
      "Tiroide in sede anatomica, di dimensioni [regolari / aumentate] ed ecostruttura parenchimale [omogenea / finemente disomogenea].\nLobo destro: [descrizione noduli con sede, dimensioni sui 3 assi in mm, composizione, ecogenicità, forma, margini e foci ecogeni].\nLobo sinistro: [descrizione noduli o regolare ecostruttura].\nIstmo: [spessore regolare, esente da lesioni focali].\nStazioni linfonodali laterocervicali e ricorrenziali: [assenza di linfoadenopatie con caratteristiche sospette].",
    conclusioni:
      "Classificazione nodulare secondo ACR TI-RADS 2017: [Proposta TR + indicazione FNA/Follow-up]."
  },
  requiredParameters: [
    { key: "composizione", label: "Composizione (0–2 pt)", quickChoices: ["Cistica/Spongiforme (0 pt)", "Mista cistico-solida (1 pt)", "Solida (2 pt)"] },
    { key: "ecogenicita", label: "Ecogenicità (0–3 pt)", quickChoices: ["Anecoica (0 pt)", "Iperecogena/Isoecogena (1 pt)", "Ipoecogena (2 pt)", "Marcamente ipoecogena (3 pt)"] },
    { key: "forma", label: "Forma (0 / 3 pt)", quickChoices: ["Più larga che alta (0 pt)", "Più alta che larga / taller-than-wide (3 pt)"] },
    { key: "margini", label: "Margini (0–3 pt)", quickChoices: ["Regolari/Netti (0 pt)", "Lobulati/Irregolari (2 pt)", "Estensione extratiroidea (3 pt)"] },
    { key: "foci_ecogeni", label: "Foci ecogeni (0–3 pt)", quickChoices: ["Assenti / Artefatti coda di cometa (0 pt)", "Macrocalcificazioni (1 pt)", "Calcificazioni periferiche (2 pt)", "Foci ecogeni puntiformi (3 pt)"] },
    { key: "dimensioni_mm", label: "Diametro maggiore (mm)", quickChoices: ["8 mm", "14 mm", "22 mm", "28 mm"] }
  ],
  promptRules: [
    "Applica il sistema a punti ufficiale ACR TI-RADS 2017:",
    "1. Somma i punti delle 5 categorie: 0 pt -> TR1; 2 pt -> TR2; 3 pt -> TR3; 4–6 pt -> TR4; >= 7 pt -> TR5.",
    "2. Applica le soglie dimensionali ufficiali per l'indicazione: TR3 (FNA >= 25 mm, follow-up >= 15 mm); TR4 (FNA >= 15 mm, follow-up >= 10 mm); TR5 (FNA >= 10 mm, follow-up >= 5 mm).",
    "3. Se viene descritto un nodulo ma mancano uno o più descrittori delle 5 categorie oppure il diametro massimo in mm, non sommare punti arbitrari: imposta scoreCalculable = false."
  ]
};
