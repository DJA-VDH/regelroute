/* Pidi, de beer-elektricien: eigen tekening in SVG. Ook iconen en kleine UI-hulpjes. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};
  var UI = DS.ui = DS.ui || {};

  var FUR = '#b9753c', FUR_DARK = '#93592a', CREAM = '#f6d2a6', INK = '#3a2113';
  var SUIT = '#1f9ae0', SUIT_DARK = '#1573ab';

  function bolt(x, y, s, fill, cls) {
    return '<path class="' + (cls || '') + '" transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M2 -9L-6 2h5l-3 8L7 -2H1z" fill="' + fill + '"/>';
  }

  /* arm: dikke lijn vanaf de schouder met een poot aan het eind */
  function arm(d, x, y, cls) {
    return '<g class="' + (cls || '') + '"><path d="' + d + '" fill="none" stroke="' + FUR_DARK + '" stroke-width="13" stroke-linecap="round"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="8" fill="' + FUR + '"/><ellipse cx="' + x + '" cy="' + (y + 1) + '" rx="4" ry="3.5" fill="' + CREAM + '"/></g>';
  }

  /* stekker met snoer in de rechterpoot */
  function plug(x, y) {
    return '<path d="M' + x + ' ' + (y + 6) + 'q2 12 -8 14t-4 10" fill="none" stroke="#ff4b4b" stroke-width="3.5" stroke-linecap="round"/>' +
      '<rect x="' + (x - 6) + '" y="' + (y - 9) + '" width="12" height="13" rx="3.5" fill="#ff4b4b"/>' +
      '<path d="M' + (x - 2.5) + ' ' + (y - 9) + 'v-6M' + (x + 2.5) + ' ' + (y - 9) + 'v-6" stroke="#dfe8ee" stroke-width="2.4" stroke-linecap="round"/>';
  }

  function eye(x, mood) {
    if (mood === 'juicht' || mood === 'dans') {
      return '<path d="M' + (x - 8) + ' 58q8 -11 16 0" fill="none" stroke="' + INK + '" stroke-width="4.5" stroke-linecap="round"/>';
    }
    var dx = mood === 'denkt' ? 2.5 : 0, dy = mood === 'denkt' ? -2.5 : mood === 'verdrietig' ? 2.5 : 0;
    return '<ellipse cx="' + x + '" cy="55" rx="10.5" ry="12" fill="#fff"/>' +
      '<circle cx="' + (x + dx) + '" cy="' + (56 + dy) + '" r="7.2" fill="' + INK + '"/>' +
      '<circle cx="' + (x + dx + 2.6) + '" cy="' + (53 + dy) + '" r="2.8" fill="#fff"/>' +
      '<circle cx="' + (x + dx - 2.4) + '" cy="' + (59 + dy) + '" r="1.3" fill="#fff"/>';
  }

  /* mood: 'blij' | 'verdrietig' | 'denkt' | 'juicht' | 'vuur' | 'dans' */
  UI.mascot = function (mood, size) {
    mood = mood || 'blij';
    size = size || 96;
    var face = mood === 'dans' ? 'juicht' : mood; /* dansen doet hij met een juichgezicht */

    var mouth = {
      blij: '<path d="M52 72q8 9 16 0" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>',
      verdrietig: '<path d="M53 77q7 -7 14 0" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>',
      denkt: '<path d="M55 75h11" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>',
      juicht: '<path d="M50 70q10 17 20 0z" fill="' + INK + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M55 77q5 -4 10 0q-5 5 -10 0z" fill="#ff7b8a"/>',
      vuur: '<path d="M50 71q10 12 20 0z" fill="#fff" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>'
    }[face];

    var brows = {
      verdrietig: '<path d="M39 43l14 -5M81 43l-14 -5" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>',
      vuur: '<path d="M38 39l15 6M82 39l-15 6" stroke="' + INK + '" stroke-width="3.6" stroke-linecap="round"/>',
      denkt: '<path d="M39 42h13M68 39l13 -3" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>'
    }[mood] || '';

    var arms = {
      blij: arm('M38 84Q27 88 23 98', 23, 98) + arm('M82 84Q95 86 99 78', 99, 78, 'pd-wave') + '<g class="pd-wave">' + plug(101, 70) + '</g>',
      verdrietig: arm('M38 86Q29 94 29 104', 29, 104) + arm('M82 86Q91 94 91 104', 91, 104),
      denkt: arm('M38 84Q27 90 25 100', 25, 100),
      juicht: arm('M38 84Q18 76 16 58', 16, 58, 'pd-cheer-l') + arm('M82 84Q102 76 104 58', 104, 58, 'pd-cheer-r'),
      dans: arm('M38 84Q18 84 14 68', 14, 68, 'pd-arm-l') + arm('M82 84Q102 84 106 68', 106, 68, 'pd-arm-r'),
      vuur: arm('M38 84Q20 86 18 72', 18, 72, 'pd-cheer-l') + arm('M82 84Q102 76 103 62', 103, 62, 'pd-cheer-r') + '<g class="pd-cheer-r">' + plug(105, 53) + '</g>'
    }[mood];

    /* bij 'denkt' ligt de rechterpoot voor de snuit, dus na het hoofd tekenen */
    var front = mood === 'denkt' ? arm('M84 90Q92 86 78 79', 76, 78) : '';

    var sparks = face === 'juicht' || mood === 'vuur'
      ? bolt(10, 26, 1.1, '#ffc800', 'pd-spark') + bolt(111, 28, .9, '#6ff3ff', 'pd-spark late') + bolt(112, 100, .8, '#ffc800', 'pd-spark late') + bolt(8, 96, .8, '#6ff3ff', 'pd-spark')
      : mood === 'verdrietig' ? '<path class="pd-tear" d="M39 66q5 8 0 10q-5 -2 0 -10z" fill="#6fd0ff"/>' : '';

    return '<svg class="mascot ' + mood + '" width="' + size + '" height="' + size + '" viewBox="0 0 120 124" aria-hidden="true">' +
      '<ellipse cx="60" cy="119" rx="32" ry="4.5" fill="#000" opacity=".25"/>' +
      '<g class="pd-all">' +
      /* lijf, overall en voeten */
      '<ellipse class="pd-foot-l" cx="47" cy="114" rx="12" ry="7" fill="' + INK + '"/><ellipse class="pd-foot-r" cx="73" cy="114" rx="12" ry="7" fill="' + INK + '"/>' +
      '<g class="pd-body"><path d="M35 94q0-20 25-20t25 20v13q0 6-7 6H42q-7 0-7-6z" fill="' + FUR + '"/>' +
      '<path d="M35 95h50v12q0 6-7 6H65l-5-6-5 6H42q-7 0-7-6z" fill="' + SUIT + '"/>' +
      '<path d="M41 78l8 12M79 78l-8 12" stroke="' + SUIT_DARK + '" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="45" y="86" width="30" height="14" rx="4" fill="' + SUIT + '"/><circle cx="49" cy="90" r="2" fill="#ffd966"/><circle cx="71" cy="90" r="2" fill="#ffd966"/>' +
      /* gereedschapsriem */
      '<path d="M40 99v-9" stroke="#ff4b4b" stroke-width="4.5" stroke-linecap="round"/><path d="M40 91v-6" stroke="#cfd8de" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M80 99l-2-11M80 99l4-10" stroke="#ffc800" stroke-width="3" stroke-linecap="round"/>' +
      '<rect x="34" y="98" width="52" height="7" rx="2.5" fill="#6d4320"/><rect x="54" y="97" width="12" height="9" rx="2" fill="#ffd966"/>' +
      '<rect x="37" y="101" width="11" height="10" rx="3" fill="#855329"/><rect x="72" y="101" width="11" height="10" rx="3" fill="#855329"/></g>' +
      arms +
      /* hoofd */
      '<g class="pd-head">' +
      '<circle cx="27" cy="38" r="12.5" fill="' + FUR + '"/><circle cx="27" cy="38" r="6" fill="' + CREAM + '"/>' +
      '<circle cx="93" cy="38" r="12.5" fill="' + FUR + '"/><circle cx="93" cy="38" r="6" fill="' + CREAM + '"/>' +
      '<ellipse cx="60" cy="55" rx="35" ry="31" fill="' + FUR + '"/>' +
      '<ellipse cx="60" cy="70" rx="18" ry="13" fill="' + CREAM + '"/>' +
      '<ellipse cx="35" cy="68" rx="5" ry="3.5" fill="#ff7b8a" opacity=".55"/><ellipse cx="85" cy="68" rx="5" ry="3.5" fill="#ff7b8a" opacity=".55"/>' +
      '<g class="pd-eyes">' + eye(46, mood) + eye(74, mood) + '</g>' + brows +
      '<path d="M53.5 64q6.5 -4 13 0q-2 6 -6.5 6t-6.5 -6z" fill="' + INK + '"/><ellipse cx="57.5" cy="64.5" rx="2.2" ry="1.1" fill="#fff" opacity=".5"/>' +
      mouth +
      /* veiligheidshelm met bliksem */
      '<path d="M30 37Q30 6 60 6t30 31z" fill="#ffc800"/>' +
      '<path d="M54 7.5q6 -1.5 12 0V36H54z" fill="#ffdd55"/>' +
      '<path d="M37 30q1 -13 12 -18" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".55"/>' +
      '<rect x="22" y="34" width="76" height="8" rx="4" fill="#f0a800"/>' +
      '<circle cx="60" cy="24" r="8" fill="#fff"/>' + bolt(59.5, 24, .75, '#ff9600') +
      '</g>' + front + '</g>' + sparks + '</svg>';
  };

  var ICONS = {
    path: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" fill="#ffc800" stroke="#e5a000" stroke-width="1.5" stroke-linejoin="round"/>',
    practice: '<g fill="#1cb0f6"><rect x="1" y="9" width="4" height="6" rx="1.5"/><rect x="4.5" y="6" width="4" height="12" rx="1.5"/><rect x="8" y="10.5" width="8" height="3"/><rect x="15.5" y="6" width="4" height="12" rx="1.5"/><rect x="19" y="9" width="4" height="6" rx="1.5"/></g>',
    planning: '<rect x="3" y="4" width="18" height="17" rx="3" fill="#fff" stroke="#ff4b4b" stroke-width="2"/><path d="M3 9h18" stroke="#ff4b4b" stroke-width="3"/><path d="M8 2v4M16 2v4" stroke="#c33" stroke-width="2.5" stroke-linecap="round"/><path d="M8 15l3 3 5-6" fill="none" stroke="#58cc02" stroke-width="2.5" stroke-linecap="round"/>',
    sheets: '<path d="M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1z" fill="#ce82ff" stroke="#a560d8" stroke-width="1.5" stroke-linejoin="round"/><path d="M12 6v14" stroke="#fff" stroke-width="1.5"/>',
    profile: '<circle cx="12" cy="8" r="5" fill="#58cc02"/><path d="M3 21q1-7 9-7t9 7z" fill="#58cc02"/>',
    flame: '<path d="M12 2c1 5 7 7 7 13a7 7 0 0 1-14 0c0-3 1-5 3-7 0 2 1 3 2 3 2-3 1-6 2-9z" fill="#ff9600"/><path d="M12 12c3 3 4 4 4 6a4 4 0 0 1-8 0c0-2 2-3 4-6z" fill="#ffc800"/>',
    gem: '<path d="M6 3h12l4 6-10 12L2 9z" fill="#1cb0f6"/><path d="M6 3l6 6 6-6M2 9h20" fill="none" stroke="#8fe0ff" stroke-width="1.4"/>',
    bolt: '<path d="M13 2L4 14h6l-1 8 9-12h-6z" fill="#ffc800" stroke="#e5a000" stroke-width="1"/>',
    zap: '<path d="M13 2L4 14h6l-1 8 9-12h-6z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
    star: '<path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/>',
    check: '<path d="M4 13l5 5L20 6" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
    book: '<path d="M4 4h6a2 2 0 0 1 2 2 2 2 0 0 1 2-2h6v15h-6a2 2 0 0 0-2 2 2 2 0 0 0-2-2H4z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M12 6v15" stroke="currentColor" stroke-width="2"/>',
    close: '<path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
    chest: '<path d="M3 10q0-6 9-6t9 6z" fill="var(--chest-lid)"/><rect x="3" y="10" width="18" height="10" rx="1.5" fill="var(--chest-body)"/><path d="M3 11h18" stroke="var(--chest-trim)" stroke-width="2"/><rect x="10" y="9" width="4" height="6" rx="1" fill="var(--chest-trim)"/>'
  };

  UI.icon = function (name, size, cls) {
    size = size || 24;
    return '<svg class="icon ' + (cls || '') + '" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  };

  UI.esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  UI.t = function (html) {
    if (html === undefined || html === null) return '';
    return DS.M && DS.M.t ? DS.M.t(String(html)) : String(html);
  };

  UI.el = function (tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  };

  /* Onderblad met inhoud; geeft {el, close} */
  UI.sheet = function (html, opts) {
    opts = opts || {};
    var back = UI.el('div', 'modal-back');
    var box = UI.el('div', 'modal ' + (opts.cls || ''), html);
    back.appendChild(box);
    document.body.appendChild(back);
    function close() { if (back.parentNode) back.parentNode.removeChild(back); }
    back.addEventListener('click', function (e) {
      if (e.target === back || e.target.closest('[data-close]')) close();
    });
    return { el: box, close: close };
  };

  UI.toast = function (text) {
    var t = UI.el('div', 'toast', UI.esc(text));
    document.body.appendChild(t);
    window.setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 2600);
  };

  /* Eigen geluidjes in de stijl van een vrolijke taal-app, ter plekke opgebouwd (geen geluidsbestanden).
     Elke toon: [frequentie in Hz, begin in s, duur in s, volume]. */
  var SOUNDS = {
    goed: { timbre: 'bel', notes: [[784, 0, .22, .2], [1175, .085, .45, .3]] },
    fout: { timbre: 'zacht', notes: [[233, 0, .2, .3], [185, .13, .34, .3]] },
    combo: { timbre: 'bel', notes: [[784, 0, .16, .18], [988, .06, .16, .2], [1175, .12, .18, .22], [1568, .18, .5, .26],
      [1976, .25, .3, .1], [2349, .31, .35, .08]] },
    klaar: { timbre: 'bel', notes: [[523, 0, .25, .22], [659, .1, .25, .22], [784, .2, .25, .22], [1047, .3, .3, .24],
      [523, .46, .9, .13], [659, .46, .9, .13], [784, .46, .9, .13], [1047, .46, .9, .16],
      [2093, .54, .4, .07], [2637, .63, .45, .05]] },
    /* perfecte les: een huppelend deuntje op de maat van het dansje, met een slotakkoord */
    feest: { timbre: 'bel', notes: [[523, 0, .2, .24], [659, .25, .2, .2], [784, .375, .2, .2], [1047, .5, .3, .24],
      [880, .75, .2, .2], [1047, 1, .2, .22], [880, 1.125, .2, .18], [1175, 1.25, .3, .24],
      [262, 0, .3, .16], [392, .5, .3, .16], [349, 1, .3, .16],
      [523, 1.6, 1.1, .12], [784, 1.6, 1.1, .12], [1047, 1.6, 1.1, .14], [1319, 1.6, 1.1, .14],
      [2093, 1.72, .4, .06], [2637, 1.84, .4, .05], [3136, 1.96, .5, .04]] }
  };
  /* boventonen: [veelvoud, volume, deel van de duur]; hoge boventonen sterven sneller uit, zoals bij een marimba */
  var TIMBRE = {
    bel: { wave: 'sine', attack: .006, partials: [[1, 1, 1], [2, .22, .6], [4, .1, .22]] },
    zacht: { wave: 'triangle', attack: .014, lowpass: 1100, partials: [[1, 1, 1], [2, .35, .7]] }
  };

  /* alle tonen samen door één uitgang met compressor, zodat akkoorden niet gaan kraken */
  UI.soundBus = function (ctx) {
    var gain = ctx.createGain(), comp = ctx.createDynamicsCompressor();
    gain.gain.value = .8;
    gain.connect(comp);
    comp.connect(ctx.destination);
    return gain;
  };

  /* zet een geluid klaar in ctx (ook een OfflineAudioContext); geeft de duur in seconden */
  UI.soundInto = function (ctx, out, kind) {
    var s = SOUNDS[kind];
    if (!s) return 0;
    var tim = TIMBRE[s.timbre], start = ctx.currentTime + .02, length = 0, dest = out;
    if (tim.lowpass) {
      dest = ctx.createBiquadFilter();
      dest.type = 'lowpass';
      dest.frequency.value = tim.lowpass;
      dest.connect(out);
    }
    s.notes.forEach(function (n) {
      var at = start + n[1];
      tim.partials.forEach(function (p) {
        var o = ctx.createOscillator(), g = ctx.createGain(), stop = at + n[2] * p[2];
        o.type = tim.wave;
        o.frequency.value = n[0] * p[0];
        g.gain.setValueAtTime(.0001, at);
        g.gain.linearRampToValueAtTime(n[3] * p[1], at + tim.attack);
        g.gain.exponentialRampToValueAtTime(.0001, stop);
        o.connect(g); g.connect(dest);
        o.start(at); o.stop(stop + .02);
      });
      length = Math.max(length, n[1] + n[2]);
    });
    return length;
  };

  var audio = null, bus = null;
  /* kind: 'goed' | 'fout' | 'klaar' | 'combo' | 'feest' */
  UI.sound = function (kind) {
    if (!DS.store.get().settings.sound) return;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      if (!audio) { audio = new AC(); bus = UI.soundBus(audio); }
      if (audio.state === 'suspended') audio.resume();
      UI.soundInto(audio, bus, kind);
    } catch (e) { /* geluid is niet belangrijk */ }
  };
})();
