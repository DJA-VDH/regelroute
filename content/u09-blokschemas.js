(function () {
  'use strict';
  var M = DS.M, F = DS.F, P = DS.P, Q = DS.Q;

  /* ---------- kleine tekenhulp voor samengestelde blokschema's ---------- */
  function txt(x, y, s, anchor) {
    var m = /^([^_]*)_(.+)$/.exec(s);
    var inner = m ? m[1] + '<tspan font-size="75%" dy="3">' + m[2] + '</tspan>' : s;
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" class="pl-text">' + inner + '</text>';
  }
  function W() {
    var a = arguments, d = 'M' + a[0] + ' ' + a[1];
    for (var i = 2; i < a.length; i += 2) d += 'L' + a[i] + ' ' + a[i + 1];
    return '<path d="' + d + '" class="pl-wire"/>';
  }
  function head(x, y, dir) {
    var d = { r: 'l-6 -3.5v7z', l: 'l6 -3.5v7z', u: 'l-3.5 6h7z', d: 'l-3.5 -6h7z' }[dir];
    return '<path d="M' + x + ' ' + y + d + '" class="pl-head"/>';
  }
  function A(x1, y1, x2, y2) {
    var dir = x2 > x1 ? 'r' : x2 < x1 ? 'l' : y2 < y1 ? 'u' : 'd';
    return W(x1, y1, x2, y2) + head(x2, y2, dir);
  }
  function B(x, y, s) { return '<rect x="' + (x - 20) + '" y="' + (y - 14) + '" width="40" height="28" rx="5" class="pl-block"/>' + txt(x, y + 4, s); }
  function S(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="9" class="pl-block"/><path d="M' + (x - 5) + ' ' + y + 'h10M' + x + ' ' + (y - 5) + 'v10" class="pl-thin"/>'; }
  function D(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="2.8" class="pl-head"/>'; }
  function svg(w, h, body) { return '<svg xmlns="http://www.w3.org/2000/svg" class="pl pl-fig" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img">' + body + '</svg>'; }

  /* ---------- samengestelde topologieën ---------- */
  /* binnenlus H1 om G2, buitenlus H2 */
  function figNested(innerSign, unity) {
    var s = A(4, 40, 25, 40) + txt(6, 32, 'R', 'start') + S(34, 40) + txt(21, 56, '+') + txt(45, 60, '−');
    s += A(43, 40, 60, 40) + B(80, 40, 'G_1') + A(100, 40, 121, 40) + S(130, 40) + txt(117, 56, '+') + txt(142, 60, innerSign);
    s += A(139, 40, 156, 40) + B(176, 40, 'G_2') + W(196, 40, 238, 40) + D(214, 40) + D(238, 40) + A(238, 40, 274, 40) + txt(272, 32, 'Y', 'end');
    s += W(214, 40, 214, 90) + A(214, 90, 196, 90) + B(176, 90, 'H_1') + W(156, 90, 130, 90) + A(130, 90, 130, 49);
    if (unity) s += W(238, 40, 238, 134, 34, 134) + A(34, 134, 34, 49);
    else s += W(238, 40, 238, 134) + A(238, 134, 160, 134) + B(140, 134, 'H_2') + W(120, 134, 34, 134) + A(34, 134, 34, 49);
    return svg(280, 154, s);
  }
  /* twee parallelle takken in de terugkoppeling */
  function figParFb() {
    var s = A(4, 40, 25, 40) + txt(6, 32, 'R', 'start') + S(34, 40) + txt(21, 56, '+') + txt(45, 60, '−');
    s += A(43, 40, 130, 40) + B(150, 40, 'G') + W(170, 40, 215, 40) + D(215, 40) + A(215, 40, 258, 40) + txt(256, 32, 'Y', 'end');
    s += W(215, 40, 215, 130) + D(215, 90) + A(215, 90, 180, 90) + B(160, 90, 'H_1') + A(215, 130, 180, 130) + B(160, 130, 'H_2');
    s += A(140, 90, 99, 90) + W(140, 130, 90, 130) + A(90, 130, 90, 99) + S(90, 90) + txt(105, 84, '+') + txt(100, 110, '+');
    s += W(81, 90, 34, 90) + A(34, 90, 34, 49);
    return svg(264, 150, s);
  }
  /* parallel G1,G2 gevolgd door G3 met eenheidsterugkoppeling */
  function figParFwd() {
    var s = A(4, 70, 25, 70) + txt(6, 62, 'R', 'start') + S(34, 70) + txt(21, 86, '+') + txt(45, 90, '−');
    s += W(43, 70, 70, 70) + D(70, 70) + W(70, 70, 70, 36) + A(70, 36, 100, 36) + B(120, 36, 'G_1') + W(70, 70, 70, 104) + A(70, 104, 100, 104) + B(120, 104, 'G_2');
    s += W(140, 36, 170, 36) + A(170, 36, 170, 61) + W(140, 104, 170, 104) + A(170, 104, 170, 79) + S(170, 70) + txt(181, 56, '+') + txt(181, 92, '+');
    s += A(179, 70, 198, 70) + B(218, 70, 'G_3') + W(238, 70, 258, 70) + D(258, 70) + A(258, 70, 292, 70) + txt(290, 62, 'Y', 'end');
    s += W(258, 70, 258, 140, 34, 140) + A(34, 140, 34, 79);
    return svg(298, 152, s);
  }
  /* lus om G1 (aftakking na G1 of na G2) */
  function figTap(afterG2) {
    var tap = afterG2 ? 232 : 140;
    var s = A(4, 40, 25, 40) + txt(6, 32, 'R', 'start') + S(34, 40) + txt(21, 56, '+') + txt(45, 60, '−');
    s += A(43, 40, 80, 40) + B(100, 40, 'G_1') + A(120, 40, 170, 40) + B(190, 40, 'G_2') + A(210, 40, 268, 40) + txt(266, 32, 'Y', 'end') + D(tap, 40);
    s += W(tap, 40, tap, 94) + A(tap, 94, 120, 94) + B(100, 94, 'H_1') + W(80, 94, 34, 94) + A(34, 94, 34, 49);
    return svg(274, 114, s);
  }

  /* verplaatsregels: voor en na */
  function figMove(kind, g, isNew) {
    var s = '', q = isNew;
    if (kind === 'sumAfterToBefore') {
      if (!q) s = A(4, 30, 40, 30) + B(60, 30, g) + A(80, 30, 121, 30) + S(130, 30) + A(139, 30, 190, 30) + A(130, 86, 130, 39) + txt(130, 100, 'Z');
      else s = A(4, 30, 31, 30) + S(40, 30) + A(49, 30, 100, 30) + B(120, 30, g) + A(140, 30, 190, 30) + A(40, 100, 40, 88) + B(40, 74, '?') + A(40, 60, 40, 39) + txt(40, 112, 'Z');
    } else if (kind === 'sumBeforeToAfter') {
      if (!q) s = A(4, 30, 41, 30) + S(50, 30) + A(59, 30, 100, 30) + B(120, 30, g) + A(140, 30, 190, 30) + A(50, 86, 50, 39) + txt(50, 100, 'Z');
      else s = A(4, 30, 40, 30) + B(60, 30, g) + A(80, 30, 131, 30) + S(140, 30) + A(149, 30, 190, 30) + A(140, 100, 140, 88) + B(140, 74, '?') + A(140, 60, 140, 39) + txt(140, 112, 'Z');
    } else if (kind === 'tapAfterToBefore') {
      if (!q) s = A(4, 30, 40, 30) + B(60, 30, g) + W(80, 30, 130, 30) + D(130, 30) + A(130, 30, 190, 30) + A(130, 30, 130, 90) + txt(130, 104, 'Y');
      else s = W(4, 30, 40, 30) + D(40, 30) + A(40, 30, 100, 30) + B(120, 30, g) + A(140, 30, 190, 30) + A(40, 30, 40, 56) + B(40, 70, '?') + A(40, 84, 40, 100) + txt(40, 112, 'Y');
    } else {
      if (!q) s = W(4, 30, 50, 30) + D(50, 30) + A(50, 30, 100, 30) + B(120, 30, g) + A(140, 30, 190, 30) + A(50, 30, 50, 90) + txt(50, 104, 'X');
      else s = A(4, 30, 40, 30) + B(60, 30, g) + W(80, 30, 140, 30) + D(140, 30) + A(140, 30, 190, 30) + A(140, 30, 140, 56) + B(140, 70, '?') + A(140, 84, 140, 100) + txt(140, 112, 'X');
    }
    return svg(200, q ? 120 : 108, txt(6, 22, 'X', 'start') + txt(188, 22, 'Y', 'end') + s);
  }
  var MOVES = {
    sumAfterToBefore: { inv: true, text: 'Het sommatiepunt schuift van <b>achter</b> naar <b>vóór</b> het blok.', why: 'Z liep eerst niet door het blok; nu wel. Dat hef je op met de inverse.' },
    sumBeforeToAfter: { inv: false, text: 'Het sommatiepunt schuift van <b>vóór</b> naar <b>achter</b> het blok.', why: 'Z liep eerst wél door het blok; dat moet hij in de nieuwe vorm nog steeds.' },
    tapAfterToBefore: { inv: false, text: 'Het aftakpunt schuift van <b>achter</b> naar <b>vóór</b> het blok.', why: 'De aftakking gaf het signaal ná het blok; dat signaal moet je nu zelf maken.' },
    tapBeforeToAfter: { inv: true, text: 'Het aftakpunt schuift van <b>vóór</b> naar <b>achter</b> het blok.', why: 'De aftakking gaf het signaal vóór het blok; na het blok moet je de bewerking ongedaan maken.' }
  };

  function frac(a, b) { return '$\\frac{' + a + '}{' + b + '}$'; }
  function mcOf(R, prompt, right, wrong, explain, figure) {
    var seen = {}, options = [];
    seen[right] = true;
    wrong.forEach(function (w) { if (!seen[w] && options.length < 3) { seen[w] = true; options.push(w); } });
    options = R.shuffle(options.concat([right]));
    var q = { type: 'mc', prompt: prompt, options: options, answer: options.indexOf(right), explain: explain };
    if (figure) q.figure = figure;
    return q;
  }

  var TOPO = [
    { name: 'nested', fig: function () { return figNested('−', false); },
      right: frac('G_1G_2', '1+G_2H_1+G_1G_2H_2'),
      wrong: [frac('G_1G_2', '1+G_1H_1+G_1G_2H_2'), frac('G_1G_2', '1+G_1G_2H_1H_2'), frac('G_1G_2', '1−G_2H_1−G_1G_2H_2'), frac('G_1G_2', '1+G_2H_1+G_2H_2')],
      why: 'Eerst de binnenlus: $\\frac{G_2}{1+G_2H_1}$. Die staat in serie met $G_1$, met $H_2$ als terugkoppeling.',
      val: function (v) { return v.g1 * v.g2 / (1 + v.g2 * v.h1 + v.g1 * v.g2 * v.h2); }, vars: ['g1', 'g2', 'h1', 'h2'] },
    { name: 'nestedpos', fig: function () { return figNested('+', true); },
      right: frac('G_1G_2', '1−G_2H_1+G_1G_2'),
      wrong: [frac('G_1G_2', '1+G_2H_1+G_1G_2'), frac('G_1G_2', '1−G_2H_1−G_1G_2'), frac('G_1G_2', '1−G_1H_1+G_1G_2'), frac('G_1G_2', '1+G_1G_2H_1')],
      why: 'De binnenlus is een meekoppeling: $\\frac{G_2}{1−G_2H_1}$. De buitenlus is een gewone eenheidstegenkoppeling.',
      val: function (v) { return v.g1 * v.g2 / (1 - v.g2 * v.h1 + v.g1 * v.g2); }, vars: ['g1', 'g2', 'h1'] },
    { name: 'parfb', fig: figParFb,
      right: frac('G', '1+G(H_1+H_2)'),
      wrong: [frac('G', '1+GH_1H_2'), frac('G', '1+GH_1+H_2'), frac('G', '1−G(H_1+H_2)'), frac('G(H_1+H_2)', '1+G(H_1+H_2)')],
      why: 'De parallelle takken tel je op tot $H=H_1+H_2$; daarna de gewone terugkoppelformule.',
      val: function (v) { return v.g1 / (1 + v.g1 * (v.h1 + v.h2)); }, vars: ['g1', 'h1', 'h2'] },
    { name: 'parfwd', fig: figParFwd,
      right: frac('(G_1+G_2)G_3', '1+(G_1+G_2)G_3'),
      wrong: [frac('G_1G_2G_3', '1+G_1G_2G_3'), frac('(G_1+G_2)G_3', '1+G_3'), frac('G_1+G_2+G_3', '1+G_1+G_2+G_3'), frac('(G_1+G_2)G_3', '1−(G_1+G_2)G_3')],
      why: 'Parallel: $G_1+G_2$. Serie met $G_3$. Dan eenheidstegenkoppeling.',
      val: function (v) { var f = (v.g1 + v.g2) * v.g3; return f / (1 + f); }, vars: ['g1', 'g2', 'g3'] },
    { name: 'tapin', fig: function () { return figTap(false); },
      right: frac('G_1G_2', '1+G_1H_1'),
      wrong: [frac('G_1G_2', '1+G_1G_2H_1'), frac('G_1', '1+G_1H_1'), frac('G_1G_2', '1+G_2H_1'), frac('G_1G_2', '1−G_1H_1')],
      why: 'De aftakking zit vóór $G_2$, dus $G_2$ ligt buiten de lus: $\\frac{G_1}{1+G_1H_1}\\cdot G_2$.',
      val: function (v) { return v.g1 * v.g2 / (1 + v.g1 * v.h1); }, vars: ['g1', 'g2', 'h1'] },
    { name: 'tapout', fig: function () { return figTap(true); },
      right: frac('G_1G_2', '1+G_1G_2H_1'),
      wrong: [frac('G_1G_2', '1+G_1H_1'), frac('G_1G_2', '1+H_1'), frac('G_1', '1+G_1G_2H_1'), frac('G_1G_2', '1−G_1G_2H_1')],
      why: 'De aftakking zit achter $G_2$, dus de hele serie $G_1G_2$ ligt in de lus.',
      val: function (v) { return v.g1 * v.g2 / (1 + v.g1 * v.g2 * v.h1); }, vars: ['g1', 'g2', 'h1'] }
  ];
  var VARNAME = { g1: 'G_1', g2: 'G_2', g3: 'G_3', h1: 'H_1', h2: 'H_2' };

  /* ================= les 1 ================= */
  var l1 = {
    id: 'u09.l1', title: 'Blokken, sommatie- en aftakpunten', minutes: 10, exam: 1, size: 10,
    theory: [
      { title: 'De drie symbolen', html: String.raw`<ul><li><b>Blok</b>: een bewerking. Uitgang = overdracht × ingang: $Y(s)=G(s)\,U(s)$.</li><li><b>Sommatiepunt</b> (summing point): telt signalen op of trekt ze af, volgens de tekens bij de pijlen.</li><li><b>Aftakpunt</b> (take-off point): het signaal gaat twee kanten op en blijft overal <i>gelijk</i> (het wordt niet verdeeld).</li></ul><p>De <b>overdrachtsfunctie</b> (transfer function) is de verhouding uitgang/ingang in het s-domein bij beginvoorwaarden nul.</p>` },
      { title: 'De standaardsignalen', html: P.fig('loop', { c: 'G_R', g: 'G_P', h: 'G_G', r: 'R', y: 'Y', e: 'E', u: 'U', z: 'Z', d: 'V' }) + String.raw`<p>$R$ instelwaarde (soms $X$), $E$ fout, $U$ stuursignaal, $V$ storing, $Y$ uitgang, $Z$ meetsignaal. $G_R$ regelaar, $G_P$ proces, $G_G$ gever (sensor).</p>$$E=R-Z \qquad Z=G_G\,Y$$` }
    ],
    questions: [
      { id: 'u09.l1.q1', type: 'fill', figure: P.fig('loop', { c: 'G_R', g: 'G_P', h: 'G_G', r: 'R', y: 'Y', e: 'E', u: 'U', z: 'Z' }), text: 'E is de {0}, U is het {1} en Z is het {2}.', blanks: [{ options: ['fout', 'storing', 'uitgang'], answer: 0 }, { options: ['stuursignaal', 'meetsignaal', 'setpoint'], answer: 0 }, { options: ['meetsignaal', 'stuursignaal', 'storing'], answer: 0 }], explain: 'E na de comparator, U na de regelaar, Z na de sensor.' },
      { id: 'u09.l1.q2', type: 'tf', statement: 'Bij een aftakpunt wordt het signaal over de twee takken verdeeld, zodat elke tak de helft krijgt.', answer: false, explain: 'Een signaal is informatie: beide takken krijgen dezelfde waarde.' },
      { id: 'u09.l1.q3', type: 'match', prompt: 'Koppel symbool en functie.', pairs: [['Blok', 'vermenigvuldigen met een overdracht'], ['Sommatiepunt', 'signalen optellen of aftrekken'], ['Aftakpunt', 'hetzelfde signaal naar twee plaatsen'], ['Pijl', 'richting van het signaal']], explain: 'Met deze vier elementen teken je elk blokschema.' },
      { id: 'u09.l1.q4', type: 'mc', prompt: 'Een blok met overdracht $G$ krijgt $U$ als ingang. Wat is de uitgang?', options: ['$G\\cdot U$', '$G+U$', '$\\frac{U}{G}$', '$G−U$'], answer: 0, explain: '$Y(s)=G(s)U(s)$.' },
      { id: 'u09.l1.q5', type: 'tiles', prompt: 'Bouw de vergelijking van de comparator in een lus met tegenkoppeling.', answer: ['$E$', '$=$', '$R$', '$−$', '$Z$'], distractors: ['$+$', '$Y$', '$U$'], explain: '$E=R−Z$ met $Z=G_GY$.' }
    ],
    generators: [
      { id: 'u09.g.sum', title: 'Uitgang van een sommatiepunt', weight: 2, gen: function (R) {
        var a = R.int(2, 20), b = R.int(1, 15), c = R.int(1, 15), s1 = R.sign(), s2 = R.sign();
        var out = a + s1 * b + s2 * c;
        var sg = function (s) { return s > 0 ? '+' : '−'; };
        return { type: 'num', tol: { abs: 0.001, rel: 0 }, prompt: String.raw`Een sommatiepunt heeft drie ingangen: $a=${a}$ (teken +), $b=${b}$ (teken ${sg(s1)}) en $c=${c}$ (teken ${sg(s2)}). Wat is de uitgang?`, answer: out, explain: String.raw`$${a} ${sg(s1)} ${b} ${sg(s2)} ${c} = ${F.num(out)}$.` };
      } },
      { id: 'u09.g.walk', title: 'Loop de lus rond', weight: 3, gen: function (R) {
        var gr = R.pick([2, 3, 4, 5, 10]), h = R.pick([0.1, 0.2, 0.5, 1, 2]), y = R.int(2, 20), r = R.int(10, 60);
        var z = h * y, e = r - z, u = gr * e;
        var ask = R.int(0, 2);
        var names = ['Z', 'E', 'U'], vals = [z, e, u];
        return { type: 'num', tol: { rel: 0.005, abs: 0.001 }, figure: P.fig('loop', { c: 'G_R', g: 'G_P', h: 'G_G', r: 'R', y: 'Y', e: 'E', u: 'U', z: 'Z' }), prompt: String.raw`Op een zeker moment is $R=${r}$ en $Y=${y}$, met $G_R=${gr}$ en $G_G=${F.num(h)}$. Bereken $${names[ask]}$.`, answer: vals[ask], explain: String.raw`$Z=G_GY=${F.num(z)}$, $E=R−Z=${F.num(e)}$, $U=G_RE=${F.num(u)}$.` };
      } },
      { id: 'u09.g.signal', title: 'Welk signaal staat hier?', weight: 2, variety: 6, gen: function (R) {
        var keys = [['r', 'R', 'de instelwaarde'], ['e', 'E', 'de fout'], ['u', 'U', 'het stuursignaal'], ['d', 'V', 'de storing'], ['y', 'Y', 'de uitgang'], ['z', 'Z', 'het meetsignaal']];
        var hide = R.pick(keys);
        var o = { c: 'G_R', g: 'G_P', h: 'G_G', r: 'R', y: 'Y', e: 'E', u: 'U', z: 'Z', d: 'V' };
        o[hide[0]] = '?';
        var options = ['$R$', '$E$', '$U$', '$V$', '$Y$', '$Z$'];
        var right = '$' + hide[1] + '$';
        return mcOf(R, 'Welk signaal hoort op de plaats van het vraagteken?', right, R.shuffle(options.filter(function (x) { return x !== right; })), 'Daar staat ' + hide[2] + ' $' + hide[1] + '$.', P.fig('loop', o));
      } },
      { id: 'u09.g.back', title: 'Terugrekenen door een blok', weight: 1, gen: function (R) {
        var g1 = R.pick([2, 4, 5, 8]), g2 = R.pick([0.5, 3, 6, 10]), y = R.int(2, 50) * 3;
        var u = y / (g1 * g2);
        return { type: 'num', tol: { rel: 0.005 }, figure: P.fig('series', { blocks: ['G_1', 'G_2'] }), prompt: String.raw`Twee blokken in serie: $G_1=${g1}$ en $G_2=${F.num(g2)}$. De uitgang is ${y}. Hoe groot is de ingang?`, answer: u, explain: String.raw`$Y=G_1G_2R$, dus $R=\frac{${y}}{${g1}\cdot${F.num(g2)}}=${F.num(u)}$.` };
      } }
    ]
  };

  /* ================= les 2 ================= */
  var l2 = {
    id: 'u09.l2', title: 'Serie en parallel', minutes: 12, exam: 2, size: 10,
    theory: [
      { title: 'Serie', html: P.fig('series', { blocks: ['G_1', 'G_2'] }) + String.raw`<p>Blokken achter elkaar <b>vermenigvuldig</b> je:</p>$$G=G_1\cdot G_2$$` },
      { title: 'Parallel', html: P.fig('parallel', { blocks: ['G_1', 'G_2'] }) + String.raw`<p>Takken die hetzelfde signaal krijgen en aan het eind worden samengeteld, <b>tel</b> je op (let op de tekens):</p>$$G=G_1\pm G_2$$<p>Bij breuken maak je gelijknamig: $\frac{1}{s+1}+\frac{2}{s+3}=\frac{(s+3)+2(s+1)}{(s+1)(s+3)}=\frac{3s+5}{s^2+4s+3}$.</p>` }
    ],
    questions: [
      { id: 'u09.l2.q1', type: 'mc', prompt: 'Wat is de vervangingsoverdracht van twee blokken in serie?', options: ['$G_1G_2$', '$G_1+G_2$', '$\\frac{G_1}{G_2}$', '$\\frac{G_1}{1+G_2}$'], answer: 0, explain: 'In serie vermenigvuldig je.' },
      { id: 'u09.l2.q2', type: 'mc', figure: P.fig('parallel', { blocks: ['G_1', 'G_2'], signs: ['+', '−'] }), prompt: 'Wat is $Y/R$?', options: ['$G_1−G_2$', '$G_1+G_2$', '$G_1G_2$', '$\\frac{G_1}{1+G_1G_2}$'], answer: 0, explain: 'Parallel met een minteken bij de onderste tak.' },
      { id: 'u09.l2.q3', type: 'tf', statement: 'Voor lineaire blokken in serie maakt de volgorde niet uit voor de totale overdracht (bij SISO).', answer: true, explain: 'Vermenigvuldigen is commutatief: $G_1G_2=G_2G_1$.' },
      { id: 'u09.l2.q4', type: 'tiles', prompt: 'Stel $G_1=\\frac{1}{s}$ en $G_2=\\frac{1}{s+2}$ in serie. Bouw de noemer.', answer: ['$s^2$', '$+$', '$2s$'], distractors: ['$2$', '$s$', '$−$'], explain: '$s(s+2)=s^2+2s$.' },
      { id: 'u09.l2.q5', type: 'mc', prompt: 'Twee parallelle blokken hebben $G_1=3$ en $G_2=\\frac{2}{s}$. Wat is de som?', options: ['$\\frac{3s+2}{s}$', '$\\frac{6}{s}$', '$\\frac{5}{s}$', '$\\frac{3+2}{s+1}$'], answer: 0, explain: '$3+\\frac{2}{s}=\\frac{3s+2}{s}$. Dit is precies een PI-regelaar.' }
    ],
    generators: [
      { id: 'u09.g.series', title: 'Serie van twee eerste-orde blokken', weight: 3, gen: function (R) {
        var k1 = R.int(2, 6), k2 = R.int(2, 6), a = R.int(1, 6), b = R.int(1, 6);
        var right = '$' + M.tfStr([k1 * k2], [1, a + b, a * b]) + '$';
        return mcOf(R, String.raw`Wat is de serieschakeling van $G_1=\frac{${k1}}{s+${a}}$ en $G_2=\frac{${k2}}{s+${b}}$?`, right, [
          '$' + M.tfStr([k1 + k2], [1, a + b, a * b]) + '$',
          '$' + M.tfStr([k1 * k2], [2, a + b]) + '$',
          '$' + M.tfStr([k1 * k2], [1, a * b, a + b]) + '$',
          '$' + M.tfStr([k1 * k2], [1, a + b]) + '$',
          '$' + M.tfStr([k1 * k2], [1, a + b + 1, a * b]) + '$'
        ], String.raw`$G_1G_2=\frac{${k1}\cdot${k2}}{(s+${a})(s+${b})}=${M.tfStr([k1 * k2], [1, a + b, a * b])}$.`);
      } },
      { id: 'u09.g.parallel', title: 'Parallel gelijknamig maken', weight: 3, gen: function (R) {
        var k1 = R.int(1, 6), k2 = R.int(1, 6), a = R.int(1, 5), b = a;
        for (var i = 0; i < 20 && b === a; i++) b = R.int(1, 8);
        var c1 = k1 + k2, c0 = k1 * b + k2 * a;
        var ask = R.bool();
        return { type: 'num', tol: { abs: 0.001, rel: 0 }, figure: P.fig('parallel', { blocks: ['G_1', 'G_2'] }), prompt: String.raw`$G_1=\frac{${k1}}{s+${a}}$ en $G_2=\frac{${k2}}{s+${b}}$ staan parallel (+). Schrijf $Y/R=\frac{c_1s+c_0}{(s+${a})(s+${b})}$. Bepaal $${ask ? 'c_1' : 'c_0'}$.`, answer: ask ? c1 : c0, explain: String.raw`Teller: $${k1}(s+${b})+${k2}(s+${a})=${M.polyStr([c1, c0])}$.` };
      } },
      { id: 'u09.g.mixed', title: 'Serie en parallel gecombineerd', weight: 2, gen: function (R) {
        var a = R.int(2, 9), b = R.int(1, 8), c = R.pick([2, 3, 5, 0.5]), minus = R.bool();
        var v = (a + (minus ? -b : b)) * c;
        return { type: 'num', tol: { abs: 0.001, rel: 0.005 }, prompt: String.raw`$G_1=${a}$ en $G_2=${b}$ staan parallel (de tak van $G_2$ met teken ${minus ? '−' : '+'}), daarachter in serie $G_3=${F.num(c)}$. Wat is de totale versterking?`, answer: v, explain: String.raw`$(G_1 ${minus ? '−' : '+'} G_2)\,G_3=(${a} ${minus ? '−' : '+'} ${b})\cdot${F.num(c)}=${F.num(v)}$.` };
      } },
      { id: 'u09.g.dcseries', title: 'Statische versterking van een keten', weight: 2, gen: function (R) {
        var k = [R.int(2, 9), R.int(2, 9), R.pick([0.1, 0.2, 0.5])], t1 = R.int(1, 9), t2 = R.int(2, 12);
        var v = k[0] * k[1] * k[2];
        return { type: 'num', tol: { rel: 0.01 }, figure: P.fig('series', { blocks: ['G_1', 'G_2', 'G_3'] }), prompt: String.raw`$G_1=\frac{${k[0]}}{1+${t1}s}$, $G_2=\frac{${k[1]}}{1+${t2}s}$, $G_3=${F.num(k[2])}$. Wat is de statische versterking van de keten ($s=0$)?`, answer: v, explain: String.raw`Bij $s=0$: $${k[0]}\cdot${k[1]}\cdot${F.num(k[2])}=${F.num(v)}$.` };
      } }
    ]
  };

  /* ================= les 3 ================= */
  var l3 = {
    id: 'u09.l3', title: 'De gesloten lus: G/(1+GH)', minutes: 15, exam: 3, size: 10,
    theory: [
      { title: 'Afleiding', html: P.fig('loop', { c: '', g: 'G', h: 'H', r: 'R', y: 'Y', e: 'E', z: 'Z' }) + String.raw`<p>Drie vergelijkingen: $E=R−Z$, $Y=GE$, $Z=HY$. Invullen:</p>$$Y=G(R−HY) \Rightarrow Y(1+GH)=GR \Rightarrow \frac{Y}{R}=\frac{G}{1+GH}$$<p>Bij <b>meekoppeling</b> (plusteken in het sommatiepunt) wordt de noemer $1−GH$.</p>` },
      { title: 'Met regelaar en proces', html: String.raw`<p>Staat in de voorwaartse tak een regelaar $G_c$ en een proces $G$, dan is de voorwaartse tak $G_cG$:</p>$$\frac{Y}{R}=\frac{G_cG}{1+G_cGH}$$<p>Onthoud: <b>voorwaarts</b> gedeeld door <b>1 + de hele lus</b>.</p>` },
      { title: 'Voorbeeld (tentamenstijl)', html: String.raw`<p>$G=\frac{1}{1+\tau s}$, P-regelaar $K_p$, $H=1$:</p>$$\frac{Y}{R}=\frac{K_p}{\tau s+1+K_p}$$<p>De statische versterking is $\frac{K_p}{1+K_p}$ en de nieuwe tijdconstante $\frac{\tau}{1+K_p}$: <b>sneller</b>, maar met een blijvende fout. Bij een eenheidsstap:</p>$$y(t)=\frac{K_p}{1+K_p}\left(1−e^{−(1+K_p)t/\tau}\right)$$` }
    ],
    questions: [
      { id: 'u09.l3.q1', type: 'mc', figure: P.fig('loop', { c: '', g: 'G', h: 'H', r: 'R', y: 'Y' }), prompt: 'Wat is $Y/R$?', options: ['$\\frac{G}{1+GH}$', '$\\frac{G}{1−GH}$', '$\\frac{GH}{1+G}$', '$\\frac{1}{1+GH}$'], answer: 0, explain: 'Voorwaarts gedeeld door 1 plus de lusoverdracht.' },
      { id: 'u09.l3.q2', type: 'tiles', prompt: 'Bouw de noemer van $Y/R$ bij tegenkoppeling.', answer: ['$1$', '$+$', '$G$', '$H$'], alt: [['$1$', '$+$', '$H$', '$G$']], distractors: ['$−$', '$R$', '$Y$'], explain: '$1+GH$.' },
      { id: 'u09.l3.q3', type: 'order', prompt: 'Zet de afleiding van de gesloten-lusoverdracht in volgorde.', items: ['$E=R−HY$', '$Y=GE$', '$Y=GR−GHY$', '$Y(1+GH)=GR$', '$\\frac{Y}{R}=\\frac{G}{1+GH}$'], explain: 'Elimineer $E$ en breng alle termen met $Y$ naar één kant.' },
      { id: 'u09.l3.q4', type: 'tf', statement: 'Als $|GH|$ heel groot is, wordt $Y/R$ ongeveer gelijk aan $1/H$.', answer: true, explain: '$\\frac{G}{1+GH}\\approx\\frac{G}{GH}=\\frac{1}{H}$. De sensor bepaalt dan de nauwkeurigheid.' },
      { id: 'u09.l3.q5', type: 'mc', figure: P.fig('loop', { c: '', g: 'G', h: 'H', r: 'R', y: 'Y', sign: '+' }), prompt: 'Let op het teken. Wat is $Y/R$?', options: ['$\\frac{G}{1−GH}$', '$\\frac{G}{1+GH}$', '$\\frac{G}{GH−1}$', '$G(1+H)$'], answer: 0, explain: 'Meekoppeling geeft $1−GH$ in de noemer.' },
      { id: 'u09.l3.q6', type: 'mc', figure: P.fig('loop', { c: '', g: 'G', h: '', r: 'R', y: 'Y', e: 'E' }), prompt: 'Eenheidsterugkoppeling. Wat is $E/R$?', options: ['$\\frac{1}{1+G}$', '$\\frac{G}{1+G}$', '$1−G$', '$\\frac{1}{G}$'], answer: 0, explain: '$E=R−Y=R−\\frac{G}{1+G}R=\\frac{1}{1+G}R$.' }
    ],
    generators: [
      { id: 'u09.g.fbgain', title: 'Statische versterking gesloten lus', weight: 3, gen: function (R) {
        var g = R.pick([4, 5, 8, 10, 20, 50]), h = R.pick([0.1, 0.2, 0.5, 1, 2]);
        var t = g / (1 + g * h);
        return Q.mcNum(R, { prompt: String.raw`$G=${g}$ en $H=${F.num(h)}$ met tegenkoppeling. Bereken $Y/R$.`, value: t, wrong: [g / (1 + h), g * h / (1 + g * h), 1 / (1 + g * h)], explain: String.raw`$\frac{G}{1+GH}=\frac{${g}}{1+${F.num(g * h)}}=${F.num(t)}$.` });
      } },
      { id: 'u09.g.fbfirst', title: 'Nieuwe tijdconstante en versterking', weight: 3, gen: function (R) {
        var k = R.pick([1, 2, 3, 5]), tau = R.pick([2, 4, 6, 10, 12, 20]), kp = R.pick([1, 2, 3, 4, 9, 19]);
        var wantTau = R.bool();
        var v = wantTau ? tau / (1 + kp * k) : kp * k / (1 + kp * k);
        return { type: 'num', tol: { rel: 0.01 }, unit: wantTau ? 's' : '', figure: P.fig('loop', { c: 'K_p', g: '\\frac{' + (k === 1 ? '1' : k) + '}{1+' + tau + 's}', h: '', r: 'R', y: 'Y' }), prompt: wantTau ? 'Wat is de tijdconstante van de gesloten lus?' : 'Wat is de statische versterking van de gesloten lus?', answer: v, explain: String.raw`$\frac{Y}{R}=\frac{${kp * k}}{${tau}s+${1 + kp * k}}=\frac{${F.num(kp * k / (1 + kp * k))}}{1+${F.num(tau / (1 + kp * k))}s}$. Dus versterking ${F.num(kp * k / (1 + kp * k))} en tijdconstante ${F.num(tau / (1 + kp * k))} s.` };
      } },
      { id: 'u09.g.stepP', title: 'Staprespons met P-regelaar', weight: 3, gen: function (R) {
        var kp = R.pick([1, 2, 3, 4, 5]), tau = R.pick([1, 2, 3, 5, 10]);
        var tcl = tau / (1 + kp), t = Number((tcl * R.pick([0.5, 1, 1.5, 2, 3])).toPrecision(2));
        var y = kp / (1 + kp) * (1 - Math.exp(-t / tcl));
        return { type: 'num', tol: { rel: 0.02 }, figure: P.fig('loop', { c: 'K_p', g: '\\frac{1}{1+' + tau + 's}', h: '', r: 'R', y: 'Y' }), prompt: String.raw`Op $t=0$ komt een eenheidsstap op de ingang en $K_p=${kp}$. Bereken $y(t)$ op $t=${F.num(t)}$ s (3 cijfers).`, answer: y, explain: String.raw`$\frac{Y}{R}=\frac{${kp}}{${tau}s+${kp + 1}}$, dus $y(t)=\frac{${kp}}{${kp + 1}}(1−e^{−${F.num((1 + kp) / tau)}t})$. Op $t=${F.num(t)}$: $y=${F.num(y)}$.` };
      } },
      { id: 'u09.g.fbtf', title: 'Gesloten-lusoverdracht opstellen', weight: 2, gen: function (R) {
        var k = R.int(2, 9), a = R.int(2, 8), b = R.int(1, 9), h = R.int(2, 5);
        var right = '$' + M.tfStr([k], [1, a, b + k * h]) + '$';
        return mcOf(R, String.raw`$G(s)=\frac{${k}}{${M.polyStr([1, a, b])}}$ met tegenkoppeling $H=${h}$. Wat is $Y/R$?`, right, [
          '$' + M.tfStr([k], [1, a, b + k]) + '$',
          '$' + M.tfStr([k * h], [1, a, b + k * h]) + '$',
          '$' + M.tfStr([k], [1, a, b + h]) + '$',
          '$' + M.tfStr([k], [1, a, b - k * h]) + '$',
          '$' + M.tfStr([k], [1, a + k * h, b]) + '$'
        ], String.raw`$\frac{G}{1+GH}=\frac{${k}}{${M.polyStr([1, a, b])}+${k}\cdot${h}}=${M.tfStr([k], [1, a, b + k * h])}$.`);
      } },
      { id: 'u09.g.pitf', title: 'Gesloten lus met PI-regelaar', weight: 3, gen: function (R) {
        var kp = R.int(1, 6), ki = R.int(2, 9), tau = R.int(2, 8);
        var right = '$' + M.tfStr([kp, ki], [tau, 1 + kp, ki]) + '$';
        return mcOf(R, String.raw`$G=\frac{1}{1+${tau}s}$, $G_c=${kp}+\frac{${ki}}{s}$ en eenheidsterugkoppeling. Wat is $Y/R$?`, right, [
          '$' + M.tfStr([kp, ki], [tau, kp, ki]) + '$',
          '$' + M.tfStr([kp, ki], [tau, 1, ki]) + '$',
          '$' + M.tfStr([ki, kp], [tau, 1 + kp, ki]) + '$',
          '$' + M.tfStr([kp, ki], [tau, 1 + ki, kp]) + '$',
          '$' + M.tfStr([ki], [tau, 1 + kp, ki]) + '$'
        ], String.raw`$G_c=\frac{${kp}s+${ki}}{s}$, dus $G_cG=\frac{${kp}s+${ki}}{s(1+${tau}s)}$. Dan $\frac{G_cG}{1+G_cG}=\frac{${kp}s+${ki}}{s(1+${tau}s)+${kp}s+${ki}}=${M.tfStr([kp, ki], [tau, 1 + kp, ki])}$.`);
      } },
      { id: 'u09.g.positive', title: 'Meekoppeling', weight: 1, gen: function (R) {
        var g = R.int(2, 12), h = Number((R.pick([0.2, 0.4, 0.5, 0.6, 0.8]) / g).toPrecision(3));
        var v = g / (1 - g * h);
        return { type: 'num', tol: { rel: 0.01 }, prompt: String.raw`Meekoppeling met $G=${g}$ en $H=${F.num(h)}$. Bereken $Y/R$.`, answer: v, explain: String.raw`$\frac{G}{1−GH}=\frac{${g}}{1−${F.num(g * h)}}=${F.num(v)}$. Naarmate $GH$ naar 1 gaat, explodeert de versterking.` };
      } },
      { id: 'u09.g.findg', title: 'Welke G hoort erbij?', weight: 2, gen: function (R) {
        var h = R.pick([0.5, 1, 2]), t = Number((R.pick([0.5, 0.6, 0.75, 0.8, 0.9, 0.95, 0.98]) / h).toPrecision(4));
        var g = t / (1 - t * h);
        return { type: 'num', tol: { rel: 0.01 }, prompt: String.raw`Een lus met tegenkoppeling $H=${F.num(h)}$ moet $Y/R=${F.num(t, 4)}$ hebben (statisch). Welke versterking $G$ is nodig?`, answer: g, explain: String.raw`$T=\frac{G}{1+GH} \Rightarrow G=\frac{T}{1−TH}=\frac{${F.num(t, 4)}}{1−${F.num(t * h)}}=${F.num(g)}$.` };
      } }
    ]
  };

  /* ================= les 4 ================= */
  var l4 = {
    id: 'u09.l4', title: 'Reductieregels', minutes: 15, exam: 2, size: 10,
    theory: [
      { title: 'Werkwijze', html: String.raw`<ol><li>Neem blokken in <b>serie</b> samen (vermenigvuldigen).</li><li>Neem <b>parallelle</b> takken samen (optellen).</li><li>Werk de <b>binnenste lus</b> weg met $\frac{G}{1\pm GH}$.</li><li>Kruisen lussen elkaar? Verschuif eerst een sommatie- of aftakpunt.</li><li>Herhaal tot er één blok over is.</li></ol>` },
      { title: 'Punten verschuiven', html: String.raw`<table><tr><th>Verschuiving</th><th>In de zijtak komt</th></tr><tr><td>sommatiepunt van achter naar vóór $G$</td><td>$\frac{1}{G}$</td></tr><tr><td>sommatiepunt van vóór naar achter $G$</td><td>$G$</td></tr><tr><td>aftakpunt van achter naar vóór $G$</td><td>$G$</td></tr><tr><td>aftakpunt van vóór naar achter $G$</td><td>$\frac{1}{G}$</td></tr></table><p>Controleer altijd: ieder pad moet na het verschuiven nog hetzelfde signaal opleveren.</p>` },
      { title: 'Alternatief: gewoon rekenen', html: String.raw`<p>Geef tussensignalen een naam ($E$, $F$, …), schrijf per blok en sommatiepunt een vergelijking op en elimineer tot alleen $R$ en $Y$ overblijven. Dit werkt altijd, ook bij kruisende lussen.</p>` }
    ],
    questions: [
      { id: 'u09.l4.q1', type: 'mc', figure: '<p>Origineel:</p>' + figMove('sumAfterToBefore', 'G', false) + '<p>Nieuw:</p>' + figMove('sumAfterToBefore', 'G', true), prompt: 'Wat hoort in het blok met het vraagteken?', options: ['$\\frac{1}{G}$', '$G$', '$1$', '$G^2$'], answer: 0, explain: 'Origineel: $Y=GX+Z$. Nieuw: $Y=G(X+?Z)$, dus $?=1/G$.' },
      { id: 'u09.l4.q2', type: 'mc', figure: '<p>Origineel:</p>' + figMove('tapAfterToBefore', 'G', false) + '<p>Nieuw:</p>' + figMove('tapAfterToBefore', 'G', true), prompt: 'Wat hoort in het blok met het vraagteken?', options: ['$G$', '$\\frac{1}{G}$', '$1$', '$1+G$'], answer: 0, explain: 'De zijtak moest $Y=GX$ geven; vóór het blok heb je alleen $X$.' },
      { id: 'u09.l4.q3', type: 'order', prompt: 'In welke volgorde reduceer je meestal een schema met geneste lussen?', items: ['Serie- en parallelblokken samennemen', 'De binnenste lus vervangen door één blok', 'Dat blok in serie nemen met de buurblokken', 'De buitenste lus vervangen'], explain: 'Van binnen naar buiten.' },
      { id: 'u09.l4.q4', type: 'tf', statement: 'Twee opeenvolgende sommatiepunten mag je van plaats verwisselen.', answer: true, explain: 'Optellen en aftrekken mag in elke volgorde, zolang de tekens meeverhuizen.' },
      { id: 'u09.l4.q5', type: 'tf', statement: 'Een aftakpunt en een sommatiepunt mag je zonder aanpassing van plaats verwisselen.', answer: false, explain: 'De aftakking krijgt dan een ander signaal (met of zonder de optelling), dus je moet compenseren.' }
    ],
    generators: [
      { id: 'u09.g.move', title: 'Punten verschuiven', weight: 2, variety: 10, gen: function (R) {
        var kind = R.pick(Object.keys(MOVES)), g = R.pick(['G', 'G_1', 'G_2', 'H', 'K']);
        var m = MOVES[kind];
        var right = m.inv ? '$\\frac{1}{' + g + '}$' : '$' + g + '$';
        var wrong = [m.inv ? '$' + g + '$' : '$\\frac{1}{' + g + '}$', '$1$', '$' + g + '^2$'];
        return mcOf(R, m.text + ' Wat hoort bij het vraagteken?', right, wrong, m.why + ' Dus ' + right + '.', '<p>Origineel:</p>' + figMove(kind, g, false) + '<p>Nieuw:</p>' + figMove(kind, g, true));
      } },
      { id: 'u09.g.reduce', title: 'Reduceer het schema', weight: 3, variety: 6, gen: function (R) {
        var t = R.pick(TOPO);
        return mcOf(R, 'Wat is $Y/R$ van dit blokschema?', t.right, R.shuffle(t.wrong), t.why + ' Resultaat: ' + t.right + '.', t.fig());
      } },
      { id: 'u09.g.reducenum', title: 'Reduceer met getallen', weight: 3, gen: function (R) {
        var t, v, val;
        for (var i = 0; i < 20; i++) {
          t = R.pick(TOPO);
          v = { g1: R.int(2, 8), g2: R.int(2, 8), g3: R.int(1, 5), h1: R.pick([0.1, 0.2, 0.5, 1, 2]), h2: R.pick([0.1, 0.5, 1, 2]) };
          if (t.name === 'nestedpos') v.h1 = Number((R.pick([0.2, 0.4, 0.5]) / v.g2).toPrecision(2));
          val = t.val(v);
          if (isFinite(val) && val > 0) break;
        }
        var given = t.vars.map(function (k) { var n = t.name === 'parfb' && k === 'g1' ? 'G' : VARNAME[k]; return '$' + n + '=' + F.num(v[k]) + '$'; }).join(', ');
        return { type: 'num', tol: { rel: 0.01 }, figure: t.fig(), prompt: 'Gegeven ' + given + '. Bereken $Y/R$.', answer: val, explain: t.why + ' Formule: ' + t.right + ' $=' + F.num(val) + '$.' };
      } },
      { id: 'u09.g.inner', title: 'Binnenlus met dynamica', weight: 2, gen: function (R) {
        var k = R.int(2, 9), a = R.int(1, 8), h = R.int(1, 5);
        return { type: 'num', tol: { abs: 0.001, rel: 0 }, figure: P.fig('loop', { c: '', g: '\\frac{' + k + '}{s+' + a + '}', h: String(h), r: 'R', y: 'Y' }), prompt: String.raw`Je vervangt deze binnenlus door $\frac{${k}}{s+p}$. Hoe groot is $p$?`, answer: a + k * h, explain: String.raw`$\frac{G}{1+GH}=\frac{${k}}{s+${a}+${k}\cdot${h}}=\frac{${k}}{s+${a + k * h}}$.` };
      } }
    ]
  };

  /* ================= les 5 ================= */
  var figD = P.fig('loop', { c: 'G_R', g: 'G_P', h: 'G_G', r: 'R', y: 'Y', e: 'E', z: 'Z', d: 'V' });
  var EXPR = [
    ['de overdracht $Y/R$ (volggedrag)', frac('G_RG_P', '1+G_RG_PG_G'), 'Voorwaarts van $R$ naar $Y$ is $G_RG_P$.'],
    ['de storingsoverdracht $Y/V$', frac('G_P', '1+G_RG_PG_G'), 'Voorwaarts van $V$ naar $Y$ is alleen $G_P$; de noemer blijft gelijk.'],
    ['de foutoverdracht $E/R$', frac('1', '1+G_RG_PG_G'), 'Voorwaarts van $R$ naar $E$ is 1.'],
    ['de lusoverdracht $G_k$', '$G_RG_PG_G$', 'De lusoverdracht is het product van alle blokken in de rondgang.'],
    ['de overdracht $Z/R$', frac('G_RG_PG_G', '1+G_RG_PG_G'), 'Voorwaarts van $R$ naar $Z$ is de hele keten $G_RG_PG_G$.']
  ];
  var l5 = {
    id: 'u09.l5', title: 'Lusoverdracht en storingen', minutes: 15, exam: 3, size: 10,
    theory: [
      { title: 'Lusoverdracht versus totale overdracht', html: figD + String.raw`<p>De <b>lusoverdracht</b> (open-loop gain) is wat je tegenkomt als je één keer rondgaat:</p>$$G_k=G_RG_PG_G$$<p>De <b>totale</b> (gesloten-lus) overdracht van setpoint naar uitgang:</p>$$G_{tot}=\frac{Y}{R}=\frac{G_RG_P}{1+G_k}$$` },
      { title: 'Storingsoverdracht', html: String.raw`<p>Zet $R=0$ en kijk van $V$ naar $Y$:</p>$$\frac{Y}{V}=\frac{G_P}{1+G_k}$$<p>Werken $R$ en $V$ tegelijk, dan tel je op (superpositie):</p>$$Y=\frac{G_RG_P}{1+G_k}R+\frac{G_P}{1+G_k}V$$<p>Vergeleken met open lus ($Y=G_PV$) wordt een storing dus $1+G_k$ keer verzwakt.</p>` },
      { title: 'Vuistregel', html: String.raw`<p>Elke gesloten-lusoverdracht is</p>$$\frac{\text{voorwaartse weg van ingang naar uitgang}}{1+G_k}$$<p>Alle overdrachten van dezelfde lus hebben dezelfde noemer, dus dezelfde polen.</p>` }
    ],
    questions: [
      { id: 'u09.l5.q1', type: 'mc', figure: figD, prompt: 'Wat is $Y/V$?', options: [frac('G_P', '1+G_RG_PG_G'), frac('G_RG_P', '1+G_RG_PG_G'), '$G_P$', frac('1', '1+G_RG_PG_G')], answer: 0, explain: 'Van $V$ naar $Y$ passeer je alleen $G_P$.' },
      { id: 'u09.l5.q2', type: 'tf', statement: '$Y/R$ en $Y/V$ van dezelfde regelkring hebben dezelfde noemer $1+G_k$.', answer: true, explain: 'De noemer hoort bij de lus, niet bij de ingang.' },
      { id: 'u09.l5.q3', type: 'mc', prompt: 'Wat gebeurt er met de invloed van een storing als je de regelaarversterking groter maakt (lus blijft stabiel)?', options: ['Die wordt kleiner', 'Die wordt groter', 'Die blijft gelijk', 'Die wordt precies nul bij elke eindige versterking'], answer: 0, explain: '$\\frac{G_P}{1+G_RG_PG_G}$ daalt als $G_R$ stijgt.' },
      { id: 'u09.l5.q4', type: 'match', figure: figD, prompt: 'Koppel de overdracht aan de formule ($G_k$ = lusoverdracht).', pairs: [['$Y/R$', '$\\frac{G_RG_P}{1+G_k}$'], ['$Y/V$', '$\\frac{G_P}{1+G_k}$'], ['$E/R$', '$\\frac{1}{1+G_k}$'], ['$G_k$', '$G_RG_PG_G$']], explain: 'Voorwaartse weg gedeeld door $1+G_k$.' },
      { id: 'u09.l5.q5', type: 'flash', front: 'Wat is het verschil tussen lusoverdracht en gesloten-lusoverdracht?', back: 'De lusoverdracht $G_k$ is het product rond de opengeknipte lus; de gesloten-lusoverdracht is wat je van ingang tot uitgang meet met de lus dicht: voorwaarts gedeeld door $1+G_k$.', explain: 'Stabiliteit en marges beoordeel je later aan $G_k$.' }
    ],
    generators: [
      { id: 'u09.g.loopgain', title: 'Lusversterking en totaal', weight: 3, gen: function (R) {
        var gr = R.pick([2, 4, 5, 10, 20]), gp = R.pick([0.5, 2, 3, 4]), gg = R.pick([0.1, 0.2, 0.5, 1]);
        var gk = gr * gp * gg, tot = gr * gp / (1 + gk), ask = R.bool();
        return { type: 'num', tol: { rel: 0.01 }, figure: figD, prompt: String.raw`$G_R=${gr}$, $G_P=${F.num(gp)}$, $G_G=${F.num(gg)}$. Bereken ${ask ? 'de lusversterking $G_k$' : 'de totale versterking $Y/R$'}.`, answer: ask ? gk : tot, explain: String.raw`$G_k=${F.num(gk)}$ en $\frac{Y}{R}=\frac{G_RG_P}{1+G_k}=\frac{${F.num(gr * gp)}}{${F.num(1 + gk)}}=${F.num(tot)}$.` };
      } },
      { id: 'u09.g.disturb', title: 'Effect van een storing', weight: 3, gen: function (R) {
        var gr = R.pick([2, 4, 9, 19, 49]), gp = R.pick([0.5, 1, 2, 4]), v = R.int(2, 20);
        var dy = gp * v / (1 + gr * gp);
        return { type: 'num', tol: { rel: 0.01 }, figure: P.fig('loop', { c: 'G_R', g: 'G_P', h: '', r: 'R', y: 'Y', d: 'V' }), prompt: String.raw`$G_R=${gr}$ en $G_P=${F.num(gp)}$. Er treedt een storing $V=${v}$ op ($R$ verandert niet). Hoeveel verandert $Y$ (statisch)?`, answer: dy, explain: String.raw`$\Delta Y=\frac{G_P}{1+G_RG_P}V=\frac{${F.num(gp)}}{1+${F.num(gr * gp)}}\cdot${v}=${F.num(dy)}$. Zonder regeling was dat ${F.num(gp * v)}.` };
      } },
      { id: 'u09.g.superpos', title: 'Setpoint én storing', weight: 2, gen: function (R) {
        var gr = R.pick([3, 4, 9]), gp = R.pick([1, 2, 3]), r = R.int(5, 30), v = R.int(1, 10) * R.sign();
        var y = (gr * gp * r + gp * v) / (1 + gr * gp);
        return { type: 'num', tol: { rel: 0.01, abs: 0.005 }, figure: P.fig('loop', { c: 'G_R', g: 'G_P', h: '', r: 'R', y: 'Y', d: 'V' }), prompt: String.raw`$G_R=${gr}$, $G_P=${gp}$, $R=${r}$ en $V=${F.num(v)}$. Bereken de statische waarde van $Y$.`, answer: y, explain: String.raw`$Y=\frac{G_RG_P R+G_P V}{1+G_RG_P}=\frac{${gr * gp * r}+(${F.num(gp * v)})}{${1 + gr * gp}}=${F.num(y)}$.` };
      } },
      { id: 'u09.g.whichtf', title: 'Herken de overdracht', weight: 3, variety: 5, gen: function (R) {
        var e = R.pick(EXPR);
        var others = EXPR.filter(function (x) { return x !== e; }).map(function (x) { return x[1]; });
        return mcOf(R, 'Wat is ' + e[0] + ' in dit schema?', e[1], R.shuffle(others), e[2] + ' Dus ' + e[1] + '.', figD);
      } },
      { id: 'u09.g.needgain', title: 'Benodigde versterking tegen storing', weight: 2, gen: function (R) {
        var gp = R.pick([1, 2, 4, 5]), factor = R.pick([5, 10, 20, 25, 50, 100]);
        var gr = (factor - 1) / gp;
        return { type: 'num', tol: { rel: 0.01 }, prompt: String.raw`$G_P=${gp}$, $G_G=1$. Een storing moet ${factor} keer zwakker doorwerken dan zonder regeling. Welke $G_R$ is nodig?`, answer: gr, explain: String.raw`Verzwakking $=1+G_RG_P=${factor}$, dus $G_R=\frac{${factor}−1}{${gp}}=${F.num(gr)}$.` };
      } }
    ]
  };

  DS.registerUnit({
    id: 'u09', order: 9, title: "Blokschema's en de gesloten lus", subtitle: 'Reduceren tot één overdracht', color: '#7C4DFF',
    icon: '▦', track: 'exam', examWeight: 3,
    lessons: [l1, l2, l3, l4, l5]
  });
})();
