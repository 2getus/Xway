window.XWAY_CONTRAST = (function () {
  var VERSION = "2.2.0";

  /* Calcolo eGFR con formula CKD-EPI 2021 (creatinina in mg/dL, senza fattore razza) */
  function computeEgfrCkdEpi2021(creatinineMgDl, ageYears, sex) {
    var cr = parseFloat(creatinineMgDl);
    var age = parseFloat(ageYears);
    if (!cr || cr <= 0 || !age || age < 18) return null;

    var isFemale = String(sex || "M").toUpperCase() === "F";
    var kappa = isFemale ? 0.7 : 0.9;
    var alpha = isFemale ? -0.241 : -0.302;
    var sexFactor = isFemale ? 1.012 : 1.0;

    var ratio = cr / kappa;
    var minPart = Math.min(ratio, 1);
    var maxPart = Math.max(ratio, 1);
    var egfr = 142 * Math.pow(minPart, alpha) * Math.pow(maxPart, -1.2) * Math.pow(0.9938, age) * sexFactor;
    return Math.round(egfr);
  }

  /* Calcolo Massa Magra (LBW, kg) con formula di Boer (1984) — richiede peso (kg), altezza (cm) e sesso */
  function computeLbwBoer(weightKg, heightCm, sex) {
    var w = parseFloat(weightKg);
    var h = parseFloat(heightCm);
    if (!w || w < 30 || w > 250 || !h || isNaN(h)) return null;

    /* Se inserita in metri (es. 1.75), converte automaticamente in cm */
    if (h > 1.0 && h < 2.5) {
      h = h * 100;
    }
    if (h < 120 || h > 230) return null;

    var isFemale = String(sex || "M").toUpperCase() === "F";
    var lbw = isFemale
      ? (0.252 * w) + (0.473 * h) - 48.3
      : (0.407 * w) + (0.267 * h) - 19.2;

    /* Limite fisiologico: la LBW non può superare il peso reale */
    lbw = Math.min(w, Math.max(25, lbw));
    return Math.round(lbw * 10) / 10;
  }

  function evaluateRenalSafety(egfr, modality) {
    var mod = String(modality || "TC").toUpperCase();

    if (egfr === null || isNaN(egfr)) {
      return {
        level: "neutral",
        badge: "eGFR non inserito",
        note: "Inserisci creatinina + età (o eGFR diretto) per la stratificazione del rischio renale."
      };
    }

    if (mod === "ETG") {
      return {
        level: "safe",
        badge: "CEUS — Nessuna nefrotossicità",
        note: "eGFR " + egfr + " ml/min: le microbolle ecografiche non sono nefrotossiche (eliminazione polmonare)."
      };
    }

    if (mod === "RMN") {
      if (egfr >= 60) {
        return {
          level: "safe",
          badge: "eGFR " + egfr + " — OK (Gadolinio)",
          note: "Funzione renale conservata. Preferire agente macrociclico (es. gadobutrolo / gadoterato)."
        };
      }
      if (egfr >= 30) {
        return {
          level: "caution",
          badge: "eGFR " + egfr + " — Attenzione",
          note: "Utilizzare esclusivamente Gd macrociclico alla dose minima diagnostica (0.1 mmol/kg)."
        };
      }
      return {
        level: "alert",
        badge: "eGFR " + egfr + " — Alto rischio",
        note: "IRC severa (<30): valutare alternative senza MdC; se indispensabile, solo Gd macrociclico dopo valutazione clinica."
      };
    }

    /* TC (Iodato) */
    if (egfr >= 45) {
      return {
        level: "safe",
        badge: "eGFR " + egfr + " — OK (TC)",
        note: "Basso rischio di nefropatia da MdC iodato. Metformina generalmente proseguibile se eGFR >= 45."
      };
    }
    if (egfr >= 30) {
      return {
        level: "caution",
        badge: "eGFR " + egfr + " — Rischio moderato",
        note: "Considerare idratazione e.v. profilattica (soluzione fisiologica), dose minima efficace e verifica metformina."
      };
    }
    return {
      level: "alert",
      badge: "eGFR " + egfr + " — Rischio elevato",
      note: "IRC severa (<30): valutare esame alternativo senza MdC, idratazione e.v. stretta e sospensione metformina (48h) secondo protocollo locale."
    };
  }

  /* Calcolo volume TC basato su grammi di iodio/kg (su LBW Boer se presente, altrimenti TBW) e concentrazione (300/350/370/400 mgI/mL) */
  function computeIodinatedVolume(massKg, gramsIodinePerKg, concMgI, capMl) {
    var conc = parseInt(concMgI, 10) || 350;
    var gTotal = massKg * gramsIodinePerKg;
    var ml = Math.round((gTotal * 1000) / conc);
    return Math.min(capMl, Math.max(40, ml));
  }

  /* Protocolli dedicati per singolo esame */
  function getExamProtocol(modality, districtId, weightKg, iodineConc, lbwKg) {
    var mod = String(modality || "TC").toUpperCase();
    var id = String(districtId || "").toLowerCase();
    var w = Math.max(30, Math.min(250, parseFloat(weightKg) || 75));
    var conc = parseInt(iodineConc, 10) || 350;
    var useBoer = lbwKg !== null && !isNaN(lbwKg);

    /* -------- CEUS (LI-RADS CEUS v2027) -------- */
    if (id.indexOf("ceus") !== -1 || (mod === "ETG" && id.indexOf("fegato") !== -1)) {
      return {
        agent: "Microbolle (BPA es. zolfo esafluoruro / perflutren o KCA perfluorobutano)",
        volumeMl: "1.2 - 2.4",
        flowRate: "Bolo manuale in 2-3 s",
        cannula: ">= 20G",
        dosingBasis: "Dose fissa CEUS",
        phases: "Arteriosa continua (10-40 s) | Portale/PVP (30-120 s) | Tardiva intermittente ogni 60 s fino a 6-8 min (BPA) o 5-15 min (KCA)",
        tecnicaText:
          "Esame CEUS eseguito con indice meccanico basso e visualizzazione dual-screen (B-mode/CEUS) previa incannulazione venosa (>=20G). Somministrazione manuale del bolo di microbolle (in 2-3 s a pressione costante) seguita da flush con 5-10 ml di soluzione fisiologica (~2 ml/s). Timer avviato all'inizio del flush; acquisizione continua in fase arteriosa fino al picco APHE e valutazioni intermittenti (ogni 60 s) in fase portale e tardiva."
      };
    }

    /* -------- RMN (Gadolinio 0.1 mmol/kg su peso corporeo) -------- */
    if (mod === "RMN") {
      var vol05M = Math.round(w * 0.2);
      var vol10M = Math.round(w * 0.1 * 10) / 10;

      if (id.indexOf("prostata") !== -1) {
        return {
          agent: "Gadolinio 0.1 mmol/kg",
          volumeMl: vol05M + " ml (0.5M) / " + vol10M + " ml (1.0M)",
          flowRate: "2-3 ml/s",
          cannula: "20G",
          dosingBasis: "Peso corporeo (" + w + " kg)",
          phases: "Studio DCE dinamico >2 min con risoluzione temporale <=15 s + saline flush",
          tecnicaText:
            "Esame RM multiparametrico della prostata eseguito secondo protocollo ACR PI-RADS v2.1 con sequenze T2W, DWI/ADC (b>=1400 s/mm2) e studio dinamico DCE dopo somministrazione e.v. di mezzo di contrasto paramagnetico (0.1 mmol/kg; " +
            vol05M + " ml 0.5M / " + vol10M + " ml 1.0M) a 2-3 ml/s seguito da flush di fisiologica, con risoluzione temporale <=15 s e osservazione >2 min."
        };
      }

      if (id.indexOf("fegato") !== -1) {
        return {
          agent: "Gadolinio 0.1 mmol/kg (epatospecifico o extracellulare)",
          volumeMl: vol05M + " ml (0.5M) / " + vol10M + " ml (1.0M)",
          flowRate: "1.5-2 ml/s",
          cannula: "20G",
          dosingBasis: "Peso corporeo (" + w + " kg)",
          phases: "Arteriosa tardiva (~25-35 s) | Portale (~60-70 s) | Transizionale/Tardiva (~3 min) | [Epatobiliare 20 min se epatospecifico]",
          tecnicaText:
            "Esame RM del fegato con studio dinamico trifasico eseguito prima e dopo somministrazione e.v. di mezzo di contrasto paramagnetico (" +
            vol05M + " ml 0.5M / " + vol10M + " ml 1.0M) a 1.5-2 ml/s con acquisizioni in fase arteriosa tardiva, portale, transizionale/tardiva [e fase epatobiliare a 20 min]."
        };
      }

      if (id.indexOf("pancreas") !== -1) {
        return {
          agent: "Gadolinio 0.1 mmol/kg",
          volumeMl: vol05M + " ml (0.5M) / " + vol10M + " ml (1.0M)",
          flowRate: "2 ml/s",
          cannula: "20G",
          dosingBasis: "Peso corporeo (" + w + " kg)",
          phases: "Pancreatica (~35-40 s) | Portale (~65-70 s) | Tardiva (~3 min) + Colangio-RM (MRCP)",
          tecnicaText:
            "Esame RM del pancreas e Colangio-RM (MRCP) completato con studio dinamico dopo somministrazione e.v. di mezzo di contrasto paramagnetico (" +
            vol05M + " ml 0.5M / " + vol10M + " ml 1.0M) a 2 ml/s in fase pancreatica, portale e tardiva."
        };
      }

      return {
        agent: "Gadolinio 0.1 mmol/kg",
        volumeMl: vol05M + " ml (0.5M) / " + vol10M + " ml (1.0M)",
        flowRate: "2 ml/s",
        cannula: "20G",
        dosingBasis: "Peso corporeo (" + w + " kg)",
        phases: "Acquisizione dinamica / post-MdC T1 fat-sat dedicata al distretto",
        tecnicaText:
          "Esame RM completato dopo somministrazione e.v. di mezzo di contrasto paramagnetico (0.1 mmol/kg; " +
          vol05M + " ml 0.5M / " + vol10M + " ml 1.0M) a 2 ml/s seguito da flush di soluzione fisiologica."
      };
    }

    /* -------- TC (Iodato calibrato su LBW Boer se altezza presente, altrimenti TBW) -------- */
    var refMass = useBoer ? lbwKg : w;
    var volStandard = computeIodinatedVolume(refMass, useBoer ? 0.65 : 0.50, conc, 140);
    var volAngio = computeIodinatedVolume(refMass, useBoer ? 0.55 : 0.42, conc, 120);
    var volTep = computeIodinatedVolume(refMass, useBoer ? 0.45 : 0.35, conc, 100);
    var basisLabel = useBoer
      ? "LBW Boer (" + lbwKg + " kg)"
      : "Peso corporeo (" + w + " kg — inserisci altezza per Boer)";

    if (id.indexOf("pancreas") !== -1) {
      return {
        agent: "Iodato e.v. (" + conc + " mgI/ml)",
        volumeMl: volStandard,
        flowRate: "3.5-4.0 ml/s",
        cannula: "18G",
        dosingBasis: basisLabel,
        phases: "Basale | Pancreatica tardiva (~35-40 s) | Portale (~65-70 s)",
        tecnicaText:
          "Esame TC del pancreas eseguito prima e dopo somministrazione e.v. di " +
          volStandard + " ml di mezzo di contrasto iodato (" + conc + " mgI/ml, flusso 3.5-4.0 ml/s, accesso 18G, seguito da flush di fisiologica) con acquisizioni trifasiche (basale, pancreatica a ~35-40 s e portale a ~65-70 s) e ricostruzioni MPR/Curved MPR."
      };
    }

    if (id.indexOf("uro_tc") !== -1) {
      return {
        agent: "Iodato e.v. (" + conc + " mgI/ml)",
        volumeMl: volStandard,
        flowRate: "3.0 ml/s",
        cannula: "18-20G",
        dosingBasis: basisLabel,
        phases: "Basale | Nefrografica (~90-100 s) | Escretoria urografica (~8-10 min)",
        tecnicaText:
          "Esame Uro-TC eseguito prima e dopo somministrazione e.v. di " +
          volStandard + " ml di mezzo di contrasto iodato (" + conc + " mgI/ml, flusso 3.0 ml/s, accesso 18-20G, flush di fisiologica) con acquisizioni in fase basale, nefrografica (~90-100 s) ed escretoria urografica (~8-10 min)."
      };
    }

    if (id.indexOf("tep") !== -1) {
      return {
        agent: "Iodato e.v. (" + conc + " mgI/ml)",
        volumeMl: volTep,
        flowRate: "4.0-4.5 ml/s",
        cannula: "18G",
        dosingBasis: basisLabel,
        phases: "Angio-TC polmonare con bolus tracking sul tronco polmonare comune (~120 HU)",
        tecnicaText:
          "Esame Angio-TC del torace per ricerca di embolia polmonare (TEP) eseguito dopo somministrazione e.v. di " +
          volTep + " ml di mezzo di contrasto iodato (" + conc + " mgI/ml, flusso 4.0-4.5 ml/s, accesso 18G, flush di fisiologica 40 ml) con bolus tracking sul tronco polmonare comune."
      };
    }

    if (id.indexOf("aorta") !== -1 || id.indexOf("angio") !== -1) {
      return {
        agent: "Iodato e.v. (" + conc + " mgI/ml)",
        volumeMl: volAngio,
        flowRate: "4.0 ml/s",
        cannula: "18G",
        dosingBasis: basisLabel,
        phases: "Basale (ricerca ematoma intramurale) | Angio-arteriosa (bolus tracking) | Venosa tardiva se indicata",
        tecnicaText:
          "Esame Angio-TC eseguito prima e dopo somministrazione e.v. di " +
          volAngio + " ml di mezzo di contrasto iodato (" + conc + " mgI/ml, flusso 4.0 ml/s, accesso 18G, flush di fisiologica) con bolus tracking in aorta e ricostruzioni MPR/MIP/VR."
      };
    }

    if (id.indexOf("total_body") !== -1) {
      return {
        agent: "Iodato e.v. (" + conc + " mgI/ml)",
        volumeMl: volStandard,
        flowRate: "3.0-3.5 ml/s",
        cannula: "18-20G",
        dosingBasis: basisLabel,
        phases: "Arteriosa torace/addome sup (~25-30 s) | Portale addome/pelvi (~65-70 s) | [Encefalo tardiva se indicato]",
        tecnicaText:
          "Esame TC Total Body eseguito con somministrazione e.v. di " +
          volStandard + " ml di mezzo di contrasto iodato (" + conc + " mgI/ml, flusso 3.0-3.5 ml/s, accesso 18-20G, flush di fisiologica) con acquisizioni in fase arteriosa e portale."
      };
    }

    return {
      agent: "Iodato e.v. (" + conc + " mgI/ml)",
      volumeMl: volStandard,
      flowRate: "3.0 ml/s",
      cannula: "18-20G",
      dosingBasis: basisLabel,
      phases: "Basale | Portale (~65-70 s) [eventuale arteriosa/tardiva se indicata]",
      tecnicaText:
        "Esame TC eseguito prima e dopo somministrazione e.v. di " +
        volStandard + " ml di mezzo di contrasto iodato (" + conc + " mgI/ml, flusso 3.0 ml/s, accesso 18-20G, seguito da flush di soluzione fisiologica)."
    };
  }

  function computeProtocol(opts) {
    opts = opts || {};
    var egfrDirect = opts.directEgfr !== "" && opts.directEgfr !== null && opts.directEgfr !== undefined
      ? parseFloat(opts.directEgfr)
      : null;
    var egfr = !isNaN(egfrDirect) && egfrDirect !== null
      ? Math.round(egfrDirect)
      : computeEgfrCkdEpi2021(opts.creatinine, opts.age, opts.sex);

    var rawHeight = opts.heightCm !== undefined ? opts.heightCm : opts.height;
    var lbwKg = computeLbwBoer(opts.weightKg, rawHeight, opts.sex);
    var renal = evaluateRenalSafety(egfr, opts.modality);
    var proto = getExamProtocol(opts.modality, opts.district, opts.weightKg, opts.iodineConc, lbwKg);

    return {
      version: VERSION,
      egfr: egfr,
      lbwKg: lbwKg,
      dosingBasis: proto.dosingBasis,
      renal: renal,
      agent: proto.agent,
      volumeMl: proto.volumeMl,
      flowRate: proto.flowRate,
      cannula: proto.cannula,
      phases: proto.phases,
      tecnicaText: proto.tecnicaText
    };
  }

  return {
    version: VERSION,
    computeEgfrCkdEpi2021: computeEgfrCkdEpi2021,
    computeLbwBoer: computeLbwBoer,
    evaluateRenalSafety: evaluateRenalSafety,
    computeProtocol: computeProtocol
  };
})();
