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
  if (unit) DS.registerUnit(unit);
})();
