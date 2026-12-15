(function () {
  const THEME_STORAGE_KEY = "xway_theme_v1";

  const FALLBACK_CATALOG = {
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

  const state = {
    user: null,
    theme: "blackboard",
    selection: null,
    priorText: "",
    priorDate: "",
    targets: [],
    supplementalChoices: {},
    radsState: null,
    isGenerating: false,
    contrastOpen: false
  };

  const els = {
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
    micBtn: document.getElementById("micBtn"),
    dictationInput: document.getElementById("dictationInput"),
    piiWarningBanner: document.getElementById("piiWarningBanner"),
    piiWarningText: document.getElementById("piiWarningText"),
    dictationStatus: document.getElementById("dictationStatus"),
    structureBtn: document.getElementById("structureBtn"),
    clearAllBtn: document.getElementById("clearAllBtn"),
    priorDropZone: document.getElementById("priorDropZone"),
    priorFileInput: document.getElementById("priorFileInput"),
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

  // --- 1. TEMA GIORNO / LAVAGNA (SCURO) ---
  const SUN_SVG =
    '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
    '<circle cx="12" cy="12" r="5"/>' +
    '<line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>' +
    '<line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>' +
    '<line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>' +
    '<line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>' +
    "</svg>";

  const MOON_SVG =
    '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>' +
    "</svg>";

  function applyTheme(nextTheme) {
    const validTheme = nextTheme === "day" ? "day" : "blackboard";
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
    let initial = "blackboard";
    try {
      const p = new URLSearchParams(window.location.search);
      const urlTheme = p.get("u_theme");
      const saved = localStorage.getItem(THEME_STORAGE_KEY) || localStorage.getItem("upoint_theme");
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

  // --- 2. RESOLVER SICURO METODICA + DISTRETTO (con fallback integrato) ---
  function safeGetDistricts(modKey) {
    if (window.XWAY_RADS_CATALOG && typeof window.XWAY_RADS_CATALOG.getDistrictsForModality === "function") {
      const list = window.XWAY_RADS_CATALOG.getDistrictsForModality(modKey);
      if (Array.isArray(list) && list.length) return list;
    }
    return FALLBACK_CATALOG[modKey] || FALLBACK_CATALOG.RMN;
  }

  function safeResolveSelection(modKey, districtId) {
    if (window.XWAY_RADS_CATALOG && typeof window.XWAY_RADS_CATALOG.resolveSelection === "function") {
      try {
        const res = window.XWAY_RADS_CATALOG.resolveSelection(modKey, districtId);
        if (res && res.district && res.module) return res;
      } catch (e) {}
    }
    const cleanMod = FALLBACK_CATALOG[modKey] ? modKey : "RMN";
    const list = FALLBACK_CATALOG[cleanMod];
    const dist = list.find(function (d) { return d.id === districtId; }) || list[0];
    const isRads = dist.badge !== "Standard";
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
        const res = window.XWAY_RADS_CATALOG.resolveFromUrlParams(window.location.search);
        if (res && res.district && res.module) return res;
      } catch (e) {}
    }
    const params = new URLSearchParams(window.location.search);
    const mod = String(params.get("mod") || "RMN").toUpperCase();
    const dist = String(params.get("distretto") || "").toLowerCase();
    return safeResolveSelection(mod, dist);
  }

  function applySelection(selection, preserveUserText) {
    state.selection = selection;
    state.supplementalChoices = {};

    els.modalityButtons.forEach(function (btn) {
      const isMatch = btn.getAttribute("data-modality") === selection.modality;
      btn.classList.toggle("is-active", isMatch);
    });

    const districts = safeGetDistricts(selection.modality);
    els.districtBar.innerHTML = "";
    districts.forEach(function (dist) {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "district-pill" + (dist.id === selection.district.id ? " is-active" : "");
      pill.innerHTML =
        "<span>" + escapeHtml(dist.label) + "</span>" +
        '<span class="district-pill-tag">' + escapeHtml(dist.badge) + "</span>";
      pill.addEventListener("click", function () {
        const nextSel = safeResolveSelection(selection.modality, dist.id);
        applySelection(nextSel, false);
        safeFocusInput();
      });
      els.districtBar.appendChild(pill);
    });

    els.activeProtocolBadge.textContent = selection.module.version;

    // Pillola MdC: visibile per TC e RMN (o sempre cliccabile su esami contrastografici)
    if (els.mdcToggleBtn) {
      const showMdc = selection.modality === "TC" || selection.modality === "RMN" || Boolean(selection.district.hasContrast);
      els.mdcToggleBtn.style.display = showMdc ? "inline-flex" : "none";
      if (!showMdc && state.contrastOpen) {
        toggleContrastDrawer(false);
      } else if (state.contrastOpen) {
        recalculateContrast();
      }
    }

    if (!preserveUserText) {
      const tpl = selection.module.defaultReportTemplate || { tecnica: "", reperti: "", conclusioni: "" };
      els.reportTecnica.value = tpl.tecnica || "";
      els.reportReperti.value = tpl.reperti || "";
      els.reportConclusioni.value = tpl.conclusioni || "";
    }

    renderRadsCard(null);
  }

  els.modalityButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const mod = btn.getAttribute("data-modality");
      const districts = safeGetDistricts(mod);
      if (districts.length) {
        const nextSel = safeResolveSelection(mod, districts[0].id);
        applySelection(nextSel, false);
        safeFocusInput();
      }
    });
  });

  // --- 3. TOOL OPZIONALE "💧 MdC & FASI" (100% LOCALE) ---
  function toggleContrastDrawer(forceState) {
    state.contrastOpen = typeof forceState === "boolean" ? forceState : !state.contrastOpen;
    if (els.mdcDrawer) els.mdcDrawer.classList.toggle("is-open", state.contrastOpen);
    if (els.mdcToggleBtn) els.mdcToggleBtn.classList.toggle("is-active", state.contrastOpen);
    if (state.contrastOpen) recalculateContrast();
  }

  function recalculateContrast() {
    if (!state.selection) return;
    if (window.XWAY_CONTRAST && typeof window.XWAY_CONTRAST.computeProtocol === "function") {
      const result = window.XWAY_CONTRAST.computeProtocol({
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
      const w = Number(els.mdcWeight.value) || 75;
      const isRm = state.selection.modality === "RMN";
      const vol = isRm ? Math.min(Math.round(w * 0.2), 20) : Math.min(Math.round(w * 1.3), 130);
      els.mdcVolumeOut.textContent = vol + " ml";
      els.mdcFlowOut.textContent = isRm ? "2.0–2.5 ml/s" : "3.5–4.0 ml/s";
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
      const txt = els.mdcInsertBtn.getAttribute("data-tecnica-preview");
      if (txt) {
        els.reportTecnica.value = txt;
        showToast("Tecnica con MdC inserita");
      }
    });
  }

  // --- 4. PRECEDENTI & CHECKLIST ---
  async function handlePriorFile(file) {
    if (!file) return;
    setStatus("Lettura e anonimizzazione locale del precedente in corso...", false);
    try {
      if (!window.XWAY_PRIOR_READER) {
        throw new Error("Modulo lettura file non disponibile: usa 'Incolla testo'.");
      }
      const res = await window.XWAY_PRIOR_READER.readAndAnonymizeFile(file);
      await ingestAnonymizedPrior(res.cleanText, res.examDate, res.redactionsCount);
    } catch (err) {
      setStatus("Errore lettura precedente: " + err.message, false);
    }
  }

  async function ingestAnonymizedPrior(cleanText, examDate, redactionsCount) {
    state.priorText = cleanText;
    state.priorDate = examDate || "data non specificata";
    els.priorInfoBadge.style.display = "block";
    els.priorInfoBadge.textContent =
      "Precedente del " +
      state.priorDate +
      " caricato in memoria effimera" +
      (redactionsCount > 0 ? " (" + redactionsCount + " dati anagrafici oscurati localmente)" : "");

    setStatus("Estrazione target clinici da rivalutare dal precedente...", false);
    try {
      const extracted = await window.XWAY_GEMINI.extractPriorTargets(
        state.priorText,
        state.priorDate,
        state.selection
      );
      state.priorDate = extracted.examDate || state.priorDate;
      state.targets = extracted.targets || [];
      renderTargetsChecklist();
      updateCopyButtonLock();
      setStatus("Checklist del precedente pronta (" + state.targets.length + " target da riscontrare).", false);
      safeFocusInput();
    } catch (err) {
      setStatus("Errore analisi precedente: " + err.message, false);
    }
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
      const row = document.createElement("div");
      row.className = "target-item is-" + t.status;

      const dot = document.createElement("span");
      dot.className = "target-dot";

      const body = document.createElement("div");
      body.className = "target-body";
      body.innerHTML =
        '<div class="target-title">' + escapeHtml(t.label) + "</div>" +
        (t.note ? '<div class="target-note">' + escapeHtml(t.note) + "</div>" : "");

      const actions = document.createElement("div");
      actions.className = "target-actions";

      if (t.status === "pending") {
        const naBtn = document.createElement("button");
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
        const resetBtn = document.createElement("button");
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
    const unresolvedCount = state.targets.filter(function (t) {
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

  let dragCounter = 0;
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
    const files = e.dataTransfer && e.dataTransfer.files;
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
      const isHidden = els.priorPasteAreaWrap.style.display === "none";
      els.priorPasteAreaWrap.style.display = isHidden ? "block" : "none";
      if (isHidden) els.priorPasteInput.focus();
    });
  }
  if (els.priorAnalyzePasteBtn) {
    els.priorAnalyzePasteBtn.addEventListener("click", async function () {
      const raw = els.priorPasteInput.value.trim();
      if (!raw) return;
      const anon = window.XWAY_PRIVACY
        ? window.XWAY_PRIVACY.anonymizeClinicalText(raw, { preserveExamDate: true })
        : { cleanText: raw, examDate: "", redactionsCount: 0 };
      els.priorPasteAreaWrap.style.display = "none";
      els.priorPasteInput.value = "";
      await ingestAnonymizedPrior(anon.cleanText, anon.examDate, anon.redactionsCount);
    });
  }

  // --- 5. CONTROLLO PII & STRUTTURAZIONE AI ---
  function checkLivePiiWarning() {
    if (!window.XWAY_PRIVACY) return;
    const check = window.XWAY_PRIVACY.detectPotentialPii(els.dictationInput.value);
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
    const rawDictation = els.dictationInput.value.trim();
    if (!rawDictation && !Object.keys(state.supplementalChoices).length) {
      setStatus("Detta o scrivi almeno un reperto nella casella a sinistra.", false);
      safeFocusInput();
      return;
    }

    const anonDictation = window.XWAY_PRIVACY
      ? window.XWAY_PRIVACY.anonymizeClinicalText(rawDictation, { preserveExamDate: false })
      : { cleanText: rawDictation };

    state.isGenerating = true;
    els.structureBtn.disabled = true;
    setStatus("Strutturazione referto e verifica criteri " + state.selection.module.version + "...", false);

    try {
      const response = await window.XWAY_GEMINI.generateStructuredReport({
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
          const found = state.targets.find(function (t) {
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
      setStatus("Referto strutturato pronto. Controlla il testo a destra e premi Conferma e Copia per RIS.", false);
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
    const modObj = state.selection && state.selection.module;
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

    const isCalc = radsData.scoreCalculable !== false;
    els.radsScoreBox.className = "rads-score-box " + (isCalc ? "is-ready" : "is-missing");
    els.radsScoreBox.textContent = radsData.proposedScore || (isCalc ? "Proposta ACR pronta" : "Score non calcolabile — dato mancante");

    els.radsBreakdownList.innerHTML = "";
    (radsData.extractedParameters || []).forEach(function (param) {
      const chip = document.createElement("span");
      chip.className = "param-chip";
      chip.textContent = param.label + ": " + param.value;
      els.radsBreakdownList.appendChild(chip);
    });

    els.radsMissingChips.innerHTML = "";
    (radsData.missingParameters || []).forEach(function (miss) {
      const wrap = document.createElement("div");
      wrap.className = "missing-param-group";

      const title = document.createElement("div");
      title.className = "missing-param-title";
      title.textContent = miss.prompt || ("Dato mancante: " + miss.key);
      wrap.appendChild(title);

      const btnRow = document.createElement("div");
      btnRow.className = "missing-param-choices";
      (miss.choices || []).forEach(function (choiceLabel) {
        const cBtn = document.createElement("button");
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

  // --- 6. CHIUSURA LAMPO "CONFERMA E COPIA PER RIS [Ctrl+Invio]" ---
  function buildCleanRisPlainText() {
    const tec = stripMarkdown(els.reportTecnica.value).trim();
    const rep = stripMarkdown(els.reportReperti.value).trim();
    const con = stripMarkdown(els.reportConclusioni.value).trim();

    const blocks = [];
    if (tec) blocks.push("TECNICA\n" + tec);
    if (rep) blocks.push("REPERTI\n" + rep);
    if (con) blocks.push("CONCLUSIONI\n" + con);

    return blocks.join("\n\n");
  }

  async function confirmAndCopyForRis() {
    if (els.copyRisBtn.disabled) return;
    const plainText = buildCleanRisPlainText();
    if (!plainText) return;

    try {
      await navigator.clipboard.writeText(plainText);
    } catch (e) {
      const temp = document.createElement("textarea");
      temp.value = plainText;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
    }

    showToast("✓ Copiato negli appunti RIS — Schermata azzerata per il prossimo esame");
    resetWorkspaceForNextExam();
  }

  function resetWorkspaceForNextExam() {
    if (window.XWAY_DICTATION && typeof window.XWAY_DICTATION.stopRecording === "function") {
      window.XWAY_DICTATION.stopRecording();
    }
    els.dictationInput.value = "";
    els.piiWarningBanner.style.display = "none";
    state.priorText = "";
    state.priorDate = "";
    state.targets = [];
    state.supplementalChoices = {};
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
      els.loginError.textContent = "";
      try {
        const user = await window.XWAY_SESSION.loginWithEmailPassword(
          els.loginEmail.value.trim(),
          els.loginPassword.value
        );
        state.user = user;
        els.loginOverlay.classList.remove("is-visible");
        safeFocusInput();
      } catch (err) {
        els.loginError.textContent = err.message;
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
      .replace(/\r\n/g, "\n");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&")
      .replace(/</g, "<")
      .replace(/>/g, ">")
      .replace(/"/g, """);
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

  // --- 7. AVVIO IMMEDIATO UI ---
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
          els.loginOverlay.classList.add("is-visible");
          return;
        }
        state.user = user;
        els.loginOverlay.classList.remove("is-visible");
        safeFocusInput();
      })
      .catch(function () {
        els.loginOverlay.classList.add("is-visible");
      });
  }
})();
