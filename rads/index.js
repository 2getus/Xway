window.XWAY_RADS_CATALOG = (function () {
  const CATALOG = {
    RMN: {
      label: "RMN",
      fullName: "Risonanza Magnetica",
      districts: [
        { id: "prostata", label: "Prostata", badge: "PI-RADS v2.1", moduleKey: "pirads", hasContrast: true },
        { id: "fegato_rm", label: "Fegato", badge: "LI-RADS", moduleKey: "lirads", hasContrast: true },
        { id: "mammella_rm", label: "Mammella", badge: "BI-RADS", moduleKey: "birads", hasContrast: true },
        { id: "rene_rm", label: "Rene", badge: "Bosniak 2019", moduleKey: "bosniak", hasContrast: true },
        { id: "ovaio_rm", label: "Pelvi / Ovaio", badge: "O-RADS", moduleKey: "orads", hasContrast: true },
        { id: "generale_rm", label: "Generale", badge: "Standard", moduleKey: "general-mri", hasContrast: true }
      ]
    },
    TC: {
      label: "TC",
      fullName: "Tomografia Computerizzata",
      districts: [
        { id: "fegato", label: "Fegato", badge: "LI-RADS", moduleKey: "lirads", hasContrast: true },
        { id: "rene", label: "Rene", badge: "Bosniak 2019", moduleKey: "bosniak", hasContrast: true },
        { id: "polmone", label: "Polmone", badge: "Lung-RADS", moduleKey: "lungrads", hasContrast: true },
        { id: "colon", label: "Colon", badge: "C-RADS", moduleKey: "crads", hasContrast: true },
        { id: "generale_tc", label: "Generale", badge: "Standard", moduleKey: "general-ct", hasContrast: true }
      ]
    },
    ETG: {
      label: "ETG",
      fullName: "Ecografia",
      districts: [
        { id: "tiroide", label: "Tiroide", badge: "TI-RADS", moduleKey: "tirads", hasContrast: false },
        { id: "mammella_us", label: "Mammella", badge: "BI-RADS US", moduleKey: "birads", hasContrast: false },
        { id: "ovaio_us", label: "Ovaio / Annessi", badge: "O-RADS US", moduleKey: "orads", hasContrast: false },
        { id: "addome_us", label: "Addome / Generale", badge: "Standard", moduleKey: "general-us", hasContrast: false }
      ]
    },
    RX: {
      label: "RX",
      fullName: "Radiologia Tradizionale",
      districts: [
        { id: "torace_rx", label: "Torace", badge: "Standard", moduleKey: "general-rx", hasContrast: false },
        { id: "osteo_rx", label: "Osteoarticolare", badge: "Standard", moduleKey: "general-rx", hasContrast: false },
        { id: "addome_rx", label: "Addome", badge: "Standard", moduleKey: "general-rx", hasContrast: false }
      ]
    }
  };

  function getDistrictsForModality(modality) {
    const mod = CATALOG[String(modality || "").toUpperCase()];
    return mod ? mod.districts : [];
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

    return {
      modality: modKey,
      modalityName: mod.fullName,
      district: dist,
      module: moduleObj
    };
  }

  // Risolve eventuali parametri passati da Upoint (?mod=RMN&distretto=Prostata)
  function resolveFromUrlParams(searchString) {
    const params = new URLSearchParams(searchString || window.location.search);
    const rawMod = String(params.get("mod") || params.get("metodica") || "RMN").toUpperCase().trim();
    const rawDist = String(params.get("distretto") || params.get("organo") || "").toLowerCase().trim();

    const modKey = CATALOG[rawMod] ? rawMod : "RMN";
    const districts = CATALOG[modKey].districts;

    if (!rawDist) {
      return resolveSelection(modKey, districts[0].id);
    }

    const match = districts.find(function (d) {
      return (
        d.id === rawDist ||
        d.id.indexOf(rawDist) !== -1 ||
        d.label.toLowerCase().indexOf(rawDist) !== -1
      );
    });

    return resolveSelection(modKey, match ? match.id : districts[0].id);
  }

  return {
    CATALOG: CATALOG,
    getDistrictsForModality: getDistrictsForModality,
    resolveSelection: resolveSelection,
    resolveFromUrlParams: resolveFromUrlParams
  };
})();
