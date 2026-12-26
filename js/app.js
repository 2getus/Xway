(function () {
  window.__xwayAppBooted = true;
  window.XWAY_APP_VERSION = "1.0.9";

  var NL = String.fromCharCode(10);
  var CR = String.fromCharCode(13);
  var THEME_STORAGE_KEY = "xway_theme_v1";

  var FALLBACK_CATALOG = {
    RMN: [
      { id: "prostata", label: "Prostata", badge: "PI-RADS v2.1", hasContrast: true },
      { id: "fegato_rm", label: "Fegato", badge: "LI-RADS", hasContrast: true },
      { id: "mammella_rm", label: "Mammella", badge: "BI-RADS", hasContrast: true },
      { id: "rene_rm", label: "Rene", badge: "Bosniak 2019", hasContrast: true },
      { id: "ovaio_rm", label: "Pelvi / Ovaio", badge: "O-RADS", hasContrast: true },
      { id: "generale_rm", label: "Generale", badge: "Standard", hasContrast: true }
    ],
    TC: [
      { id: "fegato", label: "Fegato", badge: "LI-RADS", hasContrast: true },
      { id: "rene", label: "Rene", badge: "Bosniak 2019", hasContrast: true },
      { id: "polmone", label: "Polmone", badge: "Lung-RADS", hasContrast: true },
      { id: "colon", label: "Colon", badge: "C-RADS", hasContrast: true },
      { id: "generale_tc", label: "Generale", badge: "Standard", hasContrast: true }
    ],
    ETG: [
      { id: "tiroide", label: "Tiroide", badge: "TI-RADS", hasContrast: false },
      { id: "mammella_us", label: "Mammella", badge: "BI-RADS US", hasContrast: false },
      { id: "ovaio_us", label: "Ovaio / Annessi", badge: "O-RADS US", hasContrast: false },
      { id: "addome_us", label: "Addome / Generale", badge: "Standard", hasContrast: false }
    ],
    RX: [
      { id: "torace_rx", label: "Torace", badge: "Standard", hasContrast: false },
      { id: "osteo_rx", label: "Osteoarticolare", badge: "Standard", hasContrast: false },
      { id: "addome_rx", label: "Addome", badge: "Standard", hasContrast: false }
    ]
  };

  /* =========================================================
     ICONE SVG MINIMALISTE PER LA DISTRICT BAR (OPZIONE B)
     ========================================================= */
  function svgWrap(paths) {
    return (
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ' +
      'style="flex-shrink:0;opacity:0.9;" aria-hidden="true">' +
      paths +
      "</svg>"
    );
  }

  var DISTRICT_ICONS = {
    msk: svgWrap(
      '<path d="M17 5.5a2.5 2.5 0 0 1 1.5 4.5l-8.5 8.5a2.5 2.5 0 1 1-3.5-3.5l8.5-8.5A2.5 2.5 0 0 1 17 5.5z"/>' +
      '<circle cx="7.5" cy="18.5" r="1.6"/>' +
      '<circle cx="18.5" cy="7.5" r="1.6"/>'
    ),
    male: svgWrap(
      '<circle cx="10" cy="14" r="5"/>' +
      '<path d="M13.5 10.5L19 5"/>' +
      '<path d="M15 5h4v4"/>'
    ),
    female: svgWrap(
      '<circle cx="12" cy="9" r="5"/>' +
      '<path d="M12 14v7M9 18h6"/>'
    ),
    lung: svgWrap(
      '<path d="M12 4v8"/>' +
      '<path d="M12 8c-2 0-4.5 1-6 4.5C5 15 4.5 18 6.5 19.5 8 20.5 10 19.5 10 17v-5"/>' +
      '<path d="M12 8c2 0 4.5 1 6 4.5C19 15 19.5 18 17.5 19.5 16 20.5 14 19.5 14 17v-5"/>'
    ),
    liver: svgWrap(
      '<path d="M4 13.5C4 8.8 8.2 6 13.5 6H19c1.2 0 2 1 1.8 2.2-.5 3.4-2.8 6.8-7.3 8.8-2.8 1.2-5.3 1-7.2 0C4.8 16.2 4 15 4 13.5z"/>' +
      '<path d="M11 6.5c.2 2.5.8 5 2 7"/>'
    ),
    kidney: svgWrap(
      '<path d="M15.5 4.5c-3.8-1-7.5 1.8-8.2 6.2-.5 3.4.8 7 3.8 8.3 2.5 1.1 5.2.3 6.2-1.8.8-1.7.3-3.5-1.2-4.2-1.1-.5-1.6-1.5-1.2-2.6.5-1.4 1.8-1.9 2.4-3.1.6-1.2.1-2.3-1.8-2.8z"/>'
    ),
    neuro: svgWrap(
      '<path d="M9.5 4a3.5 3.5 0 0 0-3.4 4.2A3.5 3.5 0 0 0 5 14a3.5 3.5 0 0 0 3 3.4V20h2"/>' +
      '<path d="M14.5 4a3.5 3.5 0 0 1 3.4 4.2A3.5 3.5 0 0 1 19 14a3.5 3.5 0 0 1-3 3.4V20h-2"/>' +
      '<path d="M12 4v16"/>'
    ),
    vascular: svgWrap(
      '<path d="M12 3v7"/>' +
      '<path d="M12 10l-5 11"/>' +
      '<path d="M12 10l5 11"/>'
    ),
    scan: svgWrap(
      '<rect x="4" y="4" width="16" height="16" rx="3"/>' +
      '<path d="M4 12h16M12 4v16"/>'
    )
  };

  function isMskDistrict(dist) {
    var id = String((dist && dist.id) || "").toLowerCase();
    var cat = String((dist && dist.category) || "").toUpperCase();
    return (
      cat === "MSK" ||
      /bacino|colonna|ortoped|osteo|spalla|ginocchio|caviglia|gomito|piede|polso|mano/.test(id)
    );
  }

  function isMaleDistrict(dist) {
    var id = String((dist && dist.id) || "").toLowerCase();
    var lbl = String((dist && dist.label) || "").toLowerCase();
    return /prostat|pirads|testicol|scrot|vescica_prostat/.test(id + " " + lbl);
  }

  function isFemaleDistrict(dist) {
    var id = String((dist && dist.id) || "").toLowerCase();
    var lbl = String((dist && dist.label) || "").toLowerCase();
    return /mammell|birads|ovaio|pelvi_femminile|orads|endometr|utero|annessi/.test(id + " " + lbl);
  }

  function getDistrictIconSvg(dist) {
    var id = String((dist && dist.id) || "").toLowerCase();
    if (isMskDistrict(dist)) return DISTRICT_ICONS.msk;
    if (isMaleDistrict(dist)) return DISTRICT_ICONS.male;
    if (isFemaleDistrict(dist)) return DISTRICT_ICONS.female;
    if (/torace|polmone|tep|lungrad/.test(id)) return DISTRICT_ICONS.lung;
    if (/fegato|colangio|ceus|hcc|shearwave|lirads/.test(id)) return DISTRICT_ICONS.liver;
    if (/rene|uro|vescica|colica|bosniak|cistouretro/.test(id)) return DISTRICT_ICONS.kidney;
    if (/encefalo|orecchio|facciale|neuro/.test(id)) return DISTRICT_ICONS.neuro;
    if (/angio|aorta|vasc/.test(id)) return DISTRICT_ICONS.vascular;
    return DISTRICT_ICONS.scan;
  }

  var state = {
    user: null,
    theme: "blackboard",
    selection: null,
    districtFilter: "ALL",
    priorText: "",
    priorDate: "",
    priorRedactionsCount: 0,
    priorFileName: "",
    priorFileSize: "",
    priorLoadError: "",
    priorIsLoading: false,
    priorIsAnalyzing: false,
    priorAnalyzed: false,
    priorRawForMatch: "",
    targets: [],
    supplementalChoices: {},
    radsState: null,
    isGenerating: false,
    contrastOpen: false
  };

  var els = {
    loginOverlay: document.getElementById("loginOverlay"),
    loginForm: document.getElementById("loginForm"),
    loginEmail: document.getElementById("loginEmail"),
    loginPassword: document.getElementById("loginPassword"),
    loginError: document.getElementById("loginError"),
    backToUpointBtn: document.getElementById("backToUpointBtn"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    modalityButtons: document.querySelectorAll("[data-modality]"),
    districtBar: document.getElementById("districtBar"),
    activeProtocolBadge: document.getElementById("activeProtocolBadge"),
    mdcToggleBtn: document.getElementById("mdcToggleBtn"),
    mdcDrawer: document.getElementById("mdcDrawer"),
    mdcCloseBtn: document.getElementById("mdcCloseBtn"),
    mdcWeight: document.getElementById("mdcWeight"),
    mdcCreatinine: document.getElementById("mdcCreatinine"),
    mdcAge: document.getElementById("mdcAge"),
    mdcSex: document.getElementById("mdcSex"),
    mdcDirectEgfr: document.getElementById("mdcDirectEgfr"),
    mdcRenalBadge: document.getElementById("mdcRenalBadge"),
    mdcRenalNote: document.getElementById("mdcRenalNote"),
    mdcVolumeOut: document.getElementById("mdcVolumeOut"),
    mdcFlowOut: document.getElementById("mdcFlowOut"),
    mdcPhasesOut: document.getElementById("mdcPhasesOut"),
    mdcInsertBtn: document.getElementById("mdcInsertBtn"),
    patientLastName: document.getElementById("patientLastName"),
    patientFirstName: document.getElementById("patientFirstName"),
    patientDob: document.getElementById("patientDob"),
    micBtn: document.getElementById("micBtn"),
    dictationInput: document.getElementById("dictationInput"),
    piiWarningBanner: document.getElementById("piiWarningBanner"),
    piiWarningText: document.getElementById("piiWarningText"),
    dictationStatus: document.getElementById("dictationStatus"),
    structureBtn: document.getElementById("structureBtn"),
    clearAllBtn: document.getElementById("clearAllBtn"),
    priorDropZone: document.getElementById("priorDropZone"),
    priorFileInput: document.getElementById("priorFileInput"),
    priorLoadedCard: document.getElementById("priorLoadedCard"),
    priorFileName: document.getElementById("priorFileName"),
    priorMatchBadge: document.getElementById("priorMatchBadge"),
    priorAnalyzeBtn: document.getElementById("priorAnalyzeBtn"),
    priorRemoveBtn: document.getElementById("priorRemoveBtn"),
    priorPasteToggleBtn: document.getElementById("priorPasteToggleBtn"),
    priorPasteAreaWrap: document.getElementById("priorPasteAreaWrap"),
    priorPasteInput: document.getElementById("priorPasteInput"),
    priorAnalyzePasteBtn: document.getElementById("priorAnalyzePasteBtn"),
    priorInfoBadge: document.getElementById("priorInfoBadge"),
    targetsCard: document.getElementById("targetsCard"),
    targetsList: document.getElementById("targetsList"),
    radsCard: document.getElementById("radsCard"),
    radsVersionLabel: document.getElementById("radsVersionLabel"),
    radsScoreBox: document.getElementById("radsScoreBox"),
    radsBreakdownList: document.getElementById("radsBreakdownList"),
    radsMissingChips: document.getElementById("radsMissingChips"),
    reportTecnica: document.getElementById("reportTecnica"),
    reportReperti: document.getElementById("reportReperti"),
    reportConclusioni: document.getElementById("reportConclusioni"),
    sectionCopyButtons: document.querySelectorAll(".section-copy-btn"),
    copyRisBtn: document.getElementById("copyRisBtn"),
    copyBlockHint: document.getElementById("copyBlockHint"),
    copyFlashToast: document.getElementById("copyFlashToast"),
    globalDropOverlay: document.getElementById("globalDropOverlay")
  };

  function safeFocusInput() {
    if (window.XWAY_DICTATION && typeof window.XWAY_DICTATION.focusInputBox === "function") {
      window.XWAY_DICTATION.focusInputBox();
    } else if (els.dictationInput) {
      els.dictationInput.focus();
    }
  }

  var SUN_SVG =
    '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
    '<circle cx="12" cy="12" r="5"/>' +
    '<line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>' +
    '<line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>' +
    '<line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>' +
    '<line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>' +
    "</svg>";

  var MOON_SVG =
    '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>' +
    "</svg>";

  function applyTheme(nextTheme) {
    var validTheme = nextTheme === "day" ? "day" : "blackboard";
    state.theme = validTheme;
    document.body.setAttribute("data-theme", validTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, validTheme);
    } catch (e) {}

    if (els.themeToggleBtn) {
      els.themeToggleBtn.innerHTML = validTheme === "day" ? MOON_SVG : SUN_SVG;
      els.themeToggleBtn.title =
        validTheme === "day"
          ? "Passa a tema Lavagna (scuro)"
          : "Passa a tema Giorno (chiaro)";
    }
  }

  function initTheme() {
    var initial = "blackboard";
    try {
      var p = new URLSearchParams(window.location.search);
      var urlTheme = p.get("u_theme");
      var saved = localStorage.getItem(THEME_STORAGE_KEY) || localStorage.getItem("upoint_theme");
      if (urlTheme === "day" || urlTheme === "blackboard") {
        initial = urlTheme;
      } else if (saved === "day" || saved === "blackboard") {
        initial = saved;
      }
    } catch (e) {}
    applyTheme(initial);
  }

  if (els.themeToggleBtn) {
    els.themeToggleBtn.addEventListener("click", function () {
      applyTheme(state.theme === "day" ? "blackboard" : "day");
      safeFocusInput();
    });
  }

  /* =========================================================
   * VERIFICA PAZIENTE 100% LOCALE + ALLEGATO STILE EMAIL
   * ========================================================= */
  function formatFileSize(bytes) {
    var b = Number(bytes || 0);
    if (!b) return "";
    if (b < 1024) return b + " B";
    if (b < 1024 * 1024) return Math.round(b / 1024) + " KB";
    return (b / (1024 * 1024)).toFixed(1) + " MB";
  }

  function normalizeForMatch(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function extractDateVariants(dobStr) {
    var clean = String(dobStr || "").trim();
    var m = clean.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})$/);
    if (!m) return clean ? [clean.toLowerCase()] : [];
    var d = m[1].padStart(2, "0");
    var mo = m[2].padStart(2, "0");
    var y = m[3].length === 2 ? "19" + m[3] : m[3];
    var dNoZero = String(Number(d));
    var moNoZero = String(Number(mo));
    return [
      d + "/" + mo + "/" + y,
      d + "-" + mo + "-" + y,
      d + "." + mo + "." + y,
      dNoZero + "/" + moNoZero + "/" + y,
      y + "-" + mo + "-" + d
    ];
  }

  function extractLocalRawTextFromFile(file) {
    return new Promise(function (resolve) {
      if (!file) return resolve("");
      var name = String(file.name || "").toLowerCase();
      if (name.endsWith(".txt") || file.type === "text/plain") {
        var r = new FileReader();
        r.onload = function () { resolve(String(r.result || "")); };
        r.onerror = function () { resolve(""); };
        r.readAsText(file, "UTF-8");
      } else {
        var rBin = new FileReader();
        rBin.onload = function () {
          try {
            var bytes = new Uint8Array(rBin.result);
            var decoded = new TextDecoder("latin1").decode(bytes);
            resolve(decoded);
          } catch (e) {
            resolve("");
          }
        };
        rBin.onerror = function () { resolve(""); };
        rBin.readAsArrayBuffer(file);
      }
    });
  }

  function updatePatientMatchUI() {
    if (!els.priorLoadedCard || !els.priorMatchBadge) return;
    if (!state.priorFileName) {
      els.priorLoadedCard.style.display = "none";
      if (els.priorAnalyzeBtn) els.priorAnalyzeBtn.style.display = "none";
      return;
    }

    els.priorLoadedCard.style.display = "block";
    if (els.priorFileName) {
      var label = state.priorFileName + (state.priorFileSize ? " (" + state.priorFileSize + ")" : "");
      els.priorFileName.textContent = label;
    }

    if (els.priorAnalyzeBtn) {
      var canAnalyze = !state.priorIsLoading && !state.priorLoadError && Boolean(state.priorText);
      els.priorAnalyzeBtn.style.display = canAnalyze ? "block" : "none";
      els.priorAnalyzeBtn.disabled = state.priorIsAnalyzing;
      els.priorAnalyzeBtn.textContent = state.priorIsAnalyzing
        ? "⏳ Analisi documentazione in corso..."
        : state.priorAnalyzed
        ? "🔄 Riesegui analisi documentazione"
        : "🔍 Analizza documentazione";
    }

    if (state.priorIsLoading) {
      els.priorMatchBadge.style.background = "rgba(59, 130, 246, 0.14)";
      els.priorMatchBadge.style.border = "1px solid rgba(59, 130, 246, 0.45)";
      els.priorMatchBadge.style.color = "#60a5fa";
      els.priorMatchBadge.textContent = "⏳ Allegato ricevuto — lettura e anonimizzazione locale in corso...";
      return;
    }

    if (state.priorLoadError) {
      els.priorMatchBadge.style.background = "rgba(239, 68, 68, 0.16)";
      els.priorMatchBadge.style.border = "1px solid rgba(239, 68, 68, 0.55)";
      els.priorMatchBadge.style.color = "#f87171";
      els.priorMatchBadge.textContent = "⚠️ Impossibile leggere il testo del file: " + state.priorLoadError + " (usa 'Incolla testo' se è un PDF scansionato).";
      return;
    }

    var last = normalizeForMatch(els.patientLastName && els.patientLastName.value);
    var first = normalizeForMatch(els.patientFirstName && els.patientFirstName.value);
    var dob = String((els.patientDob && els.patientDob.value) || "").trim();

    if (!last && !first && !dob) {
      els.priorMatchBadge.style.background = "rgba(250, 204, 21, 0.14)";
      els.priorMatchBadge.style.border = "1px solid rgba(250, 204, 21, 0.45)";
      els.priorMatchBadge.style.color = "var(--accent-amber)";
      els.priorMatchBadge.textContent =
        "📎 Allegato caricato — inserisci Cognome, Nome o Data di nascita sopra per convalidare il paziente.";
      return;
    }

    var haystack = normalizeForMatch(state.priorRawForMatch + " " + state.priorFileName);
    var checks = [];
    var matchedLabels = [];
    var missingLabels = [];

    if (last) {
      var okLast = haystack.indexOf(last) !== -1;
      checks.push(okLast);
      (okLast ? matchedLabels : missingLabels).push("Cognome");
    }
    if (first) {
      var okFirst = haystack.indexOf(first) !== -1;
      checks.push(okFirst);
      (okFirst ? matchedLabels : missingLabels).push("Nome");
    }
    if (dob) {
      var variants = extractDateVariants(dob);
      var okDob = variants.some(function (v) {
        return haystack.indexOf(normalizeForMatch(v)) !== -1;
      });
      checks.push(okDob);
      (okDob ? matchedLabels : missingLabels).push("Data di nascita");
    }

    var allMatch = checks.length > 0 && checks.every(Boolean);
    var someMatch = checks.some(Boolean);

    if (allMatch) {
      els.priorMatchBadge.style.background = "rgba(34, 197, 94, 0.14)";
      els.priorMatchBadge.style.border = "1px solid rgba(34, 197, 94, 0.45)";
      els.priorMatchBadge.style.color = "#4ade80";
      els.priorMatchBadge.textContent =
        "✅ Convalida paziente OK (" + matchedLabels.join(" + ") + ").";
    } else if (someMatch) {
      els.priorMatchBadge.style.background = "rgba(250, 204, 21, 0.14)";
      els.priorMatchBadge.style.border = "1px solid rgba(250, 204, 21, 0.45)";
      els.priorMatchBadge.style.color = "var(--accent-amber)";
      els.priorMatchBadge.textContent =
        "⚠️ Corrispondenza parziale: trovato " +
        matchedLabels.join(", ") +
        " — non trovato: " +
        missingLabels.join(", ") +
        ". Verifica.";
    } else {
      els.priorMatchBadge.style.background = "rgba(239, 68, 68, 0.16)";
      els.priorMatchBadge.style.border = "1px solid rgba(239, 68, 68, 0.55)";
      els.priorMatchBadge.style.color = "#f87171";
      els.priorMatchBadge.textContent =
        "🚨 ATTENZIONE: i dati del paziente non risultano nell'allegato! Controlla o rimuovi il file.";
    }
  }

  [els.patientLastName, els.patientFirstName, els.patientDob].forEach(function (inp) {
    if (!inp) return;
    inp.addEventListener("input", updatePatientMatchUI);
  });

  function clearPriorOnly() {
    state.priorText = "";
    state.priorDate = "";
    state.priorRedactionsCount = 0;
    state.priorFileName = "";
    state.priorFileSize = "";
    state.priorLoadError = "";
    state.priorIsLoading = false;
    state.priorIsAnalyzing = false;
    state.priorAnalyzed = false;
    state.priorRawForMatch = "";
    state.targets = [];
    if (els.priorLoadedCard) els.priorLoadedCard.style.display = "none";
    if (els.priorAnalyzeBtn) els.priorAnalyzeBtn.style.display = "none";
    if (els.priorInfoBadge) {
      els.priorInfoBadge.style.display = "none";
      els.priorInfoBadge.textContent = "";
    }
    renderTargetsChecklist();
    updateCopyButtonLock();
    setStatus("Allegato precedente rimosso.", false);
  }

  if (els.priorRemoveBtn) {
    els.priorRemoveBtn.addEventListener("click", clearPriorOnly);
  }

  /* =========================================================
   * CATALOGO METODICHE & DISTRETTI
   * ========================================================= */
  function safeGetDistricts(modKey) {
    if (window.XWAY_RADS_CATALOG && typeof window.XWAY_RADS_CATALOG.getDistrictsForModality === "function") {
      var list = window.XWAY_RADS_CATALOG.getDistrictsForModality(modKey);
      if (Array.isArray(list) && list.length) return list;
    }
    return FALLBACK_CATALOG[modKey] || FALLBACK_CATALOG.RMN;
  }

  function safeResolveSelection(modKey, districtId) {
    if (window.XWAY_RADS_CATALOG && typeof window.XWAY_RADS_CATALOG.resolveSelection === "function") {
      try {
        var res = window.XWAY_RADS_CATALOG.resolveSelection(modKey, districtId);
        if (res && res.district && res.module) return res;
      } catch (e) {}
    }
    var cleanMod = FALLBACK_CATALOG[modKey] ? modKey : "RMN";
    var list = FALLBACK_CATALOG[cleanMod];
    var dist = list.find(function (d) { return d.id === districtId; }) || list[0];
    var isRads = dist.badge !== "Standard";
    return {
      modality: cleanMod,
      modalityName: cleanMod,
      district: dist,
      module: {
        id: dist.id,
        version: isRads ? "ACR " + dist.badge : "Referto Strutturato " + cleanMod,
        organLabel: dist.label,
        isRads: isRads,
        defaultReportTemplate: {
          tecnica: "Esame " + cleanMod + " (" + dist.label + ") eseguito secondo protocollo diagnostico dedicato.",
          reperti: "Descrizione analitica dei reperti osservati per distretti anatomici.",
          conclusioni: "Sintesi diagnostica conclusiva."
        },
        requiredParameters: [],
        promptRules: []
      }
    };
  }

  function safeResolveInitialFromUrl() {
    if (window.XWAY_RADS_CATALOG && typeof window.XWAY_RADS_CATALOG.resolveFromUrlParams === "function") {
      try {
        var res = window.XWAY_RADS_CATALOG.resolveFromUrlParams(window.location.search);
        if (res && res.district && res.module) return res;
      } catch (e) {}
    }
    var params = new URLSearchParams(window.location.search);
    var mod = String(params.get("mod") || "RMN").toUpperCase();
    var dist = String(params.get("distretto") || "").toLowerCase();
    return safeResolveSelection(mod, dist);
  }

  function applySelection(selection, preserveUserText) {
    state.selection = selection;
    state.supplementalChoices = {};

    els.modalityButtons.forEach(function (btn) {
      var isMatch = btn.getAttribute("data-modality") === selection.modality;
      btn.classList.toggle("is-active", isMatch);
    });

    var allDistricts = safeGetDistricts(selection.modality);
    var hasMsk = allDistricts.some(isMskDistrict);
    var hasMale = allDistricts.some(isMaleDistrict);
    var hasFemale = allDistricts.some(isFemaleDistrict);

    if (
      (state.districtFilter === "MSK" && !hasMsk) ||
      (state.districtFilter === "MALE" && !hasMale) ||
      (state.districtFilter === "FEMALE" && !hasFemale)
    ) {
      state.districtFilter = "ALL";
    }

    var visibleDistricts = allDistricts.filter(function (d) {
      if (state.districtFilter === "MSK") return isMskDistrict(d);
      if (state.districtFilter === "MALE") return isMaleDistrict(d);
      if (state.districtFilter === "FEMALE") return isFemaleDistrict(d);
      return true;
    });

    els.districtBar.innerHTML = "";

    /* Filtri rapidi contestuali: Tutti / MSK / Uomo / Donna */
    if (hasMsk || hasMale || hasFemale) {
      function addFilterBtn(key, label, iconHtml, title) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "district-pill" + (state.districtFilter === key ? " is-active" : "");
        b.style.opacity = state.districtFilter === key ? "1" : "0.85";
        b.innerHTML = (iconHtml || "") + "<span>" + escapeHtml(label) + "</span>";
        if (title) b.title = title;
        b.addEventListener("click", function () {
          state.districtFilter = key;
          applySelection(state.selection, true);
          safeFocusInput();
        });
        els.districtBar.appendChild(b);
      }

      addFilterBtn("ALL", "Tutti", "", "Mostra tutti i referti della metodica");
      if (hasMsk) addFilterBtn("MSK", "MSK", DISTRICT_ICONS.msk, "Filtra referti osteomuscolari");
      if (hasMale) addFilterBtn("MALE", "Uomo", DISTRICT_ICONS.male, "Filtra Prostata / Testicolo");
      if (hasFemale) addFilterBtn("FEMALE", "Donna", DISTRICT_ICONS.female, "Filtra Mammella / Ovaio / Endometriosi");
    }

    visibleDistricts.forEach(function (dist) {
      var pill = document.createElement("button");
      pill.type = "button";
      pill.className = "district-pill" + (dist.id === selection.district.id ? " is-active" : "");
      pill.innerHTML =
        getDistrictIconSvg(dist) +
        "<span>" + escapeHtml(dist.label) + "</span>" +
        '<span class="district-pill-tag">' + escapeHtml(dist.badge) + "</span>";
      pill.addEventListener("click", function () {
        var nextSel = safeResolveSelection(selection.modality, dist.id);
        applySelection(nextSel, false);
        safeFocusInput();
      });
      els.districtBar.appendChild(pill);
    });

    els.activeProtocolBadge.textContent = selection.module.version;

    if (els.mdcToggleBtn) {
      var showMdc = selection.modality === "TC" || selection.modality === "RMN" || Boolean(selection.district.hasContrast);
      els.mdcToggleBtn.style.display = showMdc ? "inline-flex" : "none";
      if (!showMdc && state.contrastOpen) {
        toggleContrastDrawer(false);
      } else if (state.contrastOpen) {
        recalculateContrast();
      }
    }

    if (!preserveUserText) {
      var tpl = selection.module.defaultReportTemplate || { tecnica: "", reperti: "", conclusioni: "" };
      els.reportTecnica.value = tpl.tecnica || "";
      els.reportReperti.value = tpl.reperti || "";
      els.reportConclusioni.value = tpl.conclusioni || "";
    }

    renderRadsCard(null);
  }

  els.modalityButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var mod = btn.getAttribute("data-modality");
      state.districtFilter = "ALL";
      var districts = safeGetDistricts(mod);
      if (districts.length) {
        var nextSel = safeResolveSelection(mod, districts[0].id);
        applySelection(nextSel, false);
        safeFocusInput();
      }
    });
  });

  function toggleContrastDrawer(forceState) {
    state.contrastOpen = typeof forceState === "boolean" ? forceState : !state.contrastOpen;
    if (els.mdcDrawer) els.mdcDrawer.classList.toggle("is-open", state.contrastOpen);
    if (els.mdcToggleBtn) els.mdcToggleBtn.classList.toggle("is-active", state.contrastOpen);
    if (state.contrastOpen) recalculateContrast();
  }

  function recalculateContrast() {
    if (!state.selection) return;
    if (window.XWAY_CONTRAST && typeof window.XWAY_CONTRAST.computeProtocol === "function") {
      var result = window.XWAY_CONTRAST.computeProtocol({
        modality: state.selection.modality,
        district: state.selection.district.id,
        weightKg: els.mdcWeight.value,
        creatinine: els.mdcCreatinine.value,
        age: els.mdcAge.value,
        sex: els.mdcSex.value,
        directEgfr: els.mdcDirectEgfr.value
      });

      els.mdcRenalBadge.className = "mdc-renal-badge level-" + result.renal.level;
      els.mdcRenalBadge.textContent = result.renal.badge;
      els.mdcRenalNote.textContent = result.renal.note;
      els.mdcVolumeOut.textContent = result.volumeMl + " ml";
      els.mdcFlowOut.textContent = result.flowRate + " (" + result.cannula + ")";
      els.mdcPhasesOut.textContent = result.phases;
      els.mdcInsertBtn.setAttribute("data-tecnica-preview", result.tecnicaText);
    } else {
      var w = Number(els.mdcWeight.value) || 75;
      var isRm = state.selection.modality === "RMN";
      var vol = isRm ? Math.min(Math.round(w * 0.2), 20) : Math.min(Math.round(w * 1.3), 130);
      els.mdcVolumeOut.textContent = vol + " ml";
      els.mdcFlowOut.textContent = isRm ? "2.0-2.5 ml/s" : "3.5-4.0 ml/s";
      els.mdcPhasesOut.textContent = isRm ? "T1 FS dinamica + tardiva" : "Basale + Arteriosa + Portale + Tardiva";
      els.mdcInsertBtn.setAttribute(
        "data-tecnica-preview",
        "Esame eseguito prima e dopo somministrazione e.v. di " + vol + " ml di mezzo di contrasto."
      );
    }
  }

  if (els.mdcToggleBtn) {
    els.mdcToggleBtn.addEventListener("click", function () {
      toggleContrastDrawer();
    });
  }
  if (els.mdcCloseBtn) {
    els.mdcCloseBtn.addEventListener("click", function () {
      toggleContrastDrawer(false);
    });
  }
  [els.mdcWeight, els.mdcCreatinine, els.mdcAge, els.mdcSex, els.mdcDirectEgfr].forEach(function (inp) {
    if (!inp) return;
    inp.addEventListener("input", recalculateContrast);
    inp.addEventListener("change", recalculateContrast);
  });
  if (els.mdcInsertBtn) {
    els.mdcInsertBtn.addEventListener("click", function () {
      var txt = els.mdcInsertBtn.getAttribute("data-tecnica-preview");
      if (txt) {
        els.reportTecnica.value = txt;
        showToast("Tecnica con MdC inserita");
      }
    });
  }

  /* =========================================================
   * LETTURA PRECEDENTE + PULSANTE "ANALIZZA DOCUMENTAZIONE"
   * ========================================================= */
  async function handlePriorFile(file) {
    if (!file) return;

    state.priorFileName = file.name || "File allegato";
    state.priorFileSize = formatFileSize(file.size);
    state.priorLoadError = "";
    state.priorIsLoading = true;
    state.priorIsAnalyzing = false;
    state.priorAnalyzed = false;
    state.priorText = "";
    state.priorRawForMatch = "";
    state.targets = [];
    renderTargetsChecklist();
    updateCopyButtonLock();
    updatePatientMatchUI();
    showToast("Allegato ricevuto: " + state.priorFileName);
    setStatus("Lettura, verifica paziente e anonimizzazione locale in corso...", false);

    try {
      var localRaw = await extractLocalRawTextFromFile(file);
      state.priorRawForMatch = localRaw;

      if (!window.XWAY_PRIOR_READER) {
        throw new Error("Modulo lettura file non caricato.");
      }

      var res = await window.XWAY_PRIOR_READER.readAndAnonymizeFile(file);
      state.priorIsLoading = false;
      state.priorText = res.cleanText || "";
      state.priorDate = res.examDate || "data non specificata";
      state.priorRedactionsCount = res.redactionsCount || 0;
      state.priorRawForMatch = (res && res.rawText ? res.rawText : "") + " " + localRaw;

      els.priorInfoBadge.style.display = "block";
      els.priorInfoBadge.textContent =
        "Documento del " +
        state.priorDate +
        " pronto" +
        (state.priorRedactionsCount > 0 ? " (" + state.priorRedactionsCount + " dati sensibili oscurati localmente)" : "") +
        ". Premi 'Analizza documentazione' per estrarre i punti da confrontare.";

      updatePatientMatchUI();
      setStatus("Allegato pronto: verifica il paziente e premi 'Analizza documentazione'.", false);
    } catch (err) {
      state.priorIsLoading = false;
      state.priorLoadError = err && err.message ? err.message : "Errore lettura file";
      updatePatientMatchUI();
      setStatus("Errore lettura allegato: " + state.priorLoadError, false);
    }
  }

  async function analyzeLoadedPrior() {
    if (!state.priorText || state.priorIsAnalyzing) return;
    state.priorIsAnalyzing = true;
    updatePatientMatchUI();
    setStatus("Analisi documentazione con Gemini: estrazione reperti da confrontare...", false);

    try {
      var extracted = await window.XWAY_GEMINI.extractPriorTargets(
        state.priorText,
        state.priorDate,
        state.selection
      );
      state.priorDate = extracted.examDate || state.priorDate;
      state.targets = extracted.targets || [];
      state.priorAnalyzed = true;
      renderTargetsChecklist();
      updateCopyButtonLock();
      setStatus("Analisi completata (" + state.targets.length + " punti da confrontare). Ora puoi dettare o scrivere gli appunti.", false);
      safeFocusInput();
    } catch (err) {
      setStatus("Errore analisi documentazione: " + err.message, false);
    } finally {
      state.priorIsAnalyzing = false;
      updatePatientMatchUI();
    }
  }

  if (els.priorAnalyzeBtn) {
    els.priorAnalyzeBtn.addEventListener("click", analyzeLoadedPrior);
  }

  function renderTargetsChecklist() {
    if (!state.targets.length) {
      els.targetsCard.style.display = "none";
      els.targetsList.innerHTML = "";
      return;
    }

    els.targetsCard.style.display = "block";
    els.targetsList.innerHTML = "";

    state.targets.forEach(function (t) {
      var row = document.createElement("div");
      row.className = "target-item is-" + t.status;

      var dot = document.createElement("span");
      dot.className = "target-dot";

      var body = document.createElement("div");
      body.className = "target-body";
      body.innerHTML =
        '<div class="target-title">' + escapeHtml(t.label) + "</div>" +
        (t.note ? '<div class="target-note">' + escapeHtml(t.note) + "</div>" : "");

      var actions = document.createElement("div");
      actions.className = "target-actions";

      if (t.status === "pending") {
        var naBtn = document.createElement("button");
        naBtn.type = "button";
        naBtn.className = "mini-chip-btn";
        naBtn.textContent = "Non valutabile (no MdC)";
        naBtn.addEventListener("click", function () {
          t.status = "not_evaluable";
          t.note = "Non valutabile (esame eseguito senza MdC / tecnica diversa)";
          renderTargetsChecklist();
          updateCopyButtonLock();
        });
        actions.appendChild(naBtn);
      } else {
        var resetBtn = document.createElement("button");
        resetBtn.type = "button";
        resetBtn.className = "mini-chip-btn";
        resetBtn.textContent = "Riapri";
        resetBtn.addEventListener("click", function () {
          t.status = "pending";
          t.note = "";
          renderTargetsChecklist();
          updateCopyButtonLock();
        });
        actions.appendChild(resetBtn);
      }

      row.appendChild(dot);
      row.appendChild(body);
      row.appendChild(actions);
      els.targetsList.appendChild(row);
    });
  }

  function updateCopyButtonLock() {
    var unresolvedCount = state.targets.filter(function (t) {
      return t.status === "pending";
    }).length;

    if (unresolvedCount > 0) {
      els.copyRisBtn.disabled = true;
      els.copyBlockHint.style.display = "block";
      els.copyBlockHint.textContent =
        "Blocco sicurezza: " +
        unresolvedCount +
        " target del precedente ancora da riscontrare prima di copiare nel RIS.";
    } else {
      els.copyRisBtn.disabled = false;
      els.copyBlockHint.style.display = "none";
    }
  }

  var dragCounter = 0;
  window.addEventListener("dragenter", function (e) {
    e.preventDefault();
    dragCounter++;
    els.globalDropOverlay.classList.add("is-visible");
  });
  window.addEventListener("dragleave", function (e) {
    e.preventDefault();
    dragCounter = Math.max(0, dragCounter - 1);
    if (dragCounter === 0) els.globalDropOverlay.classList.remove("is-visible");
  });
  window.addEventListener("dragover", function (e) {
    e.preventDefault();
  });
  window.addEventListener("drop", function (e) {
    e.preventDefault();
    dragCounter = 0;
    els.globalDropOverlay.classList.remove("is-visible");
    var files = e.dataTransfer && e.dataTransfer.files;
    if (files && files[0]) handlePriorFile(files[0]);
  });

  if (els.priorDropZone) {
    els.priorDropZone.addEventListener("click", function () {
      els.priorFileInput.click();
    });
  }
  if (els.priorFileInput) {
    els.priorFileInput.addEventListener("change", function () {
      if (els.priorFileInput.files && els.priorFileInput.files[0]) {
        handlePriorFile(els.priorFileInput.files[0]);
        els.priorFileInput.value = "";
      }
    });
  }
  if (els.priorPasteToggleBtn) {
    els.priorPasteToggleBtn.addEventListener("click", function () {
      var isHidden = els.priorPasteAreaWrap.style.display === "none";
      els.priorPasteAreaWrap.style.display = isHidden ? "block" : "none";
      if (isHidden) els.priorPasteInput.focus();
    });
  }
  if (els.priorAnalyzePasteBtn) {
    els.priorAnalyzePasteBtn.addEventListener("click", function () {
      var raw = els.priorPasteInput.value.trim();
      if (!raw) return;

      var anon = window.XWAY_PRIVACY
        ? window.XWAY_PRIVACY.anonymizeClinicalText(raw, { preserveExamDate: true })
        : { cleanText: raw, examDate: "", redactionsCount: 0 };

      state.priorFileName = "Testo incollato";
      state.priorFileSize = raw.length + " caratteri";
      state.priorLoadError = "";
      state.priorIsLoading = false;
      state.priorIsAnalyzing = false;
      state.priorAnalyzed = false;
      state.priorRawForMatch = raw;
      state.priorText = anon.cleanText;
      state.priorDate = anon.examDate || "data non specificata";
      state.priorRedactionsCount = anon.redactionsCount || 0;
      state.targets = [];

      els.priorPasteAreaWrap.style.display = "none";
      els.priorPasteInput.value = "";
      els.priorInfoBadge.style.display = "block";
      els.priorInfoBadge.textContent =
        "Testo caricato" +
        (state.priorRedactionsCount > 0 ? " (" + state.priorRedactionsCount + " dati sensibili oscurati localmente)" : "") +
        ". Premi 'Analizza documentazione' per estrarre i punti da confrontare.";

      renderTargetsChecklist();
      updateCopyButtonLock();
      updatePatientMatchUI();
      setStatus("Testo pronto: verifica il paziente e premi 'Analizza documentazione'.", false);
    });
  }

  function checkLivePiiWarning() {
    if (!window.XWAY_PRIVACY) return;
    var check = window.XWAY_PRIVACY.detectPotentialPii(els.dictationInput.value);
    if (check.hasPii) {
      els.piiWarningBanner.style.display = "block";
      els.piiWarningText.textContent =
        "Rilevati possibili dati identificativi (" +
        check.labels.join(", ") +
        "): verranno oscurati automaticamente prima dell'invio all'AI.";
    } else {
      els.piiWarningBanner.style.display = "none";
    }
  }

  if (els.dictationInput) {
    els.dictationInput.addEventListener("input", checkLivePiiWarning);
  }

  async function runStructuring() {
    if (state.isGenerating) return;
    var rawDictation = els.dictationInput.value.trim();
    if (!rawDictation && !Object.keys(state.supplementalChoices).length) {
      setStatus("Detta o scrivi almeno un reperto nella casella a sinistra.", false);
      safeFocusInput();
      return;
    }

    var anonDictation = window.XWAY_PRIVACY
      ? window.XWAY_PRIVACY.anonymizeClinicalText(rawDictation, { preserveExamDate: false })
      : { cleanText: rawDictation };

    state.isGenerating = true;
    els.structureBtn.disabled = true;
    setStatus("Strutturazione referto e verifica criteri " + state.selection.module.version + "...", false);

    try {
      var response = await window.XWAY_GEMINI.generateStructuredReport({
        selection: state.selection,
        dictationText: anonDictation.cleanText,
        priorText: state.priorText,
        priorDate: state.priorDate,
        targets: state.targets,
        supplementalChoices: state.supplementalChoices,
        currentReport: {
          tecnica: els.reportTecnica.value,
          reperti: els.reportReperti.value,
          conclusioni: els.reportConclusioni.value
        }
      });

      els.reportTecnica.value = stripMarkdown(response.tecnica || els.reportTecnica.value);
      els.reportReperti.value = stripMarkdown(response.reperti || els.reportReperti.value);
      els.reportConclusioni.value = stripMarkdown(response.conclusioni || els.reportConclusioni.value);

      if (Array.isArray(response.targetUpdates)) {
        response.targetUpdates.forEach(function (upd) {
          var found = state.targets.find(function (t) {
            return t.id === upd.id;
          });
          if (found && (upd.status === "resolved" || upd.status === "not_evaluable")) {
            found.status = upd.status;
            found.note = upd.resolutionNote || "";
          }
        });
        renderTargetsChecklist();
        updateCopyButtonLock();
      }

      renderRadsCard(response.rads || null);
      setStatus("Referto strutturato pronto. Controlla il testo a destra e copia le sezioni o il referto completo.", false);
    } catch (err) {
      setStatus("Errore generazione referto: " + err.message, false);
    } finally {
      state.isGenerating = false;
      els.structureBtn.disabled = false;
    }
  }

  if (els.structureBtn) {
    els.structureBtn.addEventListener("click", runStructuring);
  }

  function renderRadsCard(radsData) {
    state.radsState = radsData;
    var modObj = state.selection && state.selection.module;
    if (!modObj || !modObj.isRads) {
      els.radsCard.style.display = "none";
      return;
    }

    els.radsCard.style.display = "block";
    els.radsVersionLabel.textContent = modObj.version;

    if (!radsData) {
      els.radsScoreBox.className = "rads-score-box is-neutral";
      els.radsScoreBox.textContent = "In attesa dei reperti per calcolo proposta ACR";
      els.radsBreakdownList.innerHTML = "";
      els.radsMissingChips.innerHTML = "";
      return;
    }

    var isCalc = radsData.scoreCalculable !== false;
    els.radsScoreBox.className = "rads-score-box " + (isCalc ? "is-ready" : "is-missing");
    els.radsScoreBox.textContent = radsData.proposedScore || (isCalc ? "Proposta ACR pronta" : "Score non calcolabile - dato mancante");

    els.radsBreakdownList.innerHTML = "";
    (radsData.extractedParameters || []).forEach(function (param) {
      var chip = document.createElement("span");
      chip.className = "param-chip";
      chip.textContent = param.label + ": " + param.value;
      els.radsBreakdownList.appendChild(chip);
    });

    els.radsMissingChips.innerHTML = "";
    (radsData.missingParameters || []).forEach(function (miss) {
      var wrap = document.createElement("div");
      wrap.className = "missing-param-group";

      var title = document.createElement("div");
      title.className = "missing-param-title";
      title.textContent = miss.prompt || ("Dato mancante: " + miss.key);
      wrap.appendChild(title);

      var btnRow = document.createElement("div");
      btnRow.className = "missing-param-choices";
      (miss.choices || []).forEach(function (choiceLabel) {
        var cBtn = document.createElement("button");
        cBtn.type = "button";
        cBtn.className = "amber-choice-chip";
        cBtn.textContent = choiceLabel;
        cBtn.addEventListener("click", function () {
          state.supplementalChoices[miss.key] = choiceLabel;
          runStructuring();
        });
        btnRow.appendChild(cBtn);
      });
      wrap.appendChild(btnRow);
      els.radsMissingChips.appendChild(wrap);
    });
  }

  /* =========================================================
   * COPIA SINGOLA SEZIONE + COPIA REFERTO COMPLETO
   * ========================================================= */
  async function copyTextToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      var temp = document.createElement("textarea");
      temp.value = text;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
    }
  }

  if (els.sectionCopyButtons && els.sectionCopyButtons.length) {
    els.sectionCopyButtons.forEach(function (btn) {
      btn.addEventListener("click", async function () {
        var targetId = btn.getAttribute("data-copy-target");
        var textarea = targetId ? document.getElementById(targetId) : null;
        if (!textarea) return;
        var clean = stripMarkdown(textarea.value).trim();
        if (!clean) {
          showToast("Casella vuota: nulla da copiare");
          return;
        }
        await copyTextToClipboard(clean);
        var prevLabel = btn.textContent;
        btn.textContent = "✓ Copiato";
        showToast("Sezione copiata negli appunti");
        setTimeout(function () {
          btn.textContent = prevLabel;
        }, 1500);
      });
    });
  }

  function buildCleanRisPlainText() {
    var tec = stripMarkdown(els.reportTecnica.value).trim();
    var rep = stripMarkdown(els.reportReperti.value).trim();
    var con = stripMarkdown(els.reportConclusioni.value).trim();

    var blocks = [];
    if (tec) blocks.push("TECNICA" + NL + tec);
    if (rep) blocks.push("REPERTI" + NL + rep);
    if (con) blocks.push("CONCLUSIONI" + NL + con);

    return blocks.join(NL + NL);
  }

  async function confirmAndCopyForRis() {
    if (els.copyRisBtn.disabled) return;
    var plainText = buildCleanRisPlainText();
    if (!plainText) return;

    await copyTextToClipboard(plainText);
    showToast("Copiato negli appunti RIS - Schermata azzerata per il prossimo esame");
    resetWorkspaceForNextExam();
  }

  function resetWorkspaceForNextExam() {
    if (window.XWAY_DICTATION && typeof window.XWAY_DICTATION.stopRecording === "function") {
      window.XWAY_DICTATION.stopRecording();
    }
    if (els.patientLastName) els.patientLastName.value = "";
    if (els.patientFirstName) els.patientFirstName.value = "";
    if (els.patientDob) els.patientDob.value = "";
    els.dictationInput.value = "";
    els.piiWarningBanner.style.display = "none";
    state.priorText = "";
    state.priorDate = "";
    state.priorRedactionsCount = 0;
    state.priorFileName = "";
    state.priorFileSize = "";
    state.priorLoadError = "";
    state.priorIsLoading = false;
    state.priorIsAnalyzing = false;
    state.priorAnalyzed = false;
    state.priorRawForMatch = "";
    state.targets = [];
    state.supplementalChoices = {};
    if (els.priorLoadedCard) els.priorLoadedCard.style.display = "none";
    if (els.priorAnalyzeBtn) els.priorAnalyzeBtn.style.display = "none";
    els.priorInfoBadge.style.display = "none";
    els.priorInfoBadge.textContent = "";
    renderTargetsChecklist();
    updateCopyButtonLock();
    applySelection(state.selection, false);
    setStatus("Pronto per il prossimo esame. Cursore attivo.", false);
    safeFocusInput();
  }

  if (els.copyRisBtn) els.copyRisBtn.addEventListener("click", confirmAndCopyForRis);
  if (els.clearAllBtn) els.clearAllBtn.addEventListener("click", resetWorkspaceForNextExam);

  if (els.backToUpointBtn) {
    els.backToUpointBtn.addEventListener("click", function () {
      if (window.XWAY_SESSION && typeof window.XWAY_SESSION.goBackToUpoint === "function") {
        window.XWAY_SESSION.goBackToUpoint();
      } else {
        window.location.href = "https://upoint-alpha.vercel.app/";
      }
    });
  }

  if (els.loginForm) {
    els.loginForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      if (els.loginError) els.loginError.textContent = "";
      try {
        var user = await window.XWAY_SESSION.loginWithEmailPassword(
          els.loginEmail.value.trim(),
          els.loginPassword.value
        );
        state.user = user;
        if (els.loginOverlay) els.loginOverlay.classList.remove("is-visible");
        safeFocusInput();
      } catch (err) {
        if (els.loginError) els.loginError.textContent = err.message;
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      if (e.shiftKey) {
        runStructuring();
      } else {
        confirmAndCopyForRis();
      }
    }
  });

  function stripMarkdown(str) {
    return String(str || "")
      .replace(/\*\*(.*?)\*\*/g, "$1")
      .replace(/__(.*?)__/g, "$1")
      .replace(/^#+\s*/gm, "")
      .replace(/`/g, "")
      .split(CR + NL)
      .join(NL);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&" + "amp;")
      .replace(/</g, "&" + "lt;")
      .replace(/>/g, "&" + "gt;")
      .replace(/"/g, "&" + "quot;");
  }

  function setStatus(msg, isRec) {
    if (!els.dictationStatus) return;
    els.dictationStatus.textContent = msg;
    els.dictationStatus.classList.toggle("is-recording", Boolean(isRec));
  }

  function showToast(msg) {
    if (!els.copyFlashToast) return;
    els.copyFlashToast.textContent = msg;
    els.copyFlashToast.classList.add("is-visible");
    setTimeout(function () {
      els.copyFlashToast.classList.remove("is-visible");
    }, 2600);
  }

  initTheme();
  applySelection(safeResolveInitialFromUrl(), false);

  try {
    if (window.XWAY_DICTATION && typeof window.XWAY_DICTATION.init === "function") {
      window.XWAY_DICTATION.init({
        textarea: els.dictationInput,
        micButton: els.micBtn,
        onStatusChange: setStatus,
        onTranscriptUpdate: checkLivePiiWarning
      });
    }
  } catch (e) {}

  if (window.XWAY_SESSION && typeof window.XWAY_SESSION.resolveSession === "function") {
    window.XWAY_SESSION.resolveSession()
      .then(function (user) {
        if (!user) {
          if (els.loginOverlay) els.loginOverlay.classList.add("is-visible");
          return;
        }
        state.user = user;
        if (els.loginOverlay) els.loginOverlay.classList.remove("is-visible");
        safeFocusInput();
      })
      .catch(function () {
        if (els.loginOverlay) els.loginOverlay.classList.add("is-visible");
      });
  }
})();
