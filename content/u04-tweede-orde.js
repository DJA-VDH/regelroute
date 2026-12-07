(function () {
  'use strict';
  var F = DS.F, C = DS.C, P = DS.P, r = String.raw;

  /* ---------- helpers ---------- */
  function n(x, s) { return F.num(x, s); }
  function par(x) { return x < 0 ? '(' + F.num(x) + ')' : F.num(x); }
  function lin(terms) {
    var out = '';
    terms.forEach(function (t) {
      var c = t[0], s = t[1];
      if (!c) return;
      var mag = F.num(Math.abs(c));
      var body = s ? (mag === '1' ? s : mag + s) : mag;
      if (!out) out = (c < 0 ? '−' : '') + body;
      else out += (c < 0 ? ' − ' : ' + ') + body;
    });
    return out || '0';
  }
  function de(a, b, c) { return lin([[a, "y''"], [b, "y'"], [c, 'y']]); }
  function ex(k) { return 'e^{' + (k ? lin([[k, 'x']]) : '0x') + '}'; }
  function charEq(a, b, c) { return lin([[a, 'm^2'], [b, 'm'], [c, '']]) + '=0'; }
  function mc(R, prompt, right, wrongs, explain, extra) {
    var opts = [right];
    wrongs.forEach(function (w) { if (opts.length < 4 && opts.indexOf(w) < 0) opts.push(w); });
    var sh = R.shuffle(opts);
    return Object.assign({ type: 'mc', prompt: prompt, options: sh, answer: sh.indexOf(right), explain: explain }, extra || {});
  }
  function num(prompt, answer, explain, extra) {
    var q = { type: 'num', prompt: prompt, answer: answer, explain: explain };
    if (answer === 0) q.tol = { abs: 0.01 };
    return Object.assign(q, extra || {});
  }
  function gen(id, title, weight, fn, variety) {
    var g = { id: id, title: title, weight: weight, gen: fn };
    if (variety !== undefined) g.variety = variety;
    return g;
  }
  function qs(lesson, list) {
    return list.map(function (q, i) { q.id = lesson + '.q' + (i + 1); return q; });
  }
  /* two different non-zero integer roots */
  function twoRoots(R, lo, hi) {
    var a = R.int(lo, hi) || -1, b = R.int(lo, hi) || -2;
    for (var i = 0; i < 20 && (b === a || !b); i++) b = R.int(lo, hi);
    if (b === a || !b) b = a === -1 ? -2 : -1;
    return a < b ? [a, b] : [b, a];
  }
  var realForm = function (m1, m2) { return '$y=A' + ex(m1) + '+B' + ex(m2) + '$'; };
  var repForm = function (m) { return '$y=A' + ex(m) + '+Bx' + ex(m) + '$'; };
  var cplxForm = function (al, be) { return '$y=' + (al ? ex(al) : '') + '(A\\cos ' + lin([[be, 'x']]) + '+B\\sin ' + lin([[be, 'x']]) + ')$'; };

  /* random homogeneous equation of each kind */
  function randomCase(R, kind) {
    if (kind === 0) {
      var m = twoRoots(R, -6, 4);
      if (m[0] + m[1] === 0) m = [m[0], m[1] + 1 || 1 + m[1] + 1];
      return { kind: 0, b: -(m[0] + m[1]), c: m[0] * m[1], m: m };
    }
    if (kind === 1) {
      var p = R.int(1, 7) * (R.bool(0.8) ? -1 : 1);
      return { kind: 1, b: -2 * p, c: p * p, m: [p, p] };
    }
    var al = -R.int(0, 4), be = R.int(1, 6);
    return { kind: 2, b: -2 * al, c: al * al + be * be, al: al, be: be };
  }
  function solutionOf(k) {
    if (k.kind === 0) return realForm(k.m[0], k.m[1]);
    if (k.kind === 1) return repForm(k.m[0]);
    return cplxForm(k.al, k.be);
  }
  function rootsText(k) {
    if (k.kind === 0) return r`$m_1=${n(k.m[0])}$, $m_2=${n(k.m[1])}$`;
    if (k.kind === 1) return r`dubbele wortel $m=${n(k.m[0])}$`;
    return k.al ? r`$m=${n(k.al)}\pm ${n(k.be)}j$` : r`$m=\pm ${n(k.be)}j$`;
  }

  /* ============ l1: karakteristieke vergelijking ============ */
  var l1 = {
    id: 'u04.l1', title: 'De karakteristieke vergelijking', minutes: 15, exam: 3,
    theory: [
      { title: 'Lineaire DV van de 2e orde', html: r`<p>We lossen DV's op met constante coëfficiënten: $a y''+b y'+c y=f(x)$. Is $f(x)=0$, dan is ze <b>homogeen</b>.</p><p>Zijn $y_1$ en $y_2$ oplossingen van de homogene DV, dan is elke combinatie $Ay_1+By_2$ dat ook (omdat differentiëren lineair is).</p>` },
      { title: 'De proefoplossing', html: r`<p>Probeer $y=Ae^{mx}$. Dan $y'=mAe^{mx}$ en $y''=m^2Ae^{mx}$. Invullen en delen door $Ae^{mx}$ geeft de <b>karakteristieke vergelijking</b> (characteristic / auxiliary equation):</p>$$am^2+bm+c=0$$` },
      { title: 'Wortels vinden', html: r`$$m=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$$<p>De <b>discriminant</b> $D=b^2-4ac$ bepaalt het soort wortels: $D\gt 0$ twee reële, $D=0$ één dubbele, $D\lt 0$ een complex toegevoegd paar $\alpha\pm j\beta$.</p>` }
    ],
    questions: qs('u04.l1', [
      { type: 'mc', prompt: r`Welke karakteristieke vergelijking hoort bij $y''-5y'+6y=0$?`, options: [r`$m^2-5m+6=0$`, r`$m^2+5m+6=0$`, r`$6m^2-5m+1=0$`, r`$m^2-5m=6$`], answer: 0, explain: r`$y''\to m^2$, $y'\to m$, $y\to 1$.` },
      { type: 'tf', statement: r`Als $y_1$ en $y_2$ de homogene DV oplossen, dan lost $3y_1-2y_2$ haar ook op.`, answer: true, explain: 'Elke lineaire combinatie is weer een oplossing.' },
      { type: 'order', prompt: 'Zet het oplossen van een homogene DV op volgorde.', items: [r`Vul de proefoplossing $y=Ae^{mx}$ in`, r`Deel door $Ae^{mx}$`, r`Los de karakteristieke vergelijking op`, 'Kies de oplossingsvorm die bij de wortels past', 'Bepaal A en B met de beginvoorwaarden'], explain: 'Eerst de wortels, dan de vorm, dan de constanten.' },
      { type: 'mc', prompt: r`Wat is $D$ van $am^2+bm+c=0$?`, options: [r`$b^2-4ac$`, r`$b^2+4ac$`, r`$4ac-b$`, r`$\sqrt{b^2-4ac}$`], answer: 0, explain: 'De discriminant is wat onder de wortel staat.' },
      { type: 'tf', statement: r`Voor $a=0$ wordt de DV van de 1e orde en is $y=Ae^{mx}$ nog steeds de oplossing.`, answer: true, explain: r`$by'+cy=0$ geeft $m=-c/b$.` }
    ]),
    generators: [
      gen('u04.g.chareq', 'Karakteristieke vergelijking opstellen', 2, function (R) {
        var a = R.int(1, 5), b = R.int(-9, 9) || 4, c = R.int(-9, 9) || 7;
        if (Math.abs(b) === Math.abs(c)) c = c + (c > 0 ? 1 : -1);
        return mc(R, r`Welke karakteristieke vergelijking hoort bij $${de(a, b, c)}=0$?`, '$' + charEq(a, b, c) + '$',
          ['$' + charEq(a, c, b) + '$', '$' + charEq(a, -b, c) + '$', '$' + charEq(c, b, a) + '$', '$' + charEq(a, b, -c) + '$'],
          r`Vervang $y''$ door $m^2$, $y'$ door $m$ en $y$ door 1.`);
      }),
      gen('u04.g.rootsreal', 'Reële wortels berekenen', 3, function (R) {
        var m = twoRoots(R, -8, 6), a = R.pick([1, 1, 2, 3]), big = R.bool();
        var b = -a * (m[0] + m[1]), c = a * m[0] * m[1];
        var v = big ? m[1] : m[0];
        return num(r`Wat is de ${big ? 'grootste' : 'kleinste'} wortel van de karakteristieke vergelijking van $${de(a, b, c)}=0$?`, v,
          r`$${charEq(a, b, c)}$ heeft wortels ${n(m[0])} en ${n(m[1])}.`, { tol: { abs: 0.01 } });
      }),
      gen('u04.g.rootscplx', 'Complexe wortels berekenen', 3, function (R) {
        var al = -R.int(1, 7), be = R.int(1, 9), askRe = R.bool();
        var b = -2 * al, c = al * al + be * be;
        return num(r`$${de(1, b, c)}=0$ heeft wortels $\alpha\pm j\beta$. Bepaal $${askRe ? r`\alpha` : r`\beta`}$ ${askRe ? '' : '(positief)'}.`, askRe ? al : be,
          r`$m=\frac{-${b}\pm\sqrt{${b * b}-${4 * c}}}{2}=${n(al)}\pm ${be}j$.`, { tol: { abs: 0.01 } });
      }),
      gen('u04.g.discr', 'Discriminant', 1, function (R) {
        var a = R.int(1, 6), b = R.int(-10, 10) || 3, c = R.int(-8, 10) || 5;
        var D = b * b - 4 * a * c;
        return num(r`Bereken de discriminant voor $${de(a, b, c)}=0$.`, D,
          r`$D=b^2-4ac=${par(b)}^2-4\cdot${a}\cdot${par(c)}=${n(D)}$.`, { tol: { abs: 0.01 } });
      }),
      gen('u04.g.fromroots', 'DV bij gegeven wortels', 2, function (R) {
        var m = twoRoots(R, -6, 6);
        if (m[0] === -m[1]) m = [m[0], m[1] + 1];
        var b = -(m[0] + m[1]), c = m[0] * m[1];
        function show(p, q) { return '$' + de(1, p, q) + '=0$'; }
        return mc(R, r`De algemene oplossing is $y=A${ex(m[0])}+B${ex(m[1])}$. Welke DV hoort erbij?`, show(b, c),
          [show(-b, c), show(b, -c), show(c, b), show(-b, -c)],
          r`$(m-${par(m[0])})(m-${par(m[1])})=${lin([[1, 'm^2'], [b, 'm'], [c, '']])}$.`);
      })
    ]
  };

  /* ============ l2: drie gevallen ============ */
  function homPlot(b, c) {
    var h = C.heun(function (t, y) { return [y[1], -b * y[1] - c * y[0]]; }, [1, 0], 0, 0.02, 400);
    return P.line({ series: [{ x: h.t, y: h.y.map(function (v) { return v[0]; }) }], xlabel: 'x', ylabel: 'y', w: 300, h: 170, ymin: -1.1, ymax: 1.2 });
  }
  var NAMES = ['overgedempt (overdamped)', 'kritisch gedempt (critically damped)', 'ondergedempt (underdamped)', 'ongedempt (undamped)'];

  var l2 = {
    id: 'u04.l2', title: 'Over-, kritisch en ondergedempt', minutes: 15, exam: 3,
    theory: [
      { title: 'Drie oplossingsvormen', html: r`<table><tr><th>wortels</th><th>algemene oplossing</th><th>naam</th></tr><tr><td>$m_1\ne m_2$ reëel</td><td>$Ae^{m_1x}+Be^{m_2x}$</td><td>overgedempt</td></tr><tr><td>$m_1=m_2=m$</td><td>$Ae^{mx}+Bxe^{mx}$</td><td>kritisch gedempt</td></tr><tr><td>$\alpha\pm j\beta$</td><td>$e^{\alpha x}(A\cos\beta x+B\sin\beta x)$</td><td>ondergedempt</td></tr></table><p>Het derde geval volgt uit de formule van Euler $e^{jx}=\cos x+j\sin x$. Met $\alpha=0$ blijft de trilling even groot: <b>ongedempt</b>.</p>` },
      { title: 'Wat zie je in de tijd?', html: r`<ul><li>Reëel negatief: geen trilling, rustig naar nul.</li><li>Kritisch: zo snel mogelijk naar nul zonder doorschot.</li><li>Complex: trilling met hoekfrequentie $\beta$, omhullende $e^{\alpha x}$.</li><li>$\alpha\gt 0$ of een positieve reële wortel: de oplossing groeit onbegrensd (instabiel).</li></ul>` + homPlot(1, 6) },
      { title: 'Koppeling met fysica', html: r`<p>Voor $m\ddot{y}+b\dot{y}+ky=0$ ligt de grens bij $b=2\sqrt{mk}$. Voor een serie-RLC bij $R=2\sqrt{L/C}$: grotere $R$ is overgedempt, kleinere $R$ ondergedempt.</p>` }
    ],
    questions: qs('u04.l2', [
      { type: 'mc', prompt: r`Algemene oplossing van $y''-6y'+9y=0$?`, options: [r`$y=Ae^{3x}+Bxe^{3x}$`, r`$y=Ae^{3x}+Be^{3x}$`, r`$y=Ae^{3x}+Be^{-3x}$`, r`$y=A\cos 3x+B\sin 3x$`], answer: 0, explain: r`$(m-3)^2=0$: dubbele wortel, dus een extra factor $x$.` },
      { type: 'mc', prompt: r`Algemene oplossing van $y''+9y=0$?`, options: [r`$y=A\cos 3x+B\sin 3x$`, r`$y=Ae^{3x}+Be^{-3x}$`, r`$y=Ae^{9x}+B$`, r`$y=Ae^{-9x}$`], answer: 0, explain: r`$m=\pm 3j$: zuivere trilling zonder demping.` },
      { type: 'mc', prompt: r`Algemene oplossing van $y''+4y'+20y=0$?`, options: [r`$y=e^{-2x}(A\cos 4x+B\sin 4x)$`, r`$y=e^{-4x}(A\cos 2x+B\sin 2x)$`, r`$y=Ae^{-2x}+Be^{-4x}$`, r`$y=e^{2x}(A\cos 4x+B\sin 4x)$`], answer: 0, explain: r`$m=-2\pm 4j$.` },
      { type: 'match', prompt: 'Koppel de wortels aan het gedrag.', pairs: [[r`$-1$ en $-5$`, 'daalt zonder trilling'], [r`$-1\pm 5j$`, 'uitdovende trilling'], [r`$\pm 5j$`, 'blijvende trilling'], [r`$+1\pm 5j$`, 'groeiende trilling']], explain: 'Het reële deel regelt groei of afname, het imaginaire deel de trilfrequentie.' },
      { type: 'tf', statement: 'Een kritisch gedempt systeem heeft geen doorschot bij een stap vanuit rust.', answer: true, explain: 'Het is de snelste respons zonder trilling.' },
      { type: 'tf', statement: r`In een serie-RLC maakt een heel kleine weerstand het systeem overgedempt.`, answer: false, explain: r`Weinig weerstand betekent weinig demping: ondergedempt.` }
    ]),
    generators: [
      gen('u04.g.classify', 'Demping bepalen', 3, function (R) {
        var k = R.int(0, 3), cs, b, c;
        if (k === 3) { b = 0; var w = R.int(1, 9); c = w * w; }
        else {
          cs = randomCase(R, k);
          if (k === 0) { var p = R.int(1, 6), q = p + R.int(1, 5); b = p + q; c = p * q; }
          else if (k === 1) { var s = R.int(1, 9); b = 2 * s; c = s * s; }
          else { b = cs.b || 2; c = cs.b ? cs.c : cs.c + 1; }
        }
        var a = R.pick([1, 1, 2, 3]);
        return { type: 'mc', fixedOrder: true, prompt: r`Hoe is $${de(a, a * b, a * c)}=0$ gedempt?`, options: NAMES, answer: k,
          explain: r`$D=b^2-4ac=${n(a * a * (b * b - 4 * c))}$` + (k === 3 ? ' en b = 0: ongedempt.' : k === 0 ? ' &gt; 0: overgedempt.' : k === 1 ? ' = 0: kritisch gedempt.' : ' &lt; 0: ondergedempt.') };
      }),
      gen('u04.g.gensol', 'Algemene oplossing kiezen', 3, function (R) {
        var k = randomCase(R, R.int(0, 2));
        var wrong;
        if (k.kind === 0) wrong = [realForm(-k.m[0], -k.m[1]), repForm(k.m[0]), cplxForm(k.m[0], Math.abs(k.m[1]))];
        else if (k.kind === 1) wrong = [realForm(k.m[0], k.m[0]), repForm(-k.m[0]), realForm(k.m[0], -k.m[0])];
        else wrong = [cplxForm(-k.al, k.be), cplxForm(-k.be, Math.abs(k.al) || 1), realForm(k.al + k.be, k.al - k.be), cplxForm(k.al, k.be + 1)];
        return mc(R, r`Wat is de algemene oplossing van $${de(1, k.b, k.c)}=0$?`, solutionOf(k), wrong,
          r`$${charEq(1, k.b, k.c)}$ geeft ` + rootsText(k) + '.');
      }),
      gen('u04.g.plotpick', 'Welke grafiek hoort bij de DV?', 2, function (R) {
        var set = [[R.pick([6, 7, 8]), R.pick([4, 5])], [R.pick([0.5, 0.8]), R.pick([9, 16])], [0, R.pick([4, 9])], [-R.pick([0.4, 0.5]), R.pick([9, 16])]];
        var a = R.int(0, 3);
        var texts = ['uitdoven zonder trilling', 'een uitdovende trilling', 'een trilling met constante amplitude', 'een groeiende trilling'];
        return { type: 'mc', layout: 'grid', prompt: r`Welke grafiek past bij $${de(1, set[a][0], set[a][1])}=0$ met $y(0)=1$, $y'(0)=0$?`,
          options: set.map(function (s) { return homPlot(s[0], s[1]); }), answer: a, explain: 'Deze wortels geven ' + texts[a] + '.' };
      }),
      gen('u04.g.critb', 'Demping voor de kritische grens', 2, function (R) {
        var m = R.pick([1, 2, 4, 5, 8]), k = R.int(2, 40) * 5;
        var v = 2 * Math.sqrt(m * k);
        return num(r`Voor welke $b$ is $${m}\ddot{y}+b\dot{y}+${k}y=0$ kritisch gedempt?`, v,
          r`$D=0 \Rightarrow b=2\sqrt{mk}=2\sqrt{${m * k}}=${n(v)}$.`);
      }),
      gen('u04.g.critr', 'Kritische weerstand van een serie-RLC', 1, function (R) {
        var L = R.pick([1, 2, 5, 10, 25, 50, 100]), C1 = R.pick([0.1, 1, 2.2, 4, 10]);
        var v = 2 * Math.sqrt(L * 1e-3 / (C1 * 1e-6));
        return num(r`Serie-RLC met $L=${L}$ mH en $C=${n(C1)}$ µF. Bij welke weerstand is de kring kritisch gedempt?`, v,
          r`$R=2\sqrt{\frac{L}{C}}=2\sqrt{\frac{${L}\cdot10^{-3}}{${n(C1)}\cdot10^{-6}}}=${n(v)}$ Ω.`, { unit: 'Ω' });
      }),
      gen('u04.g.stable', 'Dooft de oplossing uit?', 2, function (R) {
        var k = randomCase(R, R.int(0, 2)), stable;
        if (k.kind === 2) stable = k.al < 0;
        else stable = k.m[0] < 0 && k.m[1] < 0;
        return { type: 'tf', statement: r`Elke oplossing van $${de(1, k.b, k.c)}=0$ gaat naar nul voor $x\to\infty$.`, answer: stable,
          explain: 'Wortels: ' + rootsText(k) + '. ' + (stable ? 'Alle reële delen zijn negatief.' : 'Niet alle reële delen zijn negatief.') };
      })
    ]
  };

  /* ============ l3: particuliere oplossing ============ */
  var TRIAL = [
    ['k', '$C$', 'een constante'],
    ['kx', '$Cx+D$', 'een eerstegraads polynoom'],
    ['kx^2', '$Cx^2+Dx+E$', 'een tweedegraads polynoom'],
    [r`k\sin \omega x`, r`$C\cos \omega x+D\sin \omega x$`, 'zowel cosinus als sinus'],
    ['ke^{px}', '$Ce^{px}$', 'dezelfde e-macht']
  ];

  var l3 = {
    id: 'u04.l3', title: 'De particuliere oplossing', minutes: 18, exam: 3,
    theory: [
      { title: 'Inhomogene DV in drie stappen', html: r`<ol><li>Los de homogene DV op: de <b>homogene oplossing</b> $y_h$ (complementary function).</li><li>Vind één <b>particuliere oplossing</b> $y_p$ (particular integral).</li><li>Tel op: $y=y_h+y_p$.</li></ol>` },
      { title: 'Proefvorm kiezen', html: r`<table><tr><th>$f(x)$</th><th>probeer</th></tr><tr><td>$k$</td><td>$C$</td></tr><tr><td>$kx$</td><td>$Cx+D$</td></tr><tr><td>$kx^2$</td><td>$Cx^2+Dx+E$</td></tr><tr><td>$k\sin x$ of $k\cos x$</td><td>$C\cos x+D\sin x$</td></tr><tr><td>$ke^{px}$</td><td>$Ce^{px}$</td></tr></table><p>Sommen en producten mag je combineren. Zit de proefvorm al in $y_h$, vermenigvuldig haar dan met $x$.</p>` },
      { title: 'Voorbeeld', html: r`<p>$y''-5y'+6y=e^{x}(2x-3)$. Homogeen: $y_h=Ae^{2x}+Be^{3x}$. Probeer $y_p=e^{x}(Dx+E)$, vul in en vergelijk coëfficiënten: $D=1$, $E=0$. Dus $y=Ae^{2x}+Be^{3x}+xe^{x}$.</p>` }
    ],
    questions: qs('u04.l3', [
      { type: 'match', prompt: 'Koppel de ingang aan de proefvorm.', pairs: [['$7$', '$C$'], ['$3x$', '$Cx+D$'], [r`$2\cos x$`, r`$C\cos x+D\sin x$`], ['$5e^{4x}$', '$Ce^{4x}$']], explain: 'De proefvorm lijkt op de ingang en haar afgeleiden.' },
      { type: 'mc', prompt: r`$y''-3y'+2y=5e^{x}$ heeft $y_h=Ae^{x}+Be^{2x}$. Welke proefvorm?`, options: [r`$Cxe^{x}$`, r`$Ce^{x}$`, r`$Ce^{2x}$`, r`$C$`], answer: 0, explain: r`$e^{x}$ zit al in $y_h$, dus vermenigvuldig met $x$.` },
      { type: 'tf', statement: r`De algemene oplossing van een inhomogene lineaire DV is $y_h+y_p$.`, answer: true, explain: 'Homogene oplossing plus één particuliere.' },
      { type: 'tf', statement: r`Bij ingang $\sin 2x$ is de proefvorm $C\sin 2x$ altijd genoeg.`, answer: false, explain: r`De eerste afgeleide geeft een cosinus; neem $C\cos 2x+D\sin 2x$.` },
      { type: 'mc', prompt: r`Wat is de particuliere oplossing in $y''-5y'+6y=e^{x}(2x-3)$?`, options: [r`$xe^{x}$`, r`$e^{x}(2x-3)$`, r`$2xe^{x}$`, r`$e^{2x}$`], answer: 0, explain: r`Invullen van $e^{x}(Dx+E)$ geeft $D=1$ en $E=0$.` }
    ]),
    generators: [
      gen('u04.g.trial', 'Proefvorm kiezen', 2, function (R) {
        var i = R.int(0, 4), k = R.int(2, 12), p = R.int(2, 6), w = R.int(2, 5);
        var f = [String(k), k + 'x', k + 'x^2', k + r`\sin ` + w + 'x', k + 'e^{' + p + 'x}'][i];
        var right = TRIAL[i][1].replace(/p/g, p).replace(/\\omega /g, w);
        var others = R.shuffle(TRIAL.filter(function (t, j) { return j !== i; })).map(function (t) { return t[1].replace(/p/g, p).replace(/\\omega /g, w); });
        return mc(R, r`Welke proefvorm kies je voor $y''+7y'+13y=${f}$?`, right, others, 'De rechterkant is van dit type, dus je probeert ' + TRIAL[i][2] + '.');
      }),
      gen('u04.g.piconst', 'Constante ingang', 3, function (R) {
        var b = R.int(1, 9), c = R.int(2, 12), m = R.int(1, 12) * R.sign(), k = c * m + (R.bool(0.4) ? R.int(1, c - 1) : 0);
        if (k === 0) k = c;
        return num(r`Bepaal de particuliere oplossing (een constante) van $${de(1, b, c)}=${k}$.`, k / c,
          r`Voor $y_p=C$ zijn de afgeleiden nul: $${c}C=${k}$, dus $C=${n(k / c)}$.`);
      }),
      gen('u04.g.piexp', 'E-macht als ingang', 3, function (R) {
        var b = R.int(1, 6), c = R.int(1, 9), p = R.pick([-3, -2, -1, 1, 2, 3]), k = R.int(2, 30);
        var den = p * p + b * p + c;
        for (var i = 0; i < 20 && den === 0; i++) { c++; den = p * p + b * p + c; }
        return num(r`$${de(1, b, c)}=${k}${ex(p)}$ met $y_p=C${ex(p)}$. Bepaal $C$.`, k / den,
          r`Invullen: $C(${par(p)}^2+${b}\cdot${par(p)}+${c})=${k}$, dus $C=\frac{${k}}{${den}}=${n(k / den)}$.`);
      }),
      gen('u04.g.pilinear', 'Lineaire ingang', 3, function (R) {
        var b = R.int(1, 6), c = R.pick([1, 2, 4, 5]), m = R.int(1, 8), askD = R.bool();
        var k = m * c, Cc = k / c, D = -b * Cc / c;
        return num(r`$${de(1, b, c)}=${k}x$ met $y_p=Cx+D$. Bepaal $${askD ? 'D' : 'C'}$.`, askD ? D : Cc,
          r`Invullen: $${b}C+${c}(Cx+D)=${k}x$. Uit $x$: $C=${n(Cc)}$. Uit de constante: $D=-\frac{${b}C}{${c}}=${n(D)}$.`);
      }),
      gen('u04.g.pisine', 'Sinus als ingang', 2, function (R) {
        var b = R.int(1, 6), c = R.int(2, 12), k = R.int(2, 20), askC = R.bool();
        var p = c - 1, den = p * p + b * b;
        var Cc = -k * b / den, D = k * p / den;
        return num(r`$${de(1, b, c)}=${k}\sin x$ met $y_p=C\cos x+D\sin x$. Bepaal $${askC ? 'C' : 'D'}$.`, askC ? Cc : D,
          r`Cosinustermen: $${p}C+${b}D=0$. Sinustermen: $-${b}C+${p}D=${k}$. Dus $C=${n(Cc)}$ en $D=${n(D)}$.`, { tol: { rel: 0.02, abs: 0.005 } });
      }),
      gen('u04.g.piresonant', 'Proefvorm bij overlap met y_h', 2, function (R) {
        var m = twoRoots(R, 1, 7), k = R.int(2, 9), hit = R.bool(0.7);
        var p = hit ? m[R.int(0, 1)] : m[1] + R.int(1, 3);
        var b = -(m[0] + m[1]), c = m[0] * m[1];
        var right = hit ? '$Cx' + ex(p) + '$' : '$C' + ex(p) + '$';
        return mc(R, r`Welke proefvorm voor $${de(1, b, c)}=${k}${ex(p)}$?`, right,
          [hit ? '$C' + ex(p) + '$' : '$Cx' + ex(p) + '$', '$Cx+D$', '$C' + ex(-p) + '$'],
          r`$y_h=A${ex(m[0])}+B${ex(m[1])}$. ` + (hit ? 'De ingang zit daar al in: extra factor x.' : 'De ingang zit niet in de homogene oplossing.'));
      })
    ]
  };

  /* ============ l4: beginvoorwaarden ============ */
  var l4 = {
    id: 'u04.l4', title: 'Beginvoorwaarden invullen', minutes: 18, exam: 3,
    theory: [
      { title: 'Volgorde is belangrijk', html: r`<p>Een 2e-orde DV heeft twee constanten, dus twee voorwaarden: meestal $y(0)$ en $y'(0)$. Vul ze pas in de <b>volledige</b> oplossing $y_h+y_p$ in.</p>` },
      { title: 'Voorbeeld', html: r`<p>$y=Ae^{2x}+Be^{3x}+xe^{x}$ met $y(0)=0$, $y'(0)=5$.</p><p>$y'=2Ae^{2x}+3Be^{3x}+xe^{x}+e^{x}$</p><p>$y(0)=A+B=0$ en $y'(0)=2A+3B+1=5$.</p><p>Oplossen: $A=-4$, $B=4$.</p>` },
      { title: 'Handige uitkomsten', html: r`<ul><li>Reële wortels: $A+B=y_0-y_p(0)$ en $m_1A+m_2B=y_0'-y_p'(0)$.</li><li>Dubbele wortel: $A=y_0$, $B=y_0'-mA$ (zonder $y_p$).</li><li>Complex: $A=y_0$, $B=\frac{y_0'-\alpha A}{\beta}$ (zonder $y_p$).</li></ul>` }
    ],
    questions: qs('u04.l4', [
      { type: 'mc', prompt: r`Wat zijn $A$ en $B$ in $y=Ae^{2x}+Be^{3x}+xe^{x}$ bij $y(0)=0$, $y'(0)=5$?`, options: [r`$A=-4$, $B=4$`, r`$A=4$, $B=-4$`, r`$A=-5$, $B=5$`, r`$A=0$, $B=5$`], answer: 0, explain: r`$A+B=0$ en $2A+3B=4$.` },
      { type: 'tf', statement: r`Je vult de beginvoorwaarden in vóórdat je $y_p$ bij $y_h$ optelt.`, answer: false, explain: r`Ook $y_p$ draagt bij aan $y(0)$ en $y'(0)$.` },
      { type: 'order', prompt: 'Zet de volledige oplossing van een beginwaardeprobleem op volgorde.', items: ['Homogene oplossing bepalen', 'Particuliere oplossing bepalen', 'Beide optellen', 'Afgeleide van het totaal nemen', 'Beginvoorwaarden invullen en A en B oplossen'], explain: r`Voor $y'(0)$ heb je de afgeleide van de hele oplossing nodig.` },
      { type: 'tf', statement: r`Voor $y=e^{\alpha x}(A\cos\beta x+B\sin\beta x)$ geldt $y(0)=A$.`, answer: true, explain: r`$\cos 0=1$, $\sin 0=0$ en $e^0=1$.` }
    ]),
    generators: [
      gen('u04.g.icreal', 'A of B bij reële wortels', 3, function (R) {
        var m = twoRoots(R, -6, 3), A = R.int(-5, 5) || 2, B = R.int(-5, 5) || -3, askA = R.bool();
        var y0 = A + B, v0 = m[0] * A + m[1] * B;
        var b = -(m[0] + m[1]), c = m[0] * m[1];
        return num(r`$${de(1, b, c)}=0$, $y(0)=${n(y0)}$, $y'(0)=${n(v0)}$. De oplossing is $y=A${ex(m[0])}+B${ex(m[1])}$. Bepaal $${askA ? 'A' : 'B'}$.`, askA ? A : B,
          r`$A+B=${n(y0)}$ en $${n(m[0])}A+${par(m[1])}B=${n(v0)}$. Oplossen: $A=${n(A)}$, $B=${n(B)}$.`, { tol: { abs: 0.01 } });
      }),
      gen('u04.g.icpi', 'Constanten met particuliere oplossing', 3, function (R) {
        var p = R.int(1, 4), q = p + R.int(1, 4), yp = R.int(1, 8), askA = R.bool();
        var c = p * q, b = p + q, k = c * yp;
        var A = -yp * q / (q - p), B = yp * p / (q - p);
        return num(r`$${de(1, b, c)}=${k}$ met $y(0)=0$ en $y'(0)=0$. De oplossing is $y=${yp}+Ae^{-${p}x}+Be^{-${q}x}$. Bepaal $${askA ? 'A' : 'B'}$.`, askA ? A : B,
          r`$y(0)=${yp}+A+B=0$ en $y'(0)=-${p}A-${q}B=0$. Dus $A=${n(A)}$ en $B=${n(B)}$.`);
      }),
      gen('u04.g.icrepeat', 'Dubbele wortel', 2, function (R) {
        var m = R.int(1, 6), y0 = R.int(-6, 8) || 3, v0 = R.int(-9, 9);
        var B = v0 + m * y0;
        return num(r`$${de(1, 2 * m, m * m)}=0$, $y(0)=${n(y0)}$, $y'(0)=${n(v0)}$. In $y=Ae^{-${m}x}+Bxe^{-${m}x}$: bepaal $B$.`, B,
          r`$A=y(0)=${n(y0)}$. $y'(0)=-${m}A+B=${n(v0)}$, dus $B=${n(B)}$.`, { tol: { abs: 0.01 } });
      }),
      gen('u04.g.iccplx', 'Complexe wortels', 3, function (R) {
        var al = -R.int(1, 4), be = R.int(1, 5), y0 = R.int(1, 8), v0 = R.int(-8, 10);
        var B = (v0 - al * y0) / be;
        return num(r`$${de(1, -2 * al, al * al + be * be)}=0$, $y(0)=${y0}$, $y'(0)=${n(v0)}$. In $y=${ex(al)}(A\cos ${lin([[be, 'x']])}+B\sin ${lin([[be, 'x']])})$: bepaal $B$.`, B,
          r`$A=${y0}$. $y'(0)=\alpha A+\beta B=${n(al)}\cdot${y0}+${be}B=${n(v0)}$, dus $B=${n(B)}$.`);
      }),
      gen('u04.g.icvalue', 'Oplossing uitrekenen', 2, function (R) {
        var m = twoRoots(R, -4, -1), A = R.int(-5, 6) || 2, B = R.int(-5, 6) || -1, x = R.pick([0.2, 0.5, 1]);
        var v = A * Math.exp(m[0] * x) + B * Math.exp(m[1] * x);
        return num(r`$y=${lin([[A, ex(m[0])], [B, ex(m[1])]])}$. Bereken $y(${n(x)})$.`, v,
          r`Vul $x=${n(x)}$ in: ${n(v)}.`, { tol: { rel: 0.02, abs: 0.005 } });
      }),
      gen('u04.g.fullsteps', 'Compleet vraagstuk in stappen', 3, function (R) {
        var p = R.int(1, 3), q = p + R.int(1, 3), yp = R.int(1, 6), y0 = R.int(0, 8), v0 = R.int(-4, 6);
        var b = p + q, c = p * q, k = c * yp;
        var A = (q * (y0 - yp) + v0) / (q - p), B = y0 - yp - A;
        return { type: 'steps', intro: r`<p>Los stap voor stap op: $${de(1, b, c)}=${k}$ met $y(0)=${y0}$ en $y'(0)=${n(v0)}$.</p>`,
          parts: [
            { type: 'num', prompt: r`De wortels zijn $-${p}$ en een tweede wortel. Welke?`, answer: -q, tol: { abs: 0.01 } },
            { type: 'num', prompt: r`Particuliere oplossing $y_p=C$. Bepaal $C$.`, answer: yp },
            { type: 'num', prompt: r`In $y=y_p+Ae^{-${p}x}+Be^{-${q}x}$: bepaal $A$.`, answer: A, tol: { rel: 0.02, abs: 0.01 } },
            { type: 'num', prompt: r`Bepaal $B$.`, answer: B, tol: { rel: 0.02, abs: 0.01 } }
          ],
          explain: r`$${charEq(1, b, c)}$ geeft $-${p}$ en $-${q}$. $C=\frac{${k}}{${c}}=${yp}$. Uit $A+B=${n(y0 - yp)}$ en $-${p}A-${q}B=${n(v0)}$: $A=${n(A)}$, $B=${n(B)}$.` };
      })
    ]
  };

  /* ============ l5: hogere orde en ingangen ============ */
  function secondOrderPlot(kind) {
    var u = {
      impulse: null,
      step: function () { return 1; },
      sine: function (t) { return Math.sin(t); },
      zero: function () { return 0; }
    };
    var y0 = kind === 'impulse' ? [0, 1] : [0, 0];
    var f = kind === 'impulse' ? u.zero : u[kind];
    var h = C.heun(function (t, y) { return [y[1], f(t) - y[1] - y[0]]; }, y0, 0, 0.05, 300);
    return P.line({ series: [{ x: h.t, y: h.y.map(function (v) { return v[0]; }) }], xlabel: 't', ylabel: 'x', w: 300, h: 170 });
  }
  var third = (function () {
    var h = C.heun(function (t, y) { return [y[1], y[2], -3 * y[2] - 2 * y[1] - 4 * y[0]]; }, [5, 0, 0], 0, 0.02, 1000);
    return P.line({ series: [{ x: h.t, y: h.y.map(function (v) { return v[0]; }) }], xlabel: 't', ylabel: 'y' });
  })();

  var l5 = {
    id: 'u04.l5', title: 'Ingangen en hogere orde', minutes: 12, exam: 1,
    theory: [
      { title: 'Zelfde systeem, andere ingang', html: r`<p>Voor $\ddot{x}+\dot{x}+x=u$ vanuit rust:</p><ul><li>impuls: een uitdovende sinus, $x=\frac{2}{\sqrt{3}}e^{-t/2}\sin\frac{\sqrt{3}}{2}t$</li><li>stap: naar 1 met ongeveer 16 % doorschot</li><li>$\sin t$: na het inschakelen $-\cos t$, dus amplitude 1 en 90° achter</li></ul><p>Een uitgestelde impuls geeft dezelfde respons, alleen later.</p>` },
      { title: 'Derde orde en hoger', html: r`<p>Een DV van orde $n$ heeft een karakteristieke vergelijking van graad $n$, $n$ constanten en dus $n$ beginvoorwaarden. Voor graad 3 bestaat een formule zoals de abc-formule, maar die is erg omslachtig; in de praktijk reken je de wortels numeriek uit.</p><p>Voorbeeld $y'''+3y''+2y'+4y=0$ met $y(0)=5$: wortels ongeveer $-2{,}8$ en $-0{,}10\pm 1{,}19j$:</p>` + third + r`<p>De snelle wortel $-2{,}8$ is gauw uitgedoofd; het paar dicht bij de imaginaire as bepaalt het gedrag (<b>dominante polen</b>).</p>` }
    ],
    questions: qs('u04.l5', [
      { type: 'mc', prompt: r`Een DV heeft wortels $-2{,}8$ en $-0{,}1\pm 1{,}2j$. Wat zie je vooral op lange termijn?`, options: ['Een langzaam uitdovende trilling', 'Een snelle daling zonder trilling', 'Een groeiende trilling', 'Een constante waarde ongelijk aan nul'], answer: 0, explain: 'Het complexe paar dicht bij nul dooft het traagst uit.' },
      { type: 'flash', front: 'Hoeveel constanten heeft de algemene oplossing van een DV van orde n?', back: 'Precies n, dus heb je n beginvoorwaarden nodig.', explain: 'Elke orde komt overeen met één keer integreren.' },
      { type: 'tf', statement: r`De respons van $\ddot{x}+\dot{x}+x=\delta(t-2)$ is de impulsrespons, 2 seconden verschoven.`, answer: true, explain: 'Het systeem verandert niet in de tijd (tijdinvariant).' },
      { type: 'tf', statement: 'Derdegraads karakteristieke vergelijkingen hebben nooit een exacte oplossing.', answer: false, explain: 'Er bestaat een formule, maar die is zo ingewikkeld dat je liever numeriek rekent.' },
      { type: 'mc', prompt: r`Hoe groot is op den duur de amplitude van $x$ in $\ddot{x}+\dot{x}+x=\sin t$?`, options: ['1', '0,5', '0', '2'], answer: 0, explain: r`De stationaire oplossing is $-\cos t$.` }
    ]),
    generators: [
      gen('u04.g.whichforce', 'Ingang herkennen (2e orde)', 2, function (R) {
        var set = ['impulse', 'step', 'sine'], names = ['impuls op t = 0', 'stap op t = 0', 'sinus', 'geen ingang (alles blijft nul)'];
        var k = R.int(0, 2);
        return { type: 'mc', prompt: r`$\ddot{x}+\dot{x}+x=u$ start in rust. Welke ingang geeft deze respons?`, figure: secondOrderPlot(set[k]), options: names, answer: k,
          explain: ['Een impuls geeft een beginsnelheid: de uitgang vertrekt steil en dooft uit.', 'Een stap geeft een eindwaarde 1 met doorschot.', 'Een sinusingang geeft een blijvende trilling.'][k] };
      }, 3),
      gen('u04.g.cubicsol', 'Oplossing van een 3e-orde DV', 2, function (R) {
        var m = R.sample([-5, -4, -3, -2, -1, 1, 2], 3).sort(function (a, b) { return a - b; });
        var b = -(m[0] + m[1] + m[2]), c = m[0] * m[1] + m[0] * m[2] + m[1] * m[2], d = -m[0] * m[1] * m[2];
        function sol(a) { return '$y=A' + ex(a[0]) + '+B' + ex(a[1]) + '+C' + ex(a[2]) + '$'; }
        return mc(R, r`De karakteristieke vergelijking van $${lin([[1, "y'''"], [b, "y''"], [c, "y'"], [d, 'y']])}=0$ heeft wortels ${m.map(n).join(', ')}. Algemene oplossing?`, sol(m),
          [sol(m.map(function (x) { return -x; })), sol([m[0], m[1], m[1] + 6]), '$y=A' + ex(m[0]) + '+B' + ex(m[1]) + '$', '$y=(A+Bx+Cx^2)' + ex(m[0]) + '$'],
          'Elke verschillende reële wortel geeft een eigen e-macht.');
      }),
      gen('u04.g.dominant', 'Dominante wortel', 2, function (R) {
        var m = R.sample([-12, -10, -8, -6, -5, -4, -3, -2, -1, -0.5, -0.2], 3);
        var v = Math.max.apply(null, m);
        return num(r`Een systeem heeft wortels ${m.map(n).join('; ')}. Welke wortel bepaalt hoe lang het uitdoven duurt?`, v,
          'De wortel het dichtst bij nul dooft het langzaamst uit: ' + n(v) + '.', { tol: { abs: 0.001 } });
      }),
      gen('u04.g.cubicstable', 'Stabiliteit van hogere orde', 1, function (R) {
        var re = R.pick([-3, -2, -1, -0.1, 0.1, 0.5]), other = R.pick([-4, -2, -1, -0.5, 1]), w = R.int(1, 5);
        var stable = re < 0 && other < 0;
        return { type: 'tf', statement: r`Met wortels $${n(other)}$ en $${n(re)}\pm ${w}j$ gaan alle oplossingen naar nul.`, answer: stable,
          explain: stable ? 'Alle reële delen zijn negatief.' : 'Er is een wortel met positief reëel deel.' };
      })
    ]
  };

  DS.registerUnit({
    id: 'u04', order: 4, title: "Tweede-orde DV's", subtitle: 'Wortels, demping en beginvoorwaarden',
    color: '#FF9600', icon: "y″", track: 'exam', examWeight: 3,
    lessons: [l1, l2, l3, l4, l5]
  });
})();
