window.XWAY_RADS_CATALOG = (function () {
  const CATALOG = {
    RMN: {
      label: "RMN",
      fullName: "Risonanza Magnetica",
      districts: [
        { id: "prostata", label: "Prostata", badge: "PI-RADS v2.1", moduleKey: "pirads", templateKey: "rm_prostata", hasContrast: true },
        { id: "fegato_rm", label: "Fegato", badge: "LI-RADS", moduleKey: "lirads", templateKey: "rm_fegato", hasContrast: true },
        { id: "mammella_rm", label: "Mammella", badge: "BI-RADS", moduleKey: "birads", templateKey: "rm_mammella", hasContrast: true },
        { id: "rene_rm", label: "Rene", badge: "Bosniak 2019", moduleKey: "bosniak", templateKey: "rm_rene", hasContrast: true },
        { id: "ovaio_rm", label: "Pelvi / Ovaio", badge: "O-RADS", moduleKey: "orads", templateKey: "rm_ovaio", hasContrast: true },
        { id: "generale_rm", label: "Generale", badge: "Standard", moduleKey: "general-mri", templateKey: "general_mri", hasContrast: true }
      ]
    },
    TC: {
      label: "TC",
      fullName: "Tomografia Computerizzata",
      districts: [
        { id: "fegato", label: "Fegato", badge: "LI-RADS", moduleKey: "lirads", templateKey: "tc_fegato", hasContrast: true },
        { id: "rene", label: "Rene", badge: "Bosniak 2019", moduleKey: "bosniak", templateKey: "tc_rene", hasContrast: true },
        { id: "polmone", label: "Polmone", badge: "Lung-RADS", moduleKey: "lungrads", templateKey: "tc_polmone", hasContrast: true },
        { id: "colon", label: "Colon", badge: "C-RADS", moduleKey: "crads", templateKey: "tc_colon", hasContrast: true },
        { id: "angio_tc_aorta_aaii", label: "Angio-TC Aorta e AAII", badge: "Master", moduleKey: "general-ct", templateKey: "angio_tc_aorta_aaii", hasContrast: true },
        { id: "tc_colonna_cervicale", label: "TC Colonna Cervicale SMDC", badge: "Master", moduleKey: "general-ct", templateKey: "tc_colonna_cervicale", hasContrast: false },
        { id: "tc_orecchio", label: "TC Orecchio / Rocche Petrose", badge: "Master", moduleKey: "general-ct", templateKey: "tc_orecchio", hasContrast: false },
        { id: "tc_massiccio_facciale", label: "TC Massiccio Facciale SMDC", badge: "Master", moduleKey: "general-ct", templateKey: "tc_massiccio_facciale", hasContrast: false },
        { id: "angio_tc_tep", label: "Angio-TC Torace / TEP", badge: "Urgenza", moduleKey: "general-ct", templateKey: "angio_tc_tep", hasContrast: true },
        { id: "generale_tc", label: "Generale", badge: "Standard", moduleKey: "general-ct", templateKey: "general_ct", hasContrast: true }
      ]
    },
    ETG: {
      label: "ETG",
      fullName: "Ecografia",
      districts: [
        { id: "tiroide", label: "Tiroide / Collo", badge: "TI-RADS", moduleKey: "tirads", templateKey: "eco_tiroide", hasContrast: false },
        { id: "mammella_us", label: "Mammella", badge: "BI-RADS US", moduleKey: "birads", templateKey: "eco_mammella", hasContrast: false },
        { id: "ovaio_us", label: "Ovaio / Annessi", badge: "O-RADS US", moduleKey: "orads", templateKey: "eco_ovaio", hasContrast: false },
        { id: "eco_addome_completo", label: "Addome Completo / Urgenza", badge: "Master", moduleKey: "general-us", templateKey: "eco_addome_completo", hasContrast: false },
        { id: "eco_colica_renale", label: "Colica Renale / Apparato Urinario", badge: "Urgenza", moduleKey: "general-us", templateKey: "eco_colica_renale", hasContrast: false },
        { id: "eco_fegato_shearwave", label: "Fegato + 2D Shear Wave", badge: "2D-SWE", moduleKey: "general-us", templateKey: "eco_fegato_shearwave", hasContrast: false },
        { id: "eco_spalla_ginocchio", label: "Spalla / Ginocchio (MSK)", badge: "Master", moduleKey: "general-us", templateKey: "eco_spalla_ginocchio", hasContrast: false },
        { id: "eco_vescica_prostata", label: "Vescico-Prostatica Sovrapubica", badge: "RPM", moduleKey: "general-us", templateKey: "eco_vescica_prostata", hasContrast: false },
        { id: "biopsia_fusion_prostata", label: "Biopsia Prostatica Fusion (RM/TRUS)", badge: "Fusion", moduleKey: "pirads", templateKey: "biopsia_fusion_prostata", hasContrast: false },
        { id: "addome_us", label: "Addome / Generale", badge: "Standard", moduleKey: "general-us", templateKey: "general_us", hasContrast: false }
      ]
    },
    RX: {
      label: "RX",
      fullName: "Radiologia Tradizionale",
      districts: [
        { id: "torace_rx", label: "Torace (1P / 2P)", badge: "Master", moduleKey: "general-rx", templateKey: "rx_torace", hasContrast: false },
        { id: "addome_rx", label: "Addome a Vuoto", badge: "Master", moduleKey: "general-rx", templateKey: "rx_addome_vuoto", hasContrast: false },
        { id: "rx_bacino", label: "Bacino", badge: "Master", moduleKey: "general-rx", templateKey: "rx_bacino", hasContrast: false },
        { id: "rx_colonna", label: "Colonna (C / D / LS)", badge: "Master", moduleKey: "general-rx", templateKey: "rx_colonna", hasContrast: false },
        { id: "rx_controllo_ortopedico", label: "Controllo Ortopedico / Frattura", badge: "Master", moduleKey: "general-rx", templateKey: "rx_controllo_ortopedico", hasContrast: false },
        { id: "rx_cistouretrografia", label: "Cistouretrografia Minzionale", badge: "MdC", moduleKey: "general-rx", templateKey: "rx_cistouretrografia_minzionale", hasContrast: true },
        { id: "osteo_rx", label: "Osteoarticolare", badge: "Standard", moduleKey: "general-rx", templateKey: "general_rx", hasContrast: false }
      ]
    }
  };

  function getDistrictsForModality(modality) {
    const mod = CATALOG[String(modality || "").toUpperCase()];
    return mod ? mod.districts : [];
  }

  function resolveTemplate(templateKey) {
    const templatesMap = window.XWAY_TEMPLATES || {};
    return templateKey && templatesMap[templateKey] ? templatesMap[templateKey] : null;
  }

  function resolveSelection(modality, districtId) {
    const modKey = String(modality || "RMN").toUpperCase();
    const mod = CATALOG[modKey] || CATALOG.RMN;
    const dist =
      mod.districts.find(function (d) {
        return d.id === districtId;
      }) || mod.districts[0];

    const modulesMap = window.XWAY_RADS_MODULES || {};
    const moduleObj = modulesMap[dist.moduleKey] || modulesMap["general-ct"];
    const templateObj = resolveTemplate(dist.templateKey);

    return {
      modality: modKey,
      modalityName: mod.fullName,
      district: dist,
      module: moduleObj,
      template: templateObj
    };
  }

  // Risolve eventuali parametri passati da Upoint (?mod=TC oppure ?mod=RMN&distretto=Prostata&quesito=...)
  function resolveFromUrlParams(searchString) {
    const params = new URLSearchParams(searchString || window.location.search);
    const rawMod = String(params.get("mod") || params.get("metodica") || "RMN").toUpperCase().trim();
    const rawDist = String(params.get("distretto") || params.get("organo") || "").toLowerCase().trim();
    const rawQuesito = String(params.get("quesito") || "").toLowerCase().trim();

    const modKey = CATALOG[rawMod] ? rawMod : "RMN";
    const districts = CATALOG[modKey].districts;

    if (!rawDist) {
      const base = resolveSelection(modKey, districts[0].id);
      base.quesito = rawQuesito || "";
      base.hasExplicitDistrict = false;
      return base;
    }

    const match = districts.find(function (d) {
      return (
        d.id === rawDist ||
        d.id.indexOf(rawDist) !== -1 ||
        d.label.toLowerCase().indexOf(rawDist) !== -1
      );
    });

    const resolved = resolveSelection(modKey, match ? match.id : districts[0].id);
    resolved.quesito = rawQuesito || "";
    resolved.hasExplicitDistrict = Boolean(match);
    return resolved;
  }

  return {
    CATALOG: CATALOG,
    getDistrictsForModality: getDistrictsForModality,
    resolveTemplate: resolveTemplate,
    resolveSelection: resolveSelection,
    resolveFromUrlParams: resolveFromUrlParams
  };
})();
