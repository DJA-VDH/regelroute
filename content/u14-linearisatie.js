(function () {
  'use strict';
  var F = DS.F, C = DS.C, P = DS.P, r = String.raw;
  var GRAV = 9.81;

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
  function sample(fn, a, b, m) {
    var x = [], y = [];
    for (var i = 0; i <= m; i++) { var t = a + (b - a) * i / m; x.push(t); y.push(fn(t)); }
    return { x: x, y: y };
  }

  /* ============ l1: lineariteit ============ */
  /* [tex, linear, reason] with k a placeholder for a number */
  var SYS = [
    [function (k) { return 'y=' + k + 'u'; }, true, 'een vaste versterking voldoet aan superpositie en homogeniteit'],
    [function (k) { return 'y=' + k + 'u+' + (k + 1); }, false, 'door de constante geeft 2× de ingang niet 2× de uitgang'],
    [function (k) { return 'y=' + k + 'u^2'; }, false, 'kwadrateren: 2u geeft 4y'],
    [function (k) { return 'y=e^{' + k + 'u}'; }, false, 'een e-macht van de ingang is niet-lineair'],
    [function (k) { return r`y=\sqrt{${k}u}`; }, false, 'een wortel is niet-lineair'],
    [function (k) { return r`y=${k}\sin(u)`; }, false, 'de sinus van de ingang is niet-lineair'],
    [function (k) { return r`y=${k}\frac{du}{dt}`; }, true, 'differentiëren is een lineaire bewerking'],
    [function (k) { return r`y=${k}\int u\,dt`; }, true, 'integreren is een lineaire bewerking'],
    [function (k) { return r`y=\frac{u}{${k}}`; }, true, 'delen door een constante is lineair'],
    [function (k) { return r`y=${k}\,u\frac{du}{dt}`; }, false, 'een product van het signaal met zijn afgeleide is niet-lineair'],
    [function (k) { return r`y=\frac{${k}}{u}`; }, false, 'omgekeerd evenredig is niet-lineair']
  ];

  var l1 = {
    id: 'u14.l1', title: 'Wanneer is een systeem lineair?', minutes: 10, exam: 1,
    theory: [
      { title: 'Twee eisen', html: r`<p>Een systeem met ingang $x(t)$ en uitgang $y(t)$ is <b>lineair</b> als het voldoet aan:</p><ul><li><b>Superpositie</b>: $x_1+x_2$ geeft $y_1+y_2$.</li><li><b>Homogeniteit</b>: $\beta x_1$ geeft $\beta y_1$.</li></ul>` },
      { title: 'Voorbeelden', html: r`<table><tr><th>systeem</th><th>lineair?</th></tr><tr><td>$y=ax$</td><td>ja</td></tr><tr><td>$y=ax+b$ ($b\ne 0$)</td><td>nee</td></tr><tr><td>$y=x^2$</td><td>nee</td></tr><tr><td>$y=e^{ax}$</td><td>nee</td></tr></table><p>R, L en C zijn lineair, een diode niet. Een veer is lineair tot je haar te ver uitrekt.</p>` },
      { title: 'En als het niet lineair is?', html: r`<p><b>Lineariseren</b>: voor kleine veranderingen rond een werkpunt gedraagt bijna elk systeem zich lineair. Dan kun je Laplace, overdrachtsfuncties en Bode gebruiken.</p>` }
    ],
    questions: qs('u14.l1', [
      { type: 'multi', prompt: 'Welke systemen zijn lineair?', options: [r`$y=7x$`, r`$y=7x+2$`, r`$y=\frac{dx}{dt}$`, r`$y=x^3$`], answer: [0, 2], explain: 'Versterken en differentiëren zijn lineair; een offset of een macht niet.' },
      { type: 'tf', statement: r`$y=ax+b$ met $b\ne 0$ is een lineair systeem omdat de grafiek een rechte lijn is.`, answer: false, explain: r`Homogeniteit faalt: $a(2x)+b\ne 2(ax+b)$.` },
      { type: 'match', prompt: 'Koppel de eigenschap aan haar betekenis.', pairs: [['superpositie', r`som van ingangen geeft som van uitgangen`], ['homogeniteit', r`$\beta$ keer de ingang geeft $\beta$ keer de uitgang`], ['linearisatie', 'benaderen rond een werkpunt']], explain: 'Superpositie en homogeniteit samen definiëren lineariteit.' },
      { type: 'mc', prompt: 'Welke component is duidelijk niet-lineair?', options: ['diode', 'ideale weerstand', 'ideale condensator', 'ideale spoel'], answer: 0, explain: 'De diodestroom hangt exponentieel van de spanning af.' }
    ]),
    generators: [
      gen('u14.g.islinear', 'Lineair of niet?', 3, function (R) {
        var s = R.pick(SYS), k = R.int(2, 9);
        return { type: 'tf', statement: r`Het systeem $${s[0](k)}$ is lineair.`, answer: s[1], explain: (s[1] ? 'Waar' : 'Niet waar') + ': ' + s[2] + '.' };
      }),
      gen('u14.g.pickl', 'Het lineaire systeem kiezen', 2, function (R) {
        var k = R.int(2, 9);
        var yes = R.pick(SYS.filter(function (s) { return s[1]; }));
        var no = R.sample(SYS.filter(function (s) { return !s[1]; }), 3);
        return mc(R, 'Welk systeem is lineair?', '$' + yes[0](k) + '$', no.map(function (s) { return '$' + s[0](k) + '$'; }), 'Alleen dit systeem: ' + yes[2] + '.');
      }),
      gen('u14.g.superpos', 'Superpositie narekenen', 2, function (R) {
        var u1 = R.int(1, 6), u2 = R.int(1, 6), a = R.int(2, 5), square = R.bool(), b = R.int(1, 9);
        var f = square ? function (u) { return a * u * u; } : function (u) { return a * u + b; };
        var v = f(u1 + u2) - (f(u1) + f(u2));
        var txt = square ? a + 'u^2' : a + 'u+' + b;
        return num(r`Voor $f(u)=${txt}$: bereken $f(${u1}+${u2})-[f(${u1})+f(${u2})]$.`, v,
          r`$f(${u1 + u2})=${f(u1 + u2)}$ en $f(${u1})+f(${u2})=${f(u1) + f(u2)}$. Verschil ${n(v)} (niet 0, dus niet lineair).`, { tol: { abs: 0.01 } });
      }),
      gen('u14.g.homog', 'Homogeniteit narekenen', 1, function (R) {
        var u = R.int(2, 8), beta = R.int(2, 5), p = R.pick([2, 3]);
        var v = Math.pow(beta, p);
        return num(r`Voor $y=u^${p}$ wordt de ingang ${beta} keer zo groot (vanaf $u=${u}$). Hoeveel keer zo groot wordt $y$?`, v,
          r`$(${beta}u)^${p}=${v}u^${p}$. Bij een lineair systeem zou het ${beta} zijn.`, { tol: { abs: 0.01 } });
      })
    ]
  };

  /* ============ l2: Taylor ============ */
  var FUN = [
    { tex: 'x^2', f: function (x) { return x * x; }, d: function (x) { return 2 * x; }, dd: function () { return 2; }, dtex: '2x', pts: [1, 2, 3, 4, 5, 10] },
    { tex: 'x^3', f: function (x) { return x * x * x; }, d: function (x) { return 3 * x * x; }, dd: function (x) { return 6 * x; }, dtex: '3x^2', pts: [1, 2, 3, 4] },
    { tex: r`\sqrt{x}`, f: Math.sqrt, d: function (x) { return 0.5 / Math.sqrt(x); }, dd: function (x) { return -0.25 / Math.pow(x, 1.5); }, dtex: r`\frac{1}{2\sqrt{x}}`, pts: [1, 4, 9, 16, 25] },
    { tex: 'e^{x}', f: Math.exp, d: Math.exp, dd: Math.exp, dtex: 'e^{x}', pts: [0, 1, 2] },
    { tex: r`\ln x`, f: Math.log, d: function (x) { return 1 / x; }, dd: function (x) { return -1 / (x * x); }, dtex: r`\frac{1}{x}`, pts: [1, 2, 4, 5, 10] },
    { tex: r`\frac{1}{x}`, f: function (x) { return 1 / x; }, d: function (x) { return -1 / (x * x); }, dd: function (x) { return 2 / (x * x * x); }, dtex: r`-\frac{1}{x^2}`, pts: [1, 2, 4, 5] },
    { tex: r`\sin x`, f: Math.sin, d: Math.cos, dd: function (x) { return -Math.sin(x); }, dtex: r`\cos x`, pts: [0, 0.5, 1, 2] }
  ];
  var expFig = (function () {
    var f = sample(Math.exp, -2, 2, 100); f.label = 'e^x';
    var t = sample(function (x) { return 1 + x; }, -2, 2, 40); t.label = '1 + x'; t.dash = true;
    return P.line({ series: [f, t], xlabel: 'x', ylabel: 'f' });
  })();

  var l2 = {
    id: 'u14.l2', title: 'Taylor: de raaklijn als benadering', minutes: 18, exam: 2,
    theory: [
      { title: 'Eerste-orde Taylorpolynoom', html: r`<p>Vlak bij $x=a$ lijkt een gladde functie op haar raaklijn:</p>$$T_1(x)=f(a)+f'(a)\cdot(x-a)$$` + expFig + r`<p>Dichtbij is de benadering goed; ver weg kan het verschil groot worden. Het is een <b>lokale</b> benadering.</p>` },
      { title: 'Sinus rond 0 en rond π', html: r`<p>Rond 0: $\sin 0+\cos 0\cdot x = x$, de <b>kleine-hoekbenadering</b>.</p><p>Rond $\pi$: $\sin\pi+\cos\pi\,(x-\pi)=-x+\pi$. Met $\Delta x=x-\pi$ wordt dat gewoon $-\Delta x$.</p>` },
      { title: 'Hogere orde en reeksen', html: r`$$T_n(x)=f(a)+f'(a)(x-a)+\frac{f''(a)}{2!}(x-a)^2+\ldots+\frac{f^{(n)}(a)}{n!}(x-a)^n$$<p>Met oneindig veel termen heet het een <b>Taylorreeks</b>; rond $a=0$ een Maclaurinreeks. Bekend: $e^{x}=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\ldots$</p>` },
      { title: 'Twee variabelen', html: r`<p>Een <b>partiële afgeleide</b> $\frac{∂f}{∂x}$ neem je door de andere variabele als constante te behandelen. De eerste-orde benadering (het raakvlak) is:</p>$$f(x,y)\approx f(a,b)+(x-a)\frac{∂f}{∂x}(a,b)+(y-b)\frac{∂f}{∂y}(a,b)$$` }
    ],
    questions: qs('u14.l2', [
      { type: 'mc', prompt: r`Wat is $T_1$ van $\sin x$ rond $x=0$?`, options: [r`$x$`, r`$1+x$`, r`$1$`, r`$-x+\pi$`], answer: 0, explain: r`$\sin 0=0$ en $\cos 0=1$.` },
      { type: 'mc', prompt: r`Wat is $T_1$ van $\sin x$ rond $x=\pi$?`, options: [r`$-x+\pi$`, r`$x-\pi$`, r`$x$`, r`$-x$`], answer: 0, explain: r`Helling $\cos\pi=-1$.` },
      { type: 'tf', statement: 'Een Taylorbenadering van de eerste orde is overal even nauwkeurig.', answer: false, explain: 'Ze is alleen goed in de buurt van het ontwikkelpunt.' },
      { type: 'match', prompt: 'Koppel de functie aan het begin van haar Maclaurinreeks.', pairs: [[r`$e^{x}$`, r`$1+x+\frac{x^2}{2}$`], [r`$\sin x$`, r`$x-\frac{x^3}{6}$`], [r`$\cos x$`, r`$1-\frac{x^2}{2}$`], [r`$\ln(1+x)$`, r`$x-\frac{x^2}{2}$`]], explain: r`Sinus heeft alleen oneven, cosinus alleen even machten.` },
      { type: 'mc', prompt: r`Wat is $\frac{∂f}{∂y}$ van $f=x^2+5xy^2-y^3$?`, options: [r`$10xy-3y^2$`, r`$2x+5y^2$`, r`$10y-3y^2$`, r`$2x+10xy$`], answer: 0, explain: r`Houd $x$ constant: $x^2$ valt weg.` }
    ]),
    generators: [
      gen('u14.g.taylorval', 'Benadering uitrekenen', 3, function (R) {
        var fn = R.pick(FUN.slice(0, 6)), a = R.pick(fn.pts), d = R.pick([-0.2, -0.1, -0.05, 0.05, 0.1, 0.2]);
        var x = a + d, v = fn.f(a) + fn.d(a) * d;
        return num(r`Benader $f(${n(x)})$ voor $f(x)=${fn.tex}$ met de eerste-orde Taylorveelterm rond $a=${n(a)}$.`, v,
          r`$f(${n(a)})=${n(fn.f(a), 4)}$ en $f'(${n(a)})=${n(fn.d(a), 4)}$. $T_1=${n(fn.f(a), 4)}+${par(fn.d(a))}\cdot${par(d)}=${n(v, 4)}$ (echt: ${n(fn.f(x), 4)}).`,
          { tol: { rel: 0.002, abs: 0.002 } });
      }),
      gen('u14.g.taylorslope', 'Helling in het werkpunt', 2, function (R) {
        var fn = R.pick(FUN), a = R.pick(fn.pts), k = R.int(1, 6);
        return num(r`Je lineariseert $f(x)=${k}\cdot ${fn.tex}$ rond $x=${n(a)}$. Welke helling heeft de gelineariseerde functie?`, k * fn.d(a),
          r`$f'(x)=${k}\cdot ${fn.dtex}$, in $x=${n(a)}$: ${n(k * fn.d(a))}.`, { tol: { rel: 0.02, abs: 0.002 } });
      }),
      gen('u14.g.taylorform', 'Juiste raaklijn kiezen', 2, function (R) {
        var a = R.int(1, 5), k = R.int(1, 4);
        var f0 = k * a * a, s = 2 * k * a;
        function t(c, m, p) { return '$' + c + '+' + m + '(x-' + p + ')$'; }
        return mc(R, r`Wat is $T_1$ van $f(x)=${k === 1 ? '' : k}x^2$ rond $x=${a}$?`, t(f0, s, a), [t(s, f0, a), t(f0, k * a, a), '$' + f0 + '+' + s + 'x$', t(a, s, f0)],
          r`$f(${a})=${f0}$ en $f'(${a})=${s}$.`);
      }),
      gen('u14.g.taylor2', 'Tweede-orde benadering', 1, function (R) {
        var fn = R.pick([FUN[2], FUN[3], FUN[4], FUN[5]]), a = R.pick(fn.pts), d = R.pick([0.2, 0.4, 0.5]);
        var v = fn.f(a) + fn.d(a) * d + fn.dd(a) * d * d / 2;
        return num(r`Benader $f(${n(a + d)})$ met $T_2$ rond $a=${n(a)}$ voor $f(x)=${fn.tex}$.`, v,
          r`$T_2=f(a)+f'(a)\Delta+\frac{f''(a)}{2}\Delta^2=${n(fn.f(a), 4)}+${par(fn.d(a))}\cdot${n(d)}+\frac{${n(fn.dd(a), 4)}}{2}\cdot${n(d)}^2=${n(v, 4)}$.`,
          { tol: { rel: 0.002, abs: 0.002 } });
      }),
      gen('u14.g.partial', 'Partiële afgeleide', 3, function (R) {
        var p = R.int(1, 6), q = R.int(1, 6), a = R.int(1, 3), b = R.int(1, 3), wrtX = R.bool();
        var v = wrtX ? 2 * a + p * b * b : 2 * p * a * b - 3 * q * b * b;
        return num(r`$f(x,y)=x^2+${p}xy^2-${q}y^3$. Bereken $\frac{∂f}{∂${wrtX ? 'x' : 'y'}}$ in $(${a},${b})$.`, v,
          wrtX ? r`$\frac{∂f}{∂x}=2x+${p}y^2=${v}$.` : r`$\frac{∂f}{∂y}=${2 * p}xy-${3 * q}y^2=${v}$.`, { tol: { abs: 0.01 } });
      }),
      gen('u14.g.plane', 'Raakvlak uitrekenen', 2, function (R) {
        var p = R.int(1, 5), a = R.int(1, 4), b = R.int(1, 4), dx = R.pick([-0.2, -0.1, 0.1, 0.2]), dy = R.pick([-0.2, -0.1, 0.1, 0.2]);
        var f0 = a * a + p * b * b, fx = 2 * a, fy = 2 * p * b;
        var v = f0 + fx * dx + fy * dy;
        return num(r`Linearisatie van $f(x,y)=x^2+${p}y^2$ rond $(${a},${b})$. Welke waarde geeft ze in $(${n(a + dx)};\,${n(b + dy)})$?`, v,
          r`$f(${a},${b})=${f0}$, $f_x=${fx}$, $f_y=${fy}$. Dus $${f0}+${fx}\cdot${par(dx)}+${fy}\cdot${par(dy)}=${n(v, 4)}$.`, { tol: { rel: 0.002, abs: 0.005 } });
      })
    ]
  };

  /* ============ l3: evenwichtspunt ============ */
  var l3 = {
    id: 'u14.l3', title: 'Het evenwichtspunt', minutes: 12, exam: 2,
    theory: [
      { title: 'Alle afgeleiden nul', html: r`<p>Een <b>evenwichtspunt</b> (equilibrium, werkpunt) is een toestand die niet verandert. Vul in de DV alle afgeleiden gelijk aan 0 in en los op. We schrijven $x_e$ en $u_e$.</p>` },
      { title: 'Voorbeeld', html: r`<p>$\dot{x}=-x^2+\sqrt{u}$ rond $u_e=16$:</p>$$0=-x_e^2+\sqrt{16} \Rightarrow x_e=\pm 2$$<p>Is gegeven dat $x_e$ positief is, dan $x_e=2$.</p>` },
      { title: 'Stabiel of instabiel', html: r`<p>Een slinger heeft twee evenwichten: hangend ($\theta=0$, <b>stabiel</b>) en rechtop ($\theta=\pi$, <b>instabiel</b>). Na een klein duwtje komt hij bij het eerste terug en bij het tweede niet.</p>` }
    ],
    questions: qs('u14.l3', [
      { type: 'mc', prompt: 'Hoe vind je een evenwichtspunt van een DV?', options: ['Stel alle afgeleiden gelijk aan nul en los op', 'Stel de ingang gelijk aan nul', 'Differentieer de DV', 'Neem t = 0'], answer: 0, explain: 'In evenwicht verandert niets.' },
      { type: 'tf', statement: 'De rechtopstaande stand van een slinger is een instabiel evenwicht.', answer: true, explain: 'Een kleine afwijking groeit.' },
      { type: 'tf', statement: 'Een niet-lineair systeem kan meer dan één evenwichtspunt hebben.', answer: true, explain: r`Bijvoorbeeld $\dot{x}=x(1-x)$ heeft evenwichten 0 en 1.` },
      { type: 'tf', statement: r`In het evenwicht $x_e$ is de afgeleide van $x_e$ gelijk aan $x_e$.`, answer: false, explain: r`$x_e$ is een constante, dus zijn afgeleide is 0.` }
    ]),
    generators: [
      gen('u14.g.eqroot', 'Evenwicht met wortel', 3, function (R) {
        var a = R.pick([1, 2, 4]), x = R.int(1, 5), b = R.int(1, 4);
        var root = a * x * x / b;
        for (var i = 0; i < 20 && root !== Math.floor(root); i++) { b = R.pick([1, 2, 4]); root = a * x * x / b; }
        var ue = root * root;
        return num(r`$\dot{x}=-${lin([[a, 'x^2']])}+${lin([[b, r`\sqrt{u}`]])}$ met $u_e=${n(ue, 6)}$. Bepaal de positieve $x_e$.`, x,
          r`$${lin([[a, 'x_e^2']])}=${b}\cdot\sqrt{${n(ue, 6)}}=${n(a * x * x)}$, dus $x_e=${x}$.`);
      }),
      gen('u14.g.equ', 'Benodigde ingang', 2, function (R) {
        var a = R.int(1, 5), b = R.int(2, 9), x = R.int(1, 6);
        var u = a * x * x * x / b;
        return num(r`$\dot{x}=-${lin([[a, 'x^3']])}+${b}u$. Welke constante $u_e$ houdt $x_e=${x}$?`, u,
          r`$0=-${a}\cdot${x}^3+${b}u_e$, dus $u_e=${n(u)}$.`);
      }),
      gen('u14.g.eqtank', 'Evenwichtsniveau van een tank', 2, function (R) {
        var k = R.int(1, 8) / 2, h = R.pick([1, 4, 9, 16, 25]), A = R.int(1, 5);
        var q = k * Math.sqrt(h);
        return num(r`Tank: $${A}\dot{h}=q-${n(k)}\sqrt{h}$. Bij een constante instroom $q_e=${n(q)}$: wat is het evenwichtsniveau $h_e$?`, h,
          r`$\sqrt{h_e}=\frac{${n(q)}}{${n(k)}}=${n(Math.sqrt(h))}$, dus $h_e=${h}$.`);
      }),
      gen('u14.g.eqtorque', 'Evenwichtshoek van een slinger met koppel', 2, function (R) {
        var m = R.pick([0.2, 0.5, 1, 2]), L = R.pick([0.25, 0.5, 1]), frac = R.int(1, 8) / 10;
        var T = Math.round(frac * m * GRAV * L * 100) / 100;
        var th = Math.asin(T / (m * GRAV * L)) * 180 / Math.PI;
        return num(r`Slinger: $mL^2\ddot{\theta}=T-mgL\sin\theta$ met $m=${n(m)}$ kg, $L=${n(L)}$ m, $T=${n(T)}$ N·m. Bij welke hoek (graden, stabiele stand) is hij in evenwicht?`, th,
          r`$\sin\theta_e=\frac{T}{mgL}=${n(T / (m * GRAV * L))}$, dus $\theta_e=${n(th)}^{\circ}$.`, { unit: '°' });
      }),
      gen('u14.g.eqlogistic', 'Niet-nul evenwicht', 1, function (R) {
        var a = R.int(2, 20), b = R.int(2, 8);
        return num(r`$\dot{x}=x\,(${a}-${b}x)$. Wat is het evenwicht ongelijk aan nul?`, a / b,
          r`$${a}-${b}x_e=0$, dus $x_e=${n(a / b)}$.`);
      })
    ]
  };

  /* ============ l4: DV lineariseren ============ */
  var l4 = {
    id: 'u14.l4', title: 'Een DV lineariseren', minutes: 20, exam: 2,
    theory: [
      { title: 'Het recept', html: r`<ol><li>Bepaal het evenwichtspunt $(x_e,u_e)$.</li><li>Verschuif de assen: $x=x_e+\Delta x$, $u=u_e+\Delta u$.</li><li>Links wordt $\frac{d}{dt}(x_e+\Delta x)=\Delta\dot{x}$.</li><li>Rechts: Taylor eerste orde in beide variabelen; $f(x_e,u_e)=0$.</li><li>Schrijf als $A\Delta\dot{x}+B\Delta x=C\Delta u$.</li></ol>` },
      { title: 'Uitgewerkt', html: r`<p>$\dot{x}=-x^2+\sqrt{u}$ met $u_e=16$, $x_e=2$.</p><p>$\frac{∂f}{∂x}=-2x \to -4$</p><p>$\frac{∂f}{∂u}=\frac{1}{2\sqrt{u}} \to \frac{1}{8}$</p>$$\Delta\dot{x}+4\Delta x=0{,}125\,\Delta u$$<p>Dus $A=1$, $B=4$, $C=0{,}125$: een 1e-orde systeem met $\tau=\frac{1}{4}$ s en $K=\frac{1}{32}$.</p>` }
    ],
    questions: qs('u14.l4', [
      { type: 'order', prompt: 'Zet het lineariseren van een DV op volgorde.', items: ['Evenwichtspunt berekenen', 'Coördinaten verschuiven met Δx en Δu', 'Partiële afgeleiden bepalen', 'Partiële afgeleiden invullen in het werkpunt', 'Lineaire DV in Δx en Δu opschrijven'], explain: 'Zonder werkpunt weet je niet waar je de afgeleiden moet invullen.' },
      { type: 'tf', statement: r`In het evenwicht is de constante term $f(x_e,u_e)$ van de Taylorbenadering gelijk aan nul.`, answer: true, explain: 'Dat is precies de definitie van het evenwicht.' },
      { type: 'tf', statement: r`Het gelineariseerde model is ook nauwkeurig voor grote afwijkingen van het werkpunt.`, answer: false, explain: 'Alleen voor kleine afwijkingen.' },
      { type: 'mc', prompt: r`Wat is $\frac{d}{dt}(x_e+\Delta x)$?`, options: [r`$\Delta\dot{x}$`, r`$\dot{x}_e+\Delta x$`, r`$x_e$`, '0'], answer: 0, explain: r`$x_e$ is constant.` },
      { type: 'tf', statement: 'Een ander werkpunt kan andere coëfficiënten in het lineaire model geven.', answer: true, explain: 'De helling van een kromme verschilt van punt tot punt.' }
    ]),
    generators: [
      gen('u14.g.linsteps', 'Lineariseren in stappen', 3, function (R) {
        var a = R.int(1, 5), s = R.int(1, 5), x = R.int(1, 4);
        var b = R.pick([1, 2, 4]);
        var sq = a * x * x / b;
        for (var i = 0; i < 20 && sq !== Math.floor(sq); i++) { a = b * R.int(1, 3); sq = a * x * x / b; }
        var ue = sq * sq, B = 2 * a * x, Cc = b / (2 * sq);
        return { type: 'steps', intro: r`<p>Lineariseer $\dot{x}=-${lin([[a, 'x^2']])}+${lin([[b, r`\sqrt{u}`]])}$ rond $u_e=${n(ue, 6)}$ (met $x_e\gt 0$) tot $\Delta\dot{x}+B\Delta x=C\Delta u$.</p>`,
          parts: [
            { type: 'num', prompt: r`Bepaal $x_e$.`, answer: x },
            { type: 'num', prompt: r`Bepaal $B$.`, answer: B },
            { type: 'num', prompt: r`Bepaal $C$.`, answer: Cc }
          ],
          explain: r`$x_e=${x}$. $\frac{∂f}{∂x}=-${2 * a}x=-${B}$ dus $B=${B}$. $\frac{∂f}{∂u}=\frac{${b}}{2\sqrt{u_e}}=${n(Cc, 4)}$.` };
      }),
      gen('u14.g.lincube', 'Coëfficiënten bij een machtsterm', 3, function (R) {
        var a = R.int(1, 5), p = R.pick([2, 3, 4]), x = R.int(1, 4), c = R.int(1, 9);
        var B = p * a * Math.pow(x, p - 1);
        return num(r`Lineariseer $\dot{x}=-${lin([[a, 'x^' + p]])}+${lin([[c, 'u']])}$ rond $x_e=${x}$. In $\Delta\dot{x}+B\Delta x=C\Delta u$: wat is $B$?`, B,
          r`$B=-\frac{∂f}{∂x}=${p}\cdot${a}\cdot${x}^{${p - 1}}=${B}$ en $C=${c}$.`);
      }),
      gen('u14.g.lintank', 'Gelineariseerde tank', 2, function (R) {
        var A = R.pick([1, 2, 4, 5]), k = R.int(1, 8), h = R.pick([1, 4, 9, 16, 25]), askB = R.bool();
        var B = k / (2 * A * Math.sqrt(h)), Cc = 1 / A;
        return num(r`Tank: $\dot{h}=\frac{1}{${A}}\left(q-${k}\sqrt{h}\right)$. Lineariseer rond $h_e=${h}$ tot $\Delta\dot{h}+B\Delta h=C\Delta q$. Bepaal $${askB ? 'B' : 'C'}$.`, askB ? B : Cc,
          r`$B=\frac{${k}}{2\cdot${A}\sqrt{${h}}}=${n(B, 4)}$ en $C=\frac{1}{${A}}=${n(Cc)}$.`);
      }),
      gen('u14.g.lintauk', 'τ en K van het lineaire model', 2, function (R) {
        var B = R.pick([2, 4, 5, 8, 10]), Cc = R.int(1, 30) / 4, askTau = R.bool();
        return num(r`Een gelineariseerd model is $\Delta\dot{x}+${B}\Delta x=${n(Cc)}\Delta u$. Bepaal ${askTau ? r`de tijdconstante $\tau$` : r`de statische versterking $K$`}.`, askTau ? 1 / B : Cc / B,
          r`Deel door ${B}: $\tau=\frac{1}{${B}}=${n(1 / B)}$ s en $K=\frac{${n(Cc)}}{${B}}=${n(Cc / B)}$.`);
      }),
      gen('u14.g.linpick', 'Het juiste lineaire model kiezen', 2, function (R) {
        var a = R.int(1, 6), x = R.int(2, 6), b = R.int(2, 9);
        var B = 2 * a * x;
        function m(p, q) { return r`$\Delta\dot{x}+` + p + r`\Delta x=` + q + r`\Delta u$`; }
        return mc(R, r`Lineariseer $\dot{x}=-${lin([[a, 'x^2']])}+${b}u$ rond $x_e=${x}$.`, m(B, b), [m(a * x, b), m(a * x * x, b), m(B, b * x), m(b, B)],
          r`$\frac{∂f}{∂x}=-${2 * a}x_e=-${B}$ en $\frac{∂f}{∂u}=${b}$.`);
      })
    ]
  };

  /* ============ l5: slinger ============ */
  function pendulum(th0, linear) {
    var h = C.heun(function (t, y) { return [y[1], -0.5 * y[1] - (linear ? y[0] : Math.sin(y[0]))]; }, [th0, 0], 0, 0.05, 400);
    return { x: h.t, y: h.y.map(function (v) { return v[0]; }) };
  }
  var compareFig = (function () {
    var a = pendulum(3, false); a.label = 'niet-lineair';
    var b = pendulum(3, true); b.label = 'lineair'; b.dash = true;
    return P.line({ series: [a, b], xlabel: 't', ylabel: '\\theta' });
  })();

  var l5 = {
    id: 'u14.l5', title: 'De slinger', minutes: 18, exam: 2,
    theory: [
      { title: 'De niet-lineaire vergelijking', html: P.fig('pendulum', {}) + r`<p>Het koppel van de zwaartekracht is $-mgL\sin\theta$ en $J=mL^2$:</p>$$\ddot{\theta}+\frac{g}{L}\sin\theta=0$$<p>Met demping komt er een term met $\dot{\theta}$ bij. De niet-lineariteit zit in $\sin\theta$.</p>` },
      { title: 'Linearisatie beneden en boven', html: r`<p><b>Hangend</b> ($\theta\approx 0$): $\sin\theta\approx\theta$ geeft $\ddot{\theta}+\frac{g}{L}\theta=0$, een harmonische oscillator met periode $T=2\pi\sqrt{L/g}$. Meestal goed genoeg tot ongeveer 0,35 rad (20°).</p><p><b>Rechtop</b> ($\theta=\pi$): met $\Delta\theta=\theta-\pi$ is $\sin\theta\approx-\Delta\theta$:</p>$$\Delta\ddot{\theta}-\frac{g}{L}\Delta\theta=0$$<p>Wortels $\pm\sqrt{g/L}$: de positieve wortel maakt dit evenwicht instabiel.</p>` },
      { title: 'Vergelijken bij een grote uitwijking', html: r`<p>$\ddot{\theta}+0{,}5\dot{\theta}+\sin\theta=0$ tegenover de lineaire versie, start op 3 rad:</p>` + compareFig + r`<p>De lineaire versie overschat de terugdrijvende kracht ($3$ in plaats van $\sin 3\approx 0{,}14$) en zwaait dus veel te vroeg terug.</p>` }
    ],
    questions: qs('u14.l5', [
      { type: 'mc', prompt: 'Wat is de gelineariseerde slingervergelijking rond de hangende stand?', options: [r`$\ddot{\theta}+\frac{g}{L}\theta=0$`, r`$\ddot{\theta}-\frac{g}{L}\theta=0$`, r`$\dot{\theta}+\frac{g}{L}\theta=0$`, r`$\ddot{\theta}+\frac{L}{g}\theta=0$`], answer: 0, explain: r`Vervang $\sin\theta$ door $\theta$.` },
      { type: 'mc', prompt: 'En rond de rechtopstaande stand?', options: [r`$\Delta\ddot{\theta}-\frac{g}{L}\Delta\theta=0$`, r`$\Delta\ddot{\theta}+\frac{g}{L}\Delta\theta=0$`, r`$\Delta\ddot{\theta}-\frac{g}{L}\pi=0$`, r`$\Delta\ddot{\theta}=0$`], answer: 0, explain: r`$\sin(\Delta\theta+\pi)\approx-\Delta\theta$.` },
      { type: 'tf', statement: 'Bij een beginhoek van 3 rad geven het lineaire en het niet-lineaire model vrijwel dezelfde beweging.', answer: false, explain: 'Bij zulke grote hoeken is de kleine-hoekbenadering slecht.' },
      { type: 'flash', front: 'Tot ongeveer welke hoek is sin θ ≈ θ in de praktijk vaak goed genoeg?', back: 'Ongeveer 0,35 rad, dus 20° (afhankelijk van de gewenste nauwkeurigheid).', explain: 'Bij 20° is de fout ongeveer 2 %.' },
      { type: 'tf', statement: r`De periode van een kleine slingerbeweging hangt niet af van de massa.`, answer: true, explain: r`$T=2\pi\sqrt{L/g}$.` }
    ]),
    generators: [
      gen('u14.g.period', 'Slingerperiode', 3, function (R) {
        var L = R.int(2, 40) / 10;
        var T = 2 * Math.PI * Math.sqrt(L / GRAV);
        return num(r`Bereken de periode van een kleine slingering bij $L=${n(L)}$ m ($g=9{,}81$).`, T,
          r`$T=2\pi\sqrt{\frac{${n(L)}}{9{,}81}}=${n(T)}$ s.`, { unit: 's' });
      }),
      gen('u14.g.wn', 'Eigen hoekfrequentie', 2, function (R) {
        var L = R.int(5, 300) / 100;
        var w = Math.sqrt(GRAV / L);
        return num(r`$\ddot{\theta}+\frac{g}{L}\theta=0$ met $L=${n(L)}$ m. Bereken $\omega_n$.`, w,
          r`$\omega_n=\sqrt{g/L}=${n(w)}$ rad/s.`, { unit: 'rad/s' });
      }),
      gen('u14.g.length', 'Lengte uit de periode', 1, function (R) {
        var T = R.int(6, 40) / 10;
        var L = GRAV * Math.pow(T / (2 * Math.PI), 2);
        return num(r`Een slinger heeft een periode van ${n(T)} s (kleine hoeken). Hoe lang is hij?`, L,
          r`$L=g\left(\frac{T}{2\pi}\right)^2=${n(L)}$ m.`, { unit: 'm' });
      }),
      gen('u14.g.smallerr', 'Fout van sin θ ≈ θ', 2, function (R) {
        var deg = R.int(2, 18) * 5;
        var th = deg * Math.PI / 180, err = (th - Math.sin(th)) / Math.sin(th) * 100;
        return num(r`Met hoeveel procent wijkt $\theta$ (in radialen) af van $\sin\theta$ bij ${deg}°? (Ten opzichte van $\sin\theta$.)`, err,
          r`$\theta=${n(th, 4)}$ rad, $\sin\theta=${n(Math.sin(th), 4)}$. Afwijking ${n(err)} %.`, { unit: '%', tol: { rel: 0.05, abs: 0.02 } });
      }),
      gen('u14.g.upright', 'Instabiele wortel rechtop', 2, function (R) {
        var L = R.int(5, 250) / 100;
        var w = Math.sqrt(GRAV / L);
        return num(r`Omgekeerde slinger: $\Delta\ddot{\theta}-\frac{g}{L}\Delta\theta=0$ met $L=${n(L)}$ m. Wat is de positieve (instabiele) wortel?`, w,
          r`$m^2=\frac{g}{L}$, dus $m=+\sqrt{9{,}81/${n(L)}}=${n(w)}$.`);
      }),
      gen('u14.g.pendzeta', 'Demping van de gelineariseerde slinger', 2, function (R) {
        var L = R.pick([0.25, 0.5, 1, 2]), c = R.int(1, 30) / 10;
        var w = Math.sqrt(GRAV / L), z = c / (2 * w);
        return num(r`$\ddot{\theta}+${n(c)}\dot{\theta}+\frac{9{,}81}{${n(L)}}\theta=0$. Bereken de dempingsverhouding $\zeta$.`, z,
          r`$\omega_n=\sqrt{9{,}81/${n(L)}}=${n(w)}$ en $2\zeta\omega_n=${n(c)}$, dus $\zeta=${n(z)}$.`);
      }),
      gen('u14.g.pendplot', 'Lineair of niet-lineair herkennen', 2, function (R) {
        var th0 = R.int(20, 30) / 10, first = R.bool();
        var a = pendulum(th0, !first); a.label = 'kromme A';
        var b = pendulum(th0, first); b.label = 'kromme B'; b.dash = true;
        return { type: 'mc', fixedOrder: true, prompt: 'Beide krommen starten op dezelfde grote hoek. Welke is het <b>niet-lineaire</b> model?', figure: P.line({ series: [a, b], xlabel: 't', ylabel: '\\theta' }),
          options: ['kromme A (doorgetrokken)', 'kromme B (gestreept)'], answer: first ? 0 : 1,
          explain: 'Het niet-lineaire model heeft bij grote hoeken een zwakkere terugdrijvende kracht en komt later door nul.' };
      })
    ]
  };

  DS.registerUnit({
    id: 'u14', order: 14, title: 'Linearisatie', subtitle: 'Niet-lineaire systemen rond een werkpunt',
    color: '#6A7BD1', icon: '≈', track: 'sim', examWeight: 1,
    lessons: [l1, l2, l3, l4, l5]
  });
})();
