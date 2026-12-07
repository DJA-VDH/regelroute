/* DS.M — mini-TeX to HTML. Styled by css/math.css. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};

  var SYM = {
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', Delta: 'Δ', epsilon: 'ε', zeta: 'ζ', eta: 'η',
    theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', phi: 'φ', varphi: 'ϕ',
    omega: 'ω', Omega: 'Ω', Phi: 'Φ', Sigma: 'Σ', infty: '∞', angle: '∠', deg: '°', circ: '°',
    ldots: '…', dots: '…', prime: '′'
  };
  var OPS = {
    cdot: '·', times: '×', pm: '±', to: '→', le: '≤', ge: '≥', ne: '≠', approx: '≈', lt: '&lt;',
    gt: '&gt;', Rightarrow: '⇒', implies: '⇒', Leftrightarrow: '⇔', leftrightarrow: '↔', propto: '∝', equiv: '≡'
  };
  var BIG = { int: '∫', sum: '∑' };
  var FUNCS = { sin: 1, cos: 1, tan: 1, ln: 1, log: 1, exp: 1, arctan: 1, arcsin: 1, arccos: 1, arg: 1, max: 1, min: 1 };
  var SPACE = { quad: ' ', qquad: '  ', ',': ' ', ';': ' ', ' ': ' ', ':': ' ' };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* index of the brace that closes the one at i */
  function closing(src, i) {
    var depth = 0;
    for (var j = i; j < src.length; j++) {
      var c = src[j];
      if (c === '\\') { j++; continue; }
      if (c === '{') depth++;
      else if (c === '}') { depth--; if (depth === 0) return j; }
    }
    return -1;
  }

  /* read one argument: {…}, \command (with its args) or a single character */
  function readArg(src, i) {
    while (src[i] === ' ') i++;
    if (i >= src.length) return { src: '', end: i };
    if (src[i] === '{') {
      var j = closing(src, i);
      if (j < 0) return { src: src.slice(i + 1), end: src.length };
      return { src: src.slice(i + 1, j), end: j + 1 };
    }
    if (src[i] === '\\') {
      var m = /^\\([A-Za-z]+|.)/.exec(src.slice(i));
      var end = i + m[0].length;
      var takes = { frac: 2, sqrt: 1, dot: 1, ddot: 1, text: 1, abs: 1, L: 1, Linv: 1, mat: 1 }[m[1]] || 0;
      for (var k = 0; k < takes; k++) end = readArg(src, end).end;
      return { src: src.slice(i, end), end: end };
    }
    return { src: src[i], end: i + 1 };
  }

  /* split matrix source on top-level & and \\ */
  function splitMat(src) {
    var rows = [[]], cur = '', depth = 0;
    for (var i = 0; i < src.length; i++) {
      var c = src[i];
      if (c === '\\' && src[i + 1] === '\\' && depth === 0) { rows[rows.length - 1].push(cur); rows.push([]); cur = ''; i++; continue; }
      if (c === '\\') { cur += c + (src[i + 1] || ''); i++; continue; }
      if (c === '{') depth++;
      if (c === '}') depth--;
      if (c === '&' && depth === 0) { rows[rows.length - 1].push(cur); cur = ''; continue; }
      cur += c;
    }
    rows[rows.length - 1].push(cur);
    return rows;
  }

  function span(cls, inner) { return '<span class="' + cls + '">' + inner + '</span>'; }

  function frac(a, b) { return span('m-frac', span('m-num', a) + span('m-den', b)); }
  function sup(a) { return '<sup>' + a + '</sup>'; }
  function sub(a) { return '<sub>' + a + '</sub>'; }

  function render(src) {
    var out = '', i = 0, a, b;
    while (i < src.length) {
      var c = src[i];
      if (c === '\\') {
        var m = /^\\([A-Za-z]+|[\s\S])/.exec(src.slice(i));
        if (!m) { out += '\\'; i++; continue; }
        var name = m[1];
        i += m[0].length;
        if (name === 'frac') {
          a = readArg(src, i); b = readArg(src, a.end); i = b.end;
          out += frac(render(a.src), render(b.src));
        } else if (name === 'sqrt') {
          a = readArg(src, i); i = a.end;
          out += span('m-sqrt', span('m-rad', '√') + span('m-radicand', render(a.src)));
        } else if (name === 'dot' || name === 'ddot') {
          a = readArg(src, i); i = a.end;
          out += span('m-acc', span('m-accmark', name === 'dot' ? '·' : '··') + render(a.src));
        } else if (name === 'L' || name === 'Linv') {
          a = readArg(src, i); i = a.end;
          out += 'ℒ' + (name === 'Linv' ? sup('−1') : '') + '{' + render(a.src) + '}';
        } else if (name === 'lim') {
          var under = '';
          if (src[i] === '_') { a = readArg(src, i + 1); i = a.end; under = render(a.src); }
          out += span('m-lim', span('m-limword', 'lim') + span('m-limsub', under)) + ' ';
        } else if (name === 'abs') {
          a = readArg(src, i); i = a.end;
          out += '|' + render(a.src) + '|';
        } else if (name === 'mat') {
          a = readArg(src, i); i = a.end;
          var rows = splitMat(a.src);
          var cols = rows[0].length;
          var cells = '';
          rows.forEach(function (r) { r.forEach(function (cell) { cells += span('m-cell', render(cell.trim())); }); });
          out += span('m-mat', '<span class="m-grid" style="grid-template-columns:repeat(' + cols + ',auto)">' + cells + '</span>');
        } else if (name === 'text') {
          a = readArg(src, i); i = a.end;
          out += span('m-text', esc(a.src));
        } else if (SYM[name]) {
          out += SYM[name];
        } else if (OPS[name]) {
          out += OPS[name];
        } else if (BIG[name]) {
          out += span('m-big', BIG[name]);
        } else if (FUNCS[name]) {
          out += span('m-fn', name);
        } else if (SPACE[name] !== undefined) {
          out += SPACE[name];
        } else if (name === '{' || name === '}') {
          out += name;
        } else if (name === '$' || name === '%' || name === '_' || name === '#') {
          out += name;
        } else if (name === '&') {
          out += '&amp;';
        } else if (name === '\\') {
          out += '<br>';
        } else if (name === 'left' || name === 'right') {
          /* sizing hints are ignored */
        } else {
          out += span('m-err', '\\' + esc(name));
        }
        continue;
      }
      if (c === '^' || c === '_') {
        a = readArg(src, i + 1); i = a.end;
        out += c === '^' ? sup(render(a.src)) : sub(render(a.src));
        continue;
      }
      if (c === '{') {
        var j = closing(src, i);
        if (j < 0) { i++; continue; }
        out += render(src.slice(i + 1, j));
        i = j + 1;
        continue;
      }
      if (c === '}') { i++; continue; }
      var letters = /^[A-Za-z]+/.exec(src.slice(i));
      if (letters) { out += '<i>' + letters[0] + '</i>'; i += letters[0].length; continue; }
      if (c === '=' || c === '+' || c === '-' || c === '−') {
        var op = c === '-' ? '−' : c;
        var before = out.replace(/[  ]+$/, '');
        /* spacing only around binary operators, not around a sign */
        if (before && !/[=+−·×(\[{,±→≤≥≈⇒]$/.test(before)) out = before + ' ' + op + ' ';
        else out += op;
      } else if (c === '*') out += '·';
      else if (c === "'") out += '′';
      else if (/\s/.test(c)) { if (!/[  ]$/.test(out)) out += ' '; }
      else out += esc(c);
      i++;
    }
    return out;
  }

  function x(src) { return render(String(src)); }

  var PROTECT = /(<pre\b[\s\S]*?<\/pre>|<code\b[\s\S]*?<\/code>|<svg\b[\s\S]*?<\/svg>)/gi;
  var MATH = /\\\$|\$\$((?:\\[\s\S]|[^\\$])+?)\$\$|\$((?:\\[\s\S]|[^\\$])+?)\$/g;

  function t(html) {
    if (html === null || html === undefined) return '';
    var parts = String(html).split(PROTECT);
    for (var i = 0; i < parts.length; i += 2) {
      parts[i] = parts[i].replace(MATH, function (m, display, inline) {
        if (m === '\\$') return '$';
        if (display !== undefined) return '<span class="m m-display">' + x(display) + '</span>';
        return '<span class="m">' + x(inline) + '</span>';
      });
    }
    return parts.join('');
  }

  /* true when a $ is left over outside <pre>/<code>/<svg> */
  function unbalanced(html) {
    var parts = String(html).split(PROTECT);
    for (var i = 0; i < parts.length; i += 2) {
      if (parts[i].replace(MATH, '').indexOf('$') >= 0) return true;
    }
    return false;
  }

  /* coefficients in descending powers -> M.x source */
  function polyStr(coeffs, v, sig) {
    v = v || 's';
    var out = '';
    var n = coeffs.length - 1;
    for (var i = 0; i <= n; i++) {
      var c = coeffs[i];
      if (!c || Math.abs(c) < 1e-12) continue;
      var p = n - i;
      var mag = DS.F.num(Math.abs(c), sig || 3);
      var term = p === 0 ? '' : (p === 1 ? v : v + '^' + (p > 9 ? '{' + p + '}' : p));
      var body = (mag === '1' && p > 0) ? term : mag + term;
      if (!out) out = (c < 0 ? '−' : '') + body;
      else out += (c < 0 ? ' − ' : ' + ') + body;
    }
    return out || '0';
  }

  function tfStr(num, den, v) {
    return '\\frac{' + polyStr(num, v) + '}{' + polyStr(den, v) + '}';
  }

  DS.M = { x: x, t: t, polyStr: polyStr, tfStr: tfStr, frac: frac, sup: sup, sub: sub, esc: esc, unbalanced: unbalanced };
})();
