/* Content registry. DS.units and DS.sheets are arrays; units are kept sorted by `order`. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};

  DS.units = [];
  DS.sheets = [];
  DS.registryErrors = [];

  function has(list, id) { return list.some(function (x) { return x.id === id; }); }

  DS.registerUnit = function (unit) {
    if (!unit || !unit.id || !Array.isArray(unit.lessons)) {
      DS.registryErrors.push('registerUnit: a unit needs an id and a lessons array');
      return;
    }
    if (has(DS.units, unit.id)) {
      DS.registryErrors.push('registerUnit: duplicate unit ' + unit.id);
      return;
    }
    unit.independent = !!unit.independent;
    unit.lessons.forEach(function (l) {
      l.mode = l.mode || 'normal';
      l.size = l.size || 10;
      l.theory = l.theory || [];
      l.questions = l.questions || [];
      l.generators = l.generators || [];
    });
    DS.units.push(unit);
    DS.units.sort(function (a, b) { return a.order - b.order; });
  };

  DS.registerSheet = function (sheet) {
    if (!sheet || !sheet.id || has(DS.sheets, sheet.id)) {
      DS.registryErrors.push('registerSheet: missing or duplicate id ' + (sheet && sheet.id));
      return;
    }
    DS.sheets.push(sheet);
  };
})();
