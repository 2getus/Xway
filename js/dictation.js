window.XWAY_DICTATION = (function () {
  let recognition = null;
  let isRecording = false;
  let targetTextarea = null;
  let micButton = null;
  let onStatusChange = null;
  let onTranscriptUpdate = null;

  function isTextEditingElement(el) {
    if (!el) return false;
    const tag = String(el.tagName || "").toUpperCase();
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
    if (el.isContentEditable) return true;
    return false;
  }

  function focusInputBox() {
    if (!targetTextarea) return;
    setTimeout(function () {
      try {
        targetTextarea.focus();
        const len = targetTextarea.value.length;
        targetTextarea.setSelectionRange(len, len);
      } catch (e) {}
    }, 30);
  }

  function setRecordingState(active, statusText) {
    isRecording = active;
    if (micButton) {
      micButton.classList.toggle("is-recording", active);
      micButton.setAttribute("aria-pressed", active ? "true" : "false");
      const labelEl = micButton.querySelector("[data-mic-label]");
      if (labelEl) {
        labelEl.textContent = active ? "In ascolto (F9 per stop)" : "Detta [F9]";
      }
    }
    if (typeof onStatusChange === "function" && statusText) {
      onStatusChange(statusText, active);
    }
  }

  function toggleRecording() {
    if (!recognition) {
      if (typeof onStatusChange === "function") {
        onStatusChange("Microfono browser non disponibile: usa il dettino Philips/Dragon direttamente nel campo attivo.", false);
      }
      focusInputBox();
      return;
    }

    if (isRecording) {
      try {
        recognition.stop();
      } catch (e) {}
    } else {
      try {
        recognition.start();
        setRecordingState(true, "Microfono USB attivo: parla pure...");
      } catch (e) {
        setRecordingState(false, "Impossibile avviare il microfono browser.");
      }
    }
  }

  function stopRecording() {
    if (recognition && isRecording) {
      try {
        recognition.stop();
      } catch (e) {}
    }
  }

  function init(opts) {
    const options = opts || {};
    targetTextarea = options.textarea || null;
    micButton = options.micButton || null;
    onStatusChange = options.onStatusChange || null;
    onTranscriptUpdate = options.onTranscriptUpdate || null;

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec) {
      recognition = new SpeechRec();
      recognition.lang = "it-IT";
      recognition.continuous = true;
      recognition.interimResults = false;

      recognition.onresult = function (event) {
        if (!targetTextarea) return;
        let finalChunk = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalChunk += event.results[i][0].transcript + " ";
          }
        }
        const cleanChunk = finalChunk.trim();
        if (cleanChunk) {
          const current = targetTextarea.value.trim();
          targetTextarea.value = current ? current + " " + cleanChunk : cleanChunk;
          if (typeof onTranscriptUpdate === "function") {
            onTranscriptUpdate(targetTextarea.value);
          }
        }
      };

      recognition.onerror = function (ev) {
        setRecordingState(false, "Errore microfono (" + (ev && ev.error ? ev.error : "permesso") + ").");
      };

      recognition.onend = function () {
        setRecordingState(false, "Dettatura in pausa. Premi F9 o clicca il microfono per riprendere.");
      };
    }

    if (micButton) {
      micButton.addEventListener("click", function () {
        toggleRecording();
      });
    }

    document.addEventListener("keydown", function (e) {
      // F9 attiva/ferma il microfono ovunque, anche con autofocus attivo nella casella di testo
      if (e.key === "F9") {
        e.preventDefault();
        toggleRecording();
        return;
      }

      // Barra spaziatrice attiva/ferma il microfono SOLO quando il cursore è fuori dai campi di testo
      if (e.code === "Space" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (!isTextEditingElement(document.activeElement)) {
          e.preventDefault();
          toggleRecording();
        }
      }
    });

    focusInputBox();
  }

  return {
    init: init,
    focusInputBox: focusInputBox,
    toggleRecording: toggleRecording,
    stopRecording: stopRecording
  };
})();
