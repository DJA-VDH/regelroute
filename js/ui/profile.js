/* Profiel: cijfers, instellingen, delen, installeren, back-up. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};
  var UI = DS.ui = DS.ui || {};

  function card(title, html) {
    return UI.el('section', 'card', '<h3>' + title + '</h3>' + (html || ''));
  }

  function toggle(label, value, fn) {
    var l = UI.el('label', 'check-row', '<input type="checkbox"> <span>' + label + '</span>');
    var c = l.querySelector('input');
    c.checked = value;
    c.addEventListener('change', function () { fn(c.checked); });
    return l;
  }

  function button(label, cls, fn) {
    var b = UI.el('button', 'btn small ' + cls, label);
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  }

  function copy(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { UI.toast('Kopiëren lukte niet; selecteer de tekst zelf.'); });
    } else UI.toast('Selecteer de tekst en kopieer hem zelf.');
  }

  function statusText(st) {
    if (st.state === 'busy') return 'Bezig met synchroniseren…';
    if (st.state === 'offline') return 'Geen verbinding. Het wordt later automatisch gedaan.';
    if (st.state === 'error') return 'Synchroniseren mislukte: ' + st.error;
    if (st.state === 'out') return st.error;
    if (st.at) return 'Gesynchroniseerd om ' + DS.date.pad(st.at.getHours()) + ':' + DS.date.pad(st.at.getMinutes()) + '.';
    return 'Wacht op de eerste synchronisatie.';
  }

  /* Account en synchronisatie tussen apparaten; verborgen zolang de cloud niet is ingesteld. */
  function accountCard() {
    var Y = DS.sync;
    var box = card('Account');
    var msg = UI.el('p', 'sub');
    msg.setAttribute('role', 'status');
    function say(t) { msg.textContent = t || ''; }

    if (Y.user()) {
      box.appendChild(UI.el('p', null, 'Ingelogd als <b>' + UI.esc(Y.user()) + '</b>. Je voortgang wordt automatisch gesynchroniseerd.'));
      var st = UI.el('p', 'sub', UI.esc(statusText(Y.status())));
      box.appendChild(st);
      Y.onChange(function (i) { if (!st.isConnected) return false; st.textContent = statusText(i); return true; });
      box.appendChild(button('Nu synchroniseren', 'blue', function () { Y.now(); }));
      box.appendChild(button('Uitloggen', 'ghost', function () { Y.signOut().then(function () { DS.app.render(true); }); }));
      box.appendChild(button('Account verwijderen', 'red', function () {
        var m = UI.sheet('<h3>Account verwijderen?</h3><p>Je account en je opgeslagen voortgang online worden gewist. De voortgang op dit apparaat blijft staan. Dit kun je niet terugdraaien.</p>' +
          '<button type="button" class="btn red" data-yes>Ja, verwijder</button><button type="button" class="btn ghost" data-close>Annuleren</button>');
        m.el.querySelector('[data-yes]').addEventListener('click', function () {
          Y.deleteAccount().then(function () { m.close(); DS.app.render(true); UI.toast('Account verwijderd'); },
            function (e) { m.close(); UI.toast(e.message); });
        });
      }));
      return box;
    }

    box.appendChild(UI.el('p', 'sub', 'Log in om je voortgang tussen je telefoon en computer te delen. Je hebt geen e-mailadres nodig. Zonder account werkt alles zoals eerst.'));
    var form = UI.el('form', 'account-form');
    form.innerHTML =
      '<label class="field"><span>Gebruikersnaam</span><input name="u" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="24"></label>' +
      '<label class="field"><span>Wachtwoord</span><input name="p" type="password" autocomplete="current-password" maxlength="72"></label>';
    var busy = false;
    function go(fn, pwAuto) {
      if (busy) return;
      var u = form.elements.u.value, p = form.elements.p.value;
      busy = true;
      say('Even geduld…');
      form.elements.p.setAttribute('autocomplete', pwAuto);
      fn.call(Y, u, p).then(function () { busy = false; DS.app.render(true); UI.toast('Ingelogd'); },
        function (e) { busy = false; say(e.message); });
    }
    var login = button('Inloggen', 'blue', function () { go(Y.signIn, 'current-password'); });
    login.type = 'submit';
    form.addEventListener('submit', function (ev) { ev.preventDefault(); go(Y.signIn, 'current-password'); });
    var make = button('Account maken', 'ghost', function () { go(Y.signUp, 'new-password'); });
    form.appendChild(login);
    form.appendChild(make);
    box.appendChild(form);
    box.appendChild(msg);
    box.appendChild(UI.el('p', 'sub', 'Wachtwoord vergeten? Dan kan de beheerder een nieuw wachtwoord instellen. Kies een wachtwoord dat je nergens anders gebruikt.'));
    return box;
  }

  UI.renderProfile = function (root) {
    var state = DS.store.get(), s = state.settings;
    var ids = Object.keys(DS.engine.index().lessons);
    var done = ids.filter(function (id) { return state.lessons[id] && state.lessons[id].done; }).length;
    root.appendChild(UI.el('h1', 'page-title', 'Profiel'));
    root.appendChild(UI.el('div', 'stat-row',
      '<div class="stat xp"><span>Totaal XP</span><b>' + state.xp + '</b></div>' +
      '<div class="stat acc"><span>Lessen</span><b>' + done + '/' + ids.length + '</b></div>' +
      '<div class="stat time"><span>Reeks</span><b>' + DS.store.streakNow() + ' d</b></div>'));

    if (DS.sync && DS.sync.enabled()) root.appendChild(accountCard());

    var plan = card('Planning');
    UI.planFields(plan, function () { state.planSnapshot = null; DS.store.save(); DS.app.refreshPlan(); });
    var ref = UI.el('label', 'field', '<span>Datum laatste coachingsessie (voor de reflectie)</span><input type="date">');
    var inp = ref.querySelector('input');
    inp.value = s.reflectionDate || '';
    inp.addEventListener('change', function () { s.reflectionDate = inp.value || null; DS.store.save(); DS.app.refreshPlan(); });
    plan.appendChild(ref);
    if (s.deferLow) plan.appendChild(toggle('Minder belangrijke lessen na het tentamen', true, function (v) { s.deferLow = v; DS.store.save(); DS.app.refreshPlan(); }));
    root.appendChild(plan);

    var pref = card('Voorkeuren');
    pref.appendChild(toggle('Geluid', s.sound, function (v) { s.sound = v; DS.store.save(); }));
    root.appendChild(pref);

    var own = DS.personal.current(), box = DS.personal.box();
    var account = DS.sync && DS.sync.enabled();
    var where = !account || !DS.sync.user()
      ? 'Hij staat alleen op dit apparaat.' + (account ? ' Log in om hem op al je apparaten te hebben.' : '')
      : own && !DS.sync.lessonFits(box.text)
        ? 'Dit bestand is te groot voor je account, dus het blijft op dit apparaat.'
        : 'Hij hoort bij je account: je ziet hem op elk apparaat waar je inlogt, en anderen zien hem niet.';
    var mine = card('Eigen les', '<p class="sub">Een privéles uit een bestand. ' + where + '</p>' +
      (own ? '<p>Geladen: <b>' + UI.esc(own.title) + '</b></p>' : ''));
    var file = UI.el('input');
    file.type = 'file';
    file.accept = '.json,application/json';
    file.hidden = true;
    file.addEventListener('change', function () {
      if (!file.files[0]) return;
      var reader = new FileReader();
      reader.onload = function () {
        if (DS.personal.save(String(reader.result))) window.location.reload();
        else UI.toast('Dit is geen geldig lesbestand.');
        file.value = '';
      };
      reader.readAsText(file.files[0]);
    });
    mine.appendChild(file);
    mine.appendChild(button(own ? 'Ander bestand laden' : 'Laad lesbestand', 'blue', function () { file.click(); }));
    if (own) mine.appendChild(button('Verwijder', 'ghost', function () { DS.personal.remove(); window.location.reload(); }));
    root.appendChild(mine);

    var url = window.location.origin + window.location.pathname;
    var local = /^(localhost|127\.|\[::1\])/.test(window.location.hostname) || window.location.protocol === 'file:';
    var share = card('Delen met vrienden', local
      ? '<p>De app draait nu alleen op deze computer. Zet hem eerst online (bijvoorbeeld GitHub Pages), dan kun je de link delen.</p>'
      : '<p class="link">' + UI.esc(url) + '</p><p class="sub">Iedereen houdt zijn eigen voortgang bij.</p>');
    if (!local) share.appendChild(button('Deel de link', 'blue', function () {
      if (navigator.share) navigator.share({ title: 'RegelRoute', text: 'Oefen Drive systems met mij', url: url }).catch(function () { });
      else copy(url, function () { UI.toast('Link gekopieerd'); });
    }));
    root.appendChild(share);

    root.appendChild(card('Op je telefoon zetten',
      '<p><b>iPhone:</b> open de link in Safari → deelknop → “Zet op beginscherm”.</p>' +
      '<p><b>Android:</b> open de link in Chrome → menu ⋮ → “App installeren” of “Toevoegen aan startscherm”.</p>'));

    var backup = card('Voortgang meenemen', '<p class="sub">Maak een code op je ene apparaat en plak hem op het andere.</p>');
    var area = UI.el('textarea', 'code-area');
    area.rows = 3;
    area.placeholder = 'Plak hier je code';
    area.setAttribute('aria-label', 'Voortgangscode');
    backup.appendChild(area);
    backup.appendChild(button('Maak en kopieer code', 'blue', function () {
      area.value = DS.store.exportCode();
      area.select();
      copy(area.value, function () { UI.toast('Code gekopieerd'); });
    }));
    backup.appendChild(button('Importeer code', 'ghost', function () {
      if (DS.store.importCode(area.value)) { UI.toast('Voortgang geladen'); DS.app.render(); }
      else UI.toast('Dat is geen geldige code.');
    }));
    root.appendChild(backup);

    var danger = card('Opnieuw beginnen');
    danger.appendChild(button('Wis mijn voortgang', 'red', function () {
      var m = UI.sheet('<h3>Alles wissen?</h3><p>XP, sterren en planning gaan weg' + (DS.sync && DS.sync.user() ? ', ook in je account en op je andere apparaten' : ' op dit apparaat') + '. Dit kun je niet terugdraaien.</p>' +
        '<button type="button" class="btn red" data-yes>Ja, wissen</button><button type="button" class="btn ghost" data-close>Annuleren</button>');
      m.el.querySelector('[data-yes]').addEventListener('click', function () {
        m.close();
        DS.store.reset();
        DS.app.render();
        UI.onboard();
      });
    }));
    root.appendChild(danger);
  };
})();
