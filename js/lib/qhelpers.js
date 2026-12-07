/* DS.Q — helpers for question generators. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};

  var TWO_PI = 2 * Math.PI;

  /* n plausible wrong values, all different from each other and from value after F.num */
  function distract(value, R, n, sig) {
    n = n || 3;
    var v = value;
    var cands = v === 0 ? [1, -1, 0.5, 2, 10, -2, 0.1]
      : [v * TWO_PI, v / TWO_PI, v * 2, v / 2, v * 10, v / 10, 1 / v, -v];
    var spare = v === 0 ? [5, -5, 100] : [v * 3, v / 3, v * 1.5, v * 0.75, v * 4, v + 1, v - 1, v * 100];
    var seen = {};
    seen[DS.F.num(v, sig)] = true;
    var out = [];
    R.shuffle(cands).concat(spare).forEach(function (c) {
      if (out.length >= n || !isFinite(c)) return;
      var key = DS.F.num(c, sig);
      if (seen[key]) return;
      seen[key] = true;
      out.push(c);
    });
    return out;
  }

  /* multiple choice question around a numeric answer */
  function mcNum(R, o) {
    var unit = o.unit ? ' ' + o.unit : '';
    function show(v) { return typeof v === 'string' ? v : DS.F.num(v, o.sig) + unit; }
    var right = show(o.value);
    var options = [right];
    function add(v) {
      var s = show(v);
      if (options.length < 4 && options.indexOf(s) < 0) options.push(s);
    }
    (o.wrong || []).forEach(add);
    if (options.length < 4) distract(o.value, R, 6, o.sig).forEach(add);
    options = R.shuffle(options);
    return { type: 'mc', prompt: o.prompt, options: options, answer: options.indexOf(right), explain: o.explain };
  }

  DS.Q = { distract: distract, mcNum: mcNum };
})();
