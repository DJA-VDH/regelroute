/* Weergave van alle vraagtypen. DS.ui.question(q, onChange) -> {el, response(), ready(), reveal(result)} */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};
  var UI = DS.ui = DS.ui || {};

  function range(n) { var a = [], i; for (i = 0; i < n; i++) a.push(i); return a; }

  function btn(cls, html) {
    var b = UI.el('button', cls, html);
    b.type = 'button';
    return b;
  }

  function head(el, q) {
    if (q.figure) el.appendChild(UI.el('div', 'figure', UI.t(q.figure)));
    var text = q.type === 'tf' ? q.statement : q.prompt;
    if (text) el.appendChild(UI.el('div', 'prompt', UI.t(text)));
    if (q.hint) {
      var h = btn('hint-btn', 'Hint');
      var box = UI.el('div', 'hint', UI.t(q.hint));
      box.hidden = true;
      h.addEventListener('click', function () { box.hidden = !box.hidden; });
      el.appendChild(h);
      el.appendChild(box);
    }
  }

  var TYPES = {};

  function choice(el, q, change, multi) {
    var order = q.fixedOrder ? range(q.options.length) : DS.engine.shuffle(range(q.options.length));
    var chosen = [], nodes = {};
    var list = UI.el('div', 'options ' + (q.layout === 'grid' ? 'grid' : 'list'));
    order.forEach(function (i) {
      var b = btn('option', UI.t(q.options[i]));
      nodes[i] = b;
      b.addEventListener('click', function () {
        var at = chosen.indexOf(i);
        if (multi) {
          if (at >= 0) chosen.splice(at, 1); else chosen.push(i);
        } else {
          chosen = [i];
        }
        Object.keys(nodes).forEach(function (k) { nodes[k].classList.toggle('selected', chosen.indexOf(+k) >= 0); });
        change();
      });
      list.appendChild(b);
    });
    if (multi) el.appendChild(UI.el('div', 'sub', 'Meerdere antwoorden mogelijk'));
    el.appendChild(list);
    return {
      response: function () { return multi ? chosen.slice().sort(function (a, b) { return a - b; }) : chosen[0]; },
      ready: function () { return chosen.length > 0; },
      reveal: function () {
        var right = multi ? q.answer : [q.answer];
        Object.keys(nodes).forEach(function (k) {
          if (right.indexOf(+k) >= 0) nodes[k].classList.add('right');
          else if (chosen.indexOf(+k) >= 0) nodes[k].classList.add('wrong');
        });
      }
    };
  }

  TYPES.mc = function (el, q, change) { return choice(el, q, change, false); };
  TYPES.multi = function (el, q, change) { return choice(el, q, change, true); };

  TYPES.tf = function (el, q, change) {
    var value = null;
    var list = UI.el('div', 'options two');
    var yes = btn('option big', 'Waar'), no = btn('option big', 'Niet waar');
    function set(v) {
      value = v;
      yes.classList.toggle('selected', v === true);
      no.classList.toggle('selected', v === false);
      change();
    }
    yes.addEventListener('click', function () { set(true); });
    no.addEventListener('click', function () { set(false); });
    list.appendChild(yes);
    list.appendChild(no);
    el.appendChild(list);
    return {
      response: function () { return value; },
      ready: function () { return value !== null; },
      reveal: function () {
        (q.answer ? yes : no).classList.add('right');
        if (value !== q.answer) (value ? yes : no).classList.add('wrong');
      }
    };
  };

  function typed(el, q, change, numeric) {
    var row = UI.el('div', 'answer-row');
    var input = UI.el('input', 'answer-input');
    input.type = 'text';
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('autocorrect', 'off');
    input.setAttribute('autocapitalize', 'off');
    input.setAttribute('spellcheck', 'false');
    input.setAttribute('enterkeyhint', 'done');
    input.setAttribute('aria-label', 'Antwoord');
    input.placeholder = numeric ? 'Jouw antwoord' : 'Typ je antwoord';
    if (numeric) input.setAttribute('inputmode', 'decimal');
    row.appendChild(input);
    if (numeric && q.unit) row.appendChild(UI.el('span', 'unit', UI.t(q.unit)));
    el.appendChild(row);
    if (numeric) {
      var keys = UI.el('div', 'keys');
      [['−', '-'], [',', ','], ['×10ⁿ', 'e']].forEach(function (k) {
        var b = btn('key', k[0]);
        b.addEventListener('click', function () {
          var a = input.selectionStart === null ? input.value.length : input.selectionStart;
          var z = input.selectionEnd === null ? a : input.selectionEnd;
          input.value = input.value.slice(0, a) + k[1] + input.value.slice(z);
          input.focus();
          input.setSelectionRange(a + k[1].length, a + k[1].length);
          change();
        });
        keys.appendChild(b);
      });
      el.appendChild(keys);
    }
    input.addEventListener('input', change);
    return {
      response: function () { return input.value; },
      ready: function () {
        if (!input.value.trim()) return false;
        return !numeric || !DS.F || !DS.F.parse || !isNaN(DS.F.parse(input.value));
      },
      reveal: function (res) {
        input.readOnly = true;
        input.classList.add(res.correct ? 'right' : 'wrong');
      },
      input: input
    };
  }

  TYPES.num = function (el, q, change) { return typed(el, q, change, true); };
  TYPES.text = function (el, q, change) { return typed(el, q, change, false); };

  TYPES.match = function (el, q, change) {
    var n = q.pairs.length;
    var map = [], active = null, locked = false;
    var order = DS.engine.shuffle(range(n));
    var wrap = UI.el('div', 'match');
    var left = UI.el('div', 'col'), right = UI.el('div', 'col');
    var L = [], R = [];
    function paint() {
      L.forEach(function (b, i) {
        b.className = 'option match-item' + (active === i ? ' selected' : '') + (map[i] !== undefined ? ' linked c' + (i % 5) : '');
      });
      R.forEach(function (b, j) {
        var i = map.indexOf(j);
        b.className = 'option match-item' + (i >= 0 ? ' linked c' + (i % 5) : '');
      });
    }
    range(n).forEach(function (i) {
      L[i] = btn('option match-item', UI.t(q.pairs[i][0]));
      L[i].addEventListener('click', function () {
        if (locked) return;
        if (map[i] !== undefined) { map[i] = undefined; }
        active = i;
        paint();
        change();
      });
      left.appendChild(L[i]);
    });
    order.forEach(function (j) {
      R[j] = btn('option match-item', UI.t(q.pairs[j][1]));
      R[j].addEventListener('click', function () {
        if (locked) return;
        var owner = map.indexOf(j);
        if (owner >= 0) map[owner] = undefined;
        if (active === null) { paint(); change(); return; }
        map[active] = j;
        active = null;
        var i;
        for (i = 0; i < n; i++) if (map[i] === undefined) { active = i; break; }
        paint();
        change();
      });
      right.appendChild(R[j]);
    });
    active = 0;
    wrap.appendChild(left);
    wrap.appendChild(right);
    var hint = UI.el('div', 'sub', 'Tik links en daarna rechts');
    el.appendChild(hint);
    el.appendChild(wrap);
    paint();

    /* Na het nakijken: elk begrip met zijn juiste uitleg bij elkaar, en bij een fout ook wat je zelf koos. */
    function showResult() {
      var list = UI.el('ul', 'match-result');
      range(n).forEach(function (i) {
        var chosen = map[i];
        var ok = chosen !== undefined && q.pairs[chosen][1] === q.pairs[i][1];
        var html = '<b class="mr-term">' + (ok ? '✓ ' : '✗ ') + UI.t(q.pairs[i][0]) + '</b>';
        if (ok) html += '<span>' + UI.t(q.pairs[i][1]) + '</span>';
        else {
          html += '<span class="mr-yours"><small>Jij koos</small>' + (chosen === undefined ? 'niets' : UI.t(q.pairs[chosen][1])) + '</span>' +
            '<span class="mr-answer"><small>Het goede antwoord</small>' + UI.t(q.pairs[i][1]) + '</span>';
        }
        list.appendChild(UI.el('li', 'match-row ' + (ok ? 'right' : 'wrong'), html));
      });
      hint.textContent = 'Zo horen ze bij elkaar:';
      el.replaceChild(list, wrap);
    }

    return {
      response: function () { return range(n).map(function (i) { return map[i]; }); },
      ready: function () { return range(n).every(function (i) { return map[i] !== undefined; }); },
      reveal: function () {
        if (locked) return;
        locked = true;
        showResult();
      }
    };
  };

  /* order en tiles: tik om te plaatsen, tik nogmaals om terug te leggen */
  function placer(el, labels, change, cls) {
    var chosen = [], locked = false;
    var target = UI.el('div', 'drop ' + cls);
    var bank = UI.el('div', 'bank ' + cls);
    var order = DS.engine.shuffle(range(labels.length));
    /* nooit meteen in de juiste volgorde aanbieden */
    if (order.length > 1 && order.every(function (v, i) { return v === i; })) order.reverse();
    var source = {};
    function paint() {
      target.innerHTML = '';
      chosen.forEach(function (i, pos) {
        var b = btn('tile', UI.t(labels[i]));
        b.addEventListener('click', function () {
          if (locked) return;
          chosen.splice(pos, 1);
          paint();
          change();
        });
        target.appendChild(b);
      });
      order.forEach(function (i) { source[i].classList.toggle('used', chosen.indexOf(i) >= 0); });
    }
    order.forEach(function (i) {
      source[i] = btn('tile', UI.t(labels[i]));
      source[i].addEventListener('click', function () {
        if (locked || chosen.indexOf(i) >= 0) return;
        chosen.push(i);
        paint();
        change();
      });
      bank.appendChild(source[i]);
    });
    el.appendChild(target);
    el.appendChild(bank);
    return {
      chosen: chosen,
      reveal: function (res) { locked = true; target.classList.add(res.correct ? 'right' : 'wrong'); }
    };
  }

  TYPES.order = function (el, q, change) {
    el.appendChild(UI.el('div', 'sub', 'Tik in de juiste volgorde'));
    var p = placer(el, q.items, change, 'stack');
    return {
      response: function () { return p.chosen.slice(); },
      ready: function () { return p.chosen.length === q.items.length; },
      reveal: p.reveal
    };
  };

  TYPES.tiles = function (el, q, change) {
    var labels = q.answer.concat(q.distractors || []);
    var p = placer(el, labels, change, 'row');
    return {
      response: function () { return p.chosen.map(function (i) { return labels[i]; }); },
      ready: function () { return p.chosen.length > 0; },
      reveal: p.reveal
    };
  };

  TYPES.fill = function (el, q, change) {
    var values = [], active = 0, locked = false;
    /* eerst M.t (die verbruikt de accolades in formules), daarna pas {N} */
    var text = UI.el('div', 'fill-text', UI.t(q.text).replace(/\{(\d+)\}/g, '<span class="blank" data-blank="$1"></span>'));
    var bank = UI.el('div', 'bank row');
    var spots = {};
    Array.prototype.forEach.call(text.querySelectorAll('[data-blank]'), function (s) {
      var i = +s.getAttribute('data-blank');
      spots[i] = s;
      s.setAttribute('role', 'button');
      s.tabIndex = 0;
      s.addEventListener('click', function () { if (!locked) { active = i; paint(); } });
    });
    function paint() {
      q.blanks.forEach(function (b, i) {
        if (!spots[i]) return;
        spots[i].innerHTML = values[i] === undefined ? '&nbsp;?&nbsp;' : UI.t(b.options[values[i]]);
        spots[i].classList.toggle('active', i === active && !locked);
      });
      bank.innerHTML = '';
      if (locked || !q.blanks[active]) return;
      q.blanks[active].options.forEach(function (o, j) {
        var b = btn('tile' + (values[active] === j ? ' selected' : ''), UI.t(o));
        b.addEventListener('click', function () {
          values[active] = j;
          var i;
          for (i = 0; i < q.blanks.length; i++) if (values[i] === undefined) { active = i; break; }
          paint();
          change();
        });
        bank.appendChild(b);
      });
    }
    el.appendChild(text);
    el.appendChild(bank);
    paint();
    return {
      response: function () { return q.blanks.map(function (b, i) { return values[i]; }); },
      ready: function () { return q.blanks.every(function (b, i) { return values[i] !== undefined; }); },
      reveal: function () {
        locked = true;
        q.blanks.forEach(function (b, i) { if (spots[i]) spots[i].classList.add(values[i] === b.answer ? 'right' : 'wrong'); });
        paint();
      }
    };
  };

  /* flash: zelf beoordelen; meldt meteen via change(true) */
  TYPES.flash = function (el, q, change) {
    var value = null;
    var card = UI.el('div', 'flash', '<div class="flash-front">' + UI.t(q.front) + '</div>');
    var back = UI.el('div', 'flash-back', UI.t(q.back));
    back.hidden = true;
    card.appendChild(back);
    var show = btn('btn blue', 'Toon antwoord');
    var judge = UI.el('div', 'options two');
    judge.hidden = true;
    var no = btn('btn red', 'Nog niet'), yes = btn('btn green', 'Wist ik');
    judge.appendChild(no);
    judge.appendChild(yes);
    show.addEventListener('click', function () { back.hidden = false; show.hidden = true; judge.hidden = false; });
    function pick(v) { value = v; judge.hidden = true; change(true); }
    yes.addEventListener('click', function () { pick(true); });
    no.addEventListener('click', function () { pick(false); });
    el.appendChild(card);
    el.appendChild(show);
    el.appendChild(judge);
    return {
      selfCheck: true,
      response: function () { return value; },
      ready: function () { return value !== null; },
      reveal: function () { }
    };
  };

  UI.question = function (q, change) {
    var el = UI.el('div', 'question q-' + q.type);
    head(el, q);
    var make = TYPES[q.type];
    if (!make) {
      el.appendChild(UI.el('p', 'sub', 'Onbekend vraagtype: ' + UI.esc(q.type)));
      return { el: el, response: function () { return null; }, ready: function () { return false; }, reveal: function () { }, broken: true };
    }
    var ctl = make(el, q, change || function () { });
    ctl.el = el;
    return ctl;
  };
})();
