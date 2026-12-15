window.XWAY_SESSION = (function () {
  const CFG = window.XWAY_CONFIG || {};
  const STORAGE_KEY = "xway_user_session_v1";
  const RETURN_URL_KEY = "xway_upoint_return_url_v1";

  function isProfileAuthorized(profile) {
    if (!profile) return false;
    const dept = String(profile.reparto || profile.department_name || "").trim().toLowerCase();
    const isRadiologia = dept === "radiologia";
    const hasDeroga = profile.xway_deroga === true;
    return isRadiologia || hasDeroga;
  }

  function parseJwtPayload(token) {
    try {
      const parts = String(token || "").split(".");
      if (parts.length < 2) return null;
      const b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
      const json = decodeURIComponent(
        atob(b64)
          .split("")
          .map(function (c) {
            return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
          })
          .join("")
      );
      return JSON.parse(json);
    } catch (e) {
      return null;
    }
  }

  function extractHashToken() {
    try {
      const rawHash = String(window.location.hash || "").replace(/^#/, "");
      if (!rawHash) return "";
      const hashParams = new URLSearchParams(rawHash);
      return hashParams.get("u_token") || hashParams.get("access_token") || "";
    } catch (e) {
      return "";
    }
  }

  function persistReturnUrlFromQuery() {
    try {
      const p = new URLSearchParams(window.location.search);
      const back = p.get("u_back");
      if (back && /^https?:\/\//i.test(back)) {
        sessionStorage.setItem(RETURN_URL_KEY, back);
      }
    } catch (e) {}
  }

  function stripUrlTokensImmediately() {
    try {
      const url = new URL(window.location.href);
      let modified = false;
      if (url.searchParams.has("u_token")) {
        url.searchParams.delete("u_token");
        modified = true;
      }
      if (url.searchParams.has("access_token")) {
        url.searchParams.delete("access_token");
        modified = true;
      }
      if (url.hash && (url.hash.indexOf("u_token=") !== -1 || url.hash.indexOf("access_token=") !== -1)) {
        url.hash = "";
        modified = true;
      }
      if (modified) {
        window.history.replaceState({}, document.title, url.toString());
      }
    } catch (e) {}
  }

  function saveSession(userObj) {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(userObj));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userObj));
    } catch (e) {}
  }

  function clearSession() {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  }

  function getReturnUrl() {
    try {
      const p = new URLSearchParams(window.location.search);
      const back = p.get("u_back");
      if (back && /^https?:\/\//i.test(back)) return back;
      const saved = sessionStorage.getItem(RETURN_URL_KEY);
      if (saved && /^https?:\/\//i.test(saved)) return saved;
    } catch (e) {}
    return CFG.upointReturnUrl || "https://upoint-alpha.vercel.app/";
  }

  function goBackToUpoint() {
    const target = getReturnUrl();
    // Se XWAY è stata aperta in una nuova scheda da Upoint, prova a chiuderla se possibile, altrimenti naviga a Upoint
    if (window.opener && !window.opener.closed) {
      try {
        window.opener.focus();
        window.close();
      } catch (e) {}
    }
    window.location.href = target;
  }

  function redirectUnauthorizedToUpoint() {
    clearSession();
    window.location.replace(getReturnUrl());
  }

  async function fetchAndVerifyProfile(userId, token) {
    const res = await fetch(
      CFG.supabaseUrl +
        "/rest/v1/profiles?id=eq." +
        encodeURIComponent(userId) +
        "&select=id,full_name,role,username,reparto,xway_deroga",
      {
        headers: {
          "apikey": CFG.supabasePublishableKey,
          "Authorization": "Bearer " + token
        }
      }
    );

    if (!res.ok) return null;
    const rows = await res.json();
    const profile = Array.isArray(rows) && rows[0] ? rows[0] : null;
    if (!profile) return null;

    if (!isProfileAuthorized(profile)) {
      return { unauthorized: true };
    }

    return Object.assign({}, profile, { access_token: token });
  }

  async function resolveSession() {
    persistReturnUrlFromQuery();
    const hashToken = extractHashToken();
    stripUrlTokensImmediately();

    let stored = null;
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY) || localStorage.getItem(STORAGE_KEY);
      if (raw) stored = JSON.parse(raw);
    } catch (e) {}

    const token = hashToken || (stored && stored.access_token) || "";
    if (!token) {
      return null;
    }

    const claims = parseJwtPayload(token);
    const nowSec = Math.floor(Date.now() / 1000);
    if (claims && claims.exp && claims.exp < nowSec) {
      clearSession();
      return null;
    }

    const userId = claims && claims.sub ? claims.sub : (stored && stored.id) || "";
    if (!userId) {
      clearSession();
      return null;
    }

    try {
      const verified = await fetchAndVerifyProfile(userId, token);
      if (verified && verified.unauthorized) {
        redirectUnauthorizedToUpoint();
        return null;
      }
      if (verified) {
        saveSession(verified);
        return verified;
      }
    } catch (e) {}

    if (stored && isProfileAuthorized(stored)) {
      return stored;
    }

    redirectUnauthorizedToUpoint();
    return null;
  }

  async function loginWithEmailPassword(email, password) {
    const res = await fetch(CFG.supabaseUrl + "/auth/v1/token?grant_type=password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": CFG.supabasePublishableKey
      },
      body: JSON.stringify({ email: email, password: password })
    });

    if (!res.ok) {
      throw new Error("Credenziali non valide o accesso non autorizzato.");
    }

    const authData = await res.json();
    const token = authData.access_token;
    const userId = authData.user && authData.user.id;
    if (!token || !userId) throw new Error("Token Supabase non ricevuto.");

    const verified = await fetchAndVerifyProfile(userId, token);
    if (!verified || verified.unauthorized) {
      clearSession();
      throw new Error("Accesso riservato al reparto Radiologia o a utenti con deroga autorizzata.");
    }

    saveSession(verified);
    return verified;
  }

  return {
    resolveSession: resolveSession,
    loginWithEmailPassword: loginWithEmailPassword,
    clearSession: clearSession,
    getReturnUrl: getReturnUrl,
    goBackToUpoint: goBackToUpoint,
    isProfileAuthorized: isProfileAuthorized
  };
})();
