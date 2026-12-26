<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>XWAY — Refertazione Radiologica Veloce</title>
  <link rel="stylesheet" href="css/darkroom.css?v=2.9" />
</head>
<body data-theme="blackboard">
  <!-- BARRA DIAGNOSTICA VISIBILE SOLO IN CASO DI FILE MANCANTE SU GITHUB/VERCEL -->
  <div id="xwayBootErrorBar" style="display:none;background:#991b1b;color:#fef2f2;padding:10px 16px;font-size:13px;font-weight:700;border-bottom:2px solid #ef4444;z-index:99999;position:relative;"></div>

  <script>
    window.__xwayScriptErrors = [];
    window.addEventListener("error", function (ev) {
      var target = ev && ev.target;
      var msg = "";
      if (target && (target.tagName === "SCRIPT" || target.tagName === "LINK")) {
        msg = "File non trovato su GitHub/Vercel: " + (target.src || target.href);
      } else if (ev && ev.message) {
        msg = "Errore JS: " + ev.message + (ev.filename ? " (" + ev.filename.split("/").pop() + ":" + ev.lineno + ")" : "");
      }
      if (msg) {
        window.__xwayScriptErrors.push(msg);
        var bar = document.getElementById("xwayBootErrorBar");
        if (bar) {
          bar.style.display = "block";
          bar.textContent = "⚠️ " + window.__xwayScriptErrors.join("  |  ");
        }
      }
    }, true);
  </script>

  <!-- OVERLAY DRAG & DROP GLOBALE -->
  <div class="global-drop-overlay" id="globalDropOverlay">
    <div class="drop-box-frame">Rilascia qui il referto precedente (.PDF, .DOCX, .TXT) — Verifica paziente & anonimizzazione locale</div>
  </div>

  <!-- TOPBAR MINIMALISTA -->
  <header class="topbar">
    <div class="topbar-left">
      <button type="button" class="u-tactile-btn" id="backToUpointBtn" title="Torna a Upoint" aria-label="Torna a Upoint">
        <span>U</span>
        <span class="u-tactile-dot" aria-hidden="true"></span>
      </button>

      <div class="xway-brand-badge" title="XWAY — Refertazione Radiologica Veloce">
        <svg width="38" height="24" viewBox="0 0 42 28" fill="none" aria-hidden="true">
          <path d="M16 5L4 23" stroke="#facc15" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M4 5L16 23L22 11L28 23L38 5" stroke="#facc15" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
    </div>

    <!-- LIVELLO 1: SOLO ICONE ORGANO/DISTRETTO (popolate dinamicamente da js/app.js v2.0.9) -->
    <nav class="modality-nav" aria-label="Distretto anatomico"></nav>

    <div class="topbar-right">
      <button type="button" class="mdc-pill-btn" id="mdcToggleBtn" title="Calcolatore locale volume MdC, flussi e fasi">💧 MdC</button>
      <span class="protocol-badge" id="activeProtocolBadge">ACR PI-RADS v2.1</span>
      <button
        type="button"
        class="theme-toggle-btn"
        id="themeToggleBtn"
        title="Passa a modalità Giorno (chiara)"
        aria-label="Cambia tema Giorno / Lavagna"
      ></button>
    </div>
  </header>

  <!-- LIVELLO 2: SOTTO-BARRA TECNICHE / ESAMI PER L'ORGANO SELEZIONATO -->
  <div class="district-subbar" id="districtBar"></div>

  <!-- TOOL OPZIONALE MdC & FASI (100% LOCALE) -->
  <section class="mdc-drawer" id="mdcDrawer" aria-label="Calcolo mezzo di contrasto">
    <div class="mdc-grid">
      <div class="mdc-field">
        <label for="mdcWeight">Peso (kg)</label>
        <input id="mdcWeight" type="number" min="20" max="250" value="75" />
      </div>
      <div class="mdc-field">
        <label for="mdcCreatinine">Creatinina (mg/dL)</label>
        <input id="mdcCreatinine" type="number" step="0.01" min="0.2" max="15" placeholder="Es. 0.95" />
      </div>
      <div class="mdc-field">
        <label for="mdcAge">Età (anni)</label>
        <input id="mdcAge" type="number" min="18" max="115" placeholder="Es. 68" />
      </div>
      <div class="mdc-field">
        <label for="mdcSex">Sesso</label>
        <select id="mdcSex">
          <option value="M">M</option>
          <option value="F">F</option>
        </select>
      </div>
      <div class="mdc-field">
        <label for="mdcDirectEgfr">oppure eGFR diretto</label>
        <input id="mdcDirectEgfr" type="number" min="5" max="160" placeholder="ml/min" />
      </div>
      <div class="mdc-field">
        <label for="mdcIodineConc">Concentrazione TC</label>
        <select id="mdcIodineConc">
          <option value="300">300 mgI/mL</option>
          <option value="350" selected>350 mgI/mL</option>
          <option value="370">370 mgI/mL</option>
          <option value="400">400 mgI/mL</option>
        </select>
      </div>
      <div class="mdc-output-box">
        <div>
          <span class="mdc-renal-badge level-neutral" id="mdcRenalBadge">eGFR non inserito</span>
          <div style="font-size:11.5px;color:var(--text-soft);margin-top:4px;" id="mdcRenalNote"></div>
          <div style="font-size:12px;margin-top:4px;">
            <strong>Volume:</strong> <span id="mdcVolumeOut">—</span> ·
            <strong>Flusso:</strong> <span id="mdcFlowOut">—</span>
          </div>
          <div style="font-size:11.5px;color:var(--text-soft);margin-top:2px;">
            <strong>Fasi:</strong> <span id="mdcPhasesOut">—</span>
          </div>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn-primary-amber" id="mdcInsertBtn" style="padding:7px 12px;font-size:12px;">Inserisci in Tecnica</button>
          <button type="button" class="btn-ghost" id="mdcCloseBtn" style="padding:7px 10px;font-size:12px;">Chiudi</button>
        </div>
      </div>
    </div>
    <div class="mdc-disclaimer">Suggerimento tecnico orientativo — da validare in base ad accesso venoso, concentrazione del mezzo di contrasto e protocollo locale.</div>
  </section>

  <!-- WORKSPACE 30% SINISTRA / 70% DESTRA -->
  <main class="workspace">
    <!-- COLONNA SINISTRA (30%) -->
    <section class="col-left">
      <!-- 1. VERIFICA PAZIENTE (100% LOCALE, MAI INVIATA ALL'AI) -->
      <div class="card-box" id="patientCheckCard">
        <div class="card-header-row">
          <span class="card-label">1. Paziente in esame (verifica locale)</span>
          <span style="font-size:10.5px;color:var(--text-soft);">🔒 Mai inviato a Gemini</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
          <input
            id="patientLastName"
            type="text"
            autocomplete="off"
            placeholder="Cognome"
            style="width:100%;padding:7px 9px;border-radius:8px;border:1px solid var(--border-subtle);background:var(--bg-elevated);color:var(--text-primary);font-size:12.5px;"
          />
          <input
            id="patientFirstName"
            type="text"
            autocomplete="off"
            placeholder="Nome"
            style="width:100%;padding:7px 9px;border-radius:8px;border:1px solid var(--border-subtle);background:var(--bg-elevated);color:var(--text-primary);font-size:12.5px;"
          />
        </div>
        <input
          id="patientDob"
          type="text"
          autocomplete="off"
          placeholder="Data di nascita (GG/MM/AAAA)"
          style="width:100%;padding:7px 9px;border-radius:8px;border:1px solid var(--border-subtle);background:var(--bg-elevated);color:var(--text-primary);font-size:12.5px;"
        />
      </div>

      <!-- 2. REFERTO PRECEDENTE & CHECKLIST OBBLIGATORIA (VALUTAZIONE PRELIMINARE) -->
      <div class="card-box">
        <div class="card-header-row">
          <span class="card-label">2. Precedente & Target (preliminare)</span>
          <button type="button" class="mini-chip-btn" id="priorPasteToggleBtn">Incolla testo</button>
        </div>
        <div class="prior-dropzone" id="priorDropZone">
          Trascina qui o clicca per caricare precedente (.PDF, .DOCX, .TXT)
        </div>
        <input type="file" id="priorFileInput" accept=".pdf,.docx,.txt,application/pdf,text/plain" style="display:none;" />

        <!-- SCHEDA FILE CARICATO + MATCH PAZIENTE + PULSANTE ANALIZZA -->
        <div id="priorLoadedCard" style="display:none;margin-top:6px;padding:9px 10px;border-radius:10px;border:1px solid var(--border-strong);background:var(--bg-elevated);">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <div style="font-size:12px;font-weight:700;color:var(--text-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
              📄 <span id="priorFileName">—</span>
            </div>
            <button type="button" class="mini-chip-btn" id="priorRemoveBtn" title="Rimuovi file caricato">✕ Rimuovi</button>
          </div>
          <div id="priorMatchBadge" style="margin-top:6px;font-size:11.5px;font-weight:700;padding:6px 8px;border-radius:7px;"></div>
          <button
            type="button"
            class="btn-primary-amber"
            id="priorAnalyzeBtn"
            style="display:none;margin-top:8px;padding:8px 12px;font-size:12.5px;width:100%;"
          >
            🔍 Analizza documentazione
          </button>
        </div>

        <div id="priorPasteAreaWrap" style="display:none;margin-top:8px;">
          <textarea id="priorPasteInput" rows="3" class="dictation-textarea" style="min-height:74px;font-size:12.5px;" placeholder="Incolla qui il testo del referto precedente..."></textarea>
          <button type="button" class="btn-primary-amber" id="priorAnalyzePasteBtn" style="margin-top:6px;padding:7px 12px;font-size:12px;width:100%;">Carica testo per verifica</button>
        </div>
        <div class="prior-info-badge" id="priorInfoBadge" style="display:none;"></div>
      </div>

      <div class="card-box" id="targetsCard" style="display:none;">
        <div class="card-header-row">
          <span class="card-label" style="color:var(--accent-amber);">Target da riscontrare</span>
        </div>
        <div id="targetsList"></div>
      </div>

      <!-- 3. DETTATURA / APPUNTI RAPIDI -->
      <div class="card-box">
        <div class="card-header-row">
          <span class="card-label">3. Dettatura / Appunti Rapidi</span>
          <button type="button" class="mic-btn" id="micBtn" aria-pressed="false">
            <span>🎙️</span>
            <span data-mic-label>Detta [F9]</span>
          </button>
        </div>
        <textarea
          id="dictationInput"
          class="dictation-textarea"
          autofocus
          placeholder="Detta col Philips/Dragon o scrivi qui a ruota libera (es. 'Nodulo 13 mm zona periferica posteriore sinistra, T2 4, DWI 4, DCE positivo, vescicole seminali libere')..."
        ></textarea>
        <div class="pii-banner" id="piiWarningBanner" style="display:none;">
          <span id="piiWarningText"></span>
        </div>
        <div class="status-line" id="dictationStatus">Cursore attivo: pronto per dettino Philips/Dragon o tastiera.</div>
        <div class="left-actions">
          <button type="button" class="btn-primary-amber" id="structureBtn">⚡ Struttura Referto [Ctrl+Shift+Invio]</button>
          <button type="button" class="btn-ghost" id="clearAllBtn" title="Azzera tutto">Reset</button>
        </div>
      </div>

      <!-- 4. SCHEDA TRASPARENTE ACR RADS -->
      <div class="card-box" id="radsCard">
        <div class="card-header-row">
          <span class="card-label">Scomposizione Criteri</span>
          <span style="font-family:monospace;font-size:11px;color:var(--text-soft);" id="radsVersionLabel">ACR PI-RADS v2.1</span>
        </div>
        <div class="rads-score-box is-neutral" id="radsScoreBox">In attesa dei reperti per calcolo proposta ACR</div>
        <div class="rads-breakdown" id="radsBreakdownList"></div>
        <div id="radsMissingChips"></div>
      </div>
    </section>

    <!-- COLONNA DESTRA (70%): REFERTO EDITABILE -->
    <section class="col-right">
      <div class="report-section">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <label for="reportTecnica">Tecnica</label>
          <button type="button" class="mini-chip-btn section-copy-btn" data-copy-target="reportTecnica">📋 Copia</button>
        </div>
        <textarea id="reportTecnica" class="report-textarea" rows="3"></textarea>
      </div>

      <div class="report-section" style="flex:1;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <label for="reportReperti">Reperti</label>
          <button type="button" class="mini-chip-btn section-copy-btn" data-copy-target="reportReperti">📋 Copia</button>
        </div>
        <textarea id="reportReperti" class="report-textarea" rows="12" style="height:100%;min-height:240px;"></textarea>
      </div>

      <div class="report-section">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <label for="reportConclusioni">Conclusioni</label>
          <button type="button" class="mini-chip-btn section-copy-btn" data-copy-target="reportConclusioni">📋 Copia</button>
        </div>
        <textarea id="reportConclusioni" class="report-textarea" rows="4"></textarea>
      </div>

      <div class="report-footer">
        <div class="copy-block-hint" id="copyBlockHint" style="display:none;"></div>
        <button type="button" class="copy-ris-btn" id="copyRisBtn">Conferma e Copia per RIS [Ctrl+Invio]</button>
      </div>
    </section>
  </main>

  <div class="copy-toast" id="copyFlashToast"></div>

  <!-- LIBRERIA PDF.JS (LETTURA PDF 100% LOCALE NEL BROWSER) -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
  <script>
    if (window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions) {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    }
  </script>

  <!-- MODULI CORE XWAY -->
  <script src="js/config.js?v=2.9"></script>
  <script src="js/session.js?v=2.9"></script>
  <script src="js/privacy-guard.js?v=2.9"></script>
  <script src="js/prior-reader.js?v=2.9"></script>
  <script src="js/dictation.js?v=2.9"></script>
  <script src="js/contrast-helper.js?v=2.9"></script>

  <!-- CATALOGO ACR RADS + TEMPLATE NON-RADS -->
  <script src="rads/pirads.js?v=2.9"></script>
  <script src="rads/lirads.js?v=2.9"></script>
  <script src="rads/birads.js?v=2.9"></script>
  <script src="rads/tirads.js?v=2.9"></script>
  <script src="rads/orads.js?v=2.9"></script>
  <script src="rads/bosniak.js?v=2.9"></script>
  <script src="rads/lungrads.js?v=2.9"></script>
  <script src="rads/crads.js?v=2.9"></script>
  <script src="rads/general-ct.js?v=2.9"></script>
  <script src="rads/general-mri.js?v=2.9"></script>
  <script src="rads/general-us.js?v=2.9"></script>
  <script src="rads/general-rx.js?v=2.9"></script>
  <script src="rads/index.js?v=2.9"></script>

  <!-- REGISTRO TEMPLATE PREDEFINITI (TC / ETG / RX / RMN) -->
  <script src="templates/index.js?v=2.9"></script>

  <!-- TC -->
  <script src="templates/tc/angio_tc_aorta_aaii.js?v=2.9"></script>
  <script src="templates/tc/angio_tc_tep.js?v=2.9"></script>
  <script src="templates/tc/tc_colonna_cervicale.js?v=2.9"></script>
  <script src="templates/tc/tc_massiccio_facciale.js?v=2.9"></script>
  <script src="templates/tc/tc_orecchio.js?v=2.9"></script>
  <script src="templates/tc/tc_torace_lungrads.js?v=2.9"></script>
  <script src="templates/tc/tc_total_body.js?v=2.9"></script>
  <script src="templates/tc/uro_tc.js?v=2.9"></script>
  <script src="templates/tc/tc_pancreas.js?v=2.9"></script>

  <!-- ETG -->
  <script src="templates/eco/ceus_fegato_lirads.js?v=2.9"></script>
  <script src="templates/eco/eco_addome_completo.js?v=2.9"></script>
  <script src="templates/eco/eco_colica_renale.js?v=2.9"></script>
  <script src="templates/eco/eco_fegato_shearwave.js?v=2.9"></script>
  <script src="templates/eco/eco_mammella.js?v=2.9"></script>
  <script src="templates/eco/eco_sorveglianza_hcc_lirads.js?v=2.9"></script>
  <script src="templates/eco/eco_spalla_ginocchio.js?v=2.9"></script>
  <script src="templates/eco/eco_vescica_prostata.js?v=2.9"></script>
  <script src="templates/eco/eco_testicolo_scroto.js?v=2.9"></script>

  <!-- RX -->
  <script src="templates/rx/rx_addome_vuoto.js?v=2.9"></script>
  <script src="templates/rx/rx_bacino.js?v=2.9"></script>
  <script src="templates/rx/rx_cistouretrografia_minzionale.js?v=2.9"></script>
  <script src="templates/rx/rx_colonna.js?v=2.9"></script>
  <script src="templates/rx/rx_controllo_ortopedico.js?v=2.9"></script>
  <script src="templates/rx/rx_mammografia.js?v=2.9"></script>
  <script src="templates/rx/rx_torace.js?v=2.9"></script>

  <!-- RMN -->
  <script src="templates/rm/rm_bacino.js?v=2.9"></script>
  <script src="templates/rm/rm_caviglia.js?v=2.9"></script>
  <script src="templates/rm/rm_colangio.js?v=2.9"></script>
  <script src="templates/rm/rm_colonna.js?v=2.9"></script>
  <script src="templates/rm/rm_encefalo.js?v=2.9"></script>
  <script src="templates/rm/rm_entero.js?v=2.9"></script>
  <script src="templates/rm/rm_fegato.js?v=2.9"></script>
  <script src="templates/rm/rm_pancreas.js?v=2.9"></script>
  <script src="templates/rm/rm_ginocchio.js?v=2.9"></script>
  <script src="templates/rm/rm_gomito.js?v=2.9"></script>
  <script src="templates/rm/rm_mammella.js?v=2.9"></script>
  <script src="templates/rm/rm_pelvi_femminile.js?v=2.9"></script>
  <script src="templates/rm/rm_endometriosi.js?v=2.9"></script>
  <script src="templates/rm/rm_piede.js?v=2.9"></script>
  <script src="templates/rm/rm_polso_mano.js?v=2.9"></script>
  <script src="templates/rm/rm_prostata.js?v=2.9"></script>
  <script src="templates/rm/rm_retto.js?v=2.9"></script>
  <script src="templates/rm/rm_spalla.js?v=2.9"></script>
  <script src="templates/rm/rm_vescica.js?v=2.9"></script>

  <script src="js/gemini-rads.js?v=2.9"></script>
  <script src="js/app.js?v=2.9"></script>

  <script>
    if (!window.__xwayAppBooted) {
      var bar = document.getElementById("xwayBootErrorBar");
      if (bar) {
        bar.style.display = "block";
        if (!bar.textContent) {
          bar.textContent = "⚠️ js/app.js non è stato caricato: controlla su GitHub che il file sia in js/app.js";
        }
      }
    }
  </script>
</body>
</html>
