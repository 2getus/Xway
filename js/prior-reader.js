window.XWAY_PRIOR_READER = (function () {
  var PDF_WORKER_CDN =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

  async function extractFromPdf(file) {
    if (!window.pdfjsLib) {
      throw new Error(
        "Libreria PDF.js non caricata. Ricarica la pagina o usa 'Incolla testo'."
      );
    }

    if (window.pdfjsLib.GlobalWorkerOptions) {
      var currentSrc = window.pdfjsLib.GlobalWorkerOptions.workerSrc || "";
      if (!currentSrc || currentSrc.indexOf("http") !== 0) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDF_WORKER_CDN;
      }
    }

    var arrayBuffer = await file.arrayBuffer();
    var pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    var pagesText = [];

    for (var pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      var page = await pdf.getPage(pageNum);
      var content = await page.getTextContent();
      var strings = (content.items || []).map(function (item) {
        return item && item.str ? item.str : "";
      });
      pagesText.push(strings.join(" "));
    }

    return pagesText.join("\n\n").trim();
  }

  async function extractFromDocx(file) {
    if (!window.mammoth || typeof window.mammoth.extractRawText !== "function") {
      throw new Error(
        "Libreria lettura DOCX non caricata. Converti in PDF oppure usa 'Incolla testo'."
      );
    }
    var arrayBuffer = await file.arrayBuffer();
    var result = await window.mammoth.extractRawText({ arrayBuffer: arrayBuffer });
    return String((result && result.value) || "").trim();
  }

  async function readAndAnonymizeFile(file) {
    if (!file) throw new Error("Nessun file selezionato.");
    var name = String(file.name || "").toLowerCase();
    var rawText = "";

    if (name.endsWith(".pdf") || file.type === "application/pdf") {
      rawText = await extractFromPdf(file);
    } else if (
      name.endsWith(".docx") ||
      file.type ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      rawText = await extractFromDocx(file);
    } else if (name.endsWith(".txt") || file.type.indexOf("text/") === 0) {
      rawText = await file.text();
    } else {
      throw new Error(
        "Formato non supportato. Usa .pdf, .docx, .txt oppure incolla il testo."
      );
    }

    if (!rawText) {
      throw new Error(
        "Il documento sembra vuoto o è una scansione immagine priva di testo selezionabile."
      );
    }

    var anonymized = window.XWAY_PRIVACY
      ? window.XWAY_PRIVACY.anonymizeClinicalText(rawText, {
          preserveExamDate: true
        })
      : { cleanText: rawText, examDate: "", redactionsCount: 0, flaggedNames: [] };

    // rawText resta solo in RAM locale per la verifica paziente e non viene mai inviato a Gemini
    return Object.assign(
      { fileName: file.name, rawText: rawText },
      anonymized
    );
  }

  return {
    readAndAnonymizeFile: readAndAnonymizeFile
  };
})();
