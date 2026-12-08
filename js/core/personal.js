/* Privéles uit een eigen bestand: staat alleen in localStorage van dit apparaat. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};
  var KEY = 'regelroute.eigenles.v1';
  var TAGS = /^(P|BR|B|I|EM|STRONG|CODE|PRE|UL|OL|LI|H4|TABLE|THEAD|TBODY|TR|TH|TD|SPAN|DIV)$/;

  /* Alleen eenvoudige opmaak overhouden; scripts en attributen vallen weg. */
  function clean(html) {
    if (html.indexOf('<') < 0) return html;
    var doc = new window.DOMParser().parseFromString(html, 'text/html');
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) return;
        if (c.nodeType !== 1 || !TAGS.test(c.tagName)) {
          node.replaceChild(doc.createTextNode(c.nodeType === 1 ? c.textContent : ''), c);
          return;
        }
        Array.prototype.slice.call(c.attributes).forEach(function (a) { c.removeAttribute(a.name); });
        walk(c);
      });
    })(doc.body);
    return doc.body.innerHTML;
  }

  function scrub(v) {
    if (typeof v === 'string') return clean(v);
    if (Array.isArray(v)) return v.map(scrub);
    if (v && typeof v === 'object') {
      var out = {};
      Object.keys(v).forEach(function (k) { out[k] = scrub(v[k]); });
      return out;
    }
    return v;
  }

  /* Eigen momenten uit het lesbestand (bv. wanneer je deze stof moet kennen). Wat niet klopt, valt weg. */
  var WHEN = /^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])(T([01]\d|2[0-3]):[0-5]\d)?$/;
  var KINDS = /^(exam|deliverable|presentation|personal)$/;
  function plain(v) { return typeof v === 'string' ? v.replace(/[<>]/g, '') : ''; }
  function appointments(list, unitId) {
    return (Array.isArray(list) ? list : []).filter(function (d) {
      return d && typeof d.id === 'string' && d.id.indexOf(unitId + '-') === 0 && /^[\w-]+$/.test(d.id) &&
        typeof d.start === 'string' && WHEN.test(d.start) && KINDS.test(d.kind) && plain(d.title);
    }).map(function (d) {
      var out = { id: d.id, start: d.start, title: plain(d.title), kind: d.kind, note: plain(d.note) };
      /* alleen de eigen les mag hiermee naar voren in de planning */
      if (Array.isArray(d.prep) && d.prep.indexOf(unitId) >= 0) {
        out.prep = [unitId];
        out.label = plain(d.label) || out.title;
      }
      return out;
    });
  }

  /* Geeft de unit uit de bestandstekst, of null als het geen lesbestand is. */
  function parse(text) {
    try {
      var data = JSON.parse(text), u = data.unit;
      if (data.format !== 'regelroute-les' || !u || !/^p\d+$/.test(u.id) || !Array.isArray(u.lessons) || !u.lessons.length) return null;
      var ok = u.lessons.every(function (l) { return l && typeof l.id === 'string' && l.id.indexOf(u.id + '.') === 0 && Array.isArray(l.questions); });
      if (!ok || !/^#[0-9a-f]{6}$/i.test(u.color)) return null;
      u = scrub(u);
      u.personal = true;
      u.order = 0;
      u.lessons.forEach(function (l) { l.generators = []; });
      u.appointments = appointments(data.deadlines, u.id);
      return u;
    } catch (e) { return null; }
  }

  function read() {
    try { return window.localStorage.getItem(KEY); } catch (e) { return null; }
  }

  DS.personal = {
    current: function () { var t = read(); return t ? parse(t) : null; },
    save: function (text) {
      if (!parse(text)) return false;
      try { window.localStorage.setItem(KEY, text); } catch (e) { return false; }
      return true;
    },
    remove: function () { try { window.localStorage.removeItem(KEY); } catch (e) { /* niets te doen */ } }
  };

  var unit = DS.personal.current();
  if (unit) {
    DS.registerUnit(unit);
    DS.deadlines = (DS.deadlines || []).concat(unit.appointments);
  }
})();
