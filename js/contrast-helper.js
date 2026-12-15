window.XWAY_CONTRAST = (function () {
  const ORGAN_PHASE_PROTOCOLS = {
    TC: {
      rene: {
        label: "TC Rene / Uro-TC",
        mlPerKg: 1.4,
        maxVolume: 130,
        flowRate: "3.5–4.0 ml/s",
        cannula: ">= 18G",
        phases: "Basale + Corticomidollare (~30–35 s o bolus tracking) + Nefrografica (~90–100 s) + Escretoria/tardiva (~7–10 min)",
        tecnicaText:
          "Esame TC dell'addome eseguito prima e dopo somministrazione e.v. di {VOL} ml di mezzo di contrasto organo-iodato ad alta concentrazione (flusso {FLOW}), con acquisizioni in fase basale, corticomidollare, nefrografica ed escretoria tardiva."
      },
      fegato: {
        label: "TC Fegato Trifasica",
        mlPerKg: 1.5,
        maxVolume: 140,
        flowRate: "4.0–4.5 ml/s",
        cannula: ">= 18G",
        phases: "Basale + Arteriosa tardiva (~35 s / +15 s da bolus tracking) + Portale (~70 s) + Tardiva (~3–5 min)",
        tecnicaText:
          "Esame TC dell'addome eseguito prima e dopo somministrazione e.v. di {VOL} ml di mezzo di contrasto organo-iodato (flusso {FLOW}), mediante studio multifasico dedicato (basale, arteriosa tardiva, venosa portale e tardiva)."
      },
      polmone: {
        label: "TC Torace / Angio-TC",
        mlPerKg: 1.1,
        maxVolume: 100,
        flowRate: "3.5–4.0 ml/s (4.5 ml/s se Angio-TC)",
        cannula: ">= 18G",
        phases: "Fase venosa toracica (~45–55 s) oppure Bolus tracking su tronco polmonare / aorta",
        tecnicaText:
          "Esame TC del torace eseguito durante infusione e.v. di {VOL} ml di mezzo di contrasto organo-iodato (flusso {FLOW}), integrato da ricostruzioni multiplanari (MPR) e MIP."
      },
      colon: {
        label: "Colon-TC (Colonscopia Virtuale)",
        mlPerKg: 1.2,
        maxVolume: 110,
        flowRate: "3.0–3.5 ml/s",
        cannula: ">= 20G",
        phases: "Acquisizione supina (basale low-dose o post-mdc) + Acquisizione prona in fase portale (~70 s)",
        tecnicaText:
          "Colon-TC eseguita previa preparazione intestinale e distensione colica con CO2, con acquisizioni in decubito prono e supino completate dopo somministrazione e.v. di {VOL} ml di mezzo di contrasto organo-iodato (flusso {FLOW}) in fase venosa portale."
      },
      generale_tc: {
        label: "TC Torace-Addome / Generale",
        mlPerKg: 1.3,
        maxVolume: 125,
        flowRate: "3.0–3.5 ml/s",
        cannula: ">= 20G",
        phases: "Eventuale basale + Fase venosa portale (~70–80 s) + Eventuale tardiva (~3–5 min)",
        tecnicaText:
          "Esame TC eseguito prima e dopo somministrazione e.v. di {VOL} ml di mezzo di contrasto organo-iodato (flusso {FLOW}), con acquisizione in fase venosa portale ed eventuali scansioni tardive."
      }
    },
    RMN: {
      prostata: {
        label: "RMN Prostata Multiparametrica",
        mlPerKg: 0.2,
        maxVolume: 20,
        flowRate: "2.5–3.0 ml/s",
        cannula: ">= 20G",
        phases: "T2W (3 piani) + DWI (b-values alti >= 1400 s/mm² + mappa ADC) + DCE dinamica ad alta risoluzione temporale (<= 10–15 s)",
        tecnicaText:
          "Esame RM della prostata eseguito con sequenze morfologiche T2-pesate nei tre piani dello spazio, sequenze pesate in diffusione (DWI con mappa ADC) e studio dinamico perfusivo (DCE) dopo somministrazione e.v. di {VOL} ml di mezzo di contrasto paramagnetico (flusso {FLOW})."
      },
      fegato_rm: {
        label: "RMN Fegato (Epatospecifico / Extracellulare)",
        mlPerKg: 0.2,
        maxVolume: 20,
        flowRate: "2.0–2.5 ml/s",
        cannula: ">= 20G",
        phases: "T1 in/out-of-phase, T2, DWI + Dinamica T1 FS (arteriosa ~25–30 s, portale ~65–70 s, transizionale/tardiva ~3 min) + Eventuale epatobiliare (~20 min)",
        tecnicaText:
          "Esame RM dell'addome superiore eseguito con sequenze T1 in/out-of-phase, T2-pesate, DWI e studio dinamico trifasico dopo somministrazione e.v. di {VOL} ml di mezzo di contrasto paramagnetico (flusso {FLOW}), completato da fase tardiva/epatobiliare."
      },
      mammella_rm: {
        label: "RMN Mammella Bilaterale",
        mlPerKg: 0.2,
        maxVolume: 20,
        flowRate: "2.0–2.5 ml/s",
        cannula: ">= 20G",
        phases: "T2 STIR + DWI + Dinamica T1 3D FS (pre-mdc + 5 acquisizioni post-mdc ogni ~60 s con sottrazione d'immagine e curve I/T)",
        tecnicaText:
          "Esame RM delle mammelle eseguito con bobina dedicata in decubito prono mediante sequenze T2-STIR, DWI e studio dinamico 3D T1-pesato prima e dopo somministrazione e.v. di {VOL} ml di mezzo di contrasto paramagnetico (flusso {FLOW}), con elaborazione delle immagini sottratte e delle curve intensità/tempo."
      },
      rene_rm: {
        label: "RMN Rene",
        mlPerKg: 0.2,
        maxVolume: 20,
        flowRate: "2.0–2.5 ml/s",
        cannula: ">= 20G",
        phases: "T2 HASTE, T1 in/out-of-phase, DWI + Dinamica T1 FS (corticomidollare ~30 s, nefrografica ~90 s, escretoria ~5–7 min)",
        tecnicaText:
          "Esame RM dei reni eseguito con sequenze morfologiche T1 in/out-of-phase, T2-pesate, DWI e studio dinamico corticomidollare, nefrografico ed escretorio dopo somministrazione e.v. di {VOL} ml di mezzo di contrasto paramagnetico (flusso {FLOW})."
      },
      ovaio_rm: {
        label: "RMN Pelvi Femminile (O-RADS MRI)",
        mlPerKg: 0.2,
        maxVolume: 20,
        flowRate: "2.0–2.5 ml/s",
        cannula: ">= 20G",
        phases: "T2W (3 piani), T1W +/- FS, DWI (b >= 1000) + Dinamica T1 perfusiva per confronto curva lesione vs miometrio",
        tecnicaText:
          "Esame RM della pelvi eseguito con sequenze T2-pesate multiplanari, T1-pesate con e senza soppressione del tessuto adiposo, DWI e studio dinamico perfusivo dopo somministrazione e.v. di {VOL} ml di mezzo di contrasto paramagnetico (flusso {FLOW})."
      },
      generale_rm: {
        label: "RMN Distrettuale con MdC",
        mlPerKg: 0.2,
        maxVolume: 20,
        flowRate: "2.0 ml/s",
        cannula: ">= 20G",
        phases: "Sequenze morfologiche basali T1/T2/DWI + Acquisizioni T1 FS post-contrastografiche multiplanari",
        tecnicaText:
          "Esame RM eseguito con sequenze morfologiche multiplanari T1- e T2-pesate, pesate in diffusione (DWI) e acquisizioni T1-pesate con soppressione del grasso prima e dopo somministrazione e.v. di {VOL} ml di mezzo di contrasto paramagnetico (flusso {FLOW})."
      }
    }
  };

  // Formula CKD-EPI 2021 (senza fattore razziale)
  function calculateCkdEpi2021(creatinineMgDl, ageYears, sex) {
    const scr = Number(creatinineMgDl);
    const age = Number(ageYears);
    if (!scr || scr <= 0 || !age || age < 18) return null;

    const isFemale = String(sex || "").toUpperCase() === "F";
    const kappa = isFemale ? 0.7 : 0.9;
    const alpha = isFemale ? -0.241 : -0.302;
    const sexMultiplier = isFemale ? 1.012 : 1.0;

    const ratio = scr / kappa;
    const minPart = Math.pow(Math.min(ratio, 1), alpha);
    const maxPart = Math.pow(Math.max(ratio, 1), -1.2);
    const egfr = 142 * minPart * maxPart * Math.pow(0.9938, age) * sexMultiplier;

    return Math.round(egfr);
  }

  function evaluateRenalSafety(egfrValue, modality) {
    const val = Number(egfrValue);
    if (isNaN(val) || val <= 0) {
      return {
        level: "neutral",
        badge: "eGFR non inserito",
        note: "Inserisci creatinina, età e sesso (oppure eGFR diretto) per la valutazione ESUR/SIRM."
      };
    }

    const isMri = String(modality || "").toUpperCase() === "RMN";

    if (val >= 45) {
      return {
        level: "green",
        badge: "eGFR " + val + " ml/min — Verde (>= 45)",
        note: isMri
          ? "Funzione renale conservata: somministrazione standard di gadolinio macrociclico consentita."
          : "Funzione renale adeguata: basso rischio di nefropatia da mezzo di contrasto iodato."
      };
    }

    if (val >= 30) {
      return {
        level: "amber",
        badge: "eGFR " + val + " ml/min — Attenzione (30–44)",
        note: isMri
          ? "Riduzione moderata: preferire agente macrociclico a basso rischio NSF alla dose minima efficace."
          : "Rischio intermedio (ESUR/SIRM): valutare idratazione preventiva e minimizzare il volume di iodio."
      };
    }

    return {
      level: "red",
      badge: "eGFR " + val + " ml/min — Alto Rischio (< 30)",
      note: isMri
        ? "Insufficienza renale severa: evitare gadolinio se non strettamente indispensabile (solo macrociclici gruppo II previo consenso)."
        : "Alto rischio di danno renale acuto post-contrastografico: valutare esame senza mdc o alternativa diagnostica, idratazione e consenso."
    };
  }

  function computeProtocol(params) {
    const p = params || {};
    const mod = String(p.modality || "TC").toUpperCase();
    const dist = String(p.district || "").toLowerCase();
    const weight = Number(p.weightKg) || 75;
    const directEgfr = Number(p.directEgfr);
    const egfr = directEgfr > 0 ? Math.round(directEgfr) : calculateCkdEpi2021(p.creatinine, p.age, p.sex);

    const modProtocols = ORGAN_PHASE_PROTOCOLS[mod] || ORGAN_PHASE_PROTOCOLS.TC;
    const proto = modProtocols[dist] || (mod === "RMN" ? modProtocols.generale_rm : modProtocols.generale_tc);

    const rawVol = Math.round(weight * proto.mlPerKg);
    const volumeMl = Math.min(rawVol, proto.maxVolume);
    const renal = evaluateRenalSafety(egfr, mod);

    const tecnicaText = proto.tecnicaText
      .replace("{VOL}", String(volumeMl))
      .replace("{FLOW}", proto.flowRate);

    return {
      supported: mod === "TC" || mod === "RMN",
      protocolLabel: proto.label,
      volumeMl: volumeMl,
      flowRate: proto.flowRate,
      cannula: proto.cannula,
      phases: proto.phases,
      egfr: egfr,
      renal: renal,
      tecnicaText: tecnicaText,
      disclaimer:
        "Suggerimento tecnico orientativo — da validare in base ad accesso venoso, concentrazione del mezzo di contrasto e protocollo locale."
    };
  }

  return {
    calculateCkdEpi2021: calculateCkdEpi2021,
    evaluateRenalSafety: evaluateRenalSafety,
    computeProtocol: computeProtocol
  };
})();
