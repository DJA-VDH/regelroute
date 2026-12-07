/* DS.C — complex numbers, polynomials, transfer functions, simulation.
   Polynomials are arrays of coefficients in descending powers. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};

  /* ---------- complex ---------- */
  function cx(re, im) { return { re: re || 0, im: im || 0 }; }
  function z(a) { return typeof a === 'number' ? cx(a, 0) : a; }
  function cadd(a, b) { a = z(a); b = z(b); return cx(a.re + b.re, a.im + b.im); }
  function csub(a, b) { a = z(a); b = z(b); return cx(a.re - b.re, a.im - b.im); }
  function cmul(a, b) { a = z(a); b = z(b); return cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re); }
  function cdiv(a, b) {
    a = z(a); b = z(b);
    var d = b.re * b.re + b.im * b.im;
    return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d);
  }
  function cabs(a) { a = z(a); return Math.hypot(a.re, a.im); }
  function carg(a) { a = z(a); return Math.atan2(a.im, a.re); }

  /* ---------- polynomials ---------- */
  function trim(p) {
    var i = 0;
    while (i < p.length - 1 && p[i] === 0) i++;
    return p.slice(i);
  }
  function polyval(p, x) {
    var y = 0;
    for (var i = 0; i < p.length; i++) y = y * x + p[i];
    return y;
  }
  function polyvalc(p, s) {
    var y = cx(0, 0);
    for (var i = 0; i < p.length; i++) y = cadd(cmul(y, s), p[i]);
    return y;
  }
  function polymul(a, b) {
    var out = [];
    for (var k = 0; k < a.length + b.length - 1; k++) out.push(0);
    for (var i = 0; i < a.length; i++) for (var j = 0; j < b.length; j++) out[i + j] += a[i] * b[j];
    return out;
  }
  function polyadd(a, b) {
    var n = Math.max(a.length, b.length), out = [];
    for (var i = 0; i < n; i++) {
      var x = i - (n - a.length), y = i - (n - b.length);
      out.push((x >= 0 ? a[x] : 0) + (y >= 0 ? b[y] : 0));
    }
    return out;
  }

  function clean(r) {
    var scale = 1 + cabs(r);
    var re = Math.abs(r.re) < 1e-7 * scale ? 0 : r.re;
    var im = Math.abs(r.im) < 1e-5 * scale ? 0 : r.im;
    return cx(re, im);
  }

  function roots(p) {
    p = trim(p);
    var out = [];
    while (p.length > 1 && p[p.length - 1] === 0) { out.push(cx(0, 0)); p = p.slice(0, -1); }
    var n = p.length - 1;
    var a = p.map(function (c) { return c / p[0]; });
    var rest = [];
    if (n === 1) rest = [cx(-a[1], 0)];
    else if (n === 2) {
      var disc = a[1] * a[1] - 4 * a[2];
      if (Math.abs(disc) <= 1e-12 * (a[1] * a[1] + Math.abs(4 * a[2]))) disc = 0;
      if (disc >= 0) {
        var q = -(a[1] + (a[1] >= 0 ? 1 : -1) * Math.sqrt(disc)) / 2;
        rest = [cx(q, 0), cx(q === 0 ? 0 : a[2] / q, 0)];
        rest.sort(function (u, v) { return v.re - u.re; });
      } else {
        rest = [cx(-a[1] / 2, Math.sqrt(-disc) / 2), cx(-a[1] / 2, -Math.sqrt(-disc) / 2)];
      }
    } else if (n > 2) {
      var radius = 0;
      for (var k = 1; k <= n; k++) radius = Math.max(radius, Math.pow(Math.abs(a[k]), 1 / k));
      for (var i = 0; i < n; i++) {
        var ang = 2 * Math.PI * i / n + 0.4;
        rest.push(cx(radius * Math.cos(ang), radius * Math.sin(ang)));
      }
      for (var it = 0; it < 600; it++) {
        var move = 0;
        for (var m = 0; m < n; m++) {
          var den = cx(1, 0);
          for (var j = 0; j < n; j++) if (j !== m) den = cmul(den, csub(rest[m], rest[j]));
          if (cabs(den) === 0) den = cx(1e-12, 1e-12);
          var d = cdiv(polyvalc(a, rest[m]), den);
          rest[m] = csub(rest[m], d);
          move = Math.max(move, cabs(d));
        }
        if (move < 1e-13) break;
      }
      /* multiple roots converge as a small ring: replace each cluster by its mean */
      var used = [];
      var merged = [];
      for (var u = 0; u < n; u++) {
        if (used[u]) continue;
        var group = [u];
        for (var w = u + 1; w < n; w++) {
          if (!used[w] && cabs(csub(rest[u], rest[w])) < 2e-3 * (1 + cabs(rest[u]))) { group.push(w); used[w] = true; }
        }
        var mean = cx(0, 0);
        group.forEach(function (g) { mean = cadd(mean, rest[g]); });
        mean = cx(mean.re / group.length, mean.im / group.length);
        group.forEach(function () { merged.push(mean); });
      }
      rest = merged.sort(function (s, t) { return (t.re - s.re) || (t.im - s.im); });
    }
    return out.concat(rest.map(clean));
  }

  /* ---------- transfer functions ---------- */
  function tf(num, den, delay) { return { num: trim(num.slice()), den: trim(den.slice()), delay: delay || 0 }; }
  var ONE = tf([1], [1]);

  function series(a, b) { return tf(polymul(a.num, b.num), polymul(a.den, b.den), (a.delay || 0) + (b.delay || 0)); }
  function parallel(a, b) {
    if ((a.delay || 0) !== (b.delay || 0)) throw new Error('parallel: unequal delays');
    return tf(polyadd(polymul(a.num, b.den), polymul(b.num, a.den)), polymul(a.den, b.den), a.delay || 0);
  }
  function feedback(G, H, sign) {
    H = H || ONE;
    if (sign === undefined) sign = -1;
    if (G.delay || H.delay) throw new Error('feedback: dead time is not supported');
    var loop = polymul(G.num, H.num).map(function (c) { return -sign * c; });
    return tf(polymul(G.num, H.den), polyadd(polymul(G.den, H.den), loop), 0);
  }

  function zerosAtOrigin(p) {
    var n = 0;
    while (n < p.length - 1 && p[p.length - 1 - n] === 0) n++;
    return n;
  }
  function dcgain(G) {
    var nz = zerosAtOrigin(G.num), np = zerosAtOrigin(G.den);
    var ratio = G.num[G.num.length - 1 - nz] / G.den[G.den.length - 1 - np];
    if (nz > np) return 0;
    if (np > nz) return ratio > 0 ? Infinity : -Infinity;
    return ratio;
  }
  function type(G) { return Math.max(0, zerosAtOrigin(G.den) - zerosAtOrigin(G.num)); }
  function poles(G) { return roots(G.den); }
  function zeros(G) { return trim(G.num).length > 1 ? roots(G.num) : []; }

  /* ---------- frequency response ---------- */
  /* continuous (unwrapped) angle of (jw - r) */
  function factorAngle(w, r) {
    if (r.re < 0) return Math.atan((w - r.im) / -r.re);
    if (r.re > 0) return Math.PI - Math.atan((w - r.im) / r.re);
    return w >= r.im ? Math.PI / 2 : -Math.PI / 2;
  }
  function prepare(G) {
    return { G: G, zs: zeros(G), ps: poles(G), k: G.num[0] / G.den[0] };
  }
  function evalFreq(pre, w) {
    var G = pre.G;
    var s = cx(0, w);
    var h = cdiv(polyvalc(G.num, s), polyvalc(G.den, s));
    var mag = cabs(h);
    var ph = pre.k < 0 ? -Math.PI : 0;
    pre.zs.forEach(function (r) { ph += factorAngle(w, r); });
    pre.ps.forEach(function (r) { ph -= factorAngle(w, r); });
    ph -= w * (G.delay || 0);
    return { re: mag * Math.cos(ph), im: mag * Math.sin(ph), mag: mag, dB: 20 * Math.log10(mag), phaseDeg: ph * 180 / Math.PI };
  }
  function freq(G, w) { return evalFreq(prepare(G), w); }
  function bode(G, ws) {
    var pre = prepare(G);
    var out = { w: ws.slice(), mag: [], dB: [], phaseDeg: [] };
    ws.forEach(function (w) {
      var f = evalFreq(pre, w);
      out.mag.push(f.mag); out.dB.push(f.dB); out.phaseDeg.push(f.phaseDeg);
    });
    return out;
  }

  function crossing(fn) {
    var lo = -4, hi = 5, n = 1800;
    var prev = fn(Math.pow(10, lo)), prevW = Math.pow(10, lo);
    for (var i = 1; i <= n; i++) {
      var w = Math.pow(10, lo + (hi - lo) * i / n);
      var v = fn(w);
      if (prev > 0 && v <= 0) {
        var a = prevW, b = w;
        for (var k = 0; k < 60; k++) {
          var m = Math.sqrt(a * b);
          if (fn(m) > 0) a = m; else b = m;
        }
        return Math.sqrt(a * b);
      }
      prev = v; prevW = w;
    }
    return null;
  }
  /* margins of the loop transfer G; null / Infinity when there is no crossing */
  function margins(G) {
    var pre = prepare(G);
    var wpi = crossing(function (w) { return evalFreq(pre, w).phaseDeg + 180; });
    var wc = crossing(function (w) { return evalFreq(pre, w).mag - 1; });
    var gm = wpi === null ? Infinity : 1 / evalFreq(pre, wpi).mag;
    var pm = wc === null ? Infinity : 180 + evalFreq(pre, wc).phaseDeg;
    return {
      wpi: wpi,
      gm: gm,
      gmDb: gm === Infinity ? Infinity : 20 * Math.log10(gm),
      wc: wc,
      pmDeg: pm,
      deadTimeMargin: wc === null ? Infinity : pm * Math.PI / 180 / wc
    };
  }

  /* ---------- time response (controllable canonical form + RK4) ---------- */
  function realize(G) {
    var den = trim(G.den), num = trim(G.num);
    if (num.length > den.length) throw new Error('time response needs a proper transfer function');
    var n = den.length - 1;
    var a = den.map(function (c) { return c / den[0]; });
    var b = [];
    for (var i = 0; i <= n; i++) {
      var j = i - (n + 1 - num.length);
      b.push(j >= 0 ? num[j] / den[0] : 0);
    }
    var D = b[0], Cc = [];
    for (var k = 1; k <= n; k++) Cc.push(b[k] - a[k] * D);
    var fastest = 0;
    if (n > 0) roots(den).forEach(function (r) { fastest = Math.max(fastest, cabs(r)); });
    return { n: n, a: a, C: Cc, D: D, fastest: fastest };
  }
  function deriv(m, x, u) {
    var dx = new Array(m.n);
    if (!m.n) return dx;
    var s = u;
    for (var i = 0; i < m.n; i++) s -= m.a[i + 1] * x[i];
    dx[0] = s;
    for (var k = 1; k < m.n; k++) dx[k] = x[k - 1];
    return dx;
  }
  function axpy(x, d, h) { return x.map(function (v, i) { return v + h * d[i]; }); }

  function simulate(G, uFn, x0, tEnd, n) {
    n = n || 400;
    var m = realize(G);
    var delay = G.delay || 0;
    var x = [];
    for (var i = 0; i < m.n; i++) x.push(x0 ? x0[i] : 0);
    var tau = 0;
    var maxH = m.fastest > 0 ? 0.25 / m.fastest : Infinity;
    maxH = Math.max(maxH, (tEnd || 1) / 20000);
    var t = [], y = [];
    for (var k = 0; k <= n; k++) {
      var time = tEnd * k / n;
      var target = time - delay;
      t.push(time);
      if (target < -1e-12) { y.push(0); continue; }
      target = Math.max(0, target);
      var span = target - tau;
      if (span > 0 && m.n) {
        var steps = Math.max(1, Math.ceil(span / maxH));
        var h = span / steps;
        for (var s = 0; s < steps; s++) {
          var t0 = tau + s * h;
          /* evaluate inputs just inside the interval so a step at its edge is exact */
          var u0 = uFn(t0 + h * 1e-9), um = uFn(t0 + h / 2), u1 = uFn(t0 + h * (1 - 1e-9));
          var k1 = deriv(m, x, u0);
          var k2 = deriv(m, axpy(x, k1, h / 2), um);
          var k3 = deriv(m, axpy(x, k2, h / 2), um);
          var k4 = deriv(m, axpy(x, k3, h), u1);
          for (var q = 0; q < m.n; q++) x[q] += h / 6 * (k1[q] + 2 * k2[q] + 2 * k3[q] + k4[q]);
        }
      }
      tau = target;
      var out = m.D ? m.D * uFn(target) : 0;
      for (var c = 0; c < m.n; c++) out += m.C[c] * x[c];
      y.push(out);
    }
    return { t: t, y: y };
  }
  function lsim(G, uFn, tEnd, n) { return simulate(G, uFn, null, tEnd, n); }
  function step(G, tEnd, n) { return simulate(G, function () { return 1; }, null, tEnd, n); }
  function impulse(G, tEnd, n) {
    var order = trim(G.den).length - 1;
    var x0 = [];
    for (var i = 0; i < order; i++) x0.push(i === 0 ? 1 : 0);
    /* the feed-through part (a Dirac pulse) is not drawn */
    var g = { num: G.num, den: G.den, delay: G.delay };
    return simulate(g, function () { return 0; }, x0, tEnd, n);
  }

  function crossTime(t, y, level, sign) {
    for (var i = 0; i < y.length; i++) {
      if (sign * y[i] >= sign * level) {
        if (i === 0) return t[0];
        var f = (level - y[i - 1]) / (y[i] - y[i - 1]);
        return t[i - 1] + f * (t[i] - t[i - 1]);
      }
    }
    return null;
  }
  function stepInfo(t, y, band) {
    band = band || 0.05;
    var final = y[y.length - 1];
    var sign = final >= 0 ? 1 : -1;
    var peak = -Infinity, peakAt = 0;
    for (var i = 0; i < y.length; i++) if (sign * y[i] > peak) { peak = sign * y[i]; peakAt = i; }
    var over = Math.max(0, (peak - sign * final) / Math.abs(final) * 100);
    if (over < 0.05) over = 0;
    var t10 = crossTime(t, y, 0.1 * final, sign), t90 = crossTime(t, y, 0.9 * final, sign);
    var tol = band * Math.abs(final), last = -1;
    for (var j = 0; j < y.length; j++) if (Math.abs(y[j] - final) > tol) last = j;
    var settle = 0;
    if (last >= 0 && last < y.length - 1) {
      var edge = final + (y[last] > final ? tol : -tol);
      var f = (edge - y[last]) / (y[last + 1] - y[last]);
      settle = t[last] + f * (t[last + 1] - t[last]);
    }
    return {
      final: final,
      overshootPct: over,
      peakTime: over > 0 ? t[peakAt] : null,
      riseTime: (t10 === null || t90 === null) ? null : t90 - t10,
      settlingTime: settle
    };
  }

  /* standard second order system; Mp is a fraction */
  function so(zeta, wn) {
    var under = zeta < 1;
    var wd = under ? wn * Math.sqrt(1 - zeta * zeta) : null;
    return {
      wd: wd,
      Mp: under ? Math.exp(-Math.PI * zeta / Math.sqrt(1 - zeta * zeta)) : 0,
      tp: under ? Math.PI / wd : null,
      ts5: zeta > 0 ? 3 / (zeta * wn) : Infinity,
      wr: zeta < Math.SQRT1_2 ? wn * Math.sqrt(1 - 2 * zeta * zeta) : null
    };
  }

  /* ---------- ODE solvers; y is an array, f(t, y) returns an array ---------- */
  function euler(f, y0, t0, h, n) {
    var t = [t0], y = [y0.slice()];
    for (var i = 0; i < n; i++) {
      y.push(axpy(y[i], f(t[i], y[i]), h));
      t.push(t0 + (i + 1) * h);
    }
    return { t: t, y: y };
  }
  function heun(f, y0, t0, h, n) {
    var t = [t0], y = [y0.slice()];
    for (var i = 0; i < n; i++) {
      var k1 = f(t[i], y[i]);
      var next = t0 + (i + 1) * h;
      var k2 = f(next, axpy(y[i], k1, h));
      y.push(y[i].map(function (v, j) { return v + h / 2 * (k1[j] + k2[j]); }));
      t.push(next);
    }
    return { t: t, y: y };
  }

  function eig2(A) {
    var a = A[0][0], b = A[0][1], c = A[1][0], d = A[1][1];
    var values = roots([1, -(a + d), a * d - b * c]);
    while (values.length < 2) values.push(cx(0, 0));
    values.sort(function (u, v) { return (v.re - u.re) || (v.im - u.im); });
    var vectors = null;
    if (values[0].im === 0) {
      vectors = values.map(function (l, i) {
        if (b !== 0) return [b, l.re - a];
        if (c !== 0) return [l.re - d, c];
        if (a === d) return i === 0 ? [1, 0] : [0, 1];
        return Math.abs(l.re - a) < Math.abs(l.re - d) ? [1, 0] : [0, 1];
      });
    }
    return { values: values, vectors: vectors };
  }

  /* partial fractions for distinct poles of a strictly proper N/D */
  function residues(num, den) {
    var d = trim(den), n = d.length - 1;
    var dd = [];
    for (var i = 0; i < n; i++) dd.push(d[i] * (n - i));
    return roots(d).map(function (p) {
      var r = cdiv(polyvalc(num, p), polyvalc(dd, p));
      return { pole: p, r: clean(r) };
    });
  }

  DS.C = {
    cx: cx, cadd: cadd, csub: csub, cmul: cmul, cdiv: cdiv, cabs: cabs, carg: carg,
    polyval: polyval, polyvalc: polyvalc, polymul: polymul, polyadd: polyadd, roots: roots,
    tf: tf, series: series, parallel: parallel, feedback: feedback, dcgain: dcgain, type: type, poles: poles, zeros: zeros,
    freq: freq, bode: bode, margins: margins,
    step: step, impulse: impulse, lsim: lsim, stepInfo: stepInfo, so: so,
    euler: euler, heun: heun, eig2: eig2, residues: residues
  };
})();
