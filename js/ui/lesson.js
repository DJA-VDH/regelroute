/* De lesspeler: uitleg, vragen, feedback, herkansingen en eindscherm. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};
  var UI = DS.ui = DS.ui || {};
  var PRAISE = ['Lekker bezig!', 'Helemaal goed!', 'Top!', 'Precies!', 'Mooi zo!'];

  function theoryHtml(cards) {
    return (cards || []).map(function (c) {
      return '<section class="card theory"><h3>' + UI.t(c.title) + '</h3><div>' + UI.t(c.html) + '</div></section>';
    }).join('');
  }
  UI.theoryHtml = theoryHtml;

  UI.play = function (session) {
    if (!session || !session.items.length) {
      UI.toast('Hier zijn nog geen opgaven voor.');
      return;
    }
    var exam = session.kind === 'exam';
    var silent = exam || session.kind === 'skip'; /* geen herkansingen binnen een toets */
    var queue = session.items.slice();
    var total = queue.length, done = 0, firstCorrect = 0, firstScore = 0;
    var log = [], timer = null, closed = false;
    /* goede antwoorden op een rij: loopt door in de volgende les, tot je een fout maakt (toetsen tellen niet mee) */
    var combo = exam ? 0 : DS.store.get().combo || 0, bestCombo = 0, milestone = false;
    var started = Date.now();

    var root = UI.el('div', 'player');
    root.innerHTML =
      '<header class="player-head">' +
      '<button type="button" class="icon-btn" data-act="quit" aria-label="Stoppen">' + UI.icon('close', 22) + '</button>' +
      '<div class="progress"><div class="progress-fill"></div></div><span class="combo-label" aria-live="polite"></span>' +
      (exam ? '<span class="timer"></span>' : '') +
      (session.lesson && session.lesson.theory && !exam ? '<button type="button" class="icon-btn" data-act="theory" aria-label="Uitleg">' + UI.icon('book', 22) + '</button>' : '') +
      '</header><div class="player-stage"><main class="player-body"></main><div class="aura" aria-hidden="true"></div></div>' +
      '<footer class="player-foot"></footer>';
    document.body.appendChild(root);
    document.body.classList.add('playing');

    var body = root.querySelector('.player-body');
    var foot = root.querySelector('.player-foot');
    var fill = root.querySelector('.progress-fill');

    function close() {
      closed = true;
      if (timer) window.clearInterval(timer);
      if (root.parentNode) root.parentNode.removeChild(root);
      document.body.classList.remove('playing');
      DS.app.render();
    }

    root.querySelector('[data-act="quit"]').addEventListener('click', function () {
      if (done === 0 || root.classList.contains('finished')) { close(); return; }
      var m = UI.sheet('<h3>Stoppen?</h3><p>Je voortgang in deze les gaat verloren.</p>' +
        '<button type="button" class="btn blue" data-close>Doorgaan</button>' +
        '<button type="button" class="btn ghost" data-quit>Toch stoppen</button>');
      m.el.querySelector('[data-quit]').addEventListener('click', function () { m.close(); close(); });
    });
    var tb = root.querySelector('[data-act="theory"]');
    if (tb) tb.addEventListener('click', function () {
      UI.sheet(theoryHtml(session.lesson.theory) + '<button type="button" class="btn blue" data-close>Terug</button>', { cls: 'tall' });
    });

    if (exam) {
      var left = session.timed * 60;
      var clock = root.querySelector('.timer');
      var tick = function () {
        var s = Math.max(0, left - Math.round((Date.now() - started) / 1000));
        clock.textContent = Math.floor(s / 60) + ':' + DS.date.pad(s % 60);
        if (s === 0) finish();
      };
      timer = window.setInterval(tick, 1000);
      tick();
    }

    function progress() {
      fill.style.width = Math.round(100 * done / Math.max(1, done + queue.length)) + '%';
    }

    /* vanaf 3 op een rij komt er energie om de opgave; bij 5 en 10 wordt die sterker */
    function showCombo() {
      root.classList.toggle('combo', combo >= 3);
      root.classList.toggle('hot', combo >= 5 && combo < 10);
      root.classList.toggle('mega', combo >= 10);
      root.querySelector('.combo-label').textContent = combo >= 3 ? '⚡ ' + combo + ' op een rij' : '';
    }

    function updateCombo(ok) {
      combo = ok ? combo + 1 : 0;
      bestCombo = Math.max(bestCombo, combo);
      DS.store.get().combo = combo;
      DS.store.save();
      milestone = combo === 3 || (combo > 0 && combo % 5 === 0);
      showCombo();
      if (combo >= 3) window.setTimeout(UI.lightning.now, 150); /* meteen een schicht, niet pas bij de volgende ronde */
      if (milestone) UI.fx.pop(combo + ' op een rij!', combo >= 10 ? 'purple' : combo >= 5 ? '' : 'cyan');
    }

    function button(label, cls, fn) {
      var b = UI.el('button', 'btn ' + cls, label);
      b.type = 'button';
      b.addEventListener('click', fn);
      return b;
    }

    /* is de uitleg van een koppelvraag alleen een herhaling van alle paren? */
    function repeatsPairs(q) {
      if (q.type !== 'match' || !q.explain) return false;
      function plain(s) { return String(s).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').toLowerCase(); }
      var text = plain(q.explain);
      return q.pairs.every(function (p) { return text.indexOf(plain(p[1])) >= 0; });
    }

    function feedback(ok, q, res, onNext) {
      foot.innerHTML = '';
      var box = UI.el('div', 'feedback ' + (ok ? 'good' : 'bad'));
      var title = ok ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : 'Niet helemaal';
      var html = '<div class="fb-head">' + UI.mascot(!ok ? 'verdrietig' : combo >= 3 ? 'vuur' : 'juicht', 68) + '<h3>' + title + '</h3></div>';
      /* bij koppelvragen staan de juiste paren al bij de vraag zelf; niet nog eens als lap tekst */
      if (!ok && res.expectedHtml && q.type !== 'flash' && q.type !== 'match') html += '<div class="expected"><b>Juiste antwoord:</b> ' + res.expectedHtml + '</div>';
      if (q.explain && !repeatsPairs(q)) html += '<div class="explain">' + UI.t(q.explain) + '</div>';
      box.innerHTML = '<div class="fb-scroll">' + html + '</div>';
      box.appendChild(button('Ga door', ok ? 'green' : 'red', onNext));
      foot.appendChild(box);
      if (ok) window.setTimeout(function () {
        if (closed || !box.parentNode) return;
        UI.fx.burst(box.querySelector('.mascot'), null, combo >= 5 ? 22 : 12);
        var hit = body.querySelector('.option.right, .answer-input.right, .drop.right, .match-row.right');
        if (hit) UI.fx.burst(hit, '#93d334', 10);
      }, 260);
    }

    function check(q, response) {
      try {
        return DS.check(q, response);
      } catch (e) {
        window.console.warn('Nakijken mislukt voor ' + q.id, e);
        return { correct: false, expectedHtml: '' };
      }
    }

    function next() {
      if (closed) return;
      progress();
      if (!queue.length) { finish(); return; }
      showCombo(); /* een meegenomen reeks is meteen bij de eerste opgave te zien */
      var item = queue.shift();
      if (item.q.type === 'steps') runSteps(item); else runSingle(item);
    }

    /* uitslag van één item verwerken */
    function settle(item, ok, score, response, res) {
      var first = item.retries === 0;
      done++;
      if (first) {
        if (ok) firstCorrect++;
        firstScore += score;
        log.push({ item: item, ok: ok, score: score, response: response, res: res });
        DS.engine.record(item.key, ok);
      }
      if (!ok && !silent) {
        var again = DS.engine.requeue(item);
        if (again) queue.push(again);
      }
      if (!exam) updateCombo(ok);
      progress();
    }

    function runSingle(item) {
      var q = item.q, checked = false, main = null;
      body.innerHTML = '';
      foot.innerHTML = '';
      body.scrollTop = 0;
      if (item.retries > 0) body.appendChild(UI.el('div', 'retry-tag', item.gen ? '↻ Nog een keer, met nieuwe getallen' : '↻ Nog een keer'));
      var ctl = UI.question(q, function (immediate) {
        if (main) main.disabled = !ctl.ready();
        if (immediate === true) submit(); /* alleen flashkaarten; input geeft een Event door */
      });
      body.appendChild(ctl.el);
      if (ctl.broken) { foot.appendChild(button('Overslaan', 'ghost', next)); return; }
      helpButton(item);

      function submit() {
        if (checked || !ctl.ready()) return;
        checked = true;
        var response = ctl.response();
        var res = check(q, response);
        settle(item, res.correct, res.correct ? 1 : 0, response, res);
        if (exam) { next(); return; }
        ctl.reveal(res);
        UI.sound(!res.correct ? 'fout' : milestone ? 'combo' : 'goed');
        feedback(res.correct, q, res, next);
      }

      if (!ctl.selfCheck) {
        main = button(exam ? 'Volgende' : 'Controleer', 'green', submit);
        main.disabled = true;
        foot.appendChild(main);
        if (exam) foot.appendChild(button('Overslaan', 'ghost', function () {
          if (checked) return;
          checked = true;
          settle(item, false, 0, null, { correct: false, expectedHtml: '' });
          next();
        }));
        if (ctl.input) {
          ctl.input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); ctl.input.blur(); submit(); } });
        }
      }
    }

    /* Meerstapsopgave: deel voor deel */
    function runSteps(item) {
      var q = item.q, i = 0, responses = [], results = [];
      body.innerHTML = '';
      foot.innerHTML = '';
      body.scrollTop = 0;
      if (item.retries > 0) body.appendChild(UI.el('div', 'retry-tag', '↻ Nog een keer, met nieuwe getallen'));
      body.appendChild(UI.el('div', 'steps-intro', (q.figure ? '<div class="figure">' + UI.t(q.figure) + '</div>' : '') + UI.t(q.intro)));
      helpButton(item);
      var holder = UI.el('div', 'steps-parts');
      body.appendChild(holder);

      function part() {
        var p = q.parts[i], checked = false, main = null;
        foot.innerHTML = '';
        var wrap = UI.el('section', 'step', '<div class="step-no">Stap ' + (i + 1) + ' van ' + q.parts.length + '</div>');
        var ctl = UI.question(p, function (immediate) {
          if (main) main.disabled = !ctl.ready();
          if (immediate === true) submit(); /* alleen flashkaarten; input geeft een Event door */
        });
        wrap.appendChild(ctl.el);
        holder.appendChild(wrap);
        if (i > 0) wrap.scrollIntoView({ behavior: 'smooth', block: 'start' });

        function advance() {
          i++;
          if (i < q.parts.length) { part(); return; }
          var ok = results.every(Boolean);
          var score = results.filter(Boolean).length / results.length;
          settle(item, ok, score, responses, { correct: ok, parts: results, expectedHtml: '' });
          if (exam) { next(); return; }
          if (q.explain) {
            foot.innerHTML = '';
            feedback(ok, q, { expectedHtml: '' }, next);
          } else next();
        }

        function submit() {
          if (checked || !ctl.ready()) return;
          checked = true;
          responses[i] = ctl.response();
          var res = check(p, responses[i]);
          results[i] = res.correct;
          if (exam) { wrap.classList.add('locked'); advance(); return; }
          ctl.reveal(res);
          UI.sound(res.correct ? 'goed' : 'fout');
          feedback(res.correct, p, res, function () { wrap.classList.add('locked'); advance(); });
        }

        if (ctl.broken) { results[i] = true; foot.appendChild(button('Overslaan', 'ghost', advance)); return; }
        if (!ctl.selfCheck) {
          main = button(exam ? 'Volgende' : 'Controleer', 'green', submit);
          main.disabled = true;
          foot.appendChild(main);
          if (exam) foot.appendChild(button('Overslaan', 'ghost', function () {
            checked = true; results[i] = false; wrap.classList.add('locked'); advance();
          }));
          if (ctl.input) ctl.input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); ctl.input.blur(); submit(); } });
        }
      }
      part();
    }

    function finish() {
      if (root.classList.contains('finished')) return;
      root.classList.add('finished');
      if (timer) window.clearInterval(timer);
      queue = [];
      var shown = exam ? total : log.length;
      var goal = DS.store.get().settings.dailyGoal, xpBefore = DS.store.dailyXP(), streakBefore = DS.store.streakNow();
      combo = 0;
      showCombo();
      var result = DS.engine.finish(session, exam ? Math.round(firstScore) : firstCorrect, shown);
      var badges = '', days = DS.store.streakNow();
      if (days > streakBefore) badges += '<span class="done-badge">' + UI.icon('flame', 22) + days + (days === 1 ? ' dag' : ' dagen') + ' reeks!</span>';
      if (xpBefore < goal && DS.store.dailyXP() >= goal) badges += '<span class="done-badge goal">' + UI.icon('bolt', 22) + 'Dagdoel gehaald!</span>';
      if (bestCombo >= 3) badges += '<span class="done-badge goal">' + UI.icon('star', 22, 'on') + bestCombo + ' op een rij</span>';
      var pct = Math.round(result.accuracy * 100);
      fill.style.width = '100%';
      var mins = Math.max(1, Math.round((Date.now() - started) / 60000));
      var title = session.kind === 'skip'
        ? (result.passed ? 'Hoofdstuk ontgrendeld!' : 'Nog net niet (80% nodig)')
        : exam ? 'Proeftentamen klaar' : 'Les voltooid!';
      var stars = '';
      if (result.stars) {
        var k;
        for (k = 1; k <= 3; k++) stars += UI.icon('star', 44, k <= result.stars ? 'on' : 'off');
      }
      /* alles in één keer goed: Pidi viert een feestje */
      var perfect = session.kind === 'lesson' && shown > 0 && firstCorrect === shown;
      var hero = perfect
        ? '<div class="party" aria-hidden="true"><i class="beam a"></i><i class="beam b"></i><i class="beam c"></i>' +
          '<span class="note a">♪</span><span class="note b">♫</span><span class="note c">♪</span><span class="note d">♬</span>' +
          '<i class="floor"></i><div class="dancer">' + UI.mascot('dans', 170) + '</div></div>'
        : UI.mascot(result.passed && pct >= 50 ? 'juicht' : 'denkt', 140);
      var html = '<div class="done-screen">' + hero +
        '<h2' + (perfect ? ' class="perfect-title">Perfecte les!' : '>' + title) + '</h2>' + (stars ? '<div class="done-stars">' + stars + '</div>' : '') +
        '<div class="stat-row"><div class="stat xp"><span>XP</span><b>+' + result.xp + '</b></div>' +
        '<div class="stat acc"><span>Score</span><b>' + pct + '%</b></div>' +
        '<div class="stat time"><span>Tijd</span><b>' + mins + ' min</b></div></div>' + badges;
      if (exam) {
        html += '<p>Indicatie cijfer: <b>' + (1 + 9 * firstScore / Math.max(1, total)).toFixed(1).replace('.', ',') + '</b></p>';
        html += '<div class="exam-review">' + log.map(function (r, n) {
          var q = r.item.q, parts = '';
          if (q.type === 'steps') {
            parts = q.parts.map(function (p, j) {
              return '<div class="part">' + (r.res.parts && r.res.parts[j] ? '✓ ' : '✗ ') + UI.t(p.prompt || p.statement || p.text || '') +
                '<div class="explain">' + UI.t(p.explain || '') + '</div></div>';
            }).join('');
          }
          return '<details class="card ' + (r.ok ? 'good' : 'bad') + '"><summary>' + (r.ok ? '✓' : '✗') + ' Vraag ' + (n + 1) +
            (q.type === 'steps' ? ' (' + Math.round(r.score * 100) + '%)' : '') + '</summary>' +
            '<div>' + UI.t(q.intro || q.prompt || q.statement || q.text || q.front || '') + '</div>' + parts +
            '<div class="explain">' + UI.t(q.explain || '') + '</div></details>';
        }).join('') + '</div>';
      }
      body.innerHTML = html + '</div>';
      body.scrollTop = 0;
      UI.fx.countUp(body.querySelector('.stat.xp b'), result.xp, '+');
      if (result.passed && pct >= 50) UI.fx.confetti(result.stars === 3 ? 110 : 60);
      foot.innerHTML = '';
      foot.appendChild(button('Verder', 'green', close));
      if (session.kind === 'lesson' && pct < 100) {
        foot.appendChild(button('Nog een keer, nieuwe getallen', 'ghost', function () {
          var id = session.lesson.id;
          close();
          UI.play(DS.engine.buildSession(id));
        }));
      }
      UI.sound(perfect ? 'feest' : 'klaar');
      if (perfect) window.setTimeout(function () { if (!closed) UI.fx.confetti(80); }, 1900);
    }

    /* De les vanaf nul: bladzijde voor bladzijde uitleg, met na een bladzijde één oefenvraag. Telt niet mee voor score of reeks. */
    function teach(pages) {
      var n = 0;

      function pageHtml(pg) {
        return '<section class="card theory teach"><h3>' + UI.t(pg.title) + '</h3><div>' + UI.t(pg.html) + '</div></section>';
      }

      function explainPage() {
        if (closed) return;
        var pg = pages[n];
        fill.style.width = Math.round(100 * n / pages.length) + '%';
        body.innerHTML = '<div class="teach-step">Uitleg ' + (n + 1) + ' van ' + pages.length + '</div>' + pageHtml(pg);
        body.scrollTop = 0;
        foot.innerHTML = '';
        foot.appendChild(button(pg.oefen ? 'Nu jij' : 'Snap ik, verder', 'green', pg.oefen ? tryIt : forward));
        if (n > 0) foot.appendChild(button('Vorige uitleg', 'ghost', function () { n--; explainPage(); }));
      }

      function tryIt() {
        var item = DS.engine.fromKey(pages[n].oefen, 1);
        if (!item || item.q.type === 'steps') { forward(); return; }
        var q = item.q, checked = false, main = null;
        body.innerHTML = '<div class="teach-step">Nu jij. Fout mag, dit telt niet mee.</div>';
        body.scrollTop = 0;
        foot.innerHTML = '';
        var ctl = UI.question(q, function (immediate) {
          if (main) main.disabled = !ctl.ready();
          if (immediate === true) submit();
        });
        body.appendChild(ctl.el);
        if (ctl.broken) { forward(); return; }

        function submit() {
          if (checked || !ctl.ready()) return;
          checked = true;
          var res = check(q, ctl.response());
          ctl.reveal(res);
          UI.sound(res.correct ? 'goed' : 'fout');
          feedback(res.correct, q, res, forward);
        }

        if (!ctl.selfCheck) {
          main = button('Controleer', 'green', submit);
          main.disabled = true;
          foot.appendChild(main);
          if (ctl.input) ctl.input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); ctl.input.blur(); submit(); } });
        }
        foot.appendChild(button('Uitleg nog eens', 'ghost', explainPage));
      }

      function forward() {
        n++;
        if (n < pages.length) { explainPage(); return; }
        fill.style.width = '100%';
        body.innerHTML = '<div class="done-screen">' + UI.mascot('juicht', 130) + '<h2>Je hebt de uitleg gehad!</h2>' +
          '<p>Nu een paar opgaven om het vast te zetten. Weet je er een niet, tik dan op <b>Hoe pak ik dit aan?</b></p></div>';
        body.scrollTop = 0;
        foot.innerHTML = '';
        foot.appendChild(button('Ga oefenen', 'green', function () { fill.style.width = '0%'; next(); }));
        foot.appendChild(button('Later oefenen', 'ghost', close));
      }

      explainPage();
    }

    /* stappenplan bij een opgave; zonder eigen stappenplan tonen we de uitleg van de les */
    function helpFor(item) {
      var ix = DS.engine.index();
      var found = ix.gens[item.key] || ix.statics[item.key];
      if (!found) return '';
      var own = DS.guides && DS.guides[item.key];
      if (own) return own;
      var lessonPages = DS.teach && DS.teach[found.lesson.id];
      if (lessonPages) {
        /* alleen de bladzijden die over deze opgave gaan; anders de hele les */
        var about = lessonPages.filter(function (pg) {
          return pg.oefen === item.key || (' ' + (pg.ook || '') + ' ').indexOf(' ' + item.key + ' ') >= 0;
        });
        return (about.length ? about : lessonPages).map(function (pg) {
          return '<section class="card theory teach"><h3>' + UI.t(pg.title) + '</h3><div>' + UI.t(pg.html) + '</div></section>';
        }).join('');
      }
      return theoryHtml(found.lesson.theory);
    }

    function helpButton(item) {
      var html = silent ? '' : helpFor(item);
      if (!html) return;
      body.appendChild(button('Hoe pak ik dit aan?', 'ghost help-btn', function () {
        var own = DS.guides && DS.guides[item.key];
        UI.sheet((own ? UI.t(own) : html) + '<button type="button" class="btn blue" data-close>Terug naar de vraag</button>', { cls: 'tall' });
      }));
    }

    function intro() {
      var l = session.lesson;
      var prog = l ? DS.store.get().lessons[l.id] : null;
      var pages = session.kind === 'lesson' && l && DS.teach && DS.teach[l.id];
      if (pages) {
        body.innerHTML = '<div class="says">' + UI.mascot('blij', 92) + '<p>Nieuw voor je? Dan leg ik het eerst stap voor stap uit.</p></div>' +
          '<h2 class="lesson-title">' + UI.t(l.title) + '</h2>';
        foot.appendChild(button('Leg het me uit', 'green', function () { teach(pages); }));
        foot.appendChild(button('Ik ken het al, meteen oefenen', 'ghost', function () { foot.innerHTML = ''; next(); }));
        return;
      }
      if (exam) {
        body.innerHTML = '<div class="done-screen">' + UI.mascot('denkt', 120) + '<h2>' + UI.t(session.title) + '</h2><p>' +
          total + ' opgaven, ' + session.timed + ' minuten. Je ziet de uitwerkingen pas aan het eind. Houd kladpapier en je rekenmachine bij de hand.</p></div>' +
          theoryHtml(l.theory);
        foot.appendChild(button('Start proeftentamen', 'green', function () { started = Date.now(); next(); }));
      } else if (session.kind === 'lesson' && l.theory && l.theory.length && !(prog && prog.attempts)) {
        body.innerHTML = '<div class="says">' + UI.mascot('blij', 92) + '<p>Eerst even lezen, daarna gaan we oefenen!</p></div>' +
          '<h2 class="lesson-title">' + UI.t(l.title) + '</h2>' + theoryHtml(l.theory);
        foot.appendChild(button('Start de opgaven', 'green', next));
      } else next();
    }
    intro();
  };
})();
