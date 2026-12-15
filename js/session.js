window.XWAY_SESSION = (function () {
  var CFG = window.XWAY_CONFIG || {};
  var STORAGE_KEY = "xway_user_session_v1";
  var RETURN_URL_KEY = "xway_upoint_return_url_v1";

  function isProfileAuthorized(profile) {
    if (!profile) return false;
    var deptDirect = String(profile.reparto || profile.department_name || "").trim().toLowerCase();
    var deptJoined =
      profile.departments && profile.departments.name
        ? String(profile.departments.name).trim().toLowerCase()
        : "";
    var isRadiologia = deptDirect === "radiologia" || deptJoined === "radiologia";
    var hasDeroga = profile.xway_deroga === true;
    return isRadiologia || hasDeroga;
  }

  function parseJwtPayload(token) {
    try {
      var parts = String(token || "").split(".");
      if (parts.length < 2) return null;
      var b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
      var json = decodeURIComponent(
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
      var rawHash = String(window.location.hash || "").replace(/^#/, "");
      if (!rawHash) return "";
      var hashParams = new URLSearchParams(rawHash);
      return hashParams.get("u_token") || hashParams.get("access_token") || "";
    } catch (e) {
      return "";
    }
  }

  function persistReturnUrlFromQuery() {
    try {
      var p = new URLSearchParams(window.location.search);
      var back = p.get("u_back");
      if (back && /^https?:\/\//i.test(back)) {
        sessionStorage.setItem(RETURN_URL_KEY, back);
      }
    } catch (e) {}
  }

  function stripUrlTokensImmediately() {
    try {
      var url = new URL(window.location.href);
      var modified = false;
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
      var p = new URLSearchParams(window.location.search);
      var back = p.get("u_back");
      if (back && /^https?:\/\//i.test(back)) return back;
      var saved = sessionStorage.getItem(RETURN_URL_KEY);
      if (saved && /^https?:\/\//i.test(saved)) return saved;
    } catch (e) {}
    return CFG.upointReturnUrl || "[https://upoint-alpha.vercel.app/](https://upoint-alpha.vercel.app/)";
  }

  function goBackToUpoint() {
    var target = getReturnUrl();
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
    var selectCols = "id,full_name,role,username,email,department_id,xway_deroga,departments:department_id(id,name)";
    var res = await fetch(
      CFG.supabaseUrl +
        "/rest/v1/profiles?id=eq." +
        encodeURIComponent(userId) +
        "&select=" +
        encodeURIComponent(selectCols),
      {
        headers: {
          "apikey": CFG.supabasePublishableKey,
          "Authorization": "Bearer " + token
        }
      }
    );

    if (!res.ok) {
      var fallbackRes = await fetch(
        CFG.supabaseUrl +
          "/rest/v1/profiles?id=eq." +
          encodeURIComponent(userId) +
          "&select=id,full_name,role,username,email,department_id,xway_deroga",
        {
          headers: {
            "apikey": CFG.supabasePublishableKey,
            "Authorization": "Bearer " + token
          }
        }
      );
      if (!fallbackRes.ok) return null;
      var fbRows = await fallbackRes.json();
      var fbProf = Array.isArray(fbRows) && fbRows[0] ? fbRows[0] : null;
      if (!fbProf) return null;
      if (!isProfileAuthorized(fbProf)) return { unauthorized: true };
      return Object.assign({}, fbProf, { access_token: token });
    }

    var rows = await res.json();
    var profile = Array.isArray(rows) && rows[0] ? rows[0] : null;
    if (!profile) return null;

    if (!isProfileAuthorized(profile)) {
      return { unauthorized: true };
    }

    return Object.assign({}, profile, { access_token: token });
  }

  async function resolveCandidateEmails(identifier) {
    var clean = String(identifier || "").trim();
    if (!clean) throw new Error("Inserisci username o email.");
    if (clean.indexOf("@") !== -1) return [clean];

    var candidates = [];
    try {
      var res = await fetch(
        CFG.supabaseUrl +
          "/rest/v1/profiles?username=ilike." +
          encodeURIComponent(clean) +
          "&select=email&limit=1",
        {
          headers: {
            "apikey": CFG.supabasePublishableKey
          }
        }
      );
      if (res.ok) {
        var rows = await res.json();
        if (Array.isArray(rows) && rows[0] && rows[0].email) {
          candidates.push(rows[0].email);
        }
      }
    } catch (e) {}

    var synthetic = clean.toLowerCase() + "@upoint.local";
    if (candidates.indexOf(synthetic) === -1) {
      candidates.push(synthetic);
    }
    return candidates;
  }

  async function resolveSession() {
    persistReturnUrlFromQuery();
    var hashToken = extractHashToken();
    stripUrlTokensImmediately();

    var stored = null;
    try {
      var raw = sessionStorage.getItem(STORAGE_KEY) || localStorage.getItem(STORAGE_KEY);
      if (raw) stored = JSON.parse(raw);
    } catch (e) {}

    var token = hashToken || (stored && stored.access_token) || "";
    if (!token) {
      return null;
    }

    var claims = parseJwtPayload(token);
    var nowSec = Math.floor(Date.now() / 1000);
    if (claims && claims.exp && claims.exp < nowSec) {
      clearSession();
      return null;
    }

    var userId = claims && claims.sub ? claims.sub : (stored && stored.id) || "";
    if (!userId) {
      clearSession();
      return null;
    }

    try {
      var verified = await fetchAndVerifyProfile(userId, token);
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

    return null;
  }

  async function loginWithEmailPassword(identifier, password) {
    if (!CFG.supabaseUrl || !CFG.supabasePublishableKey || CFG.supabasePublishableKey.indexOf("INSERISCI") !== -1) {
      throw new Error("Configurazione Supabase mancante in js/config.js (supabasePublishableKey).");
    }

    var emails = await resolveCandidateEmails(identifier);
    var authData = null;
    var lastStatus = 0;

    for (var i = 0; i < emails.length; i++) {
      var res = await fetch(CFG.supabaseUrl + "/auth/v1/token?grant_type=password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": CFG.supabasePublishableKey
        },
        body: JSON.stringify({ email: emails[i], password: password })
      });
      lastStatus = res.status;
      if (res.ok) {
        authData = await res.json();
        break;
      }
    }

    if (!authData) {
      throw new Error("Login rifiutato da Supabase (HTTP " + lastStatus + "). Verifica username/email e password.");
    }

    var token = authData.access_token;
    var userId = authData.user && authData.user.id;
    if (!token || !userId) throw new Error("Token Supabase non ricevuto.");

    var verified = await fetchAndVerifyProfile(userId, token);
    if (!verified) {
      clearSession();
      throw new Error("Profilo utente non trovato su SupaUpoint (verifica colonna xway_deroga).");
    }
    if (verified.unauthorized) {
      clearSession();
      throw new Error("Accesso negato: utente non in Radiologia e senza xway_deroga = true.");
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
