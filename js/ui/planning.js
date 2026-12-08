/* Planningstab: countdown, dagplanning, weekoverzicht, deadlines en agenda-export. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};
  var UI = DS.ui = DS.ui || {};
  var view = { week: 0, day: null, past: false };
  var KIND = { exam: 'Tentamen', deliverable: 'Inleveren', presentation: 'Presentatie', practical: 'Practicum', lecture: 'College', resit: 'Herkansing', personal: 'Persoonlijk' };

  function countdown(ev, now) {
    var start = DS.date.parse(ev.start);
    var ms = start - now;
    if (ms <= 0) return 'nu bezig';
    var days = Math.floor(ms / 86400000), hours = Math.floor(ms % 86400000 / 3600000);
    if (ev.start.length <= 10) {
      var n = DS.date.diff(DS.date.today(), ev.start);
      return n === 0 ? 'vandaag' : n === 1 ? 'morgen' : 'over ' + n + ' dagen';
    }
    return 'nog ' + days + ' d ' + hours + ' u';
  }

  function when(ev) {
    if (!ev.start) return 'datum nog invullen';
    var out = DS.date.label(ev.start, true);
    if (ev.end) {
      out += ev.end.slice(0, 10) === ev.start.slice(0, 10) ? '–' + ev.end.slice(11, 16) : ' t/m ' + DS.date.label(ev.end, true);
    }
    return out;
  }

  function lessonRow(item) {
    var ref = DS.engine.index().lessons[item.id];
    if (!ref) return null;
    var done = item.done || (DS.store.get().lessons[item.id] || {}).done;
    var row = UI.el('button', 'plan-lesson' + (done ? ' done' : ''),
      '<span class="dot" style="background:' + UI.esc(ref.unit.color) + '"></span><span class="grow">' + UI.t(ref.lesson.title) +
      '<small>' + UI.t(ref.unit.title) + '</small></span><span class="min">' + (done ? UI.icon('check', 18) : item.minutes + ' min') + '</span>');
    row.type = 'button';
    row.addEventListener('click', function () { UI.play(DS.engine.buildSession(item.id)); });
    return row;
  }

  function dayDetail(day) {
    var s = DS.store.get().settings;
    var box = UI.el('section', 'card day-detail');
    var isToday = day.date === DS.date.today();
    box.appendChild(UI.el('h3', null, (isToday ? 'Vandaag · ' : '') + DS.date.label(day.date)));
    var tags = '';
    if (day.busy) tags += '<span class="tag orange">' + UI.esc(day.busy) + '</span>';
    if (day.isReview) tags += '<span class="tag purple">Herhaaldag</span>';
    if (!day.study) tags += '<span class="tag">Vrij</span>';
    if (tags) box.appendChild(UI.el('div', 'tags', tags));
    day.lessons.forEach(function (it) { var r = lessonRow(it); if (r) box.appendChild(r); });
    if (day.review > 0 && day.study) {
      var due = DS.engine.dueKeys().length;
      var rev = UI.el('button', 'plan-lesson review', '<span class="dot"></span><span class="grow">Herhaling<small>' +
        (isToday ? due + (due === 1 ? ' onderdeel' : ' onderdelen') + ' klaar' : 'wat je eerder maakte') + '</small></span><span class="min">' + day.review + ' min</span>');
      rev.type = 'button';
      rev.disabled = !(isToday && due);
      rev.addEventListener('click', function () { UI.play(DS.engine.reviewSession('due')); });
      box.appendChild(rev);
    }
    if (!day.lessons.length && !(day.review && day.study)) box.appendChild(UI.el('p', 'sub', 'Niets gepland.'));
    var blocked = s.blocked.indexOf(day.date) >= 0;
    var b = UI.el('button', 'btn ghost small', blocked ? 'Toch studeren op deze dag' : 'Deze dag vrij houden');
    b.type = 'button';
    b.addEventListener('click', function () {
      if (blocked) s.blocked.splice(s.blocked.indexOf(day.date), 1); else s.blocked.push(day.date);
      DS.store.save();
      DS.app.render();
    });
    if (blocked || day.study) box.appendChild(b);
    return box;
  }

  function weekStrip(root, plan) {
    var today = DS.date.today();
    var monday = DS.date.add(today, -((DS.date.dow(today) + 6) % 7) + view.week * 7);
    var byDate = {};
    plan.days.forEach(function (d) { byDate[d.date] = d; });
    var selected = view.day && byDate[view.day] ? view.day : (view.week === 0 ? today : (byDate[monday] ? monday : today));
    var nav = UI.el('div', 'week-nav',
      '<button type="button" class="icon-btn" data-prev aria-label="Vorige week">‹</button><b>Week van ' + DS.date.label(monday) +
      '</b><button type="button" class="icon-btn" data-next aria-label="Volgende week">›</button>');
    nav.querySelector('[data-prev]').disabled = view.week <= 0;
    nav.querySelector('[data-prev]').addEventListener('click', function () { view.week--; view.day = null; DS.app.render(true); });
    nav.querySelector('[data-next]').disabled = !byDate[DS.date.add(monday, 7)];
    nav.querySelector('[data-next]').addEventListener('click', function () { view.week++; view.day = null; DS.app.render(true); });
    root.appendChild(nav);
    var strip = UI.el('div', 'week');
    var deadlineDays = {};
    DS.plan.events(DS.deadlines, DS.store.get().settings).forEach(function (e) {
      if (e.start && e.kind !== 'lecture' && !e.resit && !(e.end && e.end.slice(0, 10) !== e.start.slice(0, 10))) deadlineDays[e.start.slice(0, 10)] = true;
    });
    var i;
    for (i = 0; i < 7; i++) {
      (function (date) {
        var d = byDate[date];
        var mins = d ? d.lessons.reduce(function (sum, l) { return sum + l.minutes; }, 0) : 0;
        var b = UI.el('button', 'day' + (date === selected ? ' selected' : '') + (date === today ? ' is-today' : '') + (deadlineDays[date] ? ' deadline' : ''),
          '<small>' + DS.date.DAYS[DS.date.dow(date)] + '</small><b>' + (+date.slice(8)) + '</b><small>' + (d ? (mins ? mins + '′' : '–') : '') + '</small>');
        b.type = 'button';
        b.disabled = !d;
        b.addEventListener('click', function () { view.day = date; DS.app.render(true); });
        strip.appendChild(b);
      })(DS.date.add(monday, i));
    }
    root.appendChild(strip);
    if (byDate[selected]) root.appendChild(dayDetail(byDate[selected]));
  }

  UI.planBanners = function (root, plan) {
    var state = DS.store.get(), s = state.settings;
    if (state.behind && state.behind.date === DS.date.today()) {
      root.appendChild(UI.el('div', 'banner orange', 'Je loopt ' + state.behind.count + (state.behind.count === 1 ? ' les' : ' lessen') +
        ' achter. De planning is bijgewerkt (' + s.minutesPerDay + ' min per dag).'));
    }
    plan.warnings.forEach(function (w, i) {
      if (i > 0) return;
      var fits = w.needed <= s.maxMinutes;
      var box = UI.el('div', 'banner red', '<b>Te krap voor ' + UI.esc(w.label) + '.</b> Je hebt ongeveer ' + (w.needed > 300 ? 'veel meer' : w.needed) + ' min per dag nodig.');
      var row = UI.el('div', 'banner-actions');
      if (fits) {
        var up = UI.el('button', 'btn small blue', 'Verhoog naar ' + w.needed + ' min');
        up.type = 'button';
        up.addEventListener('click', function () { s.minutesPerDay = w.needed; DS.store.save(); DS.app.render(); });
        row.appendChild(up);
      }
      if (!s.deferLow && !w.prep) {
        var df = UI.el('button', 'btn small ghost', 'Minder belangrijke lessen later');
        df.type = 'button';
        df.addEventListener('click', function () { s.deferLow = true; DS.store.save(); DS.app.render(); });
        row.appendChild(df);
      }
      box.appendChild(row);
      root.appendChild(box);
    });
  };

  function deadlineCard(ev, now) {
    var state = DS.store.get();
    var past = ev.start && DS.plan.endOf(ev) < now;
    var list = ev.checklist || [];
    var done = list.filter(function (c) { return state.checklist[c.id]; }).length;
    var d = UI.el('details', 'card deadline-card ' + ev.kind + (past ? ' past' : ''),
      '<summary><span class="grow"><b>' + UI.esc(ev.title) + '</b><small>' + when(ev) +
      (ev.groupUnknown ? ' · tijd hangt van je groep af' : '') + '</small></span>' +
      (list.length ? '<span class="tag' + (done === list.length ? ' green' : '') + '">' + done + '/' + list.length + '</span>' : '<span class="tag">' + (KIND[ev.kind] || '') + '</span>') +
      '</summary>' + (ev.note ? '<p>' + UI.esc(ev.note) + '</p>' : ''));
    list.forEach(function (c) {
      var lab = UI.el('label', 'check-row', '<input type="checkbox"> <span>' + UI.esc(c.text) + '</span>');
      var cb = lab.querySelector('input');
      cb.checked = !!state.checklist[c.id];
      cb.addEventListener('change', function () {
        state.checklist[c.id] = cb.checked;
        DS.store.save();
        var n = list.filter(function (x) { return state.checklist[x.id]; }).length;
        var tag = d.querySelector('summary .tag');
        tag.textContent = n + '/' + list.length;
        tag.classList.toggle('green', n === list.length);
      });
      d.appendChild(lab);
    });
    return d;
  }

  UI.renderPlanning = function (root) {
    var state = DS.store.get(), s = state.settings, plan = DS.app.plan, now = DS.date.now();
    root.appendChild(UI.el('h1', 'page-title', 'Planning'));
    UI.planBanners(root, plan);

    var cards = UI.el('div', 'countdowns');
    DS.plan.upcoming(DS.deadlines, s, now, 3).forEach(function (ev) {
      var days = (DS.date.parse(ev.start) - now) / 86400000;
      cards.appendChild(UI.el('div', 'countdown ' + (days < 3 ? 'red' : days < 7 ? 'orange' : 'blue'),
        '<b>' + countdown(ev, now) + '</b><span>' + UI.esc(ev.title) + '</span><small>' + when(ev) + '</small>'));
    });
    root.appendChild(cards);

    if (!s.group) {
      var g = UI.el('div', 'banner blue', 'Vul je groepsnummer in bij Profiel voor je eigen tijdsloten.');
      g.addEventListener('click', function () { DS.app.go('profile'); });
      root.appendChild(g);
    }

    if (plan.remaining) {
      root.appendChild(UI.el('p', 'sub', 'Nog ' + plan.remaining + ' lessen (± ' + Math.round(plan.remainingMinutes / 60) + ' uur) bij ' + s.minutesPerDay + ' min per studiedag.'));
    }
    root.appendChild(UI.el('h2', 'section-title', 'Wat doe je wanneer'));
    weekStrip(root, plan);

    root.appendChild(UI.el('h2', 'section-title', 'Alle deadlines'));
    var tools = UI.el('div', 'tools',
      '<label class="check-row"><input type="checkbox" data-resits> <span>Toon herkansingen</span></label>' +
      '<label class="check-row"><input type="checkbox" data-past> <span>Toon verlopen</span></label>' +
      '<button type="button" class="btn small blue" data-ics>Zet in agenda</button>');
    var resits = tools.querySelector('[data-resits]'), past = tools.querySelector('[data-past]');
    resits.checked = !!s.showResits;
    past.checked = view.past;
    resits.addEventListener('change', function () { s.showResits = resits.checked; DS.store.save(); DS.app.render(true); });
    past.addEventListener('change', function () { view.past = past.checked; DS.app.render(true); });
    tools.querySelector('[data-ics]').addEventListener('click', function () {
      var blob = new Blob([DS.plan.ics(DS.deadlines, s)], { type: 'text/calendar;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'drive-systems-deadlines.ics';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
    });
    root.appendChild(tools);

    DS.plan.events(DS.deadlines, s).forEach(function (ev) {
      if (ev.resit && !s.showResits) return;
      if (!view.past && ev.start && DS.plan.endOf(ev) < now) return;
      root.appendChild(deadlineCard(ev, now));
    });

    if (DS.date.today() > DS.plan.EXAM && s.examPassed === null) {
      var q = UI.el('section', 'card', '<h3>Tentamen gehaald?</h3>');
      [['Ja', true, 'green'], ['Nee, plan de herkansing', false, 'red']].forEach(function (o) {
        var b = UI.el('button', 'btn small ' + o[2], o[0]);
        b.type = 'button';
        b.addEventListener('click', function () { s.examPassed = o[1]; DS.store.save(); DS.app.render(); });
        q.appendChild(b);
      });
      root.insertBefore(q, root.children[1]);
    }
  };
})();
