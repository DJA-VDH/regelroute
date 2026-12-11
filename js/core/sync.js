/* Account en synchronisatie. Praat met Supabase via fetch (geen bibliotheek, geen build).
   Offline-first: de app werkt altijd op de lokale voortgang; synchroniseren voegt samen en stuurt terug. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};
  var AUTH_KEY = 'regelroute.auth.v1';
  var USER_KEY = 'regelroute.lastuser.v1'; /* van welk account de lokale voortgang is */
  var NAME_RE = /^[a-z0-9._-]{3,24}$/;
  var MIN_PW = 8;
  var MAX_LESSON = 150000; /* bytes zoals verstuurd; de hele rij in de database moet onder de 400000 blijven */

  var session = null;      /* { access, refresh, expires, id, name } */
  var refreshing = null;
  var running = null, again = false, timer = null;
  var info = { state: 'idle', at: null, error: '' }; /* idle | busy | ok | offline | error | out */
  var listeners = [];

  function cfg() { return DS.cloud || {}; }
  function configured() { var c = cfg(); return !!(c.url && c.key); }
  /* Een luisteraar die false teruggeeft (bijvoorbeeld omdat zijn scherm weg is) wordt verwijderd. */
  function emit() {
    listeners = listeners.filter(function (fn) { try { return fn(info) !== false; } catch (e) { return true; } });
  }
  function setInfo(state, error) {
    info.state = state;
    info.error = error || '';
    if (state === 'ok') info.at = new Date();
    emit();
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function canon(v) {
    if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
    if (v && typeof v === 'object') {
      return '{' + Object.keys(v).sort().filter(function (k) { return v[k] !== undefined; })
        .map(function (k) { return JSON.stringify(k) + ':' + canon(v[k]); }).join(',') + '}';
    }
    return JSON.stringify(v);
  }

  /* ---------- opslag van de inlog ---------- */
  function loadSession() {
    try {
      var s = JSON.parse(window.localStorage.getItem(AUTH_KEY));
      session = s && s.access && s.refresh && s.id ? s : null;
    } catch (e) { session = null; }
  }
  function storeSession() {
    try {
      if (session) window.localStorage.setItem(AUTH_KEY, JSON.stringify(session));
      else window.localStorage.removeItem(AUTH_KEY);
    } catch (e) { /* geblokkeerd */ }
  }
  function lastUser() { try { return window.localStorage.getItem(USER_KEY); } catch (e) { return null; } }
  function setLastUser(id) {
    try { if (id) window.localStorage.setItem(USER_KEY, id); else window.localStorage.removeItem(USER_KEY); } catch (e) { /* geblokkeerd */ }
  }

  /* ---------- netwerk ---------- */
  function api(method, path, body, extra) {
    var c = cfg(), ctl = typeof AbortController === 'function' ? new AbortController() : null;
    var headers = { 'apikey': c.key, 'Content-Type': 'application/json' };
    if (session && !(extra && extra.anon)) headers.Authorization = 'Bearer ' + session.access;
    if (extra && extra.prefer) headers.Prefer = extra.prefer;
    var t = ctl ? window.setTimeout(function () { ctl.abort(); }, 20000) : null;
    return window.fetch(c.url.replace(/\/+$/, '') + path, {
      method: method, headers: headers, body: body === undefined ? undefined : JSON.stringify(body), signal: ctl ? ctl.signal : undefined
    }).then(function (res) {
      window.clearTimeout(t);
      return res.text().then(function (txt) {
        var json = null;
        try { json = txt ? JSON.parse(txt) : null; } catch (e) { json = null; }
        return { status: res.status, ok: res.ok, json: json };
      });
    }, function () {
      window.clearTimeout(t);
      var err = new Error('Geen verbinding.');
      err.offline = true;
      throw err;
    });
  }

  function authMessage(r) {
    var j = r.json || {}, code = String(j.error_code || j.code || j.error || '').toLowerCase();
    var msg = String(j.msg || j.error_description || j.message || '').toLowerCase();
    if (code === 'invalid_credentials' || /invalid login|invalid_grant/.test(msg + code)) return 'Gebruikersnaam of wachtwoord klopt niet.';
    if (code === 'user_already_exists' || /already registered|already exists/.test(msg)) return 'Deze gebruikersnaam is al bezet.';
    if (code === 'weak_password' || /password/.test(msg)) return 'Kies een sterker wachtwoord (minstens ' + MIN_PW + ' tekens).';
    if (code === 'signup_disabled') return 'Nieuwe accounts maken staat uit.';
    if (code === 'email_not_confirmed') return 'Dit account moet eerst bevestigd worden. Beheerder: zet "Confirm email" uit in Supabase.';
    if (r.status === 429 || /rate_limit/.test(code)) return 'Te veel pogingen. Probeer het over een paar minuten opnieuw.';
    if (/validation|invalid/.test(code + msg) && /email/.test(msg)) return 'Deze gebruikersnaam is niet toegestaan.';
    return 'Er ging iets mis (' + r.status + ').';
  }

  function takeSession(j) {
    var email = (j.user && j.user.email) || '';
    session = {
      access: j.access_token, refresh: j.refresh_token,
      expires: Date.now() + (Number(j.expires_in) || 3600) * 1000,
      id: j.user.id, name: email.split('@')[0]
    };
    storeSession();
  }

  function ensureToken() {
    if (!session) { var e = new Error('Niet ingelogd.'); e.auth = true; return Promise.reject(e); }
    if (session.expires - Date.now() > 60000) return Promise.resolve();
    if (refreshing) return refreshing;
    refreshing = api('POST', '/auth/v1/token?grant_type=refresh_token', { refresh_token: session.refresh }, { anon: true })
      .then(function (r) {
        refreshing = null;
        if (r.ok && r.json && r.json.access_token && r.json.user) { takeSession(r.json); return; }
        if (r.status === 400 || r.status === 401 || r.status === 403) {
          session = null; storeSession();
          var e = new Error('Je bent uitgelogd. Log opnieuw in.');
          e.auth = true;
          throw e;
        }
        throw new Error('Inlog verversen mislukte (' + r.status + ').');
      }, function (err) { refreshing = null; throw err; });
    return refreshing;
  }

  /* ---------- voortgang samenvoegen ---------- */
  function later(a, b) { return !a ? b : !b ? a : a >= b ? a : b; }
  function earlier(a, b) { return !a ? b : !b ? a : a <= b ? a : b; }
  function union(a, b) { var o = {}; [a, b].forEach(function (m) { Object.keys(m || {}).forEach(function (k) { o[k] = m[k]; }); }); return o; }
  function mergeMap(a, b, pick) {
    var o = {};
    Object.keys(a || {}).forEach(function (k) { o[k] = b && b[k] ? pick(a[k], b[k]) : a[k]; });
    Object.keys(b || {}).forEach(function (k) { if (!o[k]) o[k] = b[k]; });
    return o;
  }
  function mergeLesson(x, y) {
    return {
      done: !!(x.done || y.done), stars: Math.max(x.stars || 0, y.stars || 0), best: Math.max(x.best || 0, y.best || 0),
      attempts: Math.max(x.attempts || 0, y.attempts || 0), last: later(x.last, y.last), doneOn: earlier(x.doneOn, y.doneOn)
    };
  }
  function moreSeen(x, y) { return (y.seen || 0) > (x.seen || 0) ? y : x; }

  /* a = lokaal, b = cloud; geeft een nieuw object terug. Verliest nooit voortgang, behalve bij bewust wissen (nieuw epoch). */
  function mergeStates(a, b) {
    var S = DS.store, out;
    a = S.normalize(clone(a));
    b = S.normalize(clone(b));
    if ((a.epoch || 0) !== (b.epoch || 0)) {
      out = clone((a.epoch || 0) > (b.epoch || 0) ? a : b);
    } else {
      var aNew = (a.modified || 0) >= (b.modified || 0), newer = aNew ? a : b, older = aNew ? b : a;
      out = clone(newer);
      out.xp = Math.max(a.xp || 0, b.xp || 0);
      out.gems = Math.max(a.gems || 0, b.gems || 0);
      var sa = a.streak || {}, sb = b.streak || {};
      out.streak = (sa.last || '') > (sb.last || '') ? sa : (sb.last || '') > (sa.last || '') ? sb
        : { count: Math.max(sa.count || 0, sb.count || 0), last: sa.last || null };
      var da = a.daily || {}, db = b.daily || {};
      out.daily = (da.date || '') > (db.date || '') ? da : (db.date || '') > (da.date || '') ? db
        : { date: da.date || null, xp: Math.max(da.xp || 0, db.xp || 0) };
      out.lessons = mergeMap(a.lessons, b.lessons, mergeLesson);
      out.items = mergeMap(a.items, b.items, moreSeen);
      out.skips = union(a.skips, b.skips);
      out.chests = union(a.chests, b.chests);
      out.checklist = union(older.checklist, newer.checklist);
      out.settings = out.settings || {};
      out.settings.onboarded = !!(a.settings.onboarded || b.settings.onboarded);
      out.modified = Math.max(a.modified || 0, b.modified || 0);
    }
    out.settings = out.settings || {};
    out.settings.sound = a.settings.sound; /* geluid hoort bij het apparaat */
    return out;
  }

  /* ---------- privéles ---------- */
  /* Te groot zou niet alleen de les maar ook het opslaan van de voortgang laten mislukken. */
  function lessonFits(text) { return new TextEncoder().encode(JSON.stringify(text)).length <= MAX_LESSON; }
  /* De les uit 'Eigen les' reist mee in dezelfde rij als de voortgang, als data.les = { text, at }.
     De nieuwste wint; text '' betekent bewust verwijderd. Ontbreekt data.les (bijvoorbeeld gewist door
     een oudere versie van de app), dan zet een apparaat dat de les heeft hem terug. */
  function lessonBox(v) {
    return v && typeof v.text === 'string' && typeof v.at === 'number' && v.at > 0 ? { text: v.text, at: v.at } : null;
  }
  function syncLesson(theirs) {
    if (!DS.personal) return { send: theirs, reload: false };
    var mine = DS.personal.box(), reload = false;
    if (mine && !lessonFits(mine.text)) return { send: theirs, reload: false };
    if (!theirs || (mine && mine.at > theirs.at)) return { send: mine, reload: false };
    if (!mine || mine.at !== theirs.at || mine.text !== theirs.text) {
      var other = (mine ? mine.text : '') !== theirs.text;
      reload = DS.personal.apply(theirs) && other;
    }
    return { send: theirs, reload: reload };
  }

  /* ---------- synchroniseren ---------- */
  function inLesson() { return document.body && document.body.classList.contains('playing'); }
  function progressUrl(extra) { return '/rest/v1/progress?user_id=eq.' + encodeURIComponent(session.id) + (extra || ''); }

  function cycle(n) {
    return ensureToken().then(function () {
      return api('GET', '/rest/v1/progress?select=data,updated_at&user_id=eq.' + encodeURIComponent(session.id));
    }).then(function (r) {
      if (r.status === 401 || r.status === 403) { var e = new Error('Je bent uitgelogd. Log opnieuw in.'); e.auth = true; session = null; storeSession(); throw e; }
      if (!r.ok || !Array.isArray(r.json)) throw new Error('Synchroniseren mislukte (' + r.status + ').');
      if (inLesson()) { schedule(20000); return { deferred: true }; }
      var row = r.json[0], remote = row && row.data && row.data.v === 1 ? clone(row.data) : null;
      var theirs = lessonBox(remote && remote.les);
      if (remote) delete remote.les;
      var local = DS.store.get();
      var merged = remote ? mergeStates(local, remote) : clone(local);
      delete merged.les;
      var localChanged = canon(merged) !== canon(local);
      if (localChanged) DS.store.applyRemote(merged);
      var lesson = syncLesson(theirs);
      var payload = clone(merged);
      if (lesson.send) payload.les = lesson.send;
      var push = !remote || canon(merged) !== canon(remote) || canon(lesson.send) !== canon(theirs);
      if (!push) return { changed: localChanged, reload: lesson.reload };
      var req;
      if (row) {
        req = api('PATCH', progressUrl('&updated_at=eq.' + encodeURIComponent(row.updated_at)), { data: payload }, { prefer: 'return=representation' })
          .then(function (w) {
            if (w.ok && Array.isArray(w.json) && !w.json.length) return 'conflict';
            if (!w.ok) throw new Error('Opslaan mislukte (' + w.status + ').');
            return 'ok';
          });
      } else {
        req = api('POST', '/rest/v1/progress', { user_id: session.id, data: payload }, { prefer: 'return=minimal' })
          .then(function (w) {
            if (w.status === 409) return 'conflict';
            if (!w.ok) throw new Error('Opslaan mislukte (' + w.status + ').');
            return 'ok';
          });
      }
      return req.then(function (res) {
        if (res === 'conflict') {
          if (n >= 3) throw new Error('Synchroniseren botste met een ander apparaat. Probeer het zo nog eens.');
          return cycle(n + 1).then(function (next) {
            next.changed = next.changed || localChanged;
            next.reload = next.reload || lesson.reload;
            return next;
          });
        }
        return { changed: localChanged, reload: lesson.reload };
      });
    });
  }

  function run() {
    if (!configured() || !session) return Promise.resolve();
    if (running) { again = true; return running; }
    setInfo('busy');
    running = cycle(0).then(function (res) {
      if (res && res.deferred) setInfo('idle'); else setInfo('ok');
      /* Een andere privéles wordt pas bij het opstarten ingeladen. */
      if (res && res.reload && !inLesson()) { window.location.reload(); return; }
      if (res && res.changed && DS.app && DS.app.render) DS.app.render(true);
    }, function (err) {
      if (err && err.auth) { setInfo('out', err.message); emitAuth(); }
      else if (err && err.offline) setInfo('offline');
      else setInfo('error', err && err.message);
    }).then(function () {
      running = null;
      if (again) { again = false; schedule(1500); }
    });
    return running;
  }

  function schedule(ms) {
    if (!session || !configured()) return;
    window.clearTimeout(timer);
    timer = window.setTimeout(run, ms);
  }

  var authListeners = [];
  function emitAuth() { authListeners.slice().forEach(function (fn) { try { fn(); } catch (e) { /* luisteraar */ } }); }

  /* ---------- openbare functies ---------- */
  function normName(name) { return String(name || '').trim().toLowerCase(); }
  function checkInput(name, pw) {
    if (!NAME_RE.test(normName(name))) return 'Gebruik 3 tot 24 tekens: letters, cijfers, punt, streepje of underscore.';
    if (String(pw || '').length < MIN_PW) return 'Kies een wachtwoord van minstens ' + MIN_PW + ' tekens.';
    return '';
  }

  function afterLogin() {
    /* Lokale voortgang van een ander account? Dan eerst leegmaken; die staat al in zijn eigen cloud-account. */
    var prev = lastUser(), dropped = false;
    if (prev && prev !== session.id) {
      DS.store.clearLocal();
      if (DS.personal) { dropped = !!DS.personal.current(); DS.personal.forget(); }
    }
    setLastUser(session.id);
    emitAuth();
    return run().then(function () {
      if (dropped && !inLesson()) window.location.reload(); /* de les van de ander staat nog in het geheugen */
      return session && session.name;
    });
  }

  function enter(path, name, pw, signup) {
    if (!configured()) return Promise.reject(new Error('Inloggen is nog niet ingesteld.'));
    var bad = signup ? checkInput(name, pw) : (!normName(name) || !pw ? 'Vul je gebruikersnaam en wachtwoord in.' : '');
    if (bad) return Promise.reject(new Error(bad));
    var email = normName(name) + '@' + (cfg().domain || 'regelroute.app');
    return api('POST', path, { email: email, password: pw }, { anon: true }).then(function (r) {
      if (!r.ok) throw new Error(authMessage(r));
      if (!r.json || !r.json.access_token || !r.json.user) {
        throw new Error('Account gemaakt, maar het moet nog bevestigd worden. Beheerder: zet "Confirm email" uit in Supabase.');
      }
      takeSession(r.json);
      return afterLogin();
    }, function (err) {
      if (err.offline) throw new Error('Geen verbinding met de server.');
      throw err;
    });
  }

  var Sync = DS.sync = {
    enabled: configured,
    user: function () { return session ? session.name : null; },
    status: function () { return info; },
    onChange: function (fn) { listeners.push(fn); },
    onAuth: function (fn) { authListeners.push(fn); },
    signUp: function (name, pw) { return enter('/auth/v1/signup', name, pw, true); },
    signIn: function (name, pw) { return enter('/auth/v1/token?grant_type=password', name, pw, false); },
    now: run,
    lessonFits: lessonFits,
    signOut: function () {
      return run().catch(function () { }).then(function () {
        var saved = info.state === 'ok';
        if (session && configured()) { api('POST', '/auth/v1/logout', {}, {}).catch(function () { }); }
        session = null; storeSession(); window.clearTimeout(timer);
        setInfo('idle');
        emitAuth();
        /* Staat de privéles veilig in het account, dan blijft hij niet op dit apparaat achter. */
        var box = DS.personal && DS.personal.box();
        if (saved && box && box.text && lessonFits(box.text)) {
          DS.personal.forget();
          window.location.reload();
        }
      });
    },
    deleteAccount: function () {
      return ensureToken().then(function () { return api('POST', '/rest/v1/rpc/delete_my_account', {}); }).then(function (r) {
        if (!r.ok) throw new Error('Account verwijderen mislukte (' + r.status + ').');
        session = null; storeSession(); setLastUser(null); window.clearTimeout(timer);
        setInfo('idle');
        emitAuth();
      }, function (err) {
        if (err.offline) throw new Error('Geen verbinding met de server.');
        throw err;
      });
    },
    init: function () {
      loadSession();
      if (!configured()) return;
      DS.store.onChange.push(function () { schedule(5000); });
      if (session) schedule(300);
      document.addEventListener('visibilitychange', function () { if (!document.hidden) schedule(300); });
      window.addEventListener('online', function () { schedule(500); });
    },
    _merge: mergeStates /* voor tests */
  };
})();
