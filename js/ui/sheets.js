/* Naslag: formulebladen en alle uitleg per hoofdstuk. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};
  var UI = DS.ui = DS.ui || {};

  function sheetCard(sh) {
    return UI.el('details', 'card ref', '<summary>' + UI.t(sh.title) + '</summary><div class="ref-body">' + UI.t(sh.html) + '</div>');
  }

  /* Losse pagina met alleen de formulebladen, voor in een eigen tabblad (index.html?formules). */
  UI.renderFormulaPage = function (root) {
    document.title = 'Formulebladen · RegelRoute';
    root.appendChild(UI.el('h1', 'page-title', 'Formulebladen'));
    var back = UI.el('a', 'btn ghost link-btn', 'Naar de app');
    back.href = 'index.html';
    root.appendChild(back);
    (DS.sheets || []).forEach(function (sh, i) {
      var d = sheetCard(sh);
      d.open = i === 0;
      root.appendChild(d);
    });
  };

  UI.renderSheets = function (root) {
    root.appendChild(UI.el('h1', 'page-title', 'Naslag'));
    var sheets = DS.sheets ? Object.keys(DS.sheets).map(function (k) { return DS.sheets[k]; }) : [];
    sheets.forEach(function (sh) { root.appendChild(sheetCard(sh)); });
    var units = DS.engine.units();
    if (units.length) root.appendChild(UI.el('h2', 'section-title', 'Uitleg per hoofdstuk'));
    units.forEach(function (u) {
      var d = UI.el('details', 'card ref', '<summary><span class="dot" style="background:' + UI.esc(u.color) + '"></span>' + UI.t(u.title) + '</summary><div class="ref-body"></div>');
      d.addEventListener('toggle', function () {
        var body = d.querySelector('.ref-body');
        if (!d.open || body.innerHTML) return;
        var cards = [];
        u.lessons.forEach(function (l) { cards = cards.concat(l.theory || []); });
        body.innerHTML = UI.theoryHtml(cards);
      });
      root.appendChild(d);
    });
    if (!sheets.length && !units.length) root.appendChild(UI.el('p', 'sub', 'Nog geen naslag beschikbaar.'));
  };
})();
