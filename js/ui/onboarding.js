/* Eerste keer openen: groep, minuten per dag en studiedagen. Ook de instelvelden. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};
  var UI = DS.ui = DS.ui || {};
  var WEEK = [[1, 'ma'], [2, 'di'], [3, 'wo'], [4, 'do'], [5, 'vr'], [6, 'za'], [0, 'zo']];

  /* Velden voor groep, tijd en dagen; roept onChange na elke wijziging */
  UI.planFields = function (container, onChange) {
    var s = DS.store.get().settings;
    var g = UI.el('label', 'field', '<span>Projectgroep (nummer)</span><select></select>');
    var gs = g.querySelector('select'), i;
    gs.appendChild(new Option('Weet ik niet', ''));
    for (i = 1; i <= 26; i++) gs.appendChild(new Option('Groep ' + i, String(i)));
    gs.value = s.group ? String(s.group) : '';
    var lang = UI.el('label', 'field', '<span>Klas</span><select><option value="nl">Nederlandstalig</option><option value="en">Engelstalig</option></select>');
    var ls = lang.querySelector('select');
    ls.value = s.lang;
    gs.addEventListener('change', function () {
      s.group = gs.value ? +gs.value : null;
      if (s.group) s.lang = s.group >= 13 && s.group <= 24 ? 'en' : 'nl';
      ls.value = s.lang;
      onChange();
    });
    ls.addEventListener('change', function () { s.lang = ls.value; onChange(); });

    var m = UI.el('label', 'field', '<span>Minuten per studiedag</span><select></select>');
    var ms = m.querySelector('select');
    [20, 30, 45, 60, 75, 90, 120].concat([s.minutesPerDay]).filter(function (v, n, a) { return a.indexOf(v) === n; })
      .sort(function (a, b) { return a - b; }).forEach(function (v) { ms.appendChild(new Option(v + ' minuten', String(v))); });
    ms.value = String(s.minutesPerDay);
    ms.addEventListener('change', function () {
      s.minutesPerDay = +ms.value;
      s.maxMinutes = Math.max(s.maxMinutes, s.minutesPerDay);
      s.deferLow = false;
      onChange();
    });

    var days = UI.el('div', 'field', '<span>Studiedagen</span><div class="chips"></div>');
    var chips = days.querySelector('.chips');
    WEEK.forEach(function (d) {
      var b = UI.el('button', 'chip' + (s.studyDays.indexOf(d[0]) >= 0 ? ' on' : ''), d[1]);
      b.type = 'button';
      b.addEventListener('click', function () {
        var at = s.studyDays.indexOf(d[0]);
        if (at >= 0) {
          if (s.studyDays.length === 1) return;
          s.studyDays.splice(at, 1);
        } else s.studyDays.push(d[0]);
        b.classList.toggle('on', at < 0);
        onChange();
      });
      chips.appendChild(b);
    });
    [g, lang, m, days].forEach(function (x) { container.appendChild(x); });
  };

  UI.onboard = function () {
    var root = UI.el('div', 'player onboarding',
      '<main class="player-body"><div class="done-screen">' + UI.mascot('blij', 140) +
      '<h2>Hoi, ik ben Pidi!</h2><p>Ik loods je door Drive systems: een leerpad, oefeningen en een planning die meeschuift. Vertel me even dit:</p></div><div class="fields"></div></main>' +
      '<footer class="player-foot"><button type="button" class="btn green">Aan de slag</button></footer>');
    document.body.appendChild(root);
    UI.planFields(root.querySelector('.fields'), function () { DS.store.save(); });
    if (DS.sync && DS.sync.enabled() && !DS.sync.user()) {
      /* Nieuw apparaat met bestaand account: eerst inloggen, dan komen je instellingen en voortgang vanzelf mee. */
      var has = UI.el('button', 'btn ghost', 'Ik heb al een account');
      has.type = 'button';
      has.addEventListener('click', function () {
        root.parentNode.removeChild(root);
        DS.app.go('profile');
      });
      root.querySelector('.player-foot').insertBefore(has, root.querySelector('.player-foot button'));
    }
    root.querySelector('.player-foot .btn.green').addEventListener('click', function () {
      DS.store.get().settings.onboarded = true;
      DS.store.get().planSnapshot = null;
      DS.store.save();
      root.parentNode.removeChild(root);
      DS.app.render();
    });
  };
})();
