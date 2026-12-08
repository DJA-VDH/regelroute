/* Bliksemschichtjes over knoppen en balken: op een willekeurig moment, over een willekeurig
   kartelpad, met een dikke kop en dunne staart, en weg met een stuiter.
   Elke schicht is een eigen <svg> in de knop, die zichzelf met een timer weer opruimt. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};
  var UI = DS.ui = DS.ui || {};
  var NS = 'http://www.w3.org/2000/svg';
  var LIFE = 1050;         /* ms: over de knop lopen, staart intrekken, wegstuiteren */
  var STREAK = 1.6;        /* tijdens een reeks goede antwoorden loopt de schicht zoveel langzamer */
  var RUN = .56, GONE = .72; /* aandeel van LIFE waarop de kop aankomt en de staart binnen is */
  var NUB = 17;            /* px dat overblijft om weg te stuiteren: het krulletje */
  var MAX_ACTIVE = 3;
  var TARGETS = '.pop-btn, .node.current, .player.combo .progress, .player.combo .aura, .player.combo .player-foot .btn.green:not(:disabled)';
  var active = 0, last = null;

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* van a naar b, met bij elke stap een andere knik */
  function walk(a, b, box) {
    var pts = [a], p = a, i, dir, step, side = Math.random() < .5 ? 1 : -1;
    for (i = 0; i < 40; i++) {
      var dx = b[0] - p[0], dy = b[1] - p[1];
      if (Math.sqrt(dx * dx + dy * dy) < 18) break;
      side = Math.random() < .8 ? -side : side;
      dir = Math.atan2(dy, dx) + side * rnd(.25, 1.1);
      step = rnd(11, 24);
      p = [clamp(p[0] + Math.cos(dir) * step, box[0], box[2]), clamp(p[1] + Math.sin(dir) * step, box[1], box[3])];
      pts.push(p);
    }
    pts.push(b);
    return pts;
  }

  /* een stuk van de omtrek van een rechthoek, schokkerig */
  function around(w, h) {
    var per = 2 * (w + h), at = rnd(0, per), len = rnd(.2, .34) * per, dir = Math.random() < .5 ? 1 : -1, pts = [], d, s, x, y;
    for (d = 0; d <= len; d += rnd(12, 22)) {
      s = ((at + dir * d) % per + per) % per;
      var j = rnd(-9, 9);
      if (s < w) { x = s; y = j; }
      else if (s < w + h) { x = w + j; y = s - w; }
      else if (s < 2 * w + h) { x = w - (s - w - h); y = h + j; }
      else { x = j; y = h - (s - 2 * w - h); }
      pts.push([x, y]);
    }
    return pts;
  }

  /* welke paden passen bij dit soort element */
  function paths(host, w, h) {
    if (host.classList.contains('aura')) return [around(w, h)];
    if (host.classList.contains('node')) {
      var a = rnd(0, 2 * Math.PI), b = a + Math.PI + rnd(-.5, .5), r = .8, area = [-18, -18, w + 18, h + 18];
      var mid = [w / 2 + rnd(-.18, .18) * w, h / 2 + rnd(-.18, .18) * h]; /* altijd dwars over het rondje */
      return [walk([w / 2 + Math.cos(a) * w * r, h / 2 + Math.sin(a) * h * r], mid, area)
        .concat(walk(mid, [w / 2 + Math.cos(b) * w * r, h / 2 + Math.sin(b) * h * r], area).slice(1))];
    }
    var thin = h < 24; /* voortgangsbalk */
    var box = thin ? [0, -7, w, h + 7] : [3, 3, w - 3, h - 3];
    function y() { return rnd(box[1], box[3]); }
    var out = [];
    if (!thin && Math.random() < .45) {
      /* twee korte schichten, links en rechts, zoals in het filmpje */
      var up = Math.random() < .5;
      out.push(walk([rnd(.03, .1) * w, up ? box[3] : box[1]], [rnd(.14, .26) * w, up ? box[1] : box[3]], box));
      out.push(walk([rnd(.74, .84) * w, up ? box[1] : box[3]], [rnd(.9, .98) * w, up ? box[3] : box[1]], box));
    } else {
      var from = rnd(.02, .2) * w, to = rnd(.7, .98) * w; /* dwars over bijna de hele knop */
      if (Math.random() < .5) { from = w - from; to = w - to; }
      out.push(walk([from, y()], [clamp(to, box[0], box[2]), y()], box));
    }
    return out;
  }

  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name), k;
    for (k in attrs) e.setAttribute(k, attrs[k]);
    parent.appendChild(e);
    return e;
  }

  function line(pts) {
    return 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L');
  }

  /* laat het pad eindigen in een haakje dat terugkrult */
  function hook(pts) {
    var a = pts[pts.length - 2], b = pts[pts.length - 1], dir = Math.atan2(b[1] - a[1], b[0] - a[0]);
    var turn = Math.random() < .5 ? 1 : -1;
    var c = [b[0] + Math.cos(dir + 1.9 * turn) * 9, b[1] + Math.sin(dir + 1.9 * turn) * 9];
    return pts.concat([c, [c[0] + Math.cos(dir + 3.5 * turn) * 8, c[1] + Math.sin(dir + 3.5 * turn) * 8]]);
  }

  function bolt(svg, path, color, width, life) {
    var pts = hook(path), d = line(pts), end = pts[pts.length - 1];
    var g = el('g', {}, svg), len = 0;
    /* gloed, dunne staart, middenstuk en dikke kop: samen loopt de schicht taps toe */
    [[.62, width * 2.4, .22], [.62, width * .4, 1], [.42, width * .75, 1], [.22, width, 1]].forEach(function (layer, nr) {
      var p = el('path', { d: d, fill: 'none', stroke: color, 'stroke-width': layer[1], opacity: layer[2],
        'stroke-linecap': 'round', 'stroke-linejoin': 'miter' }, g);
      len = len || p.getTotalLength();
      var seg = Math.max(NUB + 4, layer[0] * len);
      p.style.strokeDasharray = seg + ' ' + (len + seg);
      p.animate([
        { strokeDashoffset: seg, offset: 0 },
        { strokeDashoffset: seg - len, offset: RUN },
        { strokeDashoffset: NUB - len, offset: GONE },
        { strokeDashoffset: NUB - len, offset: 1 }
      ], { duration: life, fill: 'both' });
      if (nr === 0) { /* de gloed dooft voordat het krulletje wegspringt */
        p.animate([{ opacity: layer[2], offset: 0 }, { opacity: layer[2], offset: RUN }, { opacity: 0, offset: GONE - .05 }, { opacity: 0, offset: 1 }],
          { duration: life, fill: 'both' });
      }
    });
    /* de stuiter aan het eind */
    g.style.transformOrigin = end[0] + 'px ' + end[1] + 'px';
    g.animate([
      { transform: 'scale(1)', opacity: 1, offset: 0 },
      { transform: 'scale(1)', opacity: 1, offset: GONE - .04 },
      { transform: 'scale(1.35)', opacity: 1, offset: .8 },
      { transform: 'scale(.75)', opacity: 1, offset: .88 },
      { transform: 'scale(1.1)', opacity: .8, offset: .94 },
      { transform: 'scale(0)', opacity: 0, offset: 1 }
    ], { duration: life, fill: 'both' });
    /* losse vonkjes die wegspringen */
    var i;
    for (i = 0; i < 3; i++) {
      var a = rnd(0, 2 * Math.PI), far = rnd(10, 22), bx = end[0] + Math.cos(a) * 4, by = end[1] + Math.sin(a) * 4;
      var s = el('path', { d: line([[bx, by], [bx + rnd(2, 5), by + rnd(-4, 4)], [bx + rnd(5, 9), by + rnd(-5, 5)]]),
        fill: 'none', stroke: color, 'stroke-width': width * .55, 'stroke-linecap': 'round' }, svg);
      var move = 'translate(' + (Math.cos(a) * far).toFixed(1) + 'px,' + (Math.sin(a) * far).toFixed(1) + 'px)';
      s.animate([
        { transform: 'translate(0,0)', opacity: 0, offset: 0 },
        { transform: 'translate(0,0)', opacity: 0, offset: GONE },
        { transform: move, opacity: 1, offset: .87, easing: 'ease-in' },
        { transform: move, opacity: 0, offset: 1 }
      ], { duration: life, fill: 'both' });
    }
  }

  /* een schicht over dit element; geeft de <svg> terug (of null) */
  function strike(host) {
    if (!host || !host.animate || UI.fx.reduced()) return null;
    var w = host.offsetWidth, h = host.offsetHeight;
    if (!w || !h) return null;
    var color = host.classList.contains('aura') ? (window.getComputedStyle(host).getPropertyValue('--aura').trim() || '#8ff4ff')
      : host.classList.contains('pop-btn') ? '#6ee8fb' : '#a5f7ff';
    var width = h < 24 ? 4 : 5.5;
    var life = host.closest('.player.combo') ? LIFE * STREAK : LIFE;
    var svg = el('svg', { 'class': 'strike', width: w, height: h, viewBox: '0 0 ' + w + ' ' + h, 'aria-hidden': 'true' }, host);
    paths(host, w, h).forEach(function (pts) { bolt(svg, pts, color, width, life); });
    /* de knop veert even mee als de schicht verdwijnt */
    if (host.classList.contains('node') || host.classList.contains('btn') || host.classList.contains('pop-btn')) {
      host.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.05)' }, { transform: 'scale(.98)' }, { transform: 'scale(1)' }],
        { duration: 260, delay: life * GONE });
    }
    active++;
    window.setTimeout(function () {
      active--;
      if (svg.parentNode) svg.parentNode.removeChild(svg);
    }, life + 40);
    return svg;
  }

  /* alleen waar je het ook ziet: in beeld en niet onder een ander scherm */
  function visible(host) {
    var r = host.getBoundingClientRect();
    if (!r.width || r.bottom < 0 || r.top > window.innerHeight) return false;
    if (host.classList.contains('aura')) return !document.querySelector('.modal-back');
    var top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return !!top && host.contains(top);
  }

  function strikeSome() {
    if (document.hidden) return;
    var hosts = Array.prototype.filter.call(document.querySelectorAll(TARGETS), visible);
    if (hosts.length > 1) hosts = hosts.filter(function (h) { return h !== last; }); /* niet twee keer achter elkaar dezelfde */
    var n = document.querySelector('.player.combo') && Math.random() < .15 ? 2 : 1;
    while (hosts.length && n-- > 0 && active < MAX_ACTIVE) {
      last = hosts.splice(Math.floor(Math.random() * hosts.length), 1)[0];
      strike(last);
    }
  }

  function loop() {
    var busy = document.querySelector('.player.combo');
    window.setTimeout(function () { strikeSome(); loop(); }, busy ? rnd(1100, 2200) : rnd(1500, 2800));
  }
  loop();

  UI.lightning = { strike: strike, now: strikeSome, LIFE: LIFE, STREAK: STREAK };
})();
