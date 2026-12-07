/* Sessies opbouwen, herkansen met nieuwe getallen, Leitner en beloningen. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};
  var INTERVALS = [1, 2, 4, 8, 16];
  var index = null;

  function values(x) { return x ? Object.keys(x).map(function (k) { return x[k]; }) : []; }

  function shuffle(a) {
    var r = a.slice(), i, j, t;
    for (i = r.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      t = r[i]; r[i] = r[j]; r[j] = t;
    }
    return r;
  }

  function newSeed() { return 1 + Math.floor(Math.random() * 2147483000); }

  var E = DS.engine = {
    shuffle: shuffle,

    units: function () {
      return values(DS.units).filter(function (u) { return u && u.lessons; })
        .sort(function (a, b) { return a.order - b.order; });
    },

    index: function () {
      if (index) return index;
      index = { units: {}, lessons: {}, gens: {}, statics: {} };
      E.units().forEach(function (u) {
        index.units[u.id] = u;
        u.lessons.forEach(function (l, i) {
          index.lessons[l.id] = { lesson: l, unit: u, pos: i };
          (l.generators || []).forEach(function (g) { index.gens[g.id] = { gen: g, lesson: l, unit: u }; });
          (l.questions || []).forEach(function (q) { index.statics[q.id] = { q: q, lesson: l, unit: u }; });
        });
      });
      return index;
    },
    resetIndex: function () { index = null; },

    /* Een item uit een generator; null als die faalt. */
    fromGen: function (gen, difficulty) {
      var tries, seed, q;
      for (tries = 0; tries < 3; tries++) {
        seed = newSeed();
        try {
          q = gen.gen(DS.R(seed), { difficulty: difficulty || 2 });
          if (q && q.type) {
            q.id = gen.id + '#' + seed;
            return { key: gen.id, q: q, gen: gen, retries: 0 };
          }
        } catch (e) { window.console.warn('Generator ' + gen.id + ' (seed ' + seed + ')', e); }
      }
      return null;
    },

    fromStatic: function (q) { return { key: q.id, q: q, gen: null, retries: 0 }; },

    fromKey: function (key, difficulty) {
      var ix = E.index();
      if (ix.gens[key]) return E.fromGen(ix.gens[key].gen, difficulty);
      if (ix.statics[key]) return E.fromStatic(ix.statics[key].q);
      return null;
    },

    /* n items uit generatoren, gewogen round-robin */
    fillFromGens: function (gens, n, difficulty) {
      var bag = [], out = [], queue = [], it, guard = 0;
      shuffle(gens).forEach(function (g) {
        var w = Math.max(1, Math.min(3, g.weight || 1)), i;
        for (i = 0; i < w; i++) bag.push({ g: g, round: i });
      });
      bag.sort(function (a, b) { return a.round - b.round; });
      while (out.length < n && bag.length && guard++ < 200) {
        if (!queue.length) queue = bag.slice();
        it = E.fromGen(queue.shift().g, difficulty);
        if (it) out.push(it);
      }
      return out;
    },

    difficulty: function (lessonId) {
      var p = DS.store.get().lessons[lessonId];
      if (!p || !p.attempts) return 1;
      return p.stars >= 3 ? 3 : 2;
    },

    buildSession: function (lessonId) {
      var ref = E.index().lessons[lessonId];
      if (!ref) return null;
      var l = ref.lesson, items = [], gens = (l.generators || []).slice(), statics;
      var size = l.size || 10, prog = DS.store.get().lessons[l.id], first = !prog || !prog.attempts;
      var diff = E.difficulty(l.id);

      if (l.mode === 'exam') {
        var ix = E.index();
        (l.pool || []).forEach(function (id) { if (ix.gens[id]) gens.push(ix.gens[id].gen); });
        size = l.size || 12;
        shuffle(gens).forEach(function (g) {
          if (items.length < size) { var it = E.fromGen(g, 2); if (it) items.push(it); }
        });
        if (items.length < size) items = items.concat(E.fillFromGens(gens, size - items.length, 2));
        if (items.length < size) {
          items = items.concat(shuffle(l.questions || []).slice(0, size - items.length).map(E.fromStatic));
        }
        return { kind: 'exam', title: l.title, lesson: l, unit: ref.unit, items: items, timed: l.timed || 90 };
      }

      statics = shuffle(l.questions || []);
      var nStatic = first ? Math.min(6, statics.length) : Math.min(statics.length, Math.round(size * 0.3));
      if (!gens.length) nStatic = Math.min(statics.length, size);
      items = statics.slice(0, nStatic).map(E.fromStatic);
      items = items.concat(E.fillFromGens(gens, size - items.length, diff));
      return { kind: 'lesson', title: l.title, lesson: l, unit: ref.unit, items: shuffle(items) };
    },

    /* Sprongtoets / oefenmix van een heel hoofdstuk */
    unitSession: function (unitId, kind, size) {
      var u = E.index().units[unitId];
      if (!u) return null;
      var gens = [], statics = [], items;
      u.lessons.forEach(function (l) {
        if (l.mode === 'exam') return;
        gens = gens.concat(l.generators || []);
        statics = statics.concat(l.questions || []);
      });
      statics = shuffle(statics);
      var nS = Math.min(statics.length, gens.length ? Math.round(size * 0.3) : size);
      items = statics.slice(0, nS).map(E.fromStatic);
      items = shuffle(items.concat(E.fillFromGens(gens, size - items.length, 2)));
      return {
        kind: kind, unit: u, items: items,
        title: kind === 'skip' ? 'Sprongtoets: ' + u.title : 'Mix: ' + u.title
      };
    },

    dueKeys: function () {
      var s = DS.store.get(), t = DS.date.today(), ix = E.index();
      return Object.keys(s.items).filter(function (k) {
        return (ix.gens[k] || ix.statics[k]) && s.items[k].due <= t;
      }).sort(function (a, b) { return s.items[a].box - s.items[b].box || (s.items[a].due < s.items[b].due ? -1 : 1); });
    },

    weakKeys: function () {
      var s = DS.store.get(), ix = E.index();
      function acc(k) { return s.items[k].seen ? s.items[k].correct / s.items[k].seen : 1; }
      return Object.keys(s.items).filter(function (k) {
        return (ix.gens[k] || ix.statics[k]) && acc(k) < 0.8;
      }).sort(function (a, b) { return acc(a) - acc(b); });
    },

    reviewSession: function (kind) {
      var keys = (kind === 'weak' ? E.weakKeys() : E.dueKeys()).slice(0, 12);
      var items = shuffle(keys.map(function (k) { return E.fromKey(k, 2); }).filter(Boolean));
      return { kind: 'review', title: kind === 'weak' ? 'Zwakke punten' : 'Herhaling', items: items };
    },

    /* Fout? Zelfde soort opgave met nieuwe getallen (of geschud) achteraan, max 2 keer. */
    requeue: function (item) {
      if (item.retries >= 2) return null;
      var next = item.gen ? E.fromGen(item.gen, 2) : E.fromStatic(item.q);
      if (!next) return null;
      next.retries = item.retries + 1;
      return next;
    },

    record: function (key, correct) {
      var s = DS.store.get(), t = DS.date.today();
      var it = s.items[key] || { seen: 0, correct: 0, box: 0, due: t };
      it.seen++;
      if (correct) {
        it.correct++;
        it.due = DS.date.add(t, INTERVALS[it.box]);
        it.box = Math.min(4, it.box + 1);
      } else {
        it.box = 0;
        it.due = t;
      }
      s.items[key] = it;
      DS.store.save();
    },

    /* Resultaat verwerken. firstCorrect/total = eerste pogingen. */
    finish: function (session, firstCorrect, total) {
      var s = DS.store.get(), t = DS.date.today();
      var acc = total ? firstCorrect / total : 0;
      var out = { accuracy: acc, stars: 0, xp: 0, gems: 0, passed: true };
      if (session.kind === 'lesson' || session.kind === 'exam') {
        var id = session.lesson.id;
        var p = s.lessons[id] || { done: false, stars: 0, best: 0, attempts: 0, last: null, doneOn: null };
        out.stars = acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : 1;
        out.xp = 10 + firstCorrect;
        out.gems = p.done ? 1 : 5;
        p.attempts++;
        p.last = t;
        if (!p.done) p.doneOn = t;
        p.done = true;
        p.stars = Math.max(p.stars, out.stars);
        p.best = Math.max(p.best, Math.round(acc * 100));
        s.lessons[id] = p;
      } else if (session.kind === 'skip') {
        out.passed = acc >= 0.8;
        out.xp = out.passed ? 20 : 5;
        out.gems = out.passed ? 10 : 0;
        if (out.passed) s.skips[session.unit.id] = true;
      } else {
        out.xp = 5 + firstCorrect;
        out.gems = 1;
      }
      DS.store.addXP(out.xp, out.gems);
      return out;
    },

    unitDone: function (u) {
      var s = DS.store.get();
      return u.lessons.every(function (l) { return s.lessons[l.id] && s.lessons[l.id].done; });
    },

    unitUnlocked: function (u) {
      var s = DS.store.get();
      if (s.settings.unlockAll || u.independent || s.skips[u.id]) return true;
      var chain = E.units().filter(function (x) { return !x.independent; });
      var i = chain.indexOf(u);
      if (i <= 0) return true;
      return E.unitDone(chain[i - 1]);
    },

    /* planned = {lessonId: true} voor lessen die vandaag op de planning staan */
    lessonState: function (lessonId, planned) {
      var ref = E.index().lessons[lessonId];
      var s = DS.store.get(), p = s.lessons[lessonId];
      if (p && p.done) return 'done';
      if (s.settings.unlockAll || (planned && planned[lessonId])) return 'open';
      if (!E.unitUnlocked(ref.unit)) return 'locked';
      var prev = ref.unit.lessons[ref.pos - 1];
      if (!prev || (s.lessons[prev.id] && s.lessons[prev.id].done)) return 'open';
      return 'locked';
    }
  };
})();
