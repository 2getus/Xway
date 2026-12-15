window.XWAY_PRIOR_READER = (function () {
  const CFG = window.XWAY_CONFIG || {};

  async function extractFromPdf(file) {
    if (!window.pdfjsLib) {
      throw new Error("Libreria locale /lib/pdf.min.js non caricata. Incolla il testo del precedente nell'area dedicata.");
    }
    if (window.pdfjsLib.GlobalWorkerOptions) {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = CFG.pdfWorkerPath || "/lib/pdf.worker.min.js";
    }

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const pagesText = [];

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const content = await page.getTextContent();
      const strings = (content.items || []).map(function (item) {
        return item && item.str ? item.str : "";
      });
      pagesText.push(strings.join(" "));
    }

    return pagesText.join("\n\n").trim();
  }

  async function extractFromDocx(file) {
    if (!window.mammoth || typeof window.mammoth.extractRawText !== "function") {
      throw new Error("Libreria locale /lib/mammoth.browser.min.js non caricata. Incolla il testo del precedente nell'area dedicata.");
    }
    const arrayBuffer = await file.arrayBuffer();
    const result = await window.mammoth.extractRawText({ arrayBuffer: arrayBuffer });
    return String((result && result.value) || "").trim();
  }

  async function readAndAnonymizeFile(file) {
    if (!file) throw new Error("Nessun file selezionato.");
    const name = String(file.name || "").toLowerCase();
    let rawText = "";

    if (name.endsWith(".pdf") || file.type === "application/pdf") {
      rawText = await extractFromPdf(file);
    } else if (name.endsWith(".docx") || file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
      rawText = await extractFromDocx(file);
    } else if (name.endsWith(".txt") || file.type.indexOf("text/") === 0) {
      rawText = await file.text();
    } else {
      throw new Error("Formato non supportato. Usa .pdf, .docx, .txt oppure incolla il testo.");
    }

    if (!rawText) {
      throw new Error("Il documento sembra vuoto o è una scansione immagine priva di testo selezionabile.");
    }

    const anonymized = window.XWAY_PRIVACY
      ? window.XWAY_PRIVACY.anonymizeClinicalText(rawText, { preserveExamDate: true })
      : { cleanText: rawText, examDate: "", redactionsCount: 0, flaggedNames: [] };

    return Object.assign({ fileName: file.name }, anonymized);
  }

  return {
    readAndAnonymizeFile: readAndAnonymizeFile
  };
})();
