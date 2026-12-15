window.XWAY_RADS_MODULES = window.XWAY_RADS_MODULES || {};
window.XWAY_RADS_MODULES.crads = {
  id: "crads",
  version: "ACR C-RADS",
  organLabel: "Colon (Colon-TC)",
  isRads: true,
  defaultReportTemplate: {
    tecnica:
      "Colon-TC eseguita previa preparazione intestinale e distensione gassosa del lume colico con scansioni in decubito supino e prono.",
    reperti:
      "Qualità della distensione e pulizia colica: [adeguata in tutti i segmenti colici].\nReperti intraluminali (Cieco, Colon ascendente, Trasverso, Discendente, Sigma, Retto): [descrizione eventuali lesioni polipoidi sessili/peduncolate o ispessimenti stenosanti con segmento, diametro massimo in mm e morfologia].\nReperti extracolici (E): [valutazione parenchimi addominali, basi polmonari, vasi e strutture ossee incluse].",
    conclusioni:
      "Classificazione Colon-TC secondo ACR C-RADS: [Proposta C-RADS (C + E)]."
  },
  requiredParameters: [
    { key: "qualita_esame", label: "Qualità distensione/pulizia", quickChoices: ["Adeguata", "Inadeguata (C0)"] },
    { key: "lesione_colica", label: "Reperto intraluminale maggiore", quickChoices: ["Nessun polipo >= 6 mm (C1)", "Polipo 6–9 mm (< 3 polipi) (C2)", "Polipo >= 10 mm o >= 3 polipi 6–9 mm (C3)", "Massa stenosante/infiltrante (C4)"] },
    { key: "extracolici", label: "Reperti extracolici (E)", quickChoices: ["E1/E2 (Normali / Benigni)", "E3 (Indeterminati)", "E4 (Clinicamente rilevanti)"] }
  ],
  promptRules: [
    "Applica le categorie ufficiali ACR C-RADS:",
    "1. C0 (Studio inadeguato), C1 (Colon normale o polipi <= 5 mm), C2 (Polipo indeterminato 6–9 mm, < 3 lesioni), C3 (Polipo >= 10 mm oppure >= 3 polipi di 6–9 mm -> indicazione a polipectomia endoscopica), C4 (Massa colica probabilmente maligna).",
    "2. Associa la categoria extracolica E0–E4.",
    "3. Se viene segnalato un polipo senza indicarne la dimensione in mm (6–9 mm vs >= 10 mm), imposta scoreCalculable = false."
  ]
};
