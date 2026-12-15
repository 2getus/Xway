window.XWAY_PRIVACY = (function () {
  const ITALIAN_CF_REGEX = /\b[A-Z]{6}[0-9LMNPQRSTUV]{2}[ABCDEHLMPRST][0-9LMNPQRSTUV]{2}[A-Z][0-9LMNPQRSTUV]{3}[A-Z]\b/gi;

  const LABELED_PII_REGEX =
    /((?:paziente|assistito|sig\.?(?:ra)?|cognome|nome|nato\s+a|nata\s+a|nato\s+il|nata\s+il|data\s+di\s+nascita|d\.?n\.?|c\.?f\.?|codice\s+fiscale|nosografico|episodio|accettazione|id\s+paziente|tessera\s+sanitaria)\s*[:\-]\s*)([^\n,;]+)/gi;

  const BIRTH_DATE_REGEX =
    /\b(nat[oa]\s+(?:il\s+)?|data\s+di\s+nascita\s*[:\-]?\s*)(\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4})\b/gi;

  const EXAM_DATE_CONTEXT_REGEX =
    /(?:precedente|controllo|esame|referto|rm|rmn|tc|tac|etg|eco|ecografia|rx|del|in\s+data)\s*(?:del\s+|in\s+data\s+)?(\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4})/i;

  function extractExamDate(rawText) {
    const text = String(rawText || "");
    const ctxMatch = text.match(EXAM_DATE_CONTEXT_REGEX);
    if (ctxMatch && ctxMatch[1]) {
      return ctxMatch[1];
    }
    const allDates = text.match(/\b\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4}\b/g) || [];
    for (let i = 0; i < allDates.length; i++) {
      const d = allDates[i];
      const yearPart = d.split(/[\/\-\.]/).pop();
      const fullYear = yearPart && yearPart.length === 2 ? Number("20" + yearPart) : Number(yearPart);
      if (fullYear >= 2010 && fullYear <= 2035) {
        return d;
      }
    }
    return "";
  }

  function anonymizeClinicalText(rawText, options) {
    const opts = options || {};
    let text = String(rawText || "").replace(/\r\n/g, "\n").trim();
    if (!text) {
      return { cleanText: "", examDate: "", redactionsCount: 0, flaggedNames: [] };
    }

    let redactions = 0;
    const flagged = [];
    const examDate = opts.preserveExamDate !== false ? extractExamDate(text) : "";

    text = text.replace(ITALIAN_CF_REGEX, function () {
      redactions++;
      flagged.push("Codice Fiscale");
      return "[CF_OSCURATO]";
    });

    text = text.replace(BIRTH_DATE_REGEX, function (_, prefix) {
      redactions++;
      flagged.push("Data di nascita");
      return prefix + "[DATA_NASCITA_OSCURATA]";
    });

    text = text.replace(LABELED_PII_REGEX, function (_, label) {
      redactions++;
      flagged.push(label.trim().replace(/[:\-]+$/, ""));
      return label + "[DATO_OSCURATO]";
    });

    const lines = text.split("\n");
    const filteredLines = lines.map(function (line, idx) {
      if (idx < 6 && /^\s*(?:paziente|assistito|utente|sig\.|sig\.ra)\b/i.test(line)) {
        redactions++;
        return "[INTESTAZIONE_PAZIENTE_RIMOSSA]";
      }
      return line;
    });

    text = filteredLines.join("\n").replace(/\n{3,}/g, "\n\n").trim();

    return {
      cleanText: text,
      examDate: examDate,
      redactionsCount: redactions,
      flaggedNames: Array.from(new Set(flagged))
    };
  }

  function detectPotentialPii(text) {
    const res = anonymizeClinicalText(text, { preserveExamDate: true });
    return {
      hasPii: res.redactionsCount > 0,
      count: res.redactionsCount,
      labels: res.flaggedNames
    };
  }

  return {
    extractExamDate: extractExamDate,
    anonymizeClinicalText: anonymizeClinicalText,
    detectPotentialPii: detectPotentialPii
  };
})();
