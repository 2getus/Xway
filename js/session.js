window.XWAY_SESSION = (function () {
  var CFG = window.XWAY_CONFIG || {};
  var STANDALONE_USER = {
    id: "standalone-radiology-dev",
    full_name: "Radiologo XWAY",
    role: "Medico",
    reparto: "Radiologia",
    xway_deroga: true,
    isStandalone: true
  };

  function isProfileAuthorized() {
    return true;
  }

  function getReturnUrl() {
    return CFG.upointReturnUrl || "https://upoint-beta.vercel.app/";
  }

  function goBackToUpoint() {
    window.location.href = getReturnUrl();
  }

  async function resolveSession() {
    return STANDALONE_USER;
  }

  async function loginWithEmailPassword() {
    return STANDALONE_USER;
  }

  function clearSession() {}

  return {
    resolveSession: resolveSession,
    loginWithEmailPassword: loginWithEmailPassword,
    clearSession: clearSession,
    getReturnUrl: getReturnUrl,
    goBackToUpoint: goBackToUpoint,
    isProfileAuthorized: isProfileAuthorized
  };
})();
