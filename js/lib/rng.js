/* DS.R — seeded random numbers (mulberry32). */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};

  var E12 = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];

  function R(seed) {
    var a = (seed >>> 0) || 0;
    function next() {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    var api = {
      seed: seed >>> 0,
      next: next,
      int: function (lo, hi) { return lo + Math.floor(next() * (hi - lo + 1)); },
      float: function (lo, hi, dec) {
        var p = Math.pow(10, dec === undefined ? 2 : dec);
        return Math.round((lo + next() * (hi - lo)) * p) / p;
      },
      pick: function (arr) { return arr[Math.floor(next() * arr.length)]; },
      shuffle: function (arr) {
        var c = arr.slice();
        for (var i = c.length - 1; i > 0; i--) {
          var j = Math.floor(next() * (i + 1));
          var t = c[i]; c[i] = c[j]; c[j] = t;
        }
        return c;
      },
      sample: function (arr, k) { return api.shuffle(arr).slice(0, k); },
      bool: function (p) { return next() < (p === undefined ? 0.5 : p); },
      sign: function () { return next() < 0.5 ? -1 : 1; },
      nice: function (min, max) {
        var list = [];
        for (var e = Math.floor(Math.log10(min)) - 1; e <= Math.ceil(Math.log10(max)); e++) {
          for (var i = 0; i < E12.length; i++) {
            var v = Number((E12[i] * Math.pow(10, e)).toPrecision(2));
            if (v >= min * (1 - 1e-9) && v <= max * (1 + 1e-9)) list.push(v);
          }
        }
        return list.length ? api.pick(list) : min;
      }
    };
    return api;
  }

  /* FNV-1a, uint32 */
  R.hash = function (str) {
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return h >>> 0;
  };

  DS.R = R;
})();
