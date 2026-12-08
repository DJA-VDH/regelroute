/* Losse effecten: vonken, confetti, juichtekst en optellende cijfers.
   Alles hangt aan <body> en ruimt zichzelf op met een timer, zodat een nieuwe weergave het niet breekt. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};
  var UI = DS.ui = DS.ui || {};
  var COLORS = ['#58cc02', '#1cb0f6', '#ffc800', '#ff9600', '#ff4b4b', '#ce82ff', '#5fe9ff'];

  function reduced() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function add(cls, life) {
    var e = document.createElement('div');
    e.className = 'fx ' + cls;
    document.body.appendChild(e);
    window.setTimeout(function () { if (e.parentNode) e.parentNode.removeChild(e); }, life);
    return e;
  }

  /* vonken vanuit het midden van een element */
  function burst(el, color, n) {
    if (reduced() || !el) return;
    var r = el.getBoundingClientRect(), i;
    var x = r.left + r.width / 2, y = r.top + r.height / 2;
    n = n || 14;
    for (i = 0; i < n; i++) {
      var a = 2 * Math.PI * i / n + Math.random() * .5, d = 40 + Math.random() * 60;
      var b = add('fx-bit', 900);
      b.style.left = x + 'px';
      b.style.top = y + 'px';
      b.style.background = color || COLORS[i % COLORS.length];
      b.style.setProperty('--dx', Math.round(Math.cos(a) * d) + 'px');
      b.style.setProperty('--dy', Math.round(Math.sin(a) * d) + 'px');
    }
  }

  function confetti(n) {
    if (reduced()) return;
    var i;
    for (i = 0; i < (n || 70); i++) {
      var t = 1.8 + Math.random() * 1.4, d = Math.random() * .6;
      var c = add('fx-conf', Math.round((t + d) * 1000) + 100);
      c.style.left = Math.round(Math.random() * 100) + 'vw';
      c.style.background = COLORS[i % COLORS.length];
      c.style.setProperty('--t', t.toFixed(2) + 's');
      c.style.setProperty('--d', d.toFixed(2) + 's');
      c.style.setProperty('--dx', Math.round(Math.random() * 160 - 80) + 'px');
      c.style.setProperty('--r', Math.round(Math.random() * 900 - 450) + 'deg');
    }
  }

  /* grote juichtekst midden in beeld; tone: '', 'cyan' of 'purple' */
  function pop(text, tone) {
    var e = add('fx-pop ' + (tone || ''), 1450);
    e.textContent = text;
  }

  function countUp(el, to, prefix) {
    prefix = prefix || '';
    if (reduced() || !window.requestAnimationFrame) { el.textContent = prefix + to; return; }
    var start = null;
    el.textContent = prefix + 0;
    function step(now) {
      if (start === null) start = now + 500;
      var p = Math.max(0, Math.min(1, (now - start) / 800));
      el.textContent = prefix + Math.round(to * p);
      if (p < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
    /* in een verborgen tabblad loopt de animatie niet: zet dan toch het eindgetal */
    window.setTimeout(function () { el.textContent = prefix + to; }, 1600);
  }

  UI.fx = { reduced: reduced, burst: burst, confetti: confetti, pop: pop, countUp: countUp };
})();
