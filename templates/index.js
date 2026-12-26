window.XWAY_TEMPLATES = window.XWAY_TEMPLATES || {};

window.XWAY_TEMPLATES_INDEX = (function () {
  function register(templateObj) {
    if (!templateObj || !templateObj.id) return;
    window.XWAY_TEMPLATES[templateObj.id] = templateObj;
  }

  function getById(templateKey) {
    if (!templateKey) return null;
    return window.XWAY_TEMPLATES[templateKey] || null;
  }

  function getForModality(modality) {
    const modKey = String(modality || "").toUpperCase();
    return Object.values(window.XWAY_TEMPLATES).filter(function (tpl) {
      return String(tpl.modality || "").toUpperCase() === modKey;
    });
  }

  function getForModalityAndCategory(modality, category) {
    const list = getForModality(modality);
    if (!category || String(category).toUpperCase() === "ALL") return list;
    const catKey = String(category).toUpperCase();
    return list.filter(function (tpl) {
      return String(tpl.category || "").toUpperCase() === catKey;
    });
  }

  function getIndications(templateKey) {
    const tpl = getById(templateKey);
    if (!tpl || !tpl.indications) return [];
    return Object.keys(tpl.indications).map(function (key) {
      return {
        id: key,
        label: tpl.indications[key].label || key,
        promptRules: tpl.indications[key].promptRules || []
      };
    });
  }

  function resolvePromptRules(templateKey, indicationKey) {
    const tpl = getById(templateKey);
    if (!tpl) return [];
    const baseRules = Array.isArray(tpl.promptRules) ? tpl.promptRules.slice() : [];
    if (
      indicationKey &&
      tpl.indications &&
      tpl.indications[indicationKey] &&
      Array.isArray(tpl.indications[indicationKey].promptRules)
    ) {
      return baseRules.concat(tpl.indications[indicationKey].promptRules);
    }
    return baseRules;
  }

  return {
    register: register,
    getById: getById,
    getForModality: getForModality,
    getForModalityAndCategory: getForModalityAndCategory,
    getIndications: getIndications,
    resolvePromptRules: resolvePromptRules
  };
})();
