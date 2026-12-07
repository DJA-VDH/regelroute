/* Het leerpad. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};
  var UI = DS.ui = DS.ui || {};
  var CHEST_GEMS = 50;

  function stars(n) {
    var out = '', i;
    for (i = 1; i <= 3; i++) out += UI.icon('star', 14, i <= n ? 'on' : 'off');
    return '<span class="node-stars">' + out + '</span>';
  }

  function openLesson(ref, state) {
    var l = ref.lesson, p = DS.store.get().lessons[l.id];
    var locked = state === 'locked';
    var m = UI.sheet(
      '<h3>' + UI.t(l.title) + '</h3>' +
      '<p class="sub">' + UI.t(ref.unit.title) + ' · ± ' + (l.minutes || 12) + ' min' + (p && p.done ? ' · beste score ' + p.best + '%' : '') + '</p>' +
      (locked ? '<p>Maak eerst de vorige les, doe de sprongtoets of zet “Alles ontgrendelen” aan bij Profiel.</p>' : '') +
      (locked ? '' : '<button type="button" class="btn green" data-start>' + (p && p.done ? 'Oefen opnieuw (nieuwe getallen)' : 'Start') + '</button>') +
      (l.theory && l.theory.length ? '<button type="button" class="btn ghost" data-theory>Uitleg bekijken</button>' : ''));
    var s = m.el.querySelector('[data-start]');
    if (s) s.addEventListener('click', function () { m.close(); UI.play(DS.engine.buildSession(l.id)); });
    var t = m.el.querySelector('[data-theory]');
    if (t) t.addEventListener('click', function () {
      m.close();
      UI.sheet(UI.theoryHtml(l.theory) + '<button type="button" class="btn blue" data-close>Sluiten</button>', { cls: 'tall' });
    });
  }

  UI.openLesson = function (lessonId) {
    var ref = DS.engine.index().lessons[lessonId];
    if (!ref) return;
    openLesson(ref, DS.engine.lessonState(lessonId, UI.plannedToday()));
  };

  UI.plannedToday = function () {
    var plan = DS.app && DS.app.plan, map = {};
    if (plan && plan.today) plan.today.lessons.forEach(function (l) { map[l.id] = true; });
    return map;
  };

  function todayCard(plan) {
    var day = plan.today, ix = DS.engine.index();
    if (!day) return null;
    var todo = day.lessons.filter(function (l) { return !l.done; });
    var done = day.lessons.length - todo.length;
    var frac = day.lessons.length ? done / day.lessons.length : 1;
    var next = todo[0] && ix.lessons[todo[0].id];
    var due = DS.engine.dueKeys().length;
    var title = !day.lessons.length ? (day.study ? 'Vandaag staat er niets nieuws' : 'Vrije dag')
      : todo.length ? todo.length + (todo.length === 1 ? ' les' : ' lessen') + ' te gaan vandaag' : 'Dagplanning af!';
    var card = UI.el('section', 'card today',
      '<div class="ring" style="--p:' + Math.round(frac * 100) + '"><span>' + done + '/' + day.lessons.length + '</span></div>' +
      '<div class="today-text"><b>' + title + '</b>' +
      (next ? '<span>Volgende: ' + UI.t(next.lesson.title) + '</span>' : '') +
      (due ? '<span>' + due + ' om te herhalen</span>' : '') + '</div>' +
      (next ? '<button type="button" class="btn green small" data-go>Start</button>' : ''));
    var go = card.querySelector('[data-go]');
    if (go) go.addEventListener('click', function () { UI.play(DS.engine.buildSession(next.lesson.id)); });
    return card;
  }

  UI.renderPath = function (root) {
    var units = DS.engine.units(), s = DS.store.get(), plan = DS.app.plan;
    if (!units.length) {
      root.innerHTML = '<div class="empty">' + UI.mascot('denkt', 130) + '<h2>Nog geen lesstof gevonden</h2><p>Controleer of de map <code>content</code> er is en herlaad de pagina.</p></div>';
      return;
    }
    var card = todayCard(plan);
    if (card) root.appendChild(card);
    var planned = UI.plannedToday(), currentFound = false;

    units.forEach(function (u, ui) {
      var unlocked = DS.engine.unitUnlocked(u);
      var section = UI.el('section', 'unit');
      section.id = 'unit-' + u.id;
      section.style.setProperty('--unit', u.color || '#1cb0f6');
      var doneCount = u.lessons.filter(function (l) { return s.lessons[l.id] && s.lessons[l.id].done; }).length;
      section.appendChild(UI.el('header', 'unit-banner',
        '<div><small>Hoofdstuk ' + (ui + 1) + ' · ' + doneCount + '/' + u.lessons.length + '</small><h2>' + UI.t(u.title) + '</h2></div>' +
        '<button type="button" class="banner-btn" data-guide aria-label="Uitleg">' + UI.icon('book', 22) + '</button>'));
      section.querySelector('[data-guide]').addEventListener('click', function () {
        var cards = [];
        u.lessons.forEach(function (l) { cards = cards.concat(l.theory || []); });
        UI.sheet('<h2>' + UI.t(u.title) + '</h2>' + UI.theoryHtml(cards) + '<button type="button" class="btn blue" data-close>Sluiten</button>', { cls: 'tall' });
      });

      var trail = UI.el('div', 'trail');
      if (!unlocked) {
        var skip = UI.el('button', 'btn ghost small skip', 'Sprongtoets: sla vooruit');
        skip.type = 'button';
        skip.addEventListener('click', function () { UI.play(DS.engine.unitSession(u.id, 'skip', 10)); });
        trail.appendChild(skip);
      }
      var dir = ui % 2 ? -1 : 1;
      u.lessons.forEach(function (l, i) {
        var state = DS.engine.lessonState(l.id, planned);
        var p = s.lessons[l.id];
        var current = !currentFound && state === 'open' && unlocked;
        if (current) currentFound = true;
        var row = UI.el('div', 'node-row');
        row.style.setProperty('--x', Math.round(Math.sin(i * Math.PI / 3.2) * 76 * dir) + 'px');
        var inner = state === 'locked' ? UI.icon('lock', 30) : l.mode === 'exam' ? UI.icon('bolt', 34) : UI.icon('star', 34);
        var node = UI.el('button', 'node ' + state + (current ? ' current' : ''), inner);
        node.type = 'button';
        node.setAttribute('aria-label', l.title);
        node.addEventListener('click', function () { openLesson(DS.engine.index().lessons[l.id], state); });
        var wrap = UI.el('div', 'node-wrap' + (current ? ' has-bubble' : ''));
        if (current) wrap.appendChild(UI.el('span', 'bubble', 'START'));
        wrap.appendChild(node);
        if (p && p.done) wrap.insertAdjacentHTML('beforeend', stars(p.stars));
        wrap.appendChild(UI.el('span', 'node-label', UI.t(l.title)));
        row.appendChild(wrap);
        if (i === 1) row.appendChild(UI.el('div', 'buddy ' + (dir > 0 ? 'left' : 'right'), UI.mascot(DS.engine.unitDone(u) ? 'juicht' : unlocked ? 'blij' : 'denkt', 88)));
        trail.appendChild(row);
      });

      var ready = DS.engine.unitDone(u), opened = !!s.chests[u.id];
      var chest = UI.el('button', 'chest ' + (opened ? 'opened' : ready ? 'ready' : 'locked'), UI.icon('chest', 62));
      chest.type = 'button';
      chest.setAttribute('aria-label', 'Schatkist');
      chest.addEventListener('click', function () {
        if (opened) { UI.toast('Deze kist heb je al geopend.'); return; }
        if (!ready) { UI.toast('Rond eerst alle lessen van dit hoofdstuk af.'); return; }
        s.chests[u.id] = true;
        s.gems += CHEST_GEMS;
        DS.store.save();
        UI.sound('klaar');
        UI.toast('+' + CHEST_GEMS + ' edelstenen!');
        DS.app.render();
      });
      trail.appendChild(chest);
      section.appendChild(trail);
      root.appendChild(section);
    });
  };
})();
