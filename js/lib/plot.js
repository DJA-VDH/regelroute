/* DS.P — SVG strings: plots and schematic figures. Colours come from css/math.css. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};

  var GREEK = {
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', Delta: 'Δ', zeta: 'ζ', theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π',
    rho: 'ρ', sigma: 'σ', tau: 'τ', phi: 'φ', varphi: 'ϕ', omega: 'ω', Omega: 'Ω', infty: '∞', deg: '°', cdot: '·', times: '×', to: '→'
  };

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function n1(v) { return (Math.round(v * 10) / 10).toString(); }

  /* M.x subset (_ ^ greek) -> tspans */
  function label(src) {
    var s = String(src === undefined || src === null ? '' : src).replace(/\$/g, '');
    s = s.replace(/\\([A-Za-z]+)/g, function (m, name) { return GREEK[name] || name; });
    var out = '', i = 0, shift = 0;
    function reset() { if (shift) { out += '<tspan dy="' + (-shift) + '">​</tspan>'; shift = 0; } }
    while (i < s.length) {
      var c = s[i];
      if ((c === '_' || c === '^') && i + 1 < s.length) {
        var arg, end;
        if (s[i + 1] === '{') {
          end = s.indexOf('}', i + 2);
          if (end < 0) end = s.length;
          arg = s.slice(i + 2, end); end += 1;
        } else { arg = s[i + 1]; end = i + 2; }
        var dy = c === '_' ? 3 : -5;
        out += '<tspan font-size="75%" dy="' + (dy - shift) + '">' + esc(arg) + '</tspan>';
        shift = dy;
        i = end;
        continue;
      }
      if (shift) { out += '<tspan dy="' + (-shift) + '">' + esc(c) + '</tspan>'; shift = 0; i++; continue; }
      out += esc(c);
      i++;
    }
    reset();
    return out;
  }

  function text(x, y, s, anchor, cls) {
    return '<text x="' + n1(x) + '" y="' + n1(y) + '" text-anchor="' + (anchor || 'middle') + '" class="pl-text' + (cls ? ' ' + cls : '') + '">' + label(s) + '</text>';
  }
  function line(x1, y1, x2, y2, cls) {
    return '<line x1="' + n1(x1) + '" y1="' + n1(y1) + '" x2="' + n1(x2) + '" y2="' + n1(y2) + '" class="' + cls + '"/>';
  }
  function path(d, cls) { return '<path d="' + d + '" class="' + cls + '"/>'; }
  function svg(w, h, body, cls) {
    return '<svg xmlns="http://www.w3.org/2000/svg" class="pl ' + (cls || '') + '" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img">' + body + '</svg>';
  }

  function ticks(lo, hi, count) {
    var span = hi - lo;
    var raw = span / count;
    var p = Math.pow(10, Math.floor(Math.log10(raw)));
    var f = raw / p;
    var st = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
    var out = [];
    for (var v = Math.ceil(lo / st - 1e-9) * st; v <= hi + st * 1e-9; v += st) out.push(Math.abs(v) < st * 1e-9 ? 0 : v);
    return out;
  }
  function logTicks(lo, hi) {
    var out = [];
    var a = Math.ceil(Math.log10(lo) - 1e-9), b = Math.floor(Math.log10(hi) + 1e-9);
    var every = Math.max(1, Math.ceil((b - a + 1) / 6));
    for (var e = a; e <= b; e += every) out.push(Math.pow(10, e));
    return out;
  }
  var SUPD = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  function logLabel(v) {
    var e = Math.round(Math.log10(v));
    if (e >= -2 && e <= 3) return DS.F.num(v);
    return '10' + String(e).split('').map(function (c) { return SUPD[c]; }).join('');
  }

  function range(values, log, lo, hi, pad) {
    var min = Infinity, max = -Infinity;
    values.forEach(function (v) {
      if (isFinite(v) && (!log || v > 0)) { if (v < min) min = v; if (v > max) max = v; }
    });
    if (min === Infinity) { min = log ? 1 : 0; max = log ? 10 : 1; }
    if (min === max) { if (log) { min /= 10; max *= 10; } else { min -= 1; max += 1; } }
    if (pad && !log) {
      var d = (max - min) * 0.08;
      if (min >= 0 && min < (max - min) * 0.5) min = 0; else min -= d;
      max += d;
    }
    return [lo === undefined ? min : lo, hi === undefined ? max : hi];
  }

  /* one set of axes inside the box (x0, y0, w, h) */
  function panel(o, x0, y0, w, h) {
    var left = x0 + 40, right = x0 + w - 10, top = y0 + 14, bottom = y0 + h - 30;
    var series = o.series || [];
    var xs = [], ys = [];
    series.forEach(function (s) { xs = xs.concat(s.x); ys = ys.concat(s.y); });
    (o.markers || []).forEach(function (m) { xs.push(m.x); ys.push(m.y); });
    (o.hlines || []).forEach(function (l) { ys.push(l.y); });
    var xr = range(xs, o.xlog, o.xmin, o.xmax, false);
    var yr = range(ys, o.ylog, o.ymin, o.ymax, true);
    function pos(v, r, log, a, b) {
      var t = log ? (Math.log10(Math.max(v, r[0] / 10)) - Math.log10(r[0])) / (Math.log10(r[1]) - Math.log10(r[0])) : (v - r[0]) / (r[1] - r[0]);
      return a + t * (b - a);
    }
    function X(v) { return pos(v, xr, o.xlog, left, right); }
    function Y(v) { return pos(v, yr, o.ylog, bottom, top); }
    var out = '';
    var xt = o.xlog ? logTicks(xr[0], xr[1]) : ticks(xr[0], xr[1], 5);
    var yt = o.yticks || (o.ylog ? logTicks(yr[0], yr[1]) : ticks(yr[0], yr[1], 4));
    if (o.xlog) {
      for (var e = Math.floor(Math.log10(xr[0])); e <= Math.ceil(Math.log10(xr[1])); e++) {
        for (var k = 2; k <= 9; k++) {
          var v = k * Math.pow(10, e);
          if (v > xr[0] && v < xr[1]) out += line(X(v), top, X(v), bottom, 'pl-grid pl-minor');
        }
      }
    }
    xt.forEach(function (v) {
      if (v < xr[0] - 1e-12 || v > xr[1] * (1 + 1e-9) + 1e-12) return;
      out += line(X(v), top, X(v), bottom, 'pl-grid') + text(X(v), bottom + 11, o.xlog ? logLabel(v) : DS.F.num(v), 'middle', 'pl-tick');
    });
    yt.forEach(function (v) {
      if (v < yr[0] - 1e-9 || v > yr[1] + 1e-9) return;
      out += line(left, Y(v), right, Y(v), 'pl-grid') + text(left - 4, Y(v) + 3, o.ylog ? logLabel(v) : DS.F.num(v), 'end', 'pl-tick');
    });
    out += line(left, bottom, right, bottom, 'pl-axis') + line(left, top, left, bottom, 'pl-axis');
    if (!o.ylog && yr[0] < 0 && yr[1] > 0) out += line(left, Y(0), right, Y(0), 'pl-axis');

    (o.hlines || []).forEach(function (l) {
      if (l.y < yr[0] || l.y > yr[1]) return;
      out += line(left, Y(l.y), right, Y(l.y), 'pl-ref');
      if (l.label) out += text(right, Y(l.y) - 3, l.label, 'end');
    });
    (o.vlines || []).forEach(function (l) {
      if (l.x < xr[0] || l.x > xr[1]) return;
      out += line(X(l.x), top, X(l.x), bottom, 'pl-ref');
      if (l.label) out += text(X(l.x) + 3, top + 9, l.label, 'start');
    });

    var slack = (yr[1] - yr[0]) * 0.02;
    series.forEach(function (s, i) {
      var n = s.x.length;
      var every = Math.max(1, Math.floor(n / 240));
      var d = '', pen = false;
      for (var j = 0; j < n; j += every) {
        var jj = (j + every >= n) ? n - 1 : j;
        var xv = s.x[jj], yv = s.y[jj];
        if (!isFinite(xv) || !isFinite(yv) || xv < xr[0] - 1e-9 || xv > xr[1] * (1 + 1e-9) + 1e-9) { pen = false; continue; }
        if (!o.ylog) yv = Math.max(yr[0] - slack, Math.min(yr[1] + slack, yv));
        d += (pen ? 'L' : 'M') + n1(X(xv)) + ' ' + n1(Y(yv));
        pen = true;
      }
      if (d) out += path(d, 'pl-line pl-s' + (i % 4 + 1) + (s.dash ? ' pl-dash' : ''));
    });

    (o.markers || []).forEach(function (m) {
      out += '<circle cx="' + n1(X(m.x)) + '" cy="' + n1(Y(m.y)) + '" r="3" class="pl-marker"/>';
      if (m.label) out += text(X(m.x) + 5, Y(m.y) - 5, m.label, 'start');
    });
    var legend = series.filter(function (s) { return s.label; });
    if (legend.length) {
      var lx = right - 4;
      series.forEach(function (s, i) {
        if (!s.label) return;
        out += '<text x="' + n1(lx) + '" y="' + n1(top + 10 + i * 12) + '" text-anchor="end" class="pl-text pl-leg' + (i % 4 + 1) + '">' + label(s.label) + '</text>';
      });
    }
    if (o.xlabel) out += text(right, bottom + 24, o.xlabel, 'end');
    if (o.ylabel) out += text(x0 + 4, y0 + 10, o.ylabel, 'start');
    return out;
  }

  function plotLine(o) {
    var w = o.w || 320, h = o.h || 200;
    return svg(w, h, panel(o, 0, 0, w, h), 'pl-chart');
  }

  function extend(a, b) {
    var out = {};
    Object.keys(a).forEach(function (k) { out[k] = a[k]; });
    Object.keys(b || {}).forEach(function (k) { out[k] = b[k]; });
    return out;
  }

  function autoEnd(G) {
    var slow = Infinity;
    DS.C.poles(G).forEach(function (p) {
      var a = Math.abs(p.re) || Math.abs(p.im) / 4;
      if (a > 1e-9) slow = Math.min(slow, a);
    });
    return (slow === Infinity ? 10 : 6 / slow) + (G.delay || 0);
  }

  function step(G, opts) {
    var o = opts || {};
    var tEnd = o.tEnd || autoEnd(G);
    var r = o.input === 'impulse' ? DS.C.impulse(G, tEnd, 300)
      : o.input === 'ramp' ? DS.C.lsim(G, function (t) { return t; }, tEnd, 300)
        : DS.C.step(G, tEnd, 300);
    var series = [{ x: r.t, y: r.y }];
    if (o.input === 'ramp') series.push({ x: r.t, y: r.t.slice(), dash: true });
    return plotLine(extend({ xlabel: 't (s)', ylabel: 'y', series: series }, o));
  }

  function logspace(a, b, n) {
    var out = [], la = Math.log10(a), lb = Math.log10(b);
    for (var i = 0; i < n; i++) out.push(Math.pow(10, la + (lb - la) * i / (n - 1)));
    return out;
  }
  function corners(G) {
    return DS.C.poles(G).concat(DS.C.zeros(G)).map(DS.C.cabs).filter(function (v) { return v > 1e-9; });
  }

  function bode(G, opts) {
    var o = opts || {};
    var cs = corners(G);
    if (!cs.length) cs = [1];
    var wmin = o.wmin || Math.pow(10, Math.floor(Math.log10(Math.min.apply(null, cs))) - 1);
    var wmax = o.wmax || Math.pow(10, Math.ceil(Math.log10(Math.max.apply(null, cs))) + 1);
    var ws = logspace(wmin, wmax, 240);
    var b = DS.C.bode(G, ws);
    var mags = [{ x: ws, y: b.dB }];
    if (o.asymptotes) {
      var zs = DS.C.zeros(G).map(DS.C.cabs), ps = DS.C.poles(G).map(DS.C.cabs);
      var k = Math.abs(G.num[0] / G.den[0]);
      mags.push({
        dash: true, x: ws, y: ws.map(function (w) {
          var v = k;
          zs.forEach(function (a) { v *= Math.max(a, w); });
          ps.forEach(function (a) { v /= Math.max(a, w); });
          return 20 * Math.log10(v);
        })
      });
    }
    var marks = (o.markers || []).map(function (m) { return { x: m.w !== undefined ? m.w : m.x, label: m.label }; });
    var lo = Math.min.apply(null, b.phaseDeg), hi = Math.max.apply(null, b.phaseDeg);
    var from = Math.floor((lo - 5) / 45) * 45, to = Math.ceil((hi + 5) / 45) * 45;
    var st = (to - from) > 360 ? 180 : (to - from) > 180 ? 90 : 45;
    var pt = [];
    for (var v = Math.ceil(from / st) * st; v <= to; v += st) pt.push(v);
    var w = o.w || 320, h = o.h || 320;
    var body = panel({ series: mags, xlog: true, ylabel: '|G| (dB)', vlines: marks }, 0, 0, w, h / 2) +
      panel({ series: [{ x: ws, y: b.phaseDeg }], xlog: true, ylabel: 'fase (°)', xlabel: 'ω (rad/s)', vlines: marks, ymin: from, ymax: to, yticks: pt }, 0, h / 2, w, h / 2);
    return svg(w, h, body, 'pl-chart pl-bode');
  }

  function toC(p) {
    if (typeof p === 'number') return { re: p, im: 0 };
    if (Array.isArray(p)) return { re: p[0], im: p[1] || 0 };
    return p;
  }

  function pz(o) {
    var poles = (o.poles || []).map(toC), zeros = (o.zeros || []).map(toC);
    var all = poles.concat(zeros);
    var m = 1;
    all.forEach(function (p) { m = Math.max(m, Math.abs(p.re), Math.abs(p.im)); });
    m = m * 1.3;
    var w = o.w || 220, h = o.h || 220, cxp = w / 2, cyp = h / 2, s = (Math.min(w, h) / 2 - 18) / m;
    var out = '';
    ticks(-m, m, 4).forEach(function (v) {
      if (v === 0) return;
      out += line(cxp + v * s, 14, cxp + v * s, h - 14, 'pl-grid') + line(14, cyp - v * s, w - 14, cyp - v * s, 'pl-grid');
      out += text(cxp + v * s, cyp + 11, DS.F.num(v), 'middle', 'pl-tick') + text(cxp - 4, cyp - v * s + 3, DS.F.num(v), 'end', 'pl-tick');
    });
    out += line(8, cyp, w - 8, cyp, 'pl-axis') + line(cxp, 8, cxp, h - 8, 'pl-axis');
    out += text(w - 6, cyp - 5, 'Re', 'end') + text(cxp + 5, 14, 'Im', 'start');
    function group(list) {
      var seen = [];
      list.forEach(function (p) {
        var hit = seen.filter(function (q) { return Math.abs(q.re - p.re) < 1e-3 * m && Math.abs(q.im - p.im) < 1e-3 * m; })[0];
        if (hit) hit.n++; else seen.push({ re: p.re, im: p.im, n: 1 });
      });
      return seen;
    }
    group(poles).forEach(function (p) {
      var x = cxp + p.re * s, y = cyp - p.im * s;
      out += path('M' + n1(x - 5) + ' ' + n1(y - 5) + 'L' + n1(x + 5) + ' ' + n1(y + 5) + 'M' + n1(x - 5) + ' ' + n1(y + 5) + 'L' + n1(x + 5) + ' ' + n1(y - 5), 'pl-pole');
      if (p.n > 1) out += text(x + 7, y - 6, String(p.n), 'start');
    });
    group(zeros).forEach(function (p) {
      var x = cxp + p.re * s, y = cyp - p.im * s;
      out += '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="5" class="pl-zero"/>';
      if (p.n > 1) out += text(x + 7, y - 6, String(p.n), 'start');
    });
    return svg(w, h, out, 'pl-pz');
  }

  function nyquist(G, opts) {
    var o = opts || {};
    var cs = corners(G);
    if (!cs.length) cs = [1];
    var ws = logspace(o.wmin || Math.min.apply(null, cs) / 100, o.wmax || Math.max.apply(null, cs) * 100, 400);
    var re = [], im = [];
    var b = DS.C.bode(G, ws);
    b.mag.forEach(function (mag, i) {
      var a = b.phaseDeg[i] * Math.PI / 180;
      re.push(mag * Math.cos(a)); im.push(mag * Math.sin(a));
    });
    var m = 1.3;
    for (var i = 0; i < re.length; i++) m = Math.max(m, Math.abs(re[i]) * 1.1, Math.abs(im[i]) * 1.1);
    m = Math.min(m, o.limit || 6);
    var circleX = [], circleY = [];
    for (var k = 0; k <= 90; k++) { circleX.push(Math.cos(k / 90 * 2 * Math.PI)); circleY.push(Math.sin(k / 90 * 2 * Math.PI)); }
    var w = o.w || 240, h = o.h || 240;
    var s = (Math.min(w, h) / 2 - 18) / m, cxp = w / 2, cyp = h / 2;
    function d(xs, ys) {
      var out = '';
      for (var j = 0; j < xs.length; j++) {
        var x = Math.max(-m, Math.min(m, xs[j])), y = Math.max(-m, Math.min(m, ys[j]));
        out += (j ? 'L' : 'M') + n1(cxp + x * s) + ' ' + n1(cyp - y * s);
      }
      return out;
    }
    var out = line(8, cyp, w - 8, cyp, 'pl-axis') + line(cxp, 8, cxp, h - 8, 'pl-axis') +
      path(d(circleX, circleY), 'pl-ref') + path(d(re, im), 'pl-line pl-s1') +
      '<circle cx="' + n1(cxp - s) + '" cy="' + n1(cyp) + '" r="3" class="pl-marker"/>' +
      text(cxp - s - 4, cyp - 6, '−1', 'end') + text(w - 6, cyp - 5, 'Re', 'end') + text(cxp + 5, 14, 'Im', 'start');
    return svg(w, h, out, 'pl-nyquist');
  }

  /* ---------- schematic figures ---------- */
  var HEAD = 6;
  function arrow(x1, y1, x2, y2) {
    var a = Math.atan2(y2 - y1, x2 - x1);
    function pt(off) { return n1(x2 - HEAD * Math.cos(a + off)) + ' ' + n1(y2 - HEAD * Math.sin(a + off)); }
    return line(x1, y1, x2, y2, 'pl-wire') + path('M' + n1(x2) + ' ' + n1(y2) + 'L' + pt(0.45) + 'L' + pt(-0.45) + 'Z', 'pl-head');
  }
  function wire() {
    var a = arguments, d = 'M' + a[0] + ' ' + a[1];
    for (var i = 2; i < a.length; i += 2) d += 'L' + a[i] + ' ' + a[i + 1];
    return path(d, 'pl-wire');
  }
  /* split "\frac{a}{b}" at the top level */
  function asFraction(s) {
    var str = String(s).replace(/\$/g, '').trim();
    if (str.indexOf('\\frac{') !== 0) return null;
    function group(i) {
      var depth = 0;
      for (var j = i; j < str.length; j++) {
        if (str[j] === '{') depth++;
        else if (str[j] === '}') { depth--; if (!depth) return j; }
      }
      return -1;
    }
    var e1 = group(5);
    if (e1 < 0 || str[e1 + 1] !== '{') return null;
    var e2 = group(e1 + 1);
    if (e2 !== str.length - 1) return null;
    return [str.slice(6, e1), str.slice(e1 + 2, e2)];
  }
  function textWidth(s) {
    return String(s).replace(/\\[A-Za-z]+/g, 'x').replace(/[_^{}$]/g, '').length * 7;
  }
  function blockWidth(s) {
    var f = asFraction(s);
    return Math.max(40, (f ? Math.max(textWidth(f[0]), textWidth(f[1])) : textWidth(s)) + 14);
  }
  function block(x, y, w, s) { /* x = left edge, y = centre line */
    var f = asFraction(s);
    var h = f ? 40 : 30;
    var out = '<rect x="' + n1(x) + '" y="' + n1(y - h / 2) + '" width="' + n1(w) + '" height="' + h + '" rx="5" class="pl-block"/>';
    if (f) {
      out += text(x + w / 2, y - 5, f[0]) + line(x + 5, y, x + w - 5, y, 'pl-wire') + text(x + w / 2, y + 14, f[1]);
    } else out += text(x + w / 2, y + 4, s);
    return out;
  }
  function sumPoint(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="9" class="pl-block"/>' + path('M' + (x - 5) + ' ' + y + 'H' + (x + 5) + 'M' + x + ' ' + (y - 5) + 'V' + (y + 5), 'pl-thin'); }
  function dot(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="2.5" class="pl-head"/>'; }

  function resH(x1, x2, y, s) {
    var m = (x1 + x2) / 2;
    return wire(x1, y, m - 18, y) + '<rect x="' + (m - 18) + '" y="' + (y - 7) + '" width="36" height="14" class="pl-block"/>' + wire(m + 18, y, x2, y) + (s ? text(m, y - 12, s) : '');
  }
  function resV(x, y1, y2, s) {
    var m = (y1 + y2) / 2;
    return wire(x, y1, x, m - 18) + '<rect x="' + (x - 7) + '" y="' + (m - 18) + '" width="14" height="36" class="pl-block"/>' + wire(x, m + 18, x, y2) + (s ? text(x + 12, m + 4, s, 'start') : '');
  }
  function capH(x1, x2, y, s) {
    var m = (x1 + x2) / 2;
    return wire(x1, y, m - 4, y) + path('M' + (m - 4) + ' ' + (y - 11) + 'V' + (y + 11) + 'M' + (m + 4) + ' ' + (y - 11) + 'V' + (y + 11), 'pl-wire') + wire(m + 4, y, x2, y) + (s ? text(m, y - 15, s) : '');
  }
  function capV(x, y1, y2, s) {
    var m = (y1 + y2) / 2;
    return wire(x, y1, x, m - 4) + path('M' + (x - 11) + ' ' + (m - 4) + 'H' + (x + 11) + 'M' + (x - 11) + ' ' + (m + 4) + 'H' + (x + 11), 'pl-wire') + wire(x, m + 4, x, y2) + (s ? text(x + 15, m + 4, s, 'start') : '');
  }
  function indH(x1, x2, y, s) {
    var m = (x1 + x2) / 2, d = 'M' + (m - 20) + ' ' + y;
    for (var i = 0; i < 4; i++) d += 'a5 6 0 0 1 10 0';
    return wire(x1, y, m - 20, y) + path(d, 'pl-wire') + wire(m + 20, y, x2, y) + (s ? text(m, y - 11, s) : '');
  }
  function terminal(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="3.5" class="pl-block"/>'; }
  function springH(x1, x2, y, s) {
    var a = x1 + 10, b = x2 - 10, n = 8, d = 'M' + x1 + ' ' + y + 'H' + a;
    for (var i = 1; i < n; i++) d += 'L' + n1(a + (b - a) * (i - 0.5) / (n - 1)) + ' ' + (y + (i % 2 ? -8 : 8));
    d += 'L' + b + ' ' + y + 'H' + x2;
    return path(d, 'pl-wire') + (s ? text((x1 + x2) / 2, y - 13, s) : '');
  }
  function damperH(x1, x2, y, s) {
    var m = (x1 + x2) / 2;
    return wire(x1, y, m - 14, y) + path('M' + (m + 8) + ' ' + (y - 10) + 'H' + (m - 14) + 'V' + (y + 10) + 'H' + (m + 8), 'pl-wire') +
      path('M' + (m - 2) + ' ' + (y - 8) + 'V' + (y + 8), 'pl-wire') + wire(m - 2, y, x2, y) + (s ? text(m, y + 24, s) : '');
  }
  function wallV(x, y1, y2) { /* hatched wall, hatching to the left */
    var out = line(x, y1, x, y2, 'pl-wire');
    for (var y = y1 + 6; y <= y2; y += 10) out += line(x - 8, y + 6, x, y - 2, 'pl-thin');
    return out;
  }
  function floorH(x1, x2, y) {
    var out = line(x1, y, x2, y, 'pl-wire');
    for (var x = x1 + 6; x <= x2; x += 10) out += line(x, y, x - 6, y + 7, 'pl-thin');
    return out;
  }
  function pick(L, key, def) { return L[key] === undefined ? def : L[key]; }

  function twoPort(L, series, shunt) {
    var out = terminal(24, 36) + terminal(24, 116) + series(28, 170, 36) + dot(170, 36) + shunt(170, 36, 116) + dot(170, 116);
    out += wire(170, 36, 236, 36) + terminal(240, 36) + wire(28, 116, 236, 116) + terminal(240, 116);
    out += arrow(24, 48, 24, 104) + text(30, 80, pick(L, 'vin', 'u_i'), 'start');
    out += arrow(240, 48, 240, 104) + text(247, 80, pick(L, 'vout', 'u_o'), 'start');
    return svg(280, 132, out, 'pl-fig');
  }

  var FIG = {
    'msd': function (L) {
      var out = wallV(20, 20, 130) + floorH(20, 280, 130);
      out += springH(20, 140, 48, pick(L, 'k', 'k')) + damperH(20, 140, 100, pick(L, 'b', 'b'));
      out += '<rect x="140" y="30" width="70" height="90" rx="4" class="pl-block"/>' + text(175, 80, pick(L, 'm', 'm'));
      out += '<circle cx="154" cy="125" r="5" class="pl-block"/><circle cx="196" cy="125" r="5" class="pl-block"/>';
      out += arrow(210, 75, 268, 75) + text(240, 66, pick(L, 'f', 'F(t)'));
      out += line(175, 30, 175, 14, 'pl-thin') + arrow(175, 14, 220, 14) + text(226, 18, pick(L, 'y', 'y(t)'), 'start');
      return svg(300, 145, out, 'pl-fig');
    },
    'msd-base': function (L) {
      var out = wallV(20, 25, 120) + floorH(20, 290, 120);
      out += damperH(20, 105, 70, pick(L, 'b', 'b'));
      out += '<rect x="105" y="42" width="60" height="68" rx="4" class="pl-block"/>' + text(135, 80, pick(L, 'm', 'm'));
      out += '<circle cx="118" cy="115" r="5" class="pl-block"/><circle cx="152" cy="115" r="5" class="pl-block"/>';
      out += springH(165, 255, 70, pick(L, 'k', 'k')) + terminal(258, 70) + text(258, 90, pick(L, 'B', 'B'));
      out += line(258, 66, 258, 22, 'pl-thin') + arrow(258, 22, 292, 22) + text(272, 15, pick(L, 'x', 'x(t)'));
      out += line(135, 42, 135, 22, 'pl-thin') + arrow(135, 22, 175, 22) + text(158, 15, pick(L, 'y', 'y(t)'));
      return svg(300, 135, out, 'pl-fig');
    },
    'rc-lp': function (L) {
      return twoPort(L, function (a, b, y) { return resH(a, b, y, pick(L, 'r', 'R')); }, function (x, a, b) { return capV(x, a, b, pick(L, 'c', 'C')); });
    },
    'rl-lp': function (L) {
      return twoPort(L, function (a, b, y) { return indH(a, b, y, pick(L, 'l', 'L')); }, function (x, a, b) { return resV(x, a, b, pick(L, 'r', 'R')); });
    },
    'cr-hp': function (L) {
      return twoPort(L, function (a, b, y) { return capH(a, b, y, pick(L, 'c', 'C')); }, function (x, a, b) { return resV(x, a, b, pick(L, 'r', 'R')); });
    },
    'rlc-series': function (L) {
      return twoPort(L, function (a, b, y) { return resH(a, 100, y, pick(L, 'r', 'R')) + indH(100, b, y, pick(L, 'l', 'L')); }, function (x, a, b) { return capV(x, a, b, pick(L, 'c', 'C')); });
    },
    'loop': function (L) {
      var c = pick(L, 'c', 'G_r(s)'), g = pick(L, 'g', 'G(s)'), h = pick(L, 'h', 'H(s)'), d = L.d;
      var sign = pick(L, 'sign', '−');
      var y = 46, x = 38, out = '';
      out += arrow(6, y, x - 9, y) + text(8, y - 8, pick(L, 'r', 'R(s)'), 'start') + sumPoint(x, y);
      out += text(x - 14, y + 16, '+') + text(x + 12, y + 22, sign);
      var sumX = x;
      x += 9;
      if (c) {
        var cw = blockWidth(c);
        out += arrow(x, y, x + 30, y) + (L.e ? text(x + 15, y - 7, L.e) : '') + block(x + 30, y, cw, c);
        x += 30 + cw;
      }
      if (d) {
        out += arrow(x, y, x + 27, y) + (L.u ? text(x + 13, y - 7, L.u) : '') + sumPoint(x + 36, y);
        out += arrow(x + 36, 8, x + 36, y - 9) + text(x + 42, 14, d, 'start');
        x += 45;
      }
      var gw = blockWidth(g), lead = c || d ? 28 : 40;
      out += arrow(x, y, x + lead, y) + (!d && L.u ? text(x + lead / 2, y - 7, L.u) : '') + (!c && L.e ? text(x + lead / 2, y - 7, L.e) : '') + block(x + lead, y, gw, g);
      x += lead + gw;
      var tap = x + 22, end = x + 56;
      out += wire(x, y, tap, y) + arrow(tap, y, end, y) + dot(tap, y) + text(end, y - 8, pick(L, 'y', 'Y(s)'), 'end');
      var fy = 108;
      if (h) {
        var hw = blockWidth(h), hx = (sumX + tap) / 2 - hw / 2;
        out += wire(tap, y, tap, fy) + arrow(tap, fy, hx + hw, fy) + block(hx, fy, hw, h);
        out += wire(hx, fy, sumX, fy) + arrow(sumX, fy, sumX, y + 9);
        if (L.z) out += text((sumX + hx) / 2, fy - 7, L.z);
      } else {
        out += wire(tap, y, tap, fy, sumX, fy) + arrow(sumX, fy, sumX, y + 9);
        if (L.z) out += text((sumX + tap) / 2, fy - 7, L.z);
      }
      return svg(Math.ceil(end + 6), 132, out, 'pl-fig');
    },
    'series': function (L) {
      var blocks = L.blocks || ['G_1', 'G_2'];
      var x = 8, y = 30, out = text(8, y - 8, pick(L, 'r', 'R'), 'start');
      blocks.forEach(function (b) {
        var w = blockWidth(b);
        out += arrow(x, y, x + 30, y) + block(x + 30, y, w, b);
        x += 30 + w;
      });
      out += arrow(x, y, x + 34, y) + text(x + 34, y - 8, pick(L, 'y', 'Y'), 'end');
      return svg(Math.ceil(x + 42), 60, out, 'pl-fig');
    },
    'parallel': function (L) {
      var blocks = L.blocks || ['G_1', 'G_2'];
      var signs = L.signs || [];
      var bw = Math.max.apply(null, blocks.map(blockWidth));
      var gap = 48, mid = 26 + (blocks.length - 1) * gap / 2;
      var split = 36, bx = 64, sx = bx + bw + 36;
      var out = wire(8, mid, split, mid) + dot(split, mid) + text(8, mid - 7, pick(L, 'r', 'R'), 'start');
      blocks.forEach(function (b, i) {
        var y = 26 + i * gap;
        out += wire(split, mid, split, y) + arrow(split, y, bx, y) + block(bx, y, bw, b);
        if (Math.abs(y - mid) < 1) out += arrow(bx + bw, y, sx - 9, y);
        else out += wire(bx + bw, y, sx, y) + arrow(sx, y, sx, y < mid ? mid - 9 : mid + 9);
        out += text(sx - 12, y < mid ? y + 14 : y - 6, signs[i] || '+');
      });
      out += sumPoint(sx, mid) + arrow(sx + 9, mid, sx + 46, mid) + text(sx + 46, mid - 7, pick(L, 'y', 'Y'), 'end');
      return svg(Math.ceil(sx + 52), 26 + (blocks.length - 1) * gap + 28, out, 'pl-fig');
    },
    'tank': function (L) {
      var out = '<rect x="81" y="62" width="108" height="67" class="pl-water"/>' + path('M80 30V130H190V30', 'pl-wire') + line(81, 62, 189, 62, 'pl-thin');
      out += wire(30, 20, 105, 20) + arrow(105, 20, 105, 56) + text(40, 14, pick(L, 'qin', 'q_{in}'), 'start');
      out += wire(190, 118, 220, 118) + path('M220 110L236 126V110L220 126Z', 'pl-block') + arrow(236, 118, 274, 118) + text(258, 110, pick(L, 'qout', 'q_{uit}'));
      out += arrow(66, 96, 66, 62) + arrow(66, 96, 66, 130) + text(58, 100, pick(L, 'h', 'h'), 'end') + floorH(80, 190, 132);
      return svg(290, 145, out, 'pl-fig');
    },
    'dcmotor': function (L) {
      var out = terminal(24, 30) + terminal(24, 120) + arrow(24, 42, 24, 108) + text(30, 80, pick(L, 'v', 'V'), 'start');
      out += resH(28, 100, 30, pick(L, 'r', 'R')) + indH(100, 170, 30, pick(L, 'l', 'L')) + wire(170, 30, 190, 30, 190, 55);
      out += arrow(30, 30, 43, 30) + text(37, 46, pick(L, 'i', 'i'));
      out += '<circle cx="190" cy="75" r="20" class="pl-block"/>' + text(190, 79, 'M') + wire(190, 95, 190, 120, 28, 120);
      out += text(163, 79, pick(L, 'e', 'e'), 'end');
      out += line(210, 75, 238, 75, 'pl-wire') + '<rect x="238" y="55" width="22" height="40" rx="3" class="pl-block"/>' + text(249, 110, pick(L, 'j', 'J'));
      out += path('M266 58Q284 75 266 92', 'pl-wire') + path('M266 92L276 90L270 82Z', 'pl-head') + text(284, 50, pick(L, 'w', '\\omega'), 'end');
      return svg(290, 132, out, 'pl-fig');
    },
    'pendulum': function (L) {
      var out = floorH(60, 160, 16).replace(/y2="23"/g, 'y2="9"');
      out += line(110, 16, 110, 140, 'pl-ref') + line(110, 16, 164, 119, 'pl-wire') + '<circle cx="168" cy="127" r="12" class="pl-block"/>' + dot(110, 16);
      out += path('M110 66A50 50 0 0 0 133 60', 'pl-thin') + text(124, 80, pick(L, 'theta', '\\theta'));
      out += text(150, 70, pick(L, 'l', 'l'), 'start') + text(186, 131, pick(L, 'm', 'm'), 'start');
      return svg(220, 150, out, 'pl-fig');
    },
    'opamp-inv': function (L) {
      var out = terminal(14, 52) + resH(18, 100, 52, pick(L, 'zin', 'R_1')) + dot(100, 52) + wire(100, 52, 128, 52);
      out += path('M128 36V100L184 68Z', 'pl-block') + text(136, 56, '−', 'start') + text(136, 90, '+', 'start');
      out += wire(128, 85, 112, 85, 112, 108) + path('M102 108H122M106 113H118M110 118H114', 'pl-wire');
      out += wire(100, 52, 100, 16) + resH(100, 214, 16, pick(L, 'zf', 'R_2')) + wire(214, 16, 214, 68);
      out += wire(184, 68, 246, 68) + dot(214, 68) + terminal(250, 68);
      out += text(14, 42, pick(L, 'vin', 'u_i')) + text(250, 58, pick(L, 'vout', 'u_o'));
      return svg(275, 124, out, 'pl-fig');
    }
  };

  function fig(name, opts) {
    if (!FIG[name]) throw new Error('unknown figure: ' + name);
    var o = opts || {};
    var L = o.labels ? extend(o, o.labels) : o;
    return FIG[name](L);
  }

  DS.P = { line: plotLine, step: step, bode: bode, pz: pz, nyquist: nyquist, fig: fig };
})();
