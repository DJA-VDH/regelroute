/* DS.F — number formatting (decimal comma) and parsing. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};

  var MINUS = '−';
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '+': '⁺' };
  var UNSUP = {};
  Object.keys(SUP).forEach(function (k) { UNSUP[SUP[k]] = k; });

  function dutch(s) { return s.replace('.', ',').replace('-', MINUS); }

  /* strip floating-point noise such as 0.30000000000000004 */
  function plain(v) {
    var s = String(v);
    if (s.indexOf('e') >= 0) s = v.toFixed(12).replace(/\.?0+$/, '');
    return s;
  }

  function num(x, sig) {
    if (typeof x !== 'number' || !isFinite(x)) return String(x);
    sig = sig || 3;
    var r = Number(x.toPrecision(sig));
    if (r === 0) return '0';
    var a = Math.abs(r);
    if (a < 1e-3 || a >= 1e5) {
      var e = Math.floor(Math.log10(a));
      var m = Number((r / Math.pow(10, e)).toPrecision(sig));
      if (Math.abs(m) >= 10) { m /= 10; e += 1; }
      var exp = String(e).split('').map(function (c) { return SUP[c]; }).join('');
      if (m === 1) return '10' + exp;
      if (m === -1) return MINUS + '10' + exp;
      return dutch(plain(m)) + '·10' + exp;
    }
    return dutch(plain(r));
  }

  function fix(x, d) {
    if (typeof x !== 'number' || !isFinite(x)) return String(x);
    var s = x.toFixed(d === undefined ? 2 : d);
    if (/^-0(\.0+)?$/.test(s)) s = s.slice(1);
    return dutch(s);
  }

  var PREFIX = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p']];

  function si(x, unit, sig) {
    unit = unit || '';
    sig = sig || 3;
    if (typeof x !== 'number' || !isFinite(x)) return String(x) + ' ' + unit;
    if (x === 0) return '0 ' + unit;
    var r = Number(x.toPrecision(sig));
    var a = Math.abs(r);
    var pre = PREFIX[PREFIX.length - 1];
    for (var i = 0; i < PREFIX.length; i++) {
      if (a >= PREFIX[i][0] * (1 - 1e-9)) { pre = PREFIX[i]; break; }
    }
    return num(r / pre[0], sig) + ' ' + pre[1] + unit;
  }

  /* x is a fraction: pct(0.163) -> "16,3 %" */
  function pct(x, sig) { return num(x * 100, sig || 3) + ' %'; }

  /* x is already in degrees: deg(45) -> "45°" */
  function deg(x, sig) { return num(x, sig || 3) + '°'; }

  var SUFFIX = { p: 1e-12, n: 1e-9, u: 1e-6, 'µ': 1e-6, 'μ': 1e-6, m: 1e-3, k: 1e3, M: 1e6, G: 1e9 };

  function parse(str) {
    if (typeof str === 'number') return str;
    if (str === null || str === undefined) return NaN;
    var s = String(str).trim();
    s = s.replace(/[−–—]/g, '-').replace(/\s+/g, '').replace(/,/g, '.');
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, function (m) {
      return '^' + m.split('').map(function (c) { return UNSUP[c]; }).join('');
    });
    s = s.replace(/[%°]$/, '');
    if (!s) return NaN;
    var NUM = '[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)';
    var m;
    /* a×10^n, a·10^n, a*10^n, ax10^n */
    m = s.match(new RegExp('^(' + NUM + ')[×·*xX.]10\\^?\\(?([+-]?\\d+)\\)?$'));
    if (m && /[×·*xX]/.test(s)) return Number(m[1]) * Math.pow(10, Number(m[2]));
    m = s.match(/^([+-]?)10\^\(?([+-]?\d+)\)?$/);
    if (m) return (m[1] === '-' ? -1 : 1) * Math.pow(10, Number(m[2]));
    m = s.match(new RegExp('^(' + NUM + '(?:[eE][+-]?\\d+)?)([pnuµμmkMG])?$'));
    if (m) return Number(m[1]) * (m[2] ? SUFFIX[m[2]] : 1);
    return NaN;
  }

  DS.F = { num: num, fix: fix, si: si, pct: pct, deg: deg, parse: parse };
})();
