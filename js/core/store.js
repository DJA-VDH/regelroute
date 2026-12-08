/* Voortgang in localStorage + datumhulpjes. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};
  var KEY = 'regelroute.v1';

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function toUTC(s) { return Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)); }
  function fromUTC(ms) {
    var d = new Date(ms);
    return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate());
  }

  var override = null;
  try {
    var m = /[?&]today=(\d{4}-\d{2}-\d{2})/.exec(window.location.search);
    if (m) override = m[1];
  } catch (e) { /* geen location */ }

  var D = DS.date = {
    pad: pad,
    today: function () {
      if (override) return override;
      var d = new Date();
      return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    },
    now: function () {
      if (!override) return new Date();
      var n = new Date();
      return new Date(+override.slice(0, 4), +override.slice(5, 7) - 1, +override.slice(8, 10), n.getHours(), n.getMinutes());
    },
    add: function (s, n) { return fromUTC(toUTC(s) + n * 86400000); },
    diff: function (a, b) { return Math.round((toUTC(b) - toUTC(a)) / 86400000); },
    dow: function (s) { return new Date(toUTC(s)).getUTCDay(); }, /* 0 = zondag */
    parse: function (s) { /* lokale Date van 'YYYY-MM-DD[THH:MM]' */
      var h = s.length > 10 ? +s.slice(11, 13) : 23, mi = s.length > 10 ? +s.slice(14, 16) : 59;
      return new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10), h, mi);
    },
    DAYS: ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'],
    MONTHS: ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'],
    label: function (s, withTime) {
      var out = D.DAYS[D.dow(s.slice(0, 10))] + ' ' + (+s.slice(8, 10)) + ' ' + D.MONTHS[+s.slice(5, 7) - 1];
      if (withTime && s.length > 10) out += ' ' + s.slice(11, 16);
      return out;
    }
  };

  function defaults() {
    return {
      v: 1, xp: 0, gems: 0,
      streak: { count: 0, last: null },
      combo: 0, /* goede antwoorden op een rij, over de lessen heen */
      daily: { date: null, xp: 0 },
      lessons: {}, items: {}, skips: {},
      settings: {
        group: null, lang: 'nl', minutesPerDay: 45, maxMinutes: 90, studyDays: [1, 2, 3, 4, 5, 6],
        blocked: [], unlockAll: false, reflectionDate: null, examPassed: null, sound: true,
        showResits: false, deferLow: false, onboarded: false, dailyGoal: 50
      },
      checklist: {}, chests: {}, planSnapshot: null, behind: null
    };
  }

  function merge(base, extra) {
    if (!extra || typeof extra !== 'object') return base;
    Object.keys(extra).forEach(function (k) {
      var b = base[k], e = extra[k];
      if (b && typeof b === 'object' && !Array.isArray(b) && e && typeof e === 'object' && !Array.isArray(e)) {
        base[k] = merge(b, e);
      } else if (e !== undefined) {
        base[k] = e;
      }
    });
    return base;
  }

  var state = null;

  var Store = DS.store = {
    KEY: KEY,
    defaults: defaults,
    get: function () {
      if (state) return state;
      var raw = null;
      try { raw = JSON.parse(window.localStorage.getItem(KEY)); } catch (e) { raw = null; }
      state = merge(defaults(), raw);
      return state;
    },
    save: function () {
      try { window.localStorage.setItem(KEY, JSON.stringify(Store.get())); } catch (e) { /* vol of geblokkeerd */ }
    },
    reset: function () {
      state = defaults();
      Store.save();
    },
    exportCode: function () {
      var bytes = new TextEncoder().encode(JSON.stringify(Store.get()));
      var bin = '';
      for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      return 'RR1.' + window.btoa(bin);
    },
    importCode: function (code) {
      var c = String(code || '').replace(/\s+/g, '');
      if (c.indexOf('RR1.') !== 0) return false;
      try {
        var bin = window.atob(c.slice(4));
        var bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        var data = JSON.parse(new TextDecoder().decode(bytes));
        if (!data || data.v !== 1) return false;
        state = merge(defaults(), data);
        Store.save();
        return true;
      } catch (e) { return false; }
    },
    /* XP, dagdoel en reeks bijwerken */
    addXP: function (xp, gems) {
      var s = Store.get(), t = D.today();
      s.xp += xp;
      s.gems += gems || 0;
      if (s.daily.date !== t) s.daily = { date: t, xp: 0 };
      s.daily.xp += xp;
      if (s.streak.last !== t) {
        s.streak.count = s.streak.last === D.add(t, -1) ? s.streak.count + 1 : 1;
        s.streak.last = t;
      }
      Store.save();
    },
    streakNow: function () {
      var s = Store.get(), t = D.today();
      return (s.streak.last === t || s.streak.last === D.add(t, -1)) ? s.streak.count : 0;
    },
    dailyXP: function () {
      var s = Store.get();
      return s.daily.date === D.today() ? s.daily.xp : 0;
    }
  };
})();
