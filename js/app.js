(function () {
  window.__xwayAppBooted = true;
  window.XWAY_APP_VERSION = "2.1.0";

  var NL = String.fromCharCode(10);
  var CR = String.fromCharCode(13);
  var THEME_STORAGE_KEY = "xway_theme_v1";

  /* =========================================================
     ICONE SVG MINIMALISTE (SOLO ICONA 18x18, NOME SU HOVER)
     ========================================================= */
  function svgWrap(paths) {
    return (
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ' +
      'style="flex-shrink:0;" aria-hidden="true">' +
      paths +
      "</svg>"
    );
  }

  var ORGAN_ICONS = {
    uomo: svgWrap(
      '<circle cx="10" cy="14" r="5"/>' +
      '<path d="M13.5 10.5L19 5"/>' +
      '<path d="M15 5h4v4"/>'
    ),
    donna: svgWrap(
      '<circle cx="12" cy="9" r="5"/>' +
      '<path d="M12 14v7M9 18h6"/>'
    ),
    rene: svgWrap(
      '<path d="M15.5 4.5c-3.8-1-7.5 1.8-8.2 6.2-.5 3.4.8 7 3.8 8.3 2.5 1.1 5.2.3 6.2-1.8.8-1.7.3-3.5-1.2-4.2-1.1-.5-1.6-1.5-1.2-2.6.5-1.4 1.8-1.9 2.4-3.1.6-1.2.1-2.3-1.8-2.8z"/>'
    ),
    /* Icona anatomica unificata DIGERENTE: Fegato (alto) + Pancreas (centro) + Intestino (basso) */
    digerente: svgWrap(
      '<path d="M4.5 9.2C4.5 5.8 7.8 3.8 12.2 3.8h5.3c1.1 0 1.8.8 1.5 1.8-.4 2.1-2.2 4-5.4 5-2.6.8-5.1.8-7.1-.2-1.2-.5-2-1-2-1.2z"/>' +
      '<path d="M9.2 12.7c1.6-.8 4.4-.8 6.4-.2 1.2.3 1.7 1.3.9 2-.9.8-3.8 1-6 .5-1.3-.3-2.2-1.8-1.3-2.3z"/>' +
      '<path d="M6.5 17.5c0-1.3 1.1-2.1 2.5-2.1h6c1.5 0 2.5.8 2.5 2s-1 2-2.5 2H9c-1.5 0-2.5.7-2.5 1.8"/>'
    ),
    torace: svgWrap(
      '<path d="M12 4v8"/>' +
      '<path d="M12 8c-2 0-4.5 1-6 4.5C5 15 4.5 18 6.5 19.5 8 20.5 10 19.5 10 17v-5"/>' +
      '<path d="M12 8c2 0 4.5 1 6 4.5C19 15 19.5 18 17.5 19.5 16 20.5 14 19.5 14 17v-5"/>'
    ),
    msk: svgWrap(
      '<path d="M17 5.5a2.5 2.5 0 0 1 1.5 4.5l-8.5 8.5a2.5 2.5 0 1 1-3.5-3.5l8.5-8.5A2.5 2.5 0 0 1 17 5.5z"/>' +
      '<circle cx="7.5" cy="18.5" r="1.6"/>' +
      '<circle cx="18.5" cy="7.5" r="1.6"/>'
    ),
    neuro: svgWrap(
      '<path d="M9.5 4a3.5 3.5 0 0 0-3.4 4.2A3.5 3.5 0 0 0 5 14a3.5 3.5 0 0 0 3 3.4V20h2"/>' +
      '<path d="M14.5 4a3.5 3.5 0 0 1 3.4 4.2A3.5 3.5 0 0 1 19 14a3.5 3.5 0 0 1-3 3.4V20h-2"/>' +
      '<path d="M12 4v16"/>'
    ),
    vascolare: svgWrap(
      '<path d="M12 3v7"/>' +
      '<path d="M12 10l-5 11"/>' +
      '<path d="M12 10l5 11"/>'
    ),
    totalbody: svgWrap(
      '<circle cx="12" cy="5" r="2.2"/>' +
      '<path d="M12 7.5V15M8 10h8M12 15l-3 6M12 15l3 6"/>'
    )
  };

  /* GRUPPI ORGANO-CENTRICI (DOVE GUARDIAMO -> POI COME LO GUARDIAMO) */
  var ORGAN_GROUPS = [
    {
      id: "uomo",
      label: "Uomo (Prostata / Testicolo)",
      icon: ORGAN_ICONS.uomo,
      match: function (item) {
        var s = String((item.id || "") + " " + (item.label || "")).toLowerCase();
        return /prostat|pirads|testicol|scrot|vescica_prostat/.test(s);
      }
    },
    {
      id: "donna",
      label: "Donna (Mammella / Ovaio / Endometriosi)",
      icon: ORGAN_ICONS.donna,
      match: function (item) {
        var s = String((item.id || "") + " " + (item.label || "")).toLowerCase();
        return /mammell|birads|ovaio|pelvi_femminile|orads|endometr|utero|annessi/.test(s);
      }
    },
    {
      id: "rene",
      label: "Rene & Vie Urinarie",
      icon: ORGAN_ICONS.rene,
      match: function (item) {
        var s = String((item.id || "") + " " + (item.label || "")).toLowerCase();
        return /rene|uro|vescica|colica|bosniak|cistouretro/.test(s) && !/vescica_prostat/.test(s);
      }
    },
    {
      id: "digerente",
      label: "Digerente (Fegato / Pancreas / Intestino)",
      icon: ORGAN_ICONS.digerente,
      twoStepModality: true,
      match: function (item) {
        var id = String(item.id || "").toLowerCase();
        var s = String(id + " " + (item.label || "")).toLowerCase();
        if (/colonna|bacino|ortoped|osteo|spalla|ginocchio|caviglia|gomito|piede|polso|mano/.test(id)) {
          return false;
        }
        return /fegato|colangio|ceus|hcc|shearwave|lirads|pancreas|wirsung|addome|entero|retto|colon|crads/.test(s);
      }
    },
    {
      id: "torace",
      label: "Torace & Polmone",
      icon: ORGAN_ICONS.torace,
      match: function (item) {
        var s = String((item.id || "") + " " + (item.label || "")).toLowerCase();
        return /torace|polmone|tep|lungrad|pe-rads/.test(s);
      }
    },
    {
      id: "msk",
      label: "Osteoarticolare (MSK)",
      icon: ORGAN_ICONS.msk,
      twoStepModality: true,
      match: function (item) {
        var id = String(item.id || "").toLowerCase();
        var cat = String(item.category || "").toUpperCase();
        return (
          cat === "MSK" ||
          /bacino|colonna|ortoped|osteo|spalla|ginocchio|caviglia|gomito|piede|polso|mano/.test(id)
        );
      }
    },
    {
      id: "neuro",
      label: "Neuro & Testa-Collo",
      icon: ORGAN_ICONS.neuro,
      match: function (item) {
        var s = String((item.id || "") + " " + (item.label || "")).toLowerCase();
        return /encefalo|orecchio|facciale|neuro/.test(s);
      }
    },
    {
      id: "vascolare",
      label: "Vascolare",
      icon: ORGAN_ICONS.vascolare,
      match: function (item) {
        var s = String((item.id || "") + " " + (item.label || "")).toLowerCase();
        return /angio_tc_aorta|aorta|aaii/.test(s);
      }
    },
    {
      id: "totalbody",
      label: "Total Body",
      icon: ORGAN_ICONS.totalbody,
      match: function (item) {
        var s = String((item.id || "") + " " + (item.label || "")).toLowerCase();
        return /total_body|total body/.test(s);
      }
    }
  ];

  var MOD_ORDER = { RX: 1, RMN: 2, TC: 3, ETG: 4 };

  function digerenteSubOrder(exam) {
    var s = String((exam.id || "") + " " + (exam.label || "")).toLowerCase();
    if (/addome/.test(s)) return 1;
    if (/fegato|ceus|hcc|shearwave|lirads|colangio/.test(s)) return 2;
    if (/pancreas|wirsung/.test(s)) return 3;
    if (/entero|retto|colon|crads/.test(s)) return 4;
    return 9;
  }

  var FALLBACK_ITEMS = [
    { modality: "RMN", id: "rm_prostata", label: "RM Prostata Multiparametrica", badge: "PI-RADS v2.1", hasContrast: true },
    { modality: "ETG", id: "eco_testicolo_scroto", label: "Ecografia Testicolo / Scroto", badge: "Urgenza", hasContrast: false },
    { modality: "RX", id: "rx_mammografia", label: "Mammografia Bilaterale / DBT", badge: "BI-RADS", hasContrast: false },
    { modality: "ETG", id: "eco_mammella", label: "Ecografia Mammaria Bilaterale", badge: "BI-RADS", hasContrast: false },
    { modality: "RMN", id: "rm_mammella", label: "RM Mammella Bilaterale", badge: "BI-RADS", hasContrast: true },
    { modality: "RMN", id: "rm_pelvi_femminile", label: "RM Pelvi Femminile / Ovaio", badge: "O-RADS", hasContrast: true },
    { modality: "RMN", id: "rm_endometriosi", label: "RM Pelvi Femminile — Endometriosi", badge: "Endometriosi", hasContrast: true },
    { modality: "TC", id: "uro_tc", label: "Uro-TC con MdC", badge: "Master", hasContrast: true },
    { modality: "RMN", id: "rm_fegato", label: "RM Fegato Multiparametrica", badge: "LI-RADS", hasContrast: true },
    { modality: "TC", id: "tc_pancreas", label: "TC Pancreas Trifasica con MdC", badge: "Pancreas", hasContrast: true },
    { modality: "RMN", id: "rm_pancreas", label: "RM Pancreas con MdC e Colangio-RM", badge: "Pancreas", hasContrast: true },
    { modality: "TC", id: "tc_torace_lungrads", label: "TC Torace Noduli", badge: "Lung-RADS v2026", hasContrast: true },
    { modality: "RX", id: "rx_colonna", label: "RX Colonna", badge: "Master", category: "MSK", hasContrast: false },
    { modality: "RX", id: "rx_bacino", label: "RX Bacino", badge: "Master", category: "MSK", hasContrast: false },
    { modality: "RMN", id: "rm_ginocchio", label: "RM Ginocchio (MSK)", badge: "Master", category: "MSK", hasContrast: false },
    { modality: "RMN", id: "rm_encefalo", label: "RM Encefalo", badge: "Master", hasContrast: true },
    { modality: "ETG", id: "eco_addome_completo", label: "Ecografia Addome Completo", badge: "Master", hasContrast: false },
    { modality: "TC", id: "angio_tc_aorta_aaii", label: "Angio-TC Aorta / AAII", badge: "Master", hasContrast: true },
    { modality: "TC", id: "tc_total_body", label: "TC Total Body con MdC", badge: "Master", hasContrast: true }
  ];

  function collectAllExams() {
    var items = [];
    var seen = {};
    var mods = ["RX", "RMN", "TC", "ETG"];

    if (window.XWAY_RADS_CATALOG && window.XWAY_RADS_CATALOG.modalities) {
      mods.forEach(function (mod) {
        var modObj = window.XWAY_RADS_CATALOG.modalities[mod];
        if (!modObj || !Array.isArray(modObj.templates)) return;
        modObj.templates.forEach(function (t) {
          if (!t || !t.id || seen[t.id]) return;
          seen[t.id] = true;
          var tplObj =
            (window.XWAY_TEMPLATES_INDEX && window.XWAY_TEMPLATES_INDEX.getById(t.id)) ||
            (window.XWAY_TEMPLATES && window.XWAY_TEMPLATES[t.id]) ||
            null;
          var explicitContrast =
            tplObj && typeof tplObj.hasContrast === "boolean"
              ? tplObj.hasContrast
              : mod === "TC" || mod === "RMN";
          items.push({
            modality: mod,
            id: t.id,
            label: t.label || t.id,
            badge: t.badge || mod,
            category: t.category || "",
            hasContrast: explicitContrast
          });
        });
      });
    }

    if (!items.length) return FALLBACK_ITEMS.slice();
    return items;
  }

  function findOrganIdForItem(item) {
    for (var i = 0; i < ORGAN_GROUPS.length; i++) {
      if (ORGAN_GROUPS[i].match(item)) return ORGAN_GROUPS[i].id;
    }
    return "digerente";
  }

  function buildSelectionFromExam(exam) {
    var tplObj =
      (window.XWAY_TEMPLATES_INDEX && window.XWAY_TEMPLATES_INDEX.getById(exam.id)) ||
      (window.XWAY_TEMPLATES && window.XWAY_TEMPLATES[exam.id]) ||
      null;

    var radsMod =
      window.XWAY_RADS_MODULES && window.XWAY_RADS_MODULES[exam.id]
        ? window.XWAY_RADS_MODULES[exam.id]
        : null;

    var source = tplObj || radsMod || {};
    var isRads = Boolean(
      source.isRads || /PI-RADS|LI-RADS|BI-RADS|O-RADS|VI-RADS|TI-RADS|Lung-RADS|PE-RADS|C-RADS|Bosniak/i.test(exam.badge || "")
    );

    return {
      modality: exam.modality,
      modalityName: exam.modality,
      district: exam,
      module: {
        id: exam.id,
        version: source.version || exam.badge || ("Referto " + exam.modality),
        organLabel: exam.label,
        isRads: isRads,
        defaultReportTemplate: source.defaultReportTemplate || {
          tecnica: "Esame " + exam.modality + " (" + exam.label + ") eseguito secondo protocollo diagnostico dedicato.",
          reperti: "Descrizione analitica dei reperti osservati per distretti anatomici.",
          conclusioni: "Sintesi diagnostica conclusiva."
        },
        requiredParameters: source.requiredParameters || [],
        promptRules: source.promptRules || []
      }
    };
  }

  var state = {
    user: null,
    theme: "blackboard",
    activeOrgan: "uomo",
    activeModalityFilter: null,
    selection: null,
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
    organNav: document.querySelector(".modality-nav"),
    districtBar: document.getElementById("districtBar"),
    activeProtocolBadge: document.getElementById("activeProtocolBadge"),
    mdcToggleBtn: document.getElementById("mdcToggleBtn"),
    mdcDrawer: document.getElementById("mdcDrawer"),
    mdcCloseBtn: document.getElementById("mdcCloseBtn"),
    mdcWeight: document.getElementById("mdcWeight"),
    mdcHeight: document.getElementById("mdcHeight"),
    mdcCreatinine: document.getElementById("mdcCreatinine"),
    mdcAge: document.getElementById("mdcAge"),
    mdcSex: document.getElementById("mdcSex"),
    mdcDirectEgfr: document.getElementById("mdcDirectEgfr"),
    mdcIodineConc: document.getElementById("mdcIodineConc"),
    mdcRenalBadge: document.getElementById("mdcRenalBadge"),
    mdcRenalNote: document.getElementById("mdcRenalNote"),
    mdcVolumeOut: document.getElementById("mdcVolumeOut"),
    mdcFlowOut: document.getElementById("mdcFlowOut"),
    mdcBoerOut: document.getElementById("mdcBoerOut"),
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
        validTheme === "day" ? "Passa a tema Lavagna (scuro)" : "Passa a tema Giorno (chiaro)";
    }
  }

  function initTheme() {
    var initial = "blackboard";
    try {
      var p = new URLSearchParams(window.location.search);
      var urlTheme = p.get("u_theme");
      var saved = localStorage.getItem(THEME_STORAGE_KEY) || localStorage.getItem("upoint_theme");
      if (urlTheme === "day" || urlTheme === "blackboard") initial = urlTheme;
      else if (saved === "day" || saved === "blackboard") initial = saved;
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
     RENDERING NAVIGAZIONE ORGANO (SOLO ICONA + TOOLTIP HOVER)
     ========================================================= */
  function renderOrganNav() {
    if (!els.organNav) return;
    var allExams = collectAllExams();
    els.organNav.innerHTML = "";

    ORGAN_GROUPS.forEach(function (grp) {
      var count = allExams.filter(grp.match).length;
      if (!count) return;

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "modality-btn" + (state.activeOrgan === grp.id ? " is-active" : "");
      btn.title = grp.label + " (" + count + " esami)";
      btn.setAttribute("aria-label", grp.label);
      btn.innerHTML = grp.icon;
      btn.addEventListener("click", function () {
        state.activeOrgan = grp.id;
        renderOrganNav();

        if (grp.twoStepModality) {
          state.activeModalityFilter = null;
          renderDistrictBar(state.selection);
        } else {
          state.activeModalityFilter = "ALL";
          var grpExams = collectAllExams().filter(grp.match);
          if (grpExams.length) {
            applySelection(buildSelectionFromExam(grpExams[0]), false);
          }
        }
        safeFocusInput();
      });
      els.organNav.appendChild(btn);
    });
  }

  function renderExamPillHtml(exam, includeModality) {
    var mdcIcon = exam.hasContrast
      ? '<span title="Esame con mezzo di contrasto (MdC)" style="margin-right:3px;font-size:12px;">💧</span>'
      : "";
    var modTag = includeModality
      ? '<span class="district-pill-tag" style="margin-right:4px;opacity:0.9;">' +
        escapeHtml(exam.modality) +
        "</span>"
      : "";
    return modTag + mdcIcon + "<span>" + escapeHtml(exam.label) + "</span>";
  }

  function renderDistrictBar(selection) {
    var allExams = collectAllExams();
    var currentGroup =
      ORGAN_GROUPS.find(function (g) { return g.id === state.activeOrgan; }) || ORGAN_GROUPS[0];
    var groupExams = allExams
      .filter(currentGroup.match)
      .slice()
      .sort(function (a, b) {
        var modDiff = (MOD_ORDER[a.modality] || 99) - (MOD_ORDER[b.modality] || 99);
        if (modDiff !== 0) return modDiff;
        if (currentGroup.id === "digerente") {
          var subDiff = digerenteSubOrder(a) - digerenteSubOrder(b);
          if (subDiff !== 0) return subDiff;
        }
        return String(a.label || "").localeCompare(String(b.label || ""));
      });

    var availableMods = [];
    ["RX", "RMN", "TC", "ETG"].forEach(function (m) {
      if (groupExams.some(function (e) { return e.modality === m; })) {
        availableMods.push(m);
      }
    });

    els.districtBar.innerHTML = "";

    /* MODALITA A 2 STEP (DIGERENTE e OSTEOARTICOLARE/MSK) */
    if (currentGroup.twoStepModality) {
      els.districtBar.style.flexDirection = "column";
      els.districtBar.style.alignItems = "flex-start";
      els.districtBar.style.gap = "8px";

      var modRow = document.createElement("div");
      modRow.style.cssText = "display:flex;align-items:center;gap:8px;flex-wrap:wrap;";

      availableMods.forEach(function (m) {
        var isActive = state.activeModalityFilter === m;
        var countMod = groupExams.filter(function (e) { return e.modality === m; }).length;
        var mb = document.createElement("button");
        mb.type = "button";
        mb.className = "district-pill" + (isActive ? " is-active" : "");
        mb.style.fontWeight = "700";
        mb.innerHTML =
          "<span>" +
          escapeHtml(m) +
          '</span><span class="district-pill-tag" style="margin-left:5px;opacity:0.75;">' +
          countMod +
          "</span>";
        mb.addEventListener("click", function () {
          state.activeModalityFilter = m;
          var firstInMod = groupExams.find(function (e) { return e.modality === m; });
          if (firstInMod) {
            applySelection(buildSelectionFromExam(firstInMod), false);
          } else {
            renderDistrictBar(state.selection);
          }
          safeFocusInput();
        });
        modRow.appendChild(mb);
      });

      els.districtBar.appendChild(modRow);

      if (state.activeModalityFilter) {
        var examsInMod = groupExams.filter(function (e) {
          return e.modality === state.activeModalityFilter;
        });
        var examRow = document.createElement("div");
        examRow.style.cssText =
          "display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding-top:6px;border-top:1px solid var(--border-subtle);width:100%;";

        examsInMod.forEach(function (exam) {
          var pill = document.createElement("button");
          pill.type = "button";
          pill.className =
            "district-pill" +
            (selection && exam.id === selection.district.id ? " is-active" : "");
          pill.innerHTML = renderExamPillHtml(exam, false);
          pill.addEventListener("click", function () {
            applySelection(buildSelectionFromExam(exam), false);
            safeFocusInput();
          });
          examRow.appendChild(pill);
        });

        els.districtBar.appendChild(examRow);
      }
      return;
    }

    /* MODALITA DIRETTA PER GLI ALTRI ORGANI (CON ICONA MdC SU OGNI ESAME CHE LO PREVEDE) */
    els.districtBar.style.flexDirection = "row";
    els.districtBar.style.alignItems = "center";
    els.districtBar.style.gap = "";

    groupExams.forEach(function (exam) {
      var pill = document.createElement("button");
      pill.type = "button";
      pill.className =
        "district-pill" +
        (selection && exam.id === selection.district.id ? " is-active" : "");
      pill.innerHTML = renderExamPillHtml(exam, true);
      pill.addEventListener("click", function () {
        applySelection(buildSelectionFromExam(exam), false);
        safeFocusInput();
      });
      els.districtBar.appendChild(pill);
    });
  }

  function applySelection(selection, preserveUserText) {
    state.selection = selection;
    state.supplementalChoices = {};

    renderDistrictBar(selection);

    els.activeProtocolBadge.textContent = selection.module.version;

    if (els.mdcToggleBtn) {
      var showMdc = Boolean(selection.district.hasContrast);
      els.mdcToggleBtn.style.display = showMdc ? "inline-flex" : "none";
      if (!showMdc && state.contrastOpen) toggleContrastDrawer(false);
      else if (state.contrastOpen) recalculateContrast();
    }

    if (!preserveUserText) {
      var tpl = selection.module.defaultReportTemplate || { tecnica: "", reperti: "", conclusioni: "" };
      els.reportTecnica.value = tpl.tecnica || "";
      els.reportReperti.value = tpl.reperti || "";
      els.reportConclusioni.value = tpl.conclusioni || "";
    }

    renderRadsCard(null);
  }

  /* =========================================================
     CONTRASTO (FORMULA DI BOER + CKD-EPI 2021), PRECEDENTI, DETTATURA, COPIA
     ========================================================= */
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
        weightKg: els.mdcWeight ? els.mdcWeight.value : 75,
        heightCm: els.mdcHeight ? els.mdcHeight.value : "",
        creatinine: els.mdcCreatinine ? els.mdcCreatinine.value : "",
        age: els.mdcAge ? els.mdcAge.value : "",
        sex: els.mdcSex ? els.mdcSex.value : "M",
        directEgfr: els.mdcDirectEgfr ? els.mdcDirectEgfr.value : "",
        iodineConc: els.mdcIodineConc ? els.mdcIodineConc.value : 350
      });
      var volStr = String(result.volumeMl || "—");
      if (volStr !== "—" && volStr.toLowerCase().indexOf("ml") === -1) {
        volStr = volStr + " ml";
      }
      els.mdcRenalBadge.className = "mdc-renal-badge level-" + result.renal.level;
      els.mdcRenalBadge.textContent = result.renal.badge;
      els.mdcRenalNote.textContent = result.renal.note;
      els.mdcVolumeOut.textContent = volStr;
      els.mdcFlowOut.textContent = result.flowRate + " (" + result.cannula + ")";
      if (els.mdcBoerOut) {
        els.mdcBoerOut.textContent = result.dosingBasis || "—";
      }
      els.mdcPhasesOut.textContent = result.phases;
      els.mdcInsertBtn.setAttribute("data-tecnica-preview", result.tecnicaText);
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
  [
    els.mdcWeight,
    els.mdcHeight,
    els.mdcCreatinine,
    els.mdcAge,
    els.mdcSex,
    els.mdcDirectEgfr,
    els.mdcIodineConc
  ].forEach(function (inp) {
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
    return [
      d + "/" + mo + "/" + y,
      d + "-" + mo + "-" + y,
      d + "." + mo + "." + y,
      Number(d) + "/" + Number(mo) + "/" + y,
      y + "-" + mo + "-" + d
    ];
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
      els.priorFileName.textContent = state.priorFileName + (state.priorFileSize ? " (" + state.priorFileSize + ")" : "");
    }
    if (els.priorAnalyzeBtn) {
      els.priorAnalyzeBtn.style.display = !state.priorIsLoading && !state.priorLoadError && state.priorText ? "block" : "none";
      els.priorAnalyzeBtn.disabled = state.priorIsAnalyzing;
      els.priorAnalyzeBtn.textContent = state.priorIsAnalyzing
        ? "⏳ Analisi in corso..."
        : state.priorAnalyzed
        ? "🔄 Riesegui analisi"
        : "🔍 Analizza documentazione";
    }
    var last = normalizeForMatch(els.patientLastName && els.patientLastName.value);
    var first = normalizeForMatch(els.patientFirstName && els.patientFirstName.value);
    var dob = String((els.patientDob && els.patientDob.value) || "").trim();
    if (!last && !first && !dob) {
      els.priorMatchBadge.textContent = "📎 Allegato caricato — inserisci Cognome, Nome o Data di nascita sopra per convalidare.";
      return;
    }
    var haystack = normalizeForMatch(state.priorRawForMatch + " " + state.priorFileName);
    var ok =
      (!last || haystack.indexOf(last) !== -1) &&
      (!first || haystack.indexOf(first) !== -1) &&
      (!dob || extractDateVariants(dob).some(function (v) { return haystack.indexOf(normalizeForMatch(v)) !== -1; }));
    els.priorMatchBadge.textContent = ok
      ? "✅ Convalida paziente OK."
      : "⚠️ Verifica corrispondenza dati paziente nell'allegato.";
  }

  [els.patientLastName, els.patientFirstName, els.patientDob].forEach(function (inp) {
    if (inp) inp.addEventListener("input", updatePatientMatchUI);
  });

  if (els.priorRemoveBtn) {
    els.priorRemoveBtn.addEventListener("click", function () {
      state.priorText = "";
      state.priorFileName = "";
      state.targets = [];
      updatePatientMatchUI();
      renderTargetsChecklist();
      updateCopyButtonLock();
    });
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
      row.innerHTML =
        '<span class="target-dot"></span><div class="target-body"><div class="target-title">' +
        escapeHtml(t.label) +
        "</div></div>";
      els.targetsList.appendChild(row);
    });
  }

  function updateCopyButtonLock() {
    var unresolved = state.targets.filter(function (t) { return t.status === "pending"; }).length;
    els.copyRisBtn.disabled = unresolved > 0;
    els.copyBlockHint.style.display = unresolved > 0 ? "block" : "none";
    if (unresolved > 0) {
      els.copyBlockHint.textContent = "Blocco sicurezza: " + unresolved + " target ancora da riscontrare.";
    }
  }

  function checkLivePiiWarning() {
    if (!window.XWAY_PRIVACY) return;
    var check = window.XWAY_PRIVACY.detectPotentialPii(els.dictationInput.value);
    els.piiWarningBanner.style.display = check.hasPii ? "block" : "none";
    if (check.hasPii) {
      els.piiWarningText.textContent =
        "Rilevati possibili dati identificativi (" + check.labels.join(", ") + "): verranno oscurati localmente.";
    }
  }
  if (els.dictationInput) els.dictationInput.addEventListener("input", checkLivePiiWarning);

  async function runStructuring() {
    if (state.isGenerating) return;
    var rawDictation = els.dictationInput.value.trim();
    if (!rawDictation && !Object.keys(state.supplementalChoices).length) {
      setStatus("Detta o scrivi almeno un reperto nella casella a sinistra.", false);
      safeFocusInput();
      return;
    }
    var anon = window.XWAY_PRIVACY
      ? window.XWAY_PRIVACY.anonymizeClinicalText(rawDictation, { preserveExamDate: false })
      : { cleanText: rawDictation };
    state.isGenerating = true;
    els.structureBtn.disabled = true;
    setStatus("Strutturazione referto " + state.selection.module.version + "...", false);
    try {
      var res = await window.XWAY_GEMINI.generateStructuredReport({
        selection: state.selection,
        dictationText: anon.cleanText,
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
      els.reportTecnica.value = stripMarkdown(res.tecnica || els.reportTecnica.value);
      els.reportReperti.value = stripMarkdown(res.reperti || els.reportReperti.value);
      els.reportConclusioni.value = stripMarkdown(res.conclusioni || els.reportConclusioni.value);
      renderRadsCard(res.rads || null);
      setStatus("Referto strutturato pronto.", false);
    } catch (err) {
      setStatus("Errore generazione referto: " + err.message, false);
    } finally {
      state.isGenerating = false;
      els.structureBtn.disabled = false;
    }
  }
  if (els.structureBtn) els.structureBtn.addEventListener("click", runStructuring);

  function renderRadsCard(radsData) {
    state.radsState = radsData;
    var modObj = state.selection && state.selection.module;
    if (!modObj || !modObj.isRads) {
      els.radsCard.style.display = "none";
      return;
    }
    els.radsCard.style.display = "block";
    els.radsVersionLabel.textContent = modObj.version;
    els.radsScoreBox.textContent = radsData
      ? (radsData.proposedScore || "Proposta ACR pronta")
      : "In attesa dei reperti per calcolo proposta ACR";
  }

  async function copyTextToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      var t = document.createElement("textarea");
      t.value = text;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
  }

  if (els.sectionCopyButtons) {
    els.sectionCopyButtons.forEach(function (btn) {
      btn.addEventListener("click", async function () {
        var el = document.getElementById(btn.getAttribute("data-copy-target"));
        if (!el || !el.value.trim()) return;
        await copyTextToClipboard(stripMarkdown(el.value).trim());
        showToast("Sezione copiata");
      });
    });
  }

  async function confirmAndCopyForRis() {
    if (els.copyRisBtn.disabled) return;
    var blocks = [];
    if (els.reportTecnica.value.trim()) blocks.push("TECNICA" + NL + stripMarkdown(els.reportTecnica.value).trim());
    if (els.reportReperti.value.trim()) blocks.push("REPERTI" + NL + stripMarkdown(els.reportReperti.value).trim());
    if (els.reportConclusioni.value.trim()) blocks.push("CONCLUSIONI" + NL + stripMarkdown(els.reportConclusioni.value).trim());
    if (!blocks.length) return;
    await copyTextToClipboard(blocks.join(NL + NL));
    showToast("Copiato per RIS");
    resetWorkspaceForNextExam();
  }

  function resetWorkspaceForNextExam() {
    els.dictationInput.value = "";
    state.priorText = "";
    state.priorFileName = "";
    state.targets = [];
    state.supplementalChoices = {};
    updatePatientMatchUI();
    renderTargetsChecklist();
    updateCopyButtonLock();
    if (state.selection) applySelection(state.selection, false);
    safeFocusInput();
  }

  if (els.copyRisBtn) els.copyRisBtn.addEventListener("click", confirmAndCopyForRis);
  if (els.clearAllBtn) els.clearAllBtn.addEventListener("click", resetWorkspaceForNextExam);
  if (els.backToUpointBtn) {
    els.backToUpointBtn.addEventListener("click", function () {
      if (window.XWAY_SESSION && window.XWAY_SESSION.goBackToUpoint) window.XWAY_SESSION.goBackToUpoint();
      else window.location.href = "https://upoint-alpha.vercel.app/";
    });
  }

  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      if (e.shiftKey) runStructuring();
      else confirmAndCopyForRis();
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
    var DQ = String.fromCharCode(34);
    var AMP = String.fromCharCode(38);
    return String(str || "")
      .split("&").join(AMP + "amp;")
      .split("<").join(AMP + "lt;")
      .split(">").join(AMP + "gt;")
      .split(DQ).join(AMP + "quot;");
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

  /* BOOT */
  initTheme();
  var bootExams = collectAllExams();
  var firstExam = bootExams[0];
  state.activeOrgan = findOrganIdForItem(firstExam);
  renderOrganNav();
  applySelection(buildSelectionFromExam(firstExam), false);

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
})();
