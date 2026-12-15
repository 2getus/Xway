window.XWAY_SESSION = (function () {
  const CFG = window.XWAY_CONFIG || {};
  const STORAGE_KEY = "xway_user_session_v1";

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

  async function resolveSession() {
    const hashToken = extractHashToken();
    stripUrlTokensImmediately();

    let stored = null;
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY) || localStorage.getItem(STORAGE_KEY);
      if (raw) stored = JSON.parse(raw);
    } catch (e) {}

    const token = hashToken || (stored && stored.access_token) || "";
    if (!token) {
      return stored || null;
    }

    const claims = parseJwtPayload(token);
    const nowSec = Math.floor(Date.now() / 1000);
    if (claims && claims.exp && claims.exp < nowSec) {
      clearSession();
      return null;
    }

    const userId = claims && claims.sub ? claims.sub : (stored && stored.id) || "";
    if (!userId) return null;

    try {
      const res = await fetch(
        CFG.supabaseUrl +
          "/rest/v1/profiles?id=eq." +
          encodeURIComponent(userId) +
          "&select=id,full_name,role,username,department_id,can_xway",
        {
          headers: {
            "apikey": CFG.supabasePublishableKey,
            "Authorization": "Bearer " + token
          }
        }
      );
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows[0]) {
          const userObj = Object.assign({}, rows[0], { access_token: token });
          saveSession(userObj);
          return userObj;
        }
      }
    } catch (e) {}

    return stored;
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

    const profRes = await fetch(
      CFG.supabaseUrl +
        "/rest/v1/profiles?id=eq." +
        encodeURIComponent(userId) +
        "&select=id,full_name,role,username,department_id,can_xway",
      {
        headers: {
          "apikey": CFG.supabasePublishableKey,
          "Authorization": "Bearer " + token
        }
      }
    );

    const rows = profRes.ok ? await profRes.json() : [];
    const profile = rows && rows[0] ? rows[0] : { id: userId, full_name: email, role: "Medico" };
    const userObj = Object.assign({}, profile, { access_token: token });
    saveSession(userObj);
    return userObj;
  }

  function getReturnUrl() {
    try {
      const p = new URLSearchParams(window.location.search);
      const back = p.get("u_back");
      if (back && /^https?:\/\//i.test(back)) return back;
    } catch (e) {}
    return CFG.upointReturnUrl || "https://upoint-alpha.vercel.app/";
  }

  return {
    resolveSession: resolveSession,
    loginWithEmailPassword: loginWithEmailPassword,
    clearSession: clearSession,
    getReturnUrl: getReturnUrl
  };
})();
