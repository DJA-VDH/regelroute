/* Oefenen: herhaling, zwakke punten, eindeloze mix en proeftentamen. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};
  var UI = DS.ui = DS.ui || {};

  function bigCard(title, text, label, cls, disabled, fn) {
    var c = UI.el('section', 'card action', '<div><h3>' + title + '</h3><p>' + text + '</p></div>');
    var b = UI.el('button', 'btn small ' + cls, label);
    b.type = 'button';
    b.disabled = disabled;
    b.addEventListener('click', fn);
    c.appendChild(b);
    return c;
  }

  UI.renderReview = function (root) {
    var due = DS.engine.dueKeys().length, weak = DS.engine.weakKeys().length;
    var units = DS.engine.units();
    root.appendChild(UI.el('h1', 'page-title', 'Oefenen'));
    root.appendChild(bigCard('Herhaling', due ? due + (due === 1 ? ' onderdeel staat' : ' onderdelen staan') + ' klaar om te herhalen.' : 'Niets te herhalen. Wat je fout doet komt hier terug.',
      'Start', 'blue', !due, function () { UI.play(DS.engine.reviewSession('due')); }));
    root.appendChild(bigCard('Zwakke punten', weak ? weak + (weak === 1 ? ' soort opgave gaat' : ' soorten opgaven gaan') + ' nog niet vaak genoeg goed.' : 'Nog geen zwakke punten gevonden.',
      'Start', 'red', !weak, function () { UI.play(DS.engine.reviewSession('weak')); }));

    var exams = [];
    units.forEach(function (u) { u.lessons.forEach(function (l) { if (l.mode === 'exam') exams.push(l); }); });
    exams.forEach(function (l) {
      var p = DS.store.get().lessons[l.id];
      root.appendChild(bigCard(UI.t(l.title), (l.size || 12) + ' gemengde opgaven met timer.' + (p ? ' Beste score: ' + p.best + '%.' : ''),
        'Start', 'green', false, function () { UI.play(DS.engine.buildSession(l.id)); }));
    });

    if (units.length) {
      root.appendChild(UI.el('h2', 'section-title', 'Onbeperkt oefenen per hoofdstuk'));
      root.appendChild(UI.el('p', 'sub', 'Elke ronde nieuwe getallen.'));
      var grid = UI.el('div', 'mix-grid');
      units.forEach(function (u) {
        var b = UI.el('button', 'mix', '<span class="mix-icon">' + UI.esc(u.icon || '•') + '</span><span>' + UI.t(u.title) + '</span>');
        b.type = 'button';
        b.style.setProperty('--unit', u.color || '#1cb0f6');
        b.addEventListener('click', function () { UI.play(DS.engine.unitSession(u.id, 'mix', 10)); });
        grid.appendChild(b);
      });
      root.appendChild(grid);
    }
  };
})();
