/* DS.check(q, response) -> {correct, parts?, expectedHtml}
   DS.canonicalResponse(q) -> a correct response in the format of q.type.
   expectedHtml is already rendered (M.t applied). */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};

  function range(n) {
    var out = [];
    for (var i = 0; i < n; i++) out.push(i);
    return out;
  }
  function same(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }
  function sorted(a) { return a.slice().sort(function (x, y) { return x - y; }); }
  function norm(s, caseSensitive) {
    var v = String(s === null || s === undefined ? '' : s).trim().replace(/\s+/g, ' ');
    return caseSensitive ? v : v.toLowerCase();
  }
  function t(s) { return DS.M.t(s); }

  function parseNum(q, response) {
    if (typeof response !== 'string') return DS.F.parse(response);
    var s = response.trim();
    var unit = q.unit ? String(q.unit).trim() : '';
    if (unit && s.length > unit.length && s.slice(-unit.length) === unit) s = s.slice(0, -unit.length);
    return DS.F.parse(s);
  }
  function numOk(q, x) {
    var tol = q.tol || {};
    var rel = tol.rel === undefined || tol.rel === null ? 0.02 : tol.rel;
    return [q.answer].concat(q.answers || []).some(function (a) {
      return Math.abs(x - a) <= Math.max(tol.abs || 0, rel * Math.abs(a)) + 1e-12 * Math.abs(a);
    });
  }

  function check(q, response) {
    var ok = false, parts, expected = '';
    switch (q.type) {
      case 'mc':
        ok = response === q.answer;
        expected = t(q.options[q.answer]);
        break;
      case 'multi':
        ok = Array.isArray(response) && same(sorted(response), sorted(q.answer));
        expected = sorted(q.answer).map(function (i) { return t(q.options[i]); }).join(', ');
        break;
      case 'tf':
        ok = response === q.answer;
        expected = q.answer ? 'Waar' : 'Niet waar';
        break;
      case 'num':
        var x = parseNum(q, response);
        ok = isFinite(x) && numOk(q, x);
        expected = DS.F.num(q.answer, 4) + (q.unit ? ' ' + t(q.unit) : '');
        break;
      case 'text':
        var given = norm(response, q.caseSensitive);
        ok = q.answer.some(function (a) { return norm(a, q.caseSensitive) === given; });
        expected = '<code>' + DS.M.esc(q.answer[0]) + '</code>';
        break;
      case 'match':
        parts = q.pairs.map(function (p, i) {
          var r = Array.isArray(response) ? response[i] : undefined;
          return !!q.pairs[r] && q.pairs[r][1] === p[1];
        });
        ok = parts.every(Boolean);
        expected = q.pairs.map(function (p) { return t(p[0]) + ' → ' + t(p[1]); }).join('<br>');
        break;
      case 'order':
        ok = Array.isArray(response) && response.length === q.items.length &&
          response.every(function (r, i) { return q.items[r] === q.items[i]; });
        expected = '<ol>' + q.items.map(function (s) { return '<li>' + t(s) + '</li>'; }).join('') + '</ol>';
        break;
      case 'tiles':
        ok = [q.answer].concat(q.alt || []).some(function (a) { return same(response, a); });
        expected = q.answer.map(t).join(' ');
        break;
      case 'fill':
        parts = q.blanks.map(function (b, i) { return Array.isArray(response) && response[i] === b.answer; });
        ok = parts.every(Boolean);
        expected = t(q.text).replace(/\{(\d+)\}/g, function (m, i) {
          var b = q.blanks[Number(i)];
          return b ? '<b>' + t(b.options[b.answer]) + '</b>' : m;
        });
        break;
      case 'flash':
        ok = response === true;
        expected = t(q.back);
        break;
      case 'steps':
        var results = q.parts.map(function (p, i) { return check(p, Array.isArray(response) ? response[i] : undefined); });
        parts = results.map(function (r) { return r.correct; });
        ok = parts.every(Boolean);
        expected = '<ol>' + results.map(function (r) { return '<li>' + r.expectedHtml + '</li>'; }).join('') + '</ol>';
        break;
      default:
        throw new Error('unknown question type: ' + q.type);
    }
    var out = { correct: ok, expectedHtml: expected };
    if (parts) out.parts = parts;
    return out;
  }

  function canonicalResponse(q) {
    switch (q.type) {
      case 'mc': return q.answer;
      case 'multi': return sorted(q.answer);
      case 'tf': return q.answer;
      case 'num': return String(q.answer);
      case 'text': return q.answer[0];
      case 'match': return range(q.pairs.length);
      case 'order': return range(q.items.length);
      case 'tiles': return q.answer.slice();
      case 'fill': return q.blanks.map(function (b) { return b.answer; });
      case 'flash': return true;
      case 'steps': return q.parts.map(canonicalResponse);
      default: throw new Error('unknown question type: ' + q.type);
    }
  }

  DS.check = check;
  DS.canonicalResponse = canonicalResponse;
})();
