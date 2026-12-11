/* Start van de app: bovenbalk, tabbladen en planning verversen. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};
  var UI = DS.ui;
  var TABS = [['path', 'Leerpad'], ['practice', 'Oefenen'], ['planning', 'Planning'], ['sheets', 'Naslag'], ['profile', 'Profiel']];
  var tab = 'path';
  var scroll = {};
  var shown = null; /* laatst getoonde tellers, om veranderingen te laten opspringen */

  function icon(name) { return name === 'path' ? 'path' : name; }

  var app = DS.app = {
    plan: null,

    refreshPlan: function () {
      app.plan = DS.plan.refresh(DS.store.get(), DS.engine.units(), DS.deadlines, DS.date.today());
      DS.store.save();
    },

    top: function () {
      var s = DS.store.get(), xp = DS.store.dailyXP(), goal = s.settings.dailyGoal;
      var now = { streak: DS.store.streakNow(), gems: s.gems, xp: xp }, before = shown || now;
      shown = now;
      function bump(key) { return now[key] > before[key] ? ' bump' : ''; }
      document.getElementById('top').innerHTML =
        '<span class="pill streak' + (now.streak ? ' lit' : '') + bump('streak') + '" title="Reeks">' + UI.icon('flame', 24) + '<b>' + now.streak + '</b></span>' +
        '<span class="pill gems' + bump('gems') + '" title="Edelstenen">' + UI.icon('gem', 24) + '<b>' + s.gems + '</b></span>' +
        '<span class="pill xp' + bump('xp') + '" title="Dagdoel">' + UI.icon('bolt', 24) + '<b>' + xp + '/' + goal + '</b></span>' +
        '<span class="goal-bar"><span style="width:' + Math.min(100, Math.round(100 * xp / goal)) + '%"></span></span>';
    },

    go: function (name) {
      scroll[tab] = window.scrollY;
      tab = name;
      app.render();
      document.getElementById('view').classList.add('enter');
      window.scrollTo(0, scroll[name] || 0);
    },

    /* keep = true: zelfde scrollpositie behouden */
    render: function (keep) {
      var y = window.scrollY;
      app.refreshPlan();
      app.top();
      var main = document.getElementById('view');
      main.innerHTML = '';
      main.className = 'view-' + tab;
      var fn = { path: UI.renderPath, practice: UI.renderReview, planning: UI.renderPlanning, sheets: UI.renderSheets, profile: UI.renderProfile }[tab];
      try {
        fn(main);
      } catch (e) {
        window.console.error(e);
        main.innerHTML = '<div class="empty">' + UI.mascot('verdrietig', 120) + '<p>Dit scherm kon niet laden: ' + UI.esc(e.message) + '</p></div>';
      }
      Array.prototype.forEach.call(document.querySelectorAll('#tabs button'), function (b) {
        b.classList.toggle('active', b.getAttribute('data-tab') === tab);
      });
      window.scrollTo(0, y);
    }
  };

  function start() {
    /* alleen de formulebladen tonen; niets opslaan of synchroniseren, de app staat al in een ander tabblad */
    if (/[?&]formules\b/.test(window.location.search)) {
      document.getElementById('top').hidden = true;
      document.getElementById('tabs').hidden = true;
      var page = document.getElementById('view');
      page.className = 'view-sheets formula-page';
      UI.renderFormulaPage(page);
      return;
    }
    if (/[?&]reset=1/.test(window.location.search)) {
      DS.store.reset();
      window.history.replaceState(null, '', window.location.pathname);
    }
    var nav = document.getElementById('tabs');
    TABS.forEach(function (t) {
      var b = UI.el('button', null, UI.icon(icon(t[0]), 30) + '<span>' + t[1] + '</span>');
      b.type = 'button';
      b.setAttribute('data-tab', t[0]);
      b.addEventListener('click', function () { app.go(t[0]); });
      nav.appendChild(b);
    });
    DS.engine.resetIndex();
    app.render();
    if (DS.sync) DS.sync.init();
    if (!DS.store.get().settings.onboarded) UI.onboard();

    /* nieuwe dag terwijl de app open stond */
    var day = DS.date.today();
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && DS.date.today() !== day && !document.body.classList.contains('playing')) {
        day = DS.date.today();
        app.render();
      }
    });

    var host = window.location.hostname;
    var local = host === 'localhost' || host === '127.0.0.1' || host === '[::1]';
    if ('serviceWorker' in navigator && (!local || /[?&]sw=1/.test(window.location.search))) {
      navigator.serviceWorker.register('sw.js').catch(function (e) { window.console.warn('Offline modus niet beschikbaar', e); });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
