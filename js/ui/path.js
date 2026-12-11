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

  function openLesson(ref) {
    var l = ref.lesson, p = DS.store.get().lessons[l.id];
    /* bij een grote uitlegles (l.all) is eerst lezen de hoofdknop */
    var theory = l.theory && l.theory.length
      ? '<button type="button" class="btn ' + (l.all ? 'blue' : 'ghost') + '" data-theory>' + (l.all ? 'Lees de uitleg' : 'Uitleg bekijken') + '</button>' : '';
    var start = '<button type="button" class="btn green" data-start>' +
      (l.all ? 'Test jezelf (' + l.questions.length + ' vragen)' : p && p.done ? 'Oefen opnieuw (nieuwe getallen)' : 'Start') + '</button>';
    var m = UI.sheet(
      '<h3>' + UI.t(l.title) + '</h3>' +
      '<p class="sub">' + UI.t(ref.unit.title) + ' · ± ' + (l.minutes || 12) + ' min' + (p && p.done ? ' · beste score ' + p.best + '%' : '') + '</p>' +
      (l.all ? theory + start : start + theory));
    m.el.querySelector('[data-start]').addEventListener('click', function () { m.close(); UI.play(DS.engine.buildSession(l.id)); });
    var t = m.el.querySelector('[data-theory]');
    if (t) t.addEventListener('click', function () {
      m.close();
      UI.sheet(UI.theoryHtml(l.theory) + '<button type="button" class="btn blue" data-close>Sluiten</button>', { cls: 'tall' });
    });
  }

  UI.openLesson = function (lessonId) {
    var ref = DS.engine.index().lessons[lessonId];
    if (!ref) return;
    openLesson(ref);
  };

  function unitLabel(u, units) {
    if (u.personal) return 'Eigen les';
    return 'Hoofdstuk ' + (units.filter(function (x) { return !x.personal; }).indexOf(u) + 1);
  }

  /* Overzicht van alle onderwerpen: tik om er direct heen te springen. */
  function topicPicker(units) {
    var s = DS.store.get();
    var rows = units.map(function (u) {
      var done = u.lessons.filter(function (l) { return s.lessons[l.id] && s.lessons[l.id].done; }).length;
      return '<button type="button" class="topic" data-unit="' + UI.esc(u.id) + '" style="--unit:' + UI.esc(u.color || '#1cb0f6') + '">' +
        '<span class="topic-icon">' + UI.esc(u.icon || '★') + '</span>' +
        '<span class="grow"><small>' + unitLabel(u, units) + '</small><b>' + UI.t(u.title) + '</b></span>' +
        '<span class="tag">' + done + '/' + u.lessons.length + '</span></button>';
    }).join('');
    var m = UI.sheet('<h2>Kies een onderwerp</h2>' + rows + '<button type="button" class="btn ghost" data-close>Sluiten</button>');
    Array.prototype.forEach.call(m.el.querySelectorAll('[data-unit]'), function (b) {
      b.addEventListener('click', function () {
        m.close();
        var el = document.getElementById('unit-' + b.getAttribute('data-unit'));
        if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - document.getElementById('top').offsetHeight - 8);
      });
    });
  }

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

  /* rondje in stukken en twee fonkelingen om de huidige les; de bliksem komt uit lightning.js */
  var HALO = '<svg class="halo ring-seg" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45" fill="none" stroke-width="7" stroke-linecap="round" stroke-dasharray="38 9.1"/></svg>';
  var TWINKLES = '<span class="twinkle a"></span><span class="twinkle b"></span>';

  /* kaartje onder de huidige les met de startknop */
  function popCard(u, l, i, x) {
    var count = l.all ? l.questions.length : l.mode === 'exam' ? l.size || 12
      : (l.generators || []).length ? l.size || 10 : Math.min((l.questions || []).length, l.size || 10);
    var pop = UI.el('div', 'pop',
      '<b>' + UI.t(l.title) + '</b><small>Les ' + (i + 1) + ' van ' + u.lessons.length + ' · ± ' + (l.minutes || 12) + ' min</small>' +
      '<button type="button" class="pop-btn">Start · tot +' + (10 + count) + ' XP</button>');
    pop.style.setProperty('--x', x + 'px');
    pop.querySelector('button').addEventListener('click', function () {
      if (l.all) openLesson(DS.engine.index().lessons[l.id]);
      else UI.play(DS.engine.buildSession(l.id));
    });
    return pop;
  }

  /* mascottes bewegen alleen als ze in beeld zijn */
  var watcher = null;
  function watchBuddies(root) {
    if (watcher) watcher.disconnect();
    if (!window.IntersectionObserver) return;
    watcher = new window.IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.target.classList.toggle('live', e.isIntersecting); });
    });
    Array.prototype.forEach.call(root.querySelectorAll('.buddy'), function (b) { watcher.observe(b); });
  }

  /* De rondjes van een hoofdstuk of onderdeel. cur.found houdt bij of de huidige les al getoond is. */
  function drawNodes(trail, group, dir, cur) {
    var s = DS.store.get();
    group.lessons.forEach(function (l, i) {
      var state = DS.engine.lessonState(l.id);
      var p = s.lessons[l.id];
      var current = !cur.found && state === 'open';
      if (current) cur.found = true;
      var row = UI.el('div', 'node-row');
      var x = Math.round(Math.sin(i * Math.PI / 3.2) * 76 * dir);
      row.style.setProperty('--x', x + 'px');
      var inner = UI.icon(state === 'done' ? 'check' : l.mode === 'exam' ? 'zap' : 'star', 34);
      var node = UI.el('button', 'node ' + state + (current ? ' current' : ''), inner);
      node.type = 'button';
      node.setAttribute('aria-label', l.title);
      node.addEventListener('click', function () { openLesson(DS.engine.index().lessons[l.id]); });
      var wrap = UI.el('div', 'node-wrap' + (current ? ' is-current' : ''));
      if (current) wrap.insertAdjacentHTML('beforeend', HALO);
      wrap.appendChild(node);
      if (current) wrap.insertAdjacentHTML('beforeend', TWINKLES);
      if (p && p.done) wrap.insertAdjacentHTML('beforeend', stars(p.stars));
      if (!current) wrap.appendChild(UI.el('span', 'node-label', UI.t(l.title)));
      row.appendChild(wrap);
      if (i === 1) row.appendChild(UI.el('div', 'buddy ' + (dir > 0 ? 'left' : 'right'), UI.mascot(DS.engine.unitDone(group) ? 'juicht' : 'blij', 88)));
      trail.appendChild(row);
      if (current) trail.appendChild(popCard(group, l, i, x));
    });
  }

  /* gekleurde balk boven een hoofdstuk of onderdeel, met knop voor alle uitleg */
  function banner(section, small, title, lessons) {
    section.appendChild(UI.el('header', 'unit-banner',
      '<div><small>' + small + '</small><h2>' + UI.t(title) + '</h2></div>' +
      '<button type="button" class="banner-btn" data-guide aria-label="Uitleg">' + UI.icon('book', 22) + '</button>'));
    section.querySelector('[data-guide]').addEventListener('click', function () {
      var cards = [];
      lessons.forEach(function (l) { cards = cards.concat(l.theory || []); });
      UI.sheet('<h2>' + UI.t(title) + '</h2>' + UI.theoryHtml(cards) + '<button type="button" class="btn blue" data-close>Sluiten</button>', { cls: 'tall' });
    });
  }

  function doneIn(lessons) {
    var s = DS.store.get();
    return lessons.filter(function (l) { return s.lessons[l.id] && s.lessons[l.id].done; }).length;
  }

  /* eerstvolgende toets met een eigen pad; na de toetsdag verdwijnt het vanzelf */
  function upcomingExam() {
    var today = DS.date.today();
    return (DS.deadlines || []).filter(function (d) { return d.path && d.start.slice(0, 10) >= today; })[0] || null;
  }

  var showAll = false; /* keuze tussen tentamenpad en alle lessen, zolang de app open is */

  function pathSwitch(exam) {
    var box = UI.el('div', 'chips path-switch');
    [[false, exam.title], [true, 'Alle lessen']].forEach(function (o) {
      var b = UI.el('button', 'chip' + (showAll === o[0] ? ' on' : ''), UI.esc(o[1]));
      b.type = 'button';
      b.setAttribute('aria-pressed', String(showAll === o[0]));
      b.addEventListener('click', function () { showAll = o[0]; DS.app.render(); window.scrollTo(0, 0); });
      box.appendChild(b);
    });
    return box;
  }

  function renderExamPath(root, exam) {
    var ix = DS.engine.index().lessons;
    var parts = exam.path.map(function (p) {
      return { title: p.title, goals: p.goals, color: p.color, extra: p.extra,
        lessons: p.lessons.map(function (id) { return ix[id] && ix[id].lesson; }).filter(Boolean) };
    }).filter(function (p) { return p.lessons.length; });
    var core = [];
    parts.forEach(function (p) { if (!p.extra) core = core.concat(p.lessons); });
    var todo = core.filter(function (l) { return !doneIn([l]); });
    var done = core.length - todo.length;
    var minutes = todo.reduce(function (sum, l) { return sum + (l.minutes || 12); }, 0);
    var time = minutes >= 60 ? String(Math.round(minutes / 30) / 2).replace('.', ',') + ' uur' : minutes + ' min';
    var days = DS.date.diff(DS.date.today(), exam.start.slice(0, 10));
    var when = days === 0 ? 'vandaag is het tentamen' : days === 1 ? 'morgen is het tentamen' : 'nog ' + days + ' dagen';

    var card = UI.el('section', 'card today',
      '<div class="ring" style="--p:' + Math.round(100 * done / Math.max(1, core.length)) + '"><span>' + done + '/' + core.length + '</span></div>' +
      '<div class="today-text"><b>' + (todo.length ? 'Nog ongeveer ' + time : 'Alle leerstof gehad!') + '</b>' +
      '<span>' + UI.esc(when.charAt(0).toUpperCase() + when.slice(1)) + '</span>' +
      (todo.length ? '<span>Volgende: ' + UI.t(todo[0].title) + '</span>' : '') + '</div>' +
      (todo.length ? '<button type="button" class="btn green small" data-go>Start</button>' : ''));
    var go = card.querySelector('[data-go]');
    if (go) go.addEventListener('click', function () { UI.play(DS.engine.buildSession(todo[0].id)); });
    root.appendChild(card);

    var sheets = UI.el('a', 'btn ghost link-btn', UI.icon('book', 20) + ' Formulebladen openen');
    sheets.href = 'index.html?formules';
    sheets.target = '_blank';
    sheets.rel = 'noopener';
    root.appendChild(sheets);

    var cur = { found: false };
    parts.forEach(function (p, n) {
      var section = UI.el('section', 'unit');
      section.style.setProperty('--unit', p.color || '#1cb0f6');
      banner(section, (p.extra ? 'Extra' : 'Deel ' + (n + 1) + ' · ' + UI.esc(p.goals)) + ' · ' + doneIn(p.lessons) + '/' + p.lessons.length, p.title, p.lessons);
      var trail = UI.el('div', 'trail');
      drawNodes(trail, p, n % 2 ? -1 : 1, p.extra && todo.length ? { found: true } : cur);
      section.appendChild(trail);
      root.appendChild(section);
    });
    watchBuddies(root);
  }

  UI.renderPath = function (root) {
    var units = DS.engine.units(), s = DS.store.get(), plan = DS.app.plan;
    if (!units.length) {
      root.innerHTML = '<div class="empty">' + UI.mascot('denkt', 130) + '<h2>Nog geen lesstof gevonden</h2><p>Controleer of de map <code>content</code> er is en herlaad de pagina.</p></div>';
      return;
    }
    var exam = upcomingExam();
    if (exam) {
      root.appendChild(pathSwitch(exam));
      if (!showAll) { renderExamPath(root, exam); return; }
    }
    var card = todayCard(plan);
    if (card) root.appendChild(card);
    var cur = { found: false };
    var pick = UI.el('button', 'topics-fab', UI.icon('book', 20) + '<span>Onderwerpen</span>');
    pick.type = 'button';
    pick.addEventListener('click', function () { topicPicker(units); });
    root.appendChild(pick);

    units.forEach(function (u, ui) {
      var section = UI.el('section', 'unit');
      section.id = 'unit-' + u.id;
      section.style.setProperty('--unit', u.color || '#1cb0f6');
      banner(section, unitLabel(u, units) + ' · ' + doneIn(u.lessons) + '/' + u.lessons.length, u.title, u.lessons);

      var trail = UI.el('div', 'trail');
      drawNodes(trail, u, ui % 2 ? -1 : 1, cur);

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
        UI.fx.burst(chest, '#ffc800', 24);
        UI.fx.confetti(50);
        UI.toast('+' + CHEST_GEMS + ' edelstenen!');
        DS.app.render();
      });
      trail.appendChild(chest);
      section.appendChild(trail);
      root.appendChild(section);
    });
    watchBuddies(root);
  };
})();
