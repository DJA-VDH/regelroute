/* Pidi, de regelrobot: eigen tekening in SVG. Ook iconen en kleine UI-hulpjes. */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};
  var UI = DS.ui = DS.ui || {};

  /* mood: 'blij' | 'verdrietig' | 'denkt' | 'juicht' */
  UI.mascot = function (mood, size) {
    mood = mood || 'blij';
    size = size || 96;
    var mouth = {
      blij: '<path d="M46 80q14 12 28 0" fill="none" stroke="#5b2a00" stroke-width="4" stroke-linecap="round"/>',
      verdrietig: '<path d="M47 86q13-10 26 0" fill="none" stroke="#5b2a00" stroke-width="4" stroke-linecap="round"/>',
      denkt: '<path d="M50 83h20" stroke="#5b2a00" stroke-width="4" stroke-linecap="round"/>',
      juicht: '<path d="M45 77q15 22 30 0z" fill="#5b2a00" stroke="#5b2a00" stroke-width="3" stroke-linejoin="round"/>'
    }[mood];
    var needle = { blij: [4, -7], verdrietig: [-6, 5], denkt: [7, -2], juicht: [0, -8] }[mood];
    function eye(x) {
      return '<circle cx="' + x + '" cy="60" r="13" fill="#fff" stroke="#c96a00" stroke-width="3"/>' +
        '<path d="M' + (x - 8) + ' 58a8 8 0 0 1 16 0" fill="none" stroke="#c7c7c7" stroke-width="2"/>' +
        '<path d="M' + x + ' 61l' + needle[0] + ' ' + needle[1] + '" stroke="#333" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="' + x + '" cy="61" r="3.5" fill="#333"/>';
    }
    var arms = mood === 'juicht'
      ? '<path d="M22 70L8 46M98 70l14-24" stroke="#e07b00" stroke-width="9" stroke-linecap="round"/>'
      : '<path d="M22 76L10 92M98 76l12 16" stroke="#e07b00" stroke-width="9" stroke-linecap="round"/>';
    return '<svg class="mascot" width="' + size + '" height="' + size + '" viewBox="0 0 120 124" aria-hidden="true">' +
      '<path d="M60 28V18" stroke="#c96a00" stroke-width="4"/>' +
      '<path d="M40 13q5-12 10 0t10 0t10 0t10 0" fill="none" stroke="#1cb0f6" stroke-width="4" stroke-linecap="round"/>' +
      arms +
      '<rect x="40" y="100" width="12" height="18" rx="6" fill="#c96a00"/><rect x="68" y="100" width="12" height="18" rx="6" fill="#c96a00"/>' +
      '<circle cx="60" cy="68" r="42" fill="#ff9600"/>' +
      '<path d="M26 92a42 42 0 0 0 68 0q-34 14-68 0z" fill="#e07b00"/>' +
      '<ellipse cx="42" cy="40" rx="11" ry="6" fill="#ffc266" transform="rotate(-35 42 40)"/>' +
      eye(44) + eye(76) + mouth + '</svg>';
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

  var audio = null;
  /* kind: 'goed' | 'fout' | 'klaar' */
  UI.sound = function (kind) {
    if (!DS.store.get().settings.sound) return;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      audio = audio || new AC();
      if (audio.state === 'suspended') audio.resume();
      var notes = { goed: [660, 880], fout: [220, 170], klaar: [523, 659, 784, 1047] }[kind] || [440];
      notes.forEach(function (f, i) {
        var o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * 0.1;
        o.type = kind === 'fout' ? 'square' : 'triangle';
        o.frequency.value = f;
        g.gain.setValueAtTime(kind === 'fout' ? 0.05 : 0.12, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
        o.connect(g); g.connect(audio.destination);
        o.start(t); o.stop(t + 0.2);
      });
    } catch (e) { /* geluid is niet belangrijk */ }
  };
})();
