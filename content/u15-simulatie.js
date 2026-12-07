/* u15 — Numeriek simuleren */
(function () {
  'use strict';
  var M = DS.M, F = DS.F, C = DS.C, P = DS.P, Q = DS.Q;

  /* ---------- helpers ---------- */
  function n(x) { return F.num(Math.abs(x) < 1e-9 ? 0 : x, 4); }
  function par(x) { return x < 0 ? '(' + n(x) + ')' : n(x); }
  function sg(x) { return (x < 0 ? ' − ' : ' + ') + n(Math.abs(x)); }
  /* linear combination, e.g. lin([[3,'y'],[-1,'t'],[2,'']]) -> "3y − t + 2" */
  function lin(terms) {
    var out = '';
    terms.forEach(function (t) {
      var c = t[0], v = t[1];
      if (!c) return;
      var mag = n(Math.abs(c));
      var body = (v && mag === '1') ? v : mag + v;
      if (!out) out = (c < 0 ? '−' : '') + body;
      else out += (c < 0 ? ' − ' : ' + ') + body;
    });
    return out || '0';
  }
  function mc(R, right, wrongs, q) {
    var opts = [right];
    wrongs.forEach(function (w) { if (opts.length < 4 && opts.indexOf(w) < 0) opts.push(w); });
    var s = R.shuffle(opts);
    q.type = 'mc';
    q.options = s;
    q.answer = s.indexOf(right);
    return q;
  }
  function numq(prompt, answer, explain, extra) {
    var q = { type: 'num', prompt: prompt, answer: answer, tol: { rel: 0.01, abs: 0.006 }, explain: explain };
    if (extra) Object.keys(extra).forEach(function (k) { q[k] = extra[k]; });
    return q;
  }
  function mat2(a, b, c, d) { return '\\mat{' + n(a) + '&' + n(b) + '\\\\' + n(c) + '&' + n(d) + '}'; }
  function vec(a, b) { return '\\mat{' + n(a) + '\\\\' + n(b) + '}'; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }

  /* a linear first-order right-hand side dy/dt = a*y + b */
  function linearOde(R) {
    var a = R.pick([-3, -2, -1.5, -1, -0.5, 0.5, 1, 2]);
    var b = R.int(-4, 6);
    var y0 = R.int(1, 6);
    var h = R.pick([0.1, 0.2, 0.25, 0.5]);
    return {
      a: a, b: b, y0: y0, h: h,
      rhs: lin([[a, 'y'], [b, '']]),
      f: function (t, y) { return a * y + b; }
    };
  }
  /* a right-hand side that depends on t (and y) */
  function timeOde(R) {
    var kind = R.int(0, 2), k, y0 = R.int(1, 3), h = R.pick([0.25, 0.5, 0.2]);
    if (kind === 0) {
      k = R.int(2, 5);
      return { y0: y0, h: h, rhs: k + 't − y', f: function (t, y) { return k * t - y; } };
    }
    if (kind === 1) {
      k = R.pick([1, 2]);
      return { y0: y0, h: R.pick([0.25, 0.2, 0.1]), rhs: '−' + (k === 1 ? '' : k) + 't y^2', f: function (t, y) { return -k * t * y * y; } };
    }
    k = R.pick([-2, -1, 1, 2]);
    return { y0: y0, h: h, rhs: lin([[k, 'y'], [1, 't']]), f: function (t, y) { return k * y + t; } };
  }

  /* companion system for a y'' + b y' + c y = d */
  function secondOrder(R) {
    var a = R.pick([1, 1, 2, 4]);
    var b = a * R.int(1, 5);
    var c = a * R.int(2, 9);
    var d = a * R.pick([0, 2, 3, 5, 8]);
    return { a: a, b: b, c: c, d: d };
  }
  function odeText(o) {
    return lin([[o.a, "y''"], [o.b, "y'"], [o.c, 'y']]) + ' = ' + n(o.d);
  }

  /* ---------- lesson 1: Euler ---------- */
  var l1 = {
    id: 'u15.l1', title: 'De methode van Euler', minutes: 12, exam: 1,
    theory: [
      { title: 'Waarom simuleren?', html: String.raw`<p>Veel differentiaalvergelijkingen (zeker niet-lineaire) kun je niet met pen en papier oplossen. Dan <b>simuleer</b> je: je berekent de oplossing stap voor stap met een computer.</p><p>Uitgangspunt is een eerste-orde DV met beginwaarde:</p>$$\frac{dy}{dt}=f(t,y),\quad y(t_0)=y_0$$<p>$f(t,y)$ vertelt hoe steil de oplossing loopt in elk punt: de <b>richtingscoëfficiënt</b> (slope).</p>` },
      { title: 'De Euler-stap', html: String.raw`<p>De afgeleide is bij benadering $\frac{y(t+h)-y(t)}{h}$ voor een kleine stap $h$ (step size). Omschrijven geeft de methode van <b>Euler</b>:</p>$$y_{n+1}=y_n+h\cdot f(t_n,y_n),\quad t_{n+1}=t_n+h$$<p>Je loopt dus telkens een stukje rechtdoor langs de raaklijn. Het verschil met de echte oplossing heet de <b>fout</b> (error).</p>` },
      { title: 'Voorbeeld', html: String.raw`<p>$\frac{dy}{dt}=-2y$, $y(0)=4$, $h=0,1$:</p><ul><li>$y_1=4+0,1\cdot(-2\cdot4)=3,2$</li><li>$y_2=3,2+0,1\cdot(-2\cdot3,2)=2,56$</li></ul><p>Exact is $y(0,2)=4e^{-0,4}\approx2,68$. De fout is hier ongeveer $0,12$.</p>` },
      { title: 'In Python', html: '<p>Alleen NumPy en een lus zijn nodig:</p><pre>import numpy as np\n\nh = 0.1                      # stapgrootte\nt = np.arange(0, 5 + h, h)   # tijdstippen\ny = np.zeros(len(t))\ny[0] = 4                     # beginwaarde\n\nfor n in range(len(t) - 1):\n    y[n+1] = y[n] + h * (-2 * y[n])</pre>' }
    ],
    questions: [
      { id: 'u15.l1.q1', type: 'tiles', prompt: 'Bouw de updateformule van Euler.', answer: ['$y_{n+1}$', '$=$', '$y_n$', '$+$', '$h$', '$\\cdot$', '$f(t_n,y_n)$'], distractors: ['$f(t_{n+1},y_{n+1})$', '$t_n$', '$-$'], alt: [['$y_{n+1}$', '$=$', '$y_n$', '$+$', '$f(t_n,y_n)$', '$\\cdot$', '$h$']], explain: String.raw`Nieuwe waarde = oude waarde + stapgrootte × helling in het oude punt.` },
      { id: 'u15.l1.q2', type: 'mc', prompt: 'Welke helling gebruikt Euler om van punt $n$ naar punt $n+1$ te gaan?', options: ['De helling in het huidige punt $(t_n,y_n)$', 'De helling in het volgende punt', 'Het gemiddelde van beide hellingen', 'Altijd de helling in $t=0$'], answer: 0, explain: 'Euler kijkt alleen naar het beginpunt van de stap. Heun middelt twee hellingen.' },
      { id: 'u15.l1.q3', type: 'tf', statement: 'Een numerieke simulatie geeft de exacte oplossing, zolang je maar een computer gebruikt.', answer: false, explain: 'Het blijft een benadering: bij elke stap maak je een kleine afbreekfout. Een kleinere stap verkleint die, maar kost meer rekenwerk.' },
      { id: 'u15.l1.q4', type: 'mc', prompt: 'Welke Python-regel voert een Euler-stap correct uit voor $\\dot{y}=f(t,y)$?', options: ['<code>y[n+1] = y[n] + h * f(t[n], y[n])</code>', '<code>y[n] = y[n+1] + h * f(t[n], y[n])</code>', '<code>y[n+1] = h * f(t[n], y[n])</code>', '<code>y[n+1] = y[n] + f(t[n], y[n]) / h</code>'], answer: 0, explain: 'Oude waarde plus h keer de helling, opgeslagen op index n+1.' },
      { id: 'u15.l1.q5', type: 'order', prompt: 'Zet de stappen van een Euler-simulatie op volgorde.', items: ['Kies de stapgrootte $h$ en de eindtijd', 'Vul de beginwaarde in op $t_0$', 'Bereken de helling $f(t_n,y_n)$', 'Bereken $y_{n+1}=y_n+h\\cdot$ helling', 'Herhaal tot de eindtijd en plot'], explain: 'Instellen, beginwaarde, dan in een lus helling en update, en ten slotte plotten.' },
      { id: 'u15.l1.q6', type: 'fill', text: 'Bij Euler loop je per stap langs de {0} in het huidige punt, over een afstand {1} in de tijd.', blanks: [{ options: ['raaklijn', 'asymptoot', 'exacte kromme'], answer: 0 }, { options: ['h', 'y', 'h²'], answer: 0 }], explain: 'De raaklijn heeft richtingscoëfficiënt f(t,y); je zet een stap van grootte h.' },
      { id: 'u15.l1.q7', type: 'mc', prompt: 'Wat is de meetkundige betekenis van $f(t,y)$ in $\\frac{dy}{dt}=f(t,y)$?', options: ['De helling van de raaklijn aan de oplossing in het punt $(t,y)$', 'De oppervlakte onder de oplossing', 'De exacte waarde van $y$', 'De fout van de simulatie'], answer: 0, explain: 'De afgeleide is de helling van de raaklijn.' }
    ],
    generators: [
      { id: 'u15.g.euler1', title: 'Eén Euler-stap', weight: 3, gen: function (R) {
        var o = linearOde(R);
        var s = o.f(0, o.y0), y1 = o.y0 + o.h * s;
        return numq(String.raw`Gegeven $\frac{dy}{dt}=${o.rhs}$ met $y(0)=${n(o.y0)}$. Doe één Euler-stap met $h=${n(o.h)}$. Bereken $y_1$.`, y1,
          String.raw`Helling: $f=${n(o.a)}\cdot${n(o.y0)}${sg(o.b)}=${n(s)}$.<br>$y_1=${n(o.y0)}+${n(o.h)}\cdot${par(s)}=${n(y1)}$.`);
      } },
      { id: 'u15.g.euler2', title: 'Twee Euler-stappen', weight: 3, gen: function (R) {
        var o = timeOde(R);
        var s0 = o.f(0, o.y0), y1 = o.y0 + o.h * s0, s1 = o.f(o.h, y1), y2 = y1 + o.h * s1;
        return numq(String.raw`Gegeven $\frac{dy}{dt}=${o.rhs}$ met $y(0)=${n(o.y0)}$. Gebruik Euler met $h=${n(o.h)}$ en bereken $y_2$ (de benadering op $t=${n(2 * o.h)}$).`, y2,
          String.raw`Stap 1: $f(0,${n(o.y0)})=${n(s0)}$, dus $y_1=${n(o.y0)}+${n(o.h)}\cdot${par(s0)}=${n(y1)}$.<br>Stap 2: $f(${n(o.h)},${n(y1)})=${n(s1)}$, dus $y_2=${n(y1)}+${n(o.h)}\cdot${par(s1)}=${n(y2)}$.<br>Let op: in stap 2 vul je de nieuwe $t$ én de nieuwe $y$ in.`);
      } },
      { id: 'u15.g.eulersteps', title: 'Euler stap voor stap', weight: 2, gen: function (R) {
        var o = linearOde(R);
        var s0 = o.f(0, o.y0), y1 = o.y0 + o.h * s0, s1 = o.f(o.h, y1), y2 = y1 + o.h * s1;
        var tol = { rel: 0.01, abs: 0.006 };
        return { type: 'steps', intro: String.raw`<p>Simuleer $\frac{dy}{dt}=${o.rhs}$, $y(0)=${n(o.y0)}$, met Euler en $h=${n(o.h)}$.</p>`,
          parts: [
            { type: 'num', prompt: 'Bereken de helling in $t=0$.', answer: s0, tol: tol },
            { type: 'num', prompt: 'Bereken $y_1$.', answer: y1, tol: tol },
            { type: 'num', prompt: 'Bereken de helling in het punt $(t_1,y_1)$.', answer: s1, tol: tol },
            { type: 'num', prompt: 'Bereken $y_2$.', answer: y2, tol: tol }
          ],
          explain: String.raw`Helling 0: $${n(s0)}$; $y_1=${n(y1)}$; helling 1: $${n(s1)}$; $y_2=${n(y1)}+${n(o.h)}\cdot${par(s1)}=${n(y2)}$.` };
      } },
      { id: 'u15.g.nsteps', title: 'Aantal stappen', weight: 1, gen: function (R) {
        var h = R.pick([0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.25]);
        var T = R.pick([1, 2, 4, 5, 10, 20]);
        var N = Math.round(T / h);
        if (R.bool()) {
          return { type: 'num', prompt: String.raw`Je simuleert van $t=0$ tot $t=${n(T)}$ s met stapgrootte $h=${F.num(h)}$ s. Hoeveel Euler-stappen zijn dat?`, answer: N, tol: { rel: 0, abs: 0.5 },
            explain: String.raw`Aantal stappen $=\frac{${n(T)}}{${F.num(h)}}=${N}$.` };
        }
        return { type: 'num', prompt: String.raw`Je simuleert van $t=0$ tot $t=${n(T)}$ s met $h=${F.num(h)}$ s en bewaart ook de beginwaarde. Hoeveel elementen heeft de array met resultaten?`, answer: N + 1, tol: { rel: 0, abs: 0.5 },
          explain: String.raw`Er zijn $${N}$ stappen, plus het beginpunt: $${N}+1=${N + 1}$ elementen.` };
      } },
      { id: 'u15.g.eulererr', title: 'Fout na één stap', weight: 2, gen: function (R) {
        var k = R.pick([-2, -1.5, -1, -0.5, 0.5, 1, 2]), y0 = R.int(2, 10), h = R.pick([0.1, 0.2, 0.25, 0.4, 0.5]);
        var y1 = y0 * (1 + k * h), ex = y0 * Math.exp(k * h), e = Math.abs(ex - y1);
        return { type: 'num', prompt: String.raw`$\frac{dy}{dt}=${lin([[k, 'y']])}$, $y(0)=${y0}$ heeft de exacte oplossing $y=${y0}e^{${lin([[k, 't']])}}$. Bereken de absolute fout van Euler na één stap met $h=${n(h)}$.`,
          answer: e, tol: { rel: 0.03, abs: 0.002 },
          explain: String.raw`Euler: $y_1=${y0}+${n(h)}\cdot(${n(k)}\cdot${y0})=${n(y1)}$. Exact: $${y0}e^{${n(k * h)}}=${n(ex)}$. Fout $=|${n(ex)}-${par(y1)}|=${n(e)}$.` };
      } }
    ]
  };

  /* ---------- lesson 2: Heun ---------- */
  var l2 = {
    id: 'u15.l2', title: 'De methode van Heun', minutes: 12, exam: 1,
    theory: [
      { title: 'Beter dan Euler', html: String.raw`<p>Euler gebruikt alleen de helling aan het <i>begin</i> van de stap. <b>Heun</b> schat ook de helling aan het <i>eind</i> en neemt het gemiddelde.</p><ol><li>$k_1=f(t_n,y_n)$</li><li>Voorspelling (een Euler-stap): $y^*=y_n+h\,k_1$</li><li>$k_2=f(t_n+h,\,y^*)$</li><li>Correctie: $y_{n+1}=y_n+\frac{h}{2}(k_1+k_2)$</li></ol>` },
      { title: 'Voorbeeld', html: String.raw`<p>$\frac{dy}{dt}=-2y$, $y(0)=4$, $h=0,1$:</p><ul><li>$k_1=-8$, voorspelling $y^*=4-0,8=3,2$</li><li>$k_2=-6,4$</li><li>$y_1=4+0,05\cdot(-14,4)=3,28$</li></ul><p>Exact: $4e^{-0,2}\approx3,275$. Veel dichterbij dan Euler ($3,2$).</p>` },
      { title: 'Prijs en winst', html: String.raw`<p>Heun rekent $f$ <b>twee keer</b> per stap uit, maar de fout daalt veel sneller als je $h$ verkleint. Met dezelfde stapgrootte is Heun dus meestal duidelijk nauwkeuriger.</p>` }
    ],
    questions: [
      { id: 'u15.l2.q1', type: 'order', prompt: 'Zet één Heun-stap op volgorde.', items: ['Bereken $k_1=f(t_n,y_n)$', 'Voorspel $y^*=y_n+h\\,k_1$', 'Bereken $k_2=f(t_n+h,y^*)$', 'Corrigeer $y_{n+1}=y_n+\\frac{h}{2}(k_1+k_2)$'], explain: 'Eerst de helling nu, dan voorspellen, dan de helling daar, dan middelen.' },
      { id: 'u15.l2.q2', type: 'mc', prompt: 'Welke formule is de correctiestap van Heun?', options: ['$y_{n+1}=y_n+\\frac{h}{2}(k_1+k_2)$', '$y_{n+1}=y_n+h(k_1+k_2)$', '$y_{n+1}=y_n+h\\,k_2$', '$y_{n+1}=\\frac{h}{2}(y_n+k_1+k_2)$'], answer: 0, explain: 'Je zet een stap h met de gemiddelde helling (k₁+k₂)/2.' },
      { id: 'u15.l2.q3', type: 'tf', statement: 'Heun rekent de rechterkant $f(t,y)$ per stap twee keer uit.', answer: true, explain: 'Eén keer voor k₁ en één keer voor k₂.' },
      { id: 'u15.l2.q4', type: 'mc', prompt: 'Hoe heet $y^*=y_n+h\\,k_1$ in de methode van Heun?', options: ['De voorspelling (predictor)', 'De correctie (corrector)', 'De exacte oplossing', 'De fout'], answer: 0, explain: 'Het is een gewone Euler-stap die alleen dient om de eindhelling te schatten.' },
      { id: 'u15.l2.q5', type: 'tf', statement: 'Als $f(t,y)$ een constante is, geven Euler en Heun precies hetzelfde resultaat.', answer: true, explain: String.raw`Dan is $k_1=k_2$, dus $\frac{h}{2}(k_1+k_2)=h\,k_1$.` },
      { id: 'u15.l2.q6', type: 'tiles', prompt: 'Bouw de voorspelstap en de correctiestap: wat komt na $y_{n+1}=$?', answer: ['$y_n$', '$+$', '$\\frac{h}{2}$', '$(k_1+k_2)$'], distractors: ['$y^*$', '$h$', '$(k_2-k_1)$'], explain: 'De correctie start weer bij y_n (niet bij de voorspelling).' }
    ],
    generators: [
      { id: 'u15.g.heun1', title: 'Eén Heun-stap', weight: 3, gen: function (R) {
        var o = R.bool() ? linearOde(R) : timeOde(R);
        var k1 = o.f(0, o.y0), p = o.y0 + o.h * k1, k2 = o.f(o.h, p), y1 = o.y0 + o.h / 2 * (k1 + k2);
        return numq(String.raw`Gegeven $\frac{dy}{dt}=${o.rhs}$ met $y(0)=${n(o.y0)}$. Doe één stap met <b>Heun</b> en $h=${n(o.h)}$. Bereken $y_1$.`, y1,
          String.raw`$k_1=f(0,${n(o.y0)})=${n(k1)}$.<br>Voorspelling $y^*=${n(o.y0)}+${n(o.h)}\cdot${par(k1)}=${n(p)}$.<br>$k_2=f(${n(o.h)},${n(p)})=${n(k2)}$.<br>$y_1=${n(o.y0)}+\frac{${n(o.h)}}{2}(${n(k1)}+${par(k2)})=${n(y1)}$.`);
      } },
      { id: 'u15.g.heunsteps', title: 'Heun in onderdelen', weight: 2, gen: function (R) {
        var o = timeOde(R);
        var k1 = o.f(0, o.y0), p = o.y0 + o.h * k1, k2 = o.f(o.h, p), y1 = o.y0 + o.h / 2 * (k1 + k2);
        var tol = { rel: 0.01, abs: 0.006 };
        return { type: 'steps', intro: String.raw`<p>$\frac{dy}{dt}=${o.rhs}$, $y(0)=${n(o.y0)}$, Heun met $h=${n(o.h)}$.</p>`,
          parts: [
            { type: 'num', prompt: 'Bereken $k_1$.', answer: k1, tol: tol },
            { type: 'num', prompt: 'Bereken de voorspelling $y^*$.', answer: p, tol: tol },
            { type: 'num', prompt: 'Bereken $k_2$.', answer: k2, tol: tol },
            { type: 'num', prompt: 'Bereken $y_1$.', answer: y1, tol: tol }
          ],
          explain: String.raw`$k_1=${n(k1)}$, $y^*=${n(p)}$, $k_2=${n(k2)}$, $y_1=${n(y1)}$.` };
      } },
      { id: 'u15.g.heunvs', title: 'Verschil Heun en Euler', weight: 1, gen: function (R) {
        var o = R.bool() ? linearOde(R) : timeOde(R);
        var k1 = o.f(0, o.y0), p = o.y0 + o.h * k1, k2 = o.f(o.h, p), y1 = o.y0 + o.h / 2 * (k1 + k2);
        return numq(String.raw`Voor $\frac{dy}{dt}=${o.rhs}$, $y(0)=${n(o.y0)}$ en $h=${n(o.h)}$: hoeveel is $y_1^{\text{Heun}}-y_1^{\text{Euler}}$?`, y1 - p,
          String.raw`Euler: $y_1=${n(p)}$. Heun: $k_2=${n(k2)}$ en $y_1=${n(y1)}$. Verschil $=${n(y1)}-${par(p)}=${n(y1 - p)}$ (ook gelijk aan $\frac{h}{2}(k_2-k_1)$).`, { tol: { rel: 0.02, abs: 0.002 } });
      } },
      { id: 'u15.g.heunfactor', title: 'Heun twee stappen', weight: 1, gen: function (R) {
        var a = R.pick([0.5, 1, 2, 4]), y0 = R.int(2, 12), h = R.pick([0.1, 0.2, 0.25, 0.5]);
        var g = 1 - a * h + a * a * h * h / 2, y2 = y0 * g * g;
        return numq(String.raw`Simuleer $\frac{dy}{dt}=${lin([[-a, 'y']])}$, $y(0)=${y0}$ met Heun en $h=${n(h)}$. Bereken $y_2$.`, y2,
          String.raw`Voor $\dot{y}=-ay$ vermenigvuldigt elke Heun-stap met $1-ah+\frac{(ah)^2}{2}=${n(g)}$.<br>$y_1=${n(y0 * g)}$ en $y_2=${n(y2)}$.`);
      } }
    ]
  };

  /* ---------- lesson 3: step size ---------- */
  function eulerSeries(g, count) {
    var x = [], y = [], v = 1;
    for (var i = 0; i <= count; i++) { x.push(i); y.push(v); v *= g; }
    return { x: x, y: y };
  }
  var BEHAV = [
    'Daalt vloeiend naar 0 zonder te slingeren',
    'Slingert om 0 maar dempt uit',
    'Wisselt eindeloos van teken met gelijke grootte',
    'Slingert met steeds grotere uitslag (instabiel)'
  ];
  function behaviour(ah) { return ah < 1 ? 0 : (ah < 2 - 1e-9 ? 1 : (ah <= 2 + 1e-9 ? 2 : 3)); }

  var l3 = {
    id: 'u15.l3', title: 'Stapgrootte, fout en stabiliteit', minutes: 12, exam: 1,
    theory: [
      { title: 'Nauwkeurigheid', html: String.raw`<p>Hoe kleiner $h$, hoe dichter de simulatie bij de echte oplossing ligt, maar hoe meer stappen (rekentijd).</p><ul><li><b>Euler</b>: fout ongeveer evenredig met $h$. Halveer $h$ en de fout halveert.</li><li><b>Heun</b>: fout ongeveer evenredig met $h^2$. Halveer $h$ en de fout wordt ongeveer 4× kleiner.</li></ul><p>Ken je de exacte oplossing, dan kun je je code testen door de fout te plotten. Bij een heel kleine $h$ liggen de lijnen zo op elkaar dat je ze niet meer onderscheidt.</p>` },
      { title: 'Te grote stap: instabiel', html: String.raw`<p>Voor $\dot{y}=-ay$ (met $a>0$) doet Euler: $y_{n+1}=(1-ah)\,y_n$.</p><ul><li>$0&lt;ah&lt;1$: vloeiend naar 0</li><li>$1&lt;ah&lt;2$: slingert, dempt uit</li><li>$ah=2$: blijft heen en weer springen</li><li>$ah>2$: explodeert, terwijl het echte systeem stabiel is!</li></ul><p>Voor een eerste-orde systeem met tijdconstante $\tau$ is $a=1/\tau$, dus je hebt minstens $h&lt;2\tau$ nodig. In de praktijk kies je $h$ veel kleiner dan $\tau$.</p>` },
      { title: 'Praktische controle', html: '<p>Weet je de exacte oplossing niet? Simuleer met $h$ en met $h/2$. Verandert het resultaat nauwelijks, dan is $h$ klein genoeg.</p>' }
    ],
    questions: [
      { id: 'u15.l3.q1', type: 'mc', prompt: 'Je halveert de stapgrootte bij Euler. Wat gebeurt er ongeveer met de fout?', options: ['De fout halveert', 'De fout wordt 4× kleiner', 'De fout verdubbelt', 'De fout verandert niet'], answer: 0, explain: 'Euler is een eerste-orde methode: de fout is ongeveer evenredig met h.' },
      { id: 'u15.l3.q2', type: 'multi', prompt: 'Wat zijn gevolgen van een heel kleine stapgrootte?', options: ['Kleinere fout', 'Meer rekentijd', 'Meer geheugen voor de resultaten', 'Het fysische systeem wordt stabieler'], answer: [0, 1, 2], explain: 'De simulatie wordt nauwkeuriger en duurder; aan het echte systeem verandert niets.' },
      { id: 'u15.l3.q3', type: 'tf', statement: 'Een Euler-simulatie kan instabiel worden terwijl het gesimuleerde systeem zelf stabiel is.', answer: true, explain: 'Bij een te grote stap schiet de methode steeds verder door.' },
      { id: 'u15.l3.q4', type: 'mc', prompt: 'In een grafiek met de exacte oplossing en Euler met $h=0,001$ zie je maar één lijn. Waarom?', options: ['De twee lijnen vallen vrijwel samen en bedekken elkaar', 'Python plot nooit twee lijnen', 'Bij kleine h wordt er niets berekend', 'De exacte oplossing bestaat niet'], answer: 0, explain: 'De fout is kleiner dan de lijndikte. Plot daarom ook de fout apart.' },
      { id: 'u15.l3.q5', type: 'mc', prompt: 'Je kent de exacte oplossing niet. Hoe controleer je of $h$ klein genoeg is?', options: ['Simuleer ook met $h/2$ en kijk of het resultaat nauwelijks verandert', 'Maak $h$ groter en kijk of het sneller gaat', 'Controleer of de grafiek een mooie kleur heeft', 'Dat is niet nodig bij numerieke methoden'], answer: 0, explain: 'Convergentietest: als het halveren van h weinig verschil maakt, zit je goed.' },
      { id: 'u15.l3.q6', type: 'flash', front: 'Waarvoor staat de “fout” van een numerieke methode?', back: 'Het verschil tussen de exacte oplossing en de numerieke benadering op hetzelfde tijdstip.', explain: 'Fout = exact − benadering (vaak als absolute waarde).' }
    ],
    generators: [
      { id: 'u15.g.hbehav', title: 'Gedrag bij deze stapgrootte', weight: 3, gen: function (R) {
        var a = R.pick([2, 4, 5, 8, 10, 20]);
        var ah = R.pick([0.2, 0.4, 0.6, 1.4, 1.6, 1.8, 2, 2.4, 3]);
        var h = ah / a;
        var k = behaviour(ah);
        return { type: 'mc', prompt: String.raw`Je simuleert $\dot{y}=-${a}y$, $y(0)=1$ met Euler en $h=${F.num(h)}$. Wat zie je?`, options: BEHAV.slice(), answer: k, fixedOrder: true,
          explain: String.raw`Elke stap vermenigvuldigt met $1-ah=1-${a}\cdot${F.num(h)}=${n(1 - ah)}$. ${['Tussen 0 en 1: vloeiend naar nul.', 'Tussen −1 en 0: teken wisselt, grootte neemt af.', 'Precies −1: teken wisselt, grootte blijft.', 'Kleiner dan −1: de uitslag groeit.'][k]}` };
      } },
      { id: 'u15.g.hmax', title: 'Grootste stabiele stap', weight: 2, gen: function (R) {
        if (R.bool()) {
          var tau = R.pick([0.05, 0.1, 0.2, 0.4, 0.5, 1.5, 2, 3, 5, 8]);
          return { type: 'num', prompt: String.raw`Een eerste-orde systeem $${n(tau)}\,\dot{y}+y=u$ simuleer je met Euler. Onder welke waarde moet $h$ blijven om de simulatie stabiel te houden?`, answer: 2 * tau, unit: 's',
            explain: String.raw`$\dot{y}=\frac{u-y}{\tau}$, dus $a=1/\tau$. Stabiel als $h&lt;2/a=2\tau=${n(2 * tau)}$ s.` };
        }
        var a = R.pick([4, 5, 8, 10, 16, 20, 25, 40, 50]);
        return { type: 'num', prompt: String.raw`Voor $\dot{y}=-${a}y$ met Euler: onder welke waarde moet $h$ blijven voor een stabiele simulatie?`, answer: 2 / a, tol: { rel: 0.01 },
          explain: String.raw`$|1-ah|&lt;1$ geeft $0&lt;h&lt;\frac{2}{a}=\frac{2}{${a}}=${n(2 / a)}$.` };
      } },
      { id: 'u15.g.errscale', title: 'Fout schalen', weight: 2, gen: function (R) {
        var heunM = R.bool(), k = R.pick([2, 4, 5, 10]), E = R.pick([0.2, 0.4, 0.8, 1.2, 1.6, 2, 3]);
        var ans = E / (heunM ? k * k : k);
        return { type: 'num', prompt: String.raw`Met ${heunM ? 'Heun' : 'Euler'} is de fout ongeveer $${n(E)}$. Je maakt de stap $h$ ${k}× zo klein. Welke fout verwacht je ongeveer?`, answer: ans, tol: { rel: 0.02 },
          explain: heunM ? String.raw`Heun: fout $\propto h^2$, dus $${n(E)}/${k}^2=${n(ans)}$.` : String.raw`Euler: fout $\propto h$, dus $${n(E)}/${k}=${n(ans)}$.` };
      } },
      { id: 'u15.g.hplot', title: 'Herken de grafiek', weight: 2, gen: function (R) {
        var vals = [R.pick([0.3, 0.4, 0.5]), R.pick([1.5, 1.6, 1.7]), 2, R.pick([2.2, 2.3])];
        var k = R.int(0, 3), a = R.pick([2, 4, 5, 10]);
        var h = vals[k] / a;
        var opts = vals.map(function (v) {
          var s = eulerSeries(1 - v, 8);
          return P.line({ series: [{ x: s.x, y: s.y }], xlabel: 'n', ylabel: 'y_n', xmin: 0, xmax: 8 });
        });
        var order = R.shuffle([0, 1, 2, 3]);
        return { type: 'mc', layout: 'grid',
          prompt: String.raw`$\dot{y}=-${a}y$ wordt gesimuleerd met Euler en $h=${F.num(h)}$. Welke grafiek van $y_n$ hoort daarbij?`,
          options: order.map(function (i) { return opts[i]; }), answer: order.indexOf(k),
          explain: String.raw`De factor per stap is $1-ah=${n(1 - vals[k])}$: ${BEHAV[k].toLowerCase()}.` };
      } }
    ]
  };

  /* ---------- lesson 4: second order -> system ---------- */
  function x2rhs(b, c, d) { return lin([[-c, 'x_1'], [-b, 'x_2'], [d, '']]); }

  var l4 = {
    id: 'u15.l4', title: 'Tweede orde als stelsel', minutes: 14, exam: 1,
    theory: [
      { title: 'De truc', html: String.raw`<p>Euler en Heun werken met eerste-orde vergelijkingen. Een tweede-orde DV $y''=f(t,y,y')$ schrijf je daarom om met twee <b>toestandsvariabelen</b> (state variables):</p>$$x_1=y,\quad x_2=y'$$<p>Dan geldt</p>$$x_1'=x_2$$$$x_2'=f(t,x_1,x_2)$$<p>Je hebt ook twee beginwaarden nodig: $y(t_0)$ en $y'(t_0)$.</p>` },
      { title: 'Voorbeeld', html: String.raw`<p>$y''+3y'+5y=2$. Eerst de hoogste afgeleide vrijmaken: $y''=-5y-3y'+2$. Dus</p>$$x_1'=x_2,\quad x_2'=-5x_1-3x_2+2$$<p>Staat er een getal vóór $y''$, deel dan eerst alles daardoor.</p>` },
      { title: 'Euler voor een stelsel', html: String.raw`<p>Werk beide variabelen tegelijk bij, met de <b>oude</b> waarden aan de rechterkant:</p>$$x_{1,n+1}=x_{1,n}+h\,x_{2,n}$$$$x_{2,n+1}=x_{2,n}+h\,f(t_n,x_{1,n},x_{2,n})$$<pre>for n in range(N - 1):\n    dx1 = x2[n]\n    dx2 = -5*x1[n] - 3*x2[n] + 2\n    x1[n+1] = x1[n] + h*dx1\n    x2[n+1] = x2[n] + h*dx2</pre>` },
      { title: 'Fasevlak en slinger', html: String.raw`<p>Plot je $x_2$ tegen $x_1$, dan krijg je het <b>fasevlak</b> (phase plane); het <b>richtingsveld</b> (slope field) toont in elk punt de bewegingsrichting. Zonder tijdsafhankelijke ingang kruist een baan zichzelf niet; met bijvoorbeeld een cosinus als ingang kan dat wel.</p><p>Een niet-lineair model, zoals een gedempte slinger $\ddot{\theta}=-c\,\dot{\theta}-\frac{g}{L}\sin\theta$, simuleer je op precies dezelfde manier.</p>` }
    ],
    questions: [
      { id: 'u15.l4.q1', type: 'mc', prompt: 'Welke keuze van toestandsvariabelen hoort bij de standaardomzetting van een 2e-orde DV?', options: ['$x_1=y$ en $x_2=y\'$', '$x_1=y$ en $x_2=y^2$', '$x_1=t$ en $x_2=y$', '$x_1=y\'\'$ en $x_2=h$'], answer: 0, explain: 'De variabele zelf en zijn eerste afgeleide.' },
      { id: 'u15.l4.q2', type: 'tiles', prompt: "Schrijf $y''+7y'+4y=0$ als stelsel. Maak de tweede regel: $x_2'=$", answer: ['$-4x_1$', '$-7x_2$'], distractors: ['$-7x_1$', '$-4x_2$', '$+7x_2$', '$x_2$'], alt: [['$-7x_2$', '$-4x_1$']], explain: String.raw`$y''=-7y'-4y$, dus $x_2'=-4x_1-7x_2$.` },
      { id: 'u15.l4.q3', type: 'tf', statement: 'Voor een tweede-orde DV heb je twee beginvoorwaarden nodig om te kunnen simuleren.', answer: true, explain: "Zowel y(0) als y'(0), de startwaarden van x₁ en x₂." },
      { id: 'u15.l4.q4', type: 'mc', prompt: 'Wanneer kan de baan in het fasevlak zichzelf kruisen?', options: ['Als de vergelijking expliciet van de tijd afhangt, bv. door een ingang $\\cos(10t)$', 'Nooit, onder geen enkele voorwaarde', 'Alleen als de stapgrootte nul is', 'Alleen bij eerste-orde systemen'], answer: 0, explain: 'Door de tijdsafhankelijkheid kan hetzelfde punt op een ander moment een andere richting hebben.' },
      { id: 'u15.l4.q5', type: 'mc', prompt: 'Welke fout zit in deze Euler-lus voor een stelsel?<br><code>x1[n+1] = x1[n] + h*x2[n]<br>x2[n+1] = x2[n] + h*(-4*x1[n+1] - x2[n])</code>', options: ['In de tweede regel staat de nieuwe x1 in plaats van de oude', 'De eerste regel moet x1[n] − h gebruiken', 'h mag alleen in de eerste regel staan', 'x2 hoort geen beginwaarde te hebben'], answer: 0, explain: 'Bij (expliciet) Euler gebruik je rechts uitsluitend de oude waarden.' },
      { id: 'u15.l4.q6', type: 'fill', text: "Bij $x_1=y$ en $x_2=y'$ geldt altijd $x_1'$ = {0}.", blanks: [{ options: ['x₂', 'x₁', 'y″', '0'], answer: 0 }], explain: "x₁' = y' en dat is precies x₂." }
    ],
    generators: [
      { id: 'u15.g.x2rhs', title: 'Stel x₂′ op', weight: 3, gen: function (R) {
        var o = secondOrder(R);
        var b = o.b / o.a, c = o.c / o.a, d = o.d / o.a;
        var right = '$x_2\'=' + x2rhs(b, c, d) + '$';
        var wrongs = [
          '$x_2\'=' + x2rhs(c, b, d) + '$',
          '$x_2\'=' + lin([[c, 'x_1'], [b, 'x_2'], [d, '']]) + '$',
          '$x_2\'=' + (o.a === 1 ? x2rhs(b, c, -d || 1) : x2rhs(o.b, o.c, o.d)) + '$',
          '$x_2\'=' + lin([[-c, 'x_2'], [d, '']]) + '$'
        ];
        return mc(R, right, wrongs, { prompt: String.raw`Zet $${odeText(o)}$ om met $x_1=y$, $x_2=y'$. Wat is $x_2'$?`,
          explain: String.raw`${o.a === 1 ? '' : 'Deel eerst door ' + o.a + '. '}Maak $y''$ vrij: $y''=${lin([[-c, 'y'], [-b, "y'"], [d, '']])}$. Vervang $y$ door $x_1$ en $y'$ door $x_2$.` });
      } },
      { id: 'u15.g.sysstep', title: 'Euler-stap voor een stelsel', weight: 3, gen: function (R) {
        var b = R.int(1, 5), c = R.int(2, 9), d = R.pick([0, 2, 5, 8]), h = R.pick([0.1, 0.2, 0.05]);
        var p = R.int(1, 5), v = R.pick([-3, -2, -1, 0, 1, 2, 3]);
        var acc = -c * p - b * v + d, p1 = p + h * v, v1 = v + h * acc;
        var askV = R.bool();
        return numq(String.raw`$x_1'=x_2$ en $x_2'=${x2rhs(b, c, d)}$ met $x_1(0)=${p}$, $x_2(0)=${n(v)}$. Bereken na één Euler-stap met $h=${n(h)}$ de waarde van $${askV ? 'x_2' : 'x_1'}$.`, askV ? v1 : p1,
          String.raw`$x_{1,1}=${p}+${n(h)}\cdot${par(v)}=${n(p1)}$.<br>$x_2'(0)=${n(acc)}$, dus $x_{2,1}=${n(v)}+${n(h)}\cdot${par(acc)}=${n(v1)}$.`);
      } },
      { id: 'u15.g.sysstep2', title: 'Twee stappen van een stelsel', weight: 2, gen: function (R) {
        var b = R.int(1, 4), c = R.int(2, 6), h = R.pick([0.1, 0.2, 0.5]), p = R.int(1, 5), v = R.pick([-2, 0, 1, 2]);
        var f = function (t, x) { return [x[1], -c * x[0] - b * x[1]]; };
        var sim = C.euler(f, [p, v], 0, h, 2);
        return numq(String.raw`$y''+${lin([[b, "y'"], [c, 'y']])}=0$, $y(0)=${p}$, $y'(0)=${n(v)}$. Bereken met Euler ($h=${n(h)}$) de benadering van $y(${n(2 * h)})$.`, sim.y[2][0],
          String.raw`Stelsel: $x_1'=x_2$, $x_2'=${x2rhs(b, c, 0)}$.<br>Stap 1: $x_1=${n(sim.y[1][0])}$, $x_2=${n(sim.y[1][1])}$.<br>Stap 2: $x_1=${n(sim.y[1][0])}+${n(h)}\cdot${par(sim.y[1][1])}=${n(sim.y[2][0])}$.`);
      } },
      { id: 'u15.g.accel', title: 'Hoogste afgeleide uitrekenen', weight: 1, gen: function (R) {
        var o = secondOrder(R), p = R.int(-3, 5), v = R.int(-4, 4);
        var acc = (o.d - o.b * v - o.c * p) / o.a;
        return numq(String.raw`Gegeven $${odeText(o)}$ met $y(0)=${n(p)}$ en $y'(0)=${n(v)}$. Hoe groot is $y''(0)$?`, acc,
          String.raw`$y''=\frac{${n(o.d)}-${o.b}\cdot${par(v)}-${o.c}\cdot${par(p)}}{${o.a}}=${n(acc)}$.`);
      } },
      { id: 'u15.g.pendstep', title: 'Slinger: niet-lineair of lineair', weight: 2, gen: function (R) {
        var L = R.pick([0.25, 0.4, 0.5, 0.8, 1]), cc = R.pick([0.1, 0.2, 0.5, 1]), th = R.pick([0.5, 0.8, 1, 1.2, 1.5]);
        var w = R.pick([0, 0.5, 1, -1]), h = R.pick([0.05, 0.1]), nl = R.bool();
        var acc = -cc * w - 9.81 / L * (nl ? Math.sin(th) : th);
        var w1 = w + h * acc;
        return numq(String.raw`Slinger: $\ddot{\theta}=-${n(cc)}\,\dot{\theta}-\frac{9,81}{${n(L)}}${nl ? '\\sin\\theta' : '\\,\\theta'}$ (${nl ? 'niet-lineair' : 'gelineariseerd'}). Start: $\theta=${n(th)}$ rad, $\dot{\theta}=${n(w)}$ rad/s. Bereken $\dot{\theta}$ na één Euler-stap met $h=${n(h)}$ s.`, w1,
          String.raw`$\ddot{\theta}(0)=-${n(cc)}\cdot${par(w)}-${n(9.81 / L)}\cdot${nl ? n(Math.sin(th)) : n(th)}=${n(acc)}$.<br>$\dot{\theta}_1=${n(w)}+${n(h)}\cdot${par(acc)}=${n(w1)}$ rad/s.${nl ? ' Zet je rekenmachine op radialen!' : ''}`, { unit: 'rad/s', tol: { rel: 0.01, abs: 0.01 } });
      } }
    ]
  };

  /* ---------- lesson 5: higher order ---------- */
  var l5 = {
    id: 'u15.l5', title: 'Hogere orde en stelsels', minutes: 10, exam: 1,
    theory: [
      { title: 'Derde orde en hoger', html: String.raw`<p>Een DV van orde $N$ wordt een stelsel van $N$ eerste-orde vergelijkingen, met $N$ beginwaarden. Voor $y'''=f(t,y,y',y'')$:</p>$$x_1=y,\;x_2=y',\;x_3=y''$$$$x_1'=x_2,\quad x_2'=x_3,\quad x_3'=f(t,x_1,x_2,x_3)$$<p>Euler en Heun pas je daarna op elke regel toe.</p>` },
      { title: 'Exact oplossen?', html: String.raw`<p>Een lineaire DV met constante coëfficiënten kun je soms exact oplossen met de <b>karakteristieke vergelijking</b>; de graad is gelijk aan de orde. Wortels van een polynoom van hoge graad vinden is lastig (vanaf graad 5 bestaat er geen algemene formule), al bestaan er volgens de hoofdstelling van de algebra wel (complexe) wortels. Daarom gebruik je dan numerieke methoden.</p>` },
      { title: 'Gekoppelde systemen', html: '<p>Ook meerdere gekoppelde vergelijkingen (twee massa’s, een motor met elektrisch én mechanisch deel) zet je in één toestandsvector. Het aantal toestanden is de som van de ordes.</p>' }
    ],
    questions: [
      { id: 'u15.l5.q1', type: 'mc', prompt: 'Wat is de graad van de karakteristieke polynoom van een lineaire DV van orde 4?', options: ['4', '3', '2', '5'], answer: 0, explain: 'De graad is gelijk aan de orde van de DV.' },
      { id: 'u15.l5.q2', type: 'tf', statement: 'Voor een polynoom van willekeurig hoge graad bestaat altijd een eenvoudige wortelformule.', answer: false, explain: 'Vanaf graad 5 bestaat er geen algemene formule; we gebruiken numerieke methoden.' },
      { id: 'u15.l5.q3', type: 'tiles', prompt: "Stelsel van $y'''+3y''+5y'+2y=0$ met $x_1=y$, $x_2=y'$, $x_3=y''$. Maak: $x_3'=$", answer: ['$-2x_1$', '$-5x_2$', '$-3x_3$'], distractors: ['$-3x_1$', '$-2x_3$', '$+5x_2$'], alt: [['$-3x_3$', '$-5x_2$', '$-2x_1$'], ['$-2x_1$', '$-3x_3$', '$-5x_2$'], ['$-5x_2$', '$-2x_1$', '$-3x_3$'], ['$-5x_2$', '$-3x_3$', '$-2x_1$'], ['$-3x_3$', '$-2x_1$', '$-5x_2$']], explain: String.raw`$y'''=-3y''-5y'-2y$, dus $x_3'=-2x_1-5x_2-3x_3$.` },
      { id: 'u15.l5.q4', type: 'mc', prompt: 'Je hebt $y\'\'\'$ geschreven als stelsel. Welke regel is juist?', options: ['$x_2\'=x_3$', '$x_3\'=x_1$', '$x_1\'=x_3$', '$x_2\'=x_1$'], answer: 0, explain: "x₂ = y', dus x₂' = y'' = x₃." },
      { id: 'u15.l5.q5', type: 'order', prompt: 'Van hogere-orde DV naar simulatie: zet op volgorde.', items: ['Maak de hoogste afgeleide vrij', 'Kies toestandsvariabelen en schrijf het stelsel op', 'Vul alle beginwaarden in', 'Pas in een lus Euler of Heun toe op elke toestand'], explain: 'Eerst omschrijven, dan initialiseren, dan stappen.' }
    ],
    generators: [
      { id: 'u15.g.nstates', title: 'Hoeveel toestanden?', weight: 2, variety: 8, gen: function (R) {
        if (R.bool()) {
          var N = R.int(2, 7);
          return { type: 'num', prompt: String.raw`Een DV van orde $${N}$ schrijf je om naar een stelsel. Hoeveel ${R.bool() ? 'eerste-orde vergelijkingen' : 'beginvoorwaarden'} heb je?`, answer: N, tol: { rel: 0, abs: 0.4 },
            explain: String.raw`Orde $${N}$ geeft $${N}$ toestandsvariabelen, dus $${N}$ vergelijkingen en $${N}$ beginwaarden.` };
        }
        var a = R.int(1, 3), b = R.int(1, 3);
        return { type: 'num', prompt: String.raw`Een model bestaat uit twee gekoppelde DV's: één van orde $${a}$ en één van orde $${b}$ (elk in een eigen variabele). Hoeveel toestandsvariabelen heeft het stelsel?`, answer: a + b, tol: { rel: 0, abs: 0.4 },
          explain: String.raw`Tel de ordes op: $${a}+${b}=${a + b}$.` };
      } },
      { id: 'u15.g.third', title: 'Euler-stap derde orde', weight: 2, gen: function (R) {
        var a = R.int(1, 4), b = R.int(1, 4), c = R.int(1, 5), h = R.pick([0.1, 0.2, 0.05]);
        var x = [R.int(1, 5), R.int(-2, 2), R.int(-2, 2)];
        var d3 = -a * x[2] - b * x[1] - c * x[0];
        var next = [x[0] + h * x[1], x[1] + h * x[2], x[2] + h * d3];
        var k = R.int(0, 2);
        return numq(String.raw`$y'''+${lin([[a, "y''"], [b, "y'"], [c, 'y']])}=0$ met $y(0)=${x[0]}$, $y'(0)=${n(x[1])}$, $y''(0)=${n(x[2])}$. Doe één Euler-stap ($h=${n(h)}$) en geef $x_${k + 1}$ (met $x_1=y$, $x_2=y'$, $x_3=y''$).`, next[k],
          String.raw`$x_3'=y'''=${n(d3)}$.<br>$x_1=${n(next[0])}$, $x_2=${n(next[1])}$, $x_3=${n(x[2])}+${n(h)}\cdot${par(d3)}=${n(next[2])}$.`);
      } },
      { id: 'u15.g.thirdrhs', title: 'Hoogste afgeleide isoleren', weight: 2, gen: function (R) {
        var s = R.sample([2, 3, 4, 5, 6, 7, 8, 9], 3), a = s[0], b = s[1], c = s[2];
        var right = '$x_3\'=' + lin([[-c, 'x_1'], [-b, 'x_2'], [-a, 'x_3']]) + '$';
        return mc(R, right, [
          '$x_3\'=' + lin([[-a, 'x_1'], [-b, 'x_2'], [-c, 'x_3']]) + '$',
          '$x_3\'=' + lin([[c, 'x_1'], [b, 'x_2'], [a, 'x_3']]) + '$',
          '$x_3\'=' + lin([[-c, 'x_1'], [-a, 'x_2'], [-b, 'x_3']]) + '$'
        ], { prompt: String.raw`$y'''+${lin([[a, "y''"], [b, "y'"], [c, 'y']])}=0$. Wat is $x_3'$ (met $x_1=y$, $x_2=y'$, $x_3=y''$)?`,
          explain: String.raw`$y'''=-${a}y''-${b}y'-${c}y$. $y$ hoort bij $x_1$, $y''$ bij $x_3$.` });
      } }
    ]
  };

  /* ---------- lesson 6: eigenvalues ---------- */
  function eigMatrix(R) {
    for (var i = 0; i < 20; i++) {
      var l1v = R.int(-6, 5), l2v = R.int(-6, 5), a = R.int(-5, 5);
      var d = l1v + l2v - a, bc = a * d - l1v * l2v;
      if (l1v === l2v || bc === 0 || Math.abs(d) > 9 || Math.abs(bc) > 30) continue;
      var divs = [];
      for (var k = 1; k <= Math.abs(bc); k++) if (bc % k === 0 && k <= 9 && Math.abs(bc / k) <= 9) { divs.push(k); divs.push(-k); }
      if (!divs.length) continue;
      var b = R.pick(divs);
      return { a: a, b: b, c: bc / b, d: d, l: [l1v, l2v] };
    }
    return { a: 3, b: 1, c: 1, d: 3, l: [2, 4] };
  }
  function eigvec(m, lam) {
    var x = m.b, y = lam - m.a, g = gcd(x, y);
    x /= g; y /= g;
    if (x < 0 || (x === 0 && y < 0)) { x = -x; y = -y; }
    return [x, y];
  }
  function charText(m) { return M.polyStr([1, -(m.a + m.d), m.a * m.d - m.b * m.c], '\\lambda'); }

  var l6 = {
    id: 'u15.l6', title: 'Eigenwaarden en eigenvectoren', minutes: 15, exam: 1,
    theory: [
      { title: 'Definitie', html: String.raw`<p>$\lambda$ is een <b>eigenwaarde</b> (eigenvalue) van matrix $A$ als er een vector $v\ne0$ is met</p>$$Av=\lambda v$$<p>$v$ heet dan een <b>eigenvector</b>: $A$ rekt hem alleen op (met factor $\lambda$), de richting blijft op dezelfde lijn. Elk veelvoud van $v$ is ook een eigenvector.</p>` },
      { title: 'Berekenen', html: String.raw`<p>1. Los de <b>karakteristieke vergelijking</b> op: $\text{det}(A-\lambda I)=0$. Voor $2\times2$:</p>$$\lambda^2-(a+d)\lambda+(ad-bc)=0$$<p>2. Vul elke $\lambda$ in en los $(A-\lambda I)v=0$ op.</p><p>Voorbeeld: $A=\mat{4&1\\2&3}$ geeft $\lambda^2-7\lambda+10=0$, dus $\lambda=2$ en $\lambda=5$. Bij $\lambda=2$: $2v_1+v_2=0$, dus $v=\mat{1\\-2}$.</p>` },
      { title: 'Stelsels differentiaalvergelijkingen', html: String.raw`<p>Voor $x'=Ax$ (met twee verschillende eigenvectoren) is de algemene oplossing</p>$$x(t)=C_1e^{\lambda_1t}v_1+C_2e^{\lambda_2t}v_2$$<p>$C_1$ en $C_2$ volgen uit de beginwaarden $x(0)=C_1v_1+C_2v_2$.</p>` },
      { title: 'Bijzondere gevallen en stabiliteit', html: String.raw`<ul><li>Eigenwaarden kunnen <b>complex</b> zijn: $\mat{0&-1\\1&0}$ heeft $\pm j$.</li><li>Ze kunnen <b>samenvallen</b>: de eenheidsmatrix heeft tweemaal 1.</li><li>Een reële <b>symmetrische</b> matrix heeft altijd reële eigenwaarden.</li></ul><p>Het systeem is stabiel als alle eigenwaarden een negatief reëel deel hebben. Eigenwaarden zijn dus hetzelfde soort ding als de polen van een overdrachtsfunctie.</p>` }
    ],
    questions: [
      { id: 'u15.l6.q1', type: 'mc', prompt: 'Welke vergelijking gebruik je om eigenwaarden te vinden?', options: ['$\\text{det}(A-\\lambda I)=0$', '$\\text{det}(A)=\\lambda$', '$A-\\lambda=0$', '$Av=0$'], answer: 0, explain: '(A − λI)v = 0 heeft alleen een oplossing v ≠ 0 als A − λI niet inverteerbaar is.' },
      { id: 'u15.l6.q2', type: 'mc', prompt: 'Wat zijn de eigenwaarden van $\\mat{0&-1\\\\1&0}$?', options: ['$\\pm j$', '$\\pm 1$', '$0$ en $1$', '$-1$ (tweemaal)'], answer: 0, explain: 'λ² + 1 = 0, dus λ = ±j: zuivere oscillatie.' },
      { id: 'u15.l6.q3', type: 'tf', statement: 'Een symmetrische matrix met reële elementen heeft altijd reële eigenwaarden.', answer: true, explain: 'Dit is een nuttige stelling uit de lineaire algebra.' },
      { id: 'u15.l6.q4', type: 'tf', statement: 'Als $v$ een eigenvector is, dan is $3v$ dat ook, met dezelfde eigenwaarde.', answer: true, explain: String.raw`$A(3v)=3Av=\lambda(3v)$.` },
      { id: 'u15.l6.q5', type: 'mc', prompt: "Algemene oplossing van $x'=Ax$ met twee verschillende eigenwaarden?", options: ['$C_1e^{\\lambda_1t}v_1+C_2e^{\\lambda_2t}v_2$', '$C_1\\lambda_1t+C_2\\lambda_2t$', '$e^{At}$ is altijd $1$', '$C_1v_1\\sin\\lambda_1+C_2v_2$'], answer: 0, explain: 'Elke eigenrichting groeit of dempt met zijn eigen e-macht.' },
      { id: 'u15.l6.q6', type: 'mc', prompt: 'De eigenwaarden zijn $2$ en $4$. Wat doet de oplossing van $x\'=Ax$ voor bijna elke beginwaarde?', options: ['Groeit onbegrensd: instabiel', 'Gaat naar nul: stabiel', 'Blijft constant', 'Oscilleert met vaste amplitude'], answer: 0, explain: 'Positieve eigenwaarden geven groeiende e-machten.' }
    ],
    generators: [
      { id: 'u15.g.eigval', title: 'Bereken een eigenwaarde', weight: 3, gen: function (R) {
        var m = eigMatrix(R), big = R.bool();
        var ans = big ? Math.max(m.l[0], m.l[1]) : Math.min(m.l[0], m.l[1]);
        return { type: 'num', prompt: String.raw`Bereken de <b>${big ? 'grootste' : 'kleinste'}</b> eigenwaarde van $A=${mat2(m.a, m.b, m.c, m.d)}$.`, answer: ans, tol: { rel: 0.001, abs: 0.01 },
          explain: String.raw`$${charText(m)}=0$ geeft $\lambda=${n(m.l[0])}$ en $\lambda=${n(m.l[1])}$.` };
      } },
      { id: 'u15.g.charpoly', title: 'Karakteristieke vergelijking', weight: 2, gen: function (R) {
        var m = eigMatrix(R), tr = m.a + m.d, det = m.a * m.d - m.b * m.c;
        var f = function (p, q) { return '$' + M.polyStr([1, p, q], '\\lambda') + '=0$'; };
        return mc(R, f(-tr, det), [f(tr, det), f(-tr, m.a * m.d + m.b * m.c), f(-tr, -det), f(-det, tr), f(-tr - 1, det + 1)],
          { prompt: String.raw`Wat is de karakteristieke vergelijking van $A=${mat2(m.a, m.b, m.c, m.d)}$?`,
            explain: String.raw`$\lambda^2-(a+d)\lambda+(ad-bc)=0$ met $a+d=${n(tr)}$ en $ad-bc=${n(det)}$.` });
      } },
      { id: 'u15.g.eigvec', title: 'Welke eigenvector?', weight: 3, gen: function (R) {
        var m = eigMatrix(R), i = R.int(0, 1), lam = m.l[i];
        var v = eigvec(m, lam), other = eigvec(m, m.l[1 - i]);
        var cands = [other, [v[1], v[0]], [v[0], -v[1]], [v[1], -v[0]], [1, 0], [0, 1], [1, 1], [1, -1], [2, 1], [1, 2]];
        var wrong = cands.filter(function (w) { return w[0] * v[1] - w[1] * v[0] !== 0; });
        var wl = [];
        wrong.forEach(function (w) {
          if (wl.length < 3 && !wl.some(function (u) { return u[0] * w[1] - u[1] * w[0] === 0; })) wl.push(w);
        });
        var s = function (w) { return '$' + vec(w[0], w[1]) + '$'; };
        return mc(R, s(v), wl.map(s), { prompt: String.raw`Welke vector is een eigenvector van $A=${mat2(m.a, m.b, m.c, m.d)}$ bij $\lambda=${n(lam)}$?`,
          explain: String.raw`Los $(A-\lambda I)v=0$ op: eerste rij $${lin([[m.a - lam, 'v_1'], [m.b, 'v_2']])}=0$, dus $v=${vec(v[0], v[1])}$. Controle: $Av=${vec(m.a * v[0] + m.b * v[1], m.c * v[0] + m.d * v[1])}=\lambda v$.` });
      } },
      { id: 'u15.g.eigstab', title: 'Stabiliteit van een stelsel', weight: 2, gen: function (R) {
        var opts = [
          'Gaat naar 0 zonder oscillatie',
          'Gaat naar 0 met een uitdempende oscillatie',
          'Oscilleert met constante amplitude',
          'Groeit zonder te oscilleren',
          'Groeit al oscillerend'
        ];
        var k = R.int(0, 4), p = R.int(1, 5), q = R.int(1, 6), m, why;
        if (k === 0) { m = [-(p + q), R.pick([0, 1, 2, 3]), 0, -p]; why = '$\\lambda=' + n(-(p + q)) + '$ en $\\lambda=' + n(-p) + '$: beide negatief reëel.'; }
        else if (k === 1) { m = [-p, -q, q, -p]; why = '$\\lambda=' + n(-p) + '\\pm' + q + 'j$: negatief reëel deel, met imaginair deel.'; }
        else if (k === 2) { m = [0, -q, p, 0]; why = '$\\lambda=\\pm' + n(Math.sqrt(p * q)) + 'j$: zuiver imaginair.'; }
        else if (k === 3) { m = [p + q, R.pick([0, 1, 2]), 0, R.bool() ? p : -p]; why = 'Eigenwaarde $\\lambda=' + n(p + q) + '>0$ zorgt voor groei.'; }
        else { m = [p, -q, q, p]; why = '$\\lambda=' + p + '\\pm' + q + 'j$: positief reëel deel, met imaginair deel.'; }
        return { type: 'mc', fixedOrder: true, prompt: String.raw`Wat doet de oplossing van $x'=${mat2(m[0], m[1], m[2], m[3])}x$ (algemene beginwaarde)?`, options: opts, answer: k, explain: why };
      } },
      { id: 'u15.g.eigivp', title: 'Constanten uit beginwaarden', weight: 2, gen: function (R) {
        var p = R.int(-4, 4), q = R.int(1, 4);
        var c1 = R.int(-4, 4), c2 = R.int(-4, 4);
        if (c1 === 0 && c2 === 0) c1 = 3;
        var a = c1 + c2, b = -c1 + c2;
        var l1v = p - q, l2v = p + q;
        return { type: 'steps', intro: String.raw`<p>$x'=${mat2(p, q, q, p)}x$ met $x(0)=${vec(a, b)}$. Eigenvectoren: $v_1=${vec(1, -1)}$ en $v_2=${vec(1, 1)}$.</p>`,
          parts: [
            { type: 'num', prompt: 'Welke eigenwaarde $\\lambda_1$ hoort bij $v_1$?', answer: l1v, tol: { rel: 0.001, abs: 0.01 } },
            { type: 'num', prompt: 'Welke eigenwaarde $\\lambda_2$ hoort bij $v_2$?', answer: l2v, tol: { rel: 0.001, abs: 0.01 } },
            { type: 'num', prompt: 'Bepaal $C_1$.', answer: c1, tol: { rel: 0.001, abs: 0.01 } },
            { type: 'num', prompt: 'Bepaal $C_2$.', answer: c2, tol: { rel: 0.001, abs: 0.01 } }
          ],
          explain: String.raw`$Av_1=(${n(p)}-${q})v_1$ en $Av_2=(${n(p)}+${q})v_2$. Beginwaarden: $C_1+C_2=${n(a)}$ en $-C_1+C_2=${n(b)}$, dus $C_1=${n(c1)}$, $C_2=${n(c2)}$.` };
      } }
    ]
  };

  /* ---------- lesson 7: the simulation assignment ---------- */
  var l7 = {
    id: 'u15.l7', title: 'De simulatieopdracht', minutes: 10, exam: 0,
    theory: [
      { title: 'Wat lever je in?', html: '<p>Met je projectgroep maak je één Jupyter-notebook en presenteer je dat (ongeveer 10 minuten, zonder aparte slides). <b>Iedereen</b> moet alles kunnen uitleggen.</p><ul><li>Geen fouten en geen overgeslagen stappen</li><li>Vóór elk stuk code een markdown-cel met uitleg in tekst en formules</li><li>Commentaar bij de code</li></ul><p>Eerste kans: inleveren maandag 18 januari 2027 om 9:00 (herkansing 1 februari 9:00).</p>' },
      { title: 'Deel 1: tijddomein', html: '<p>Zonder regelaarontwerp, en volledig zelf geschreven met <b>alleen NumPy en Matplotlib</b>:</p><ul><li>Tijdresponsies voor minstens twee zelfgekozen ingangen</li><li>Voor het niet-lineaire én het gelineariseerde model, met vergelijking en discussie</li><li>Alle relevante variabelen in beeld (hoeken, posities, krachten …)</li><li>Onderzoek naar de invloed van de stapgrootte</li><li>Onderzoek naar de invloed van constanten en beginvoorwaarden</li></ul>' },
      { title: 'Deel 2: s-domein met regelaar', html: '<p>Hier mag je pakketten gebruiken, zoals de Python Control Systems Library:</p><ul><li>Overdrachtsfunctie van het proces (plant) en van de regelaar, afgeleid en geprogrammeerd</li><li>Gesloten-lus overdrachtsfunctie</li><li>Staprespons in gesloten lus voor minstens 3 duidelijk verschillende beginvoorwaarden</li><li>Pool-nulpuntdiagram, met uitleg waarom het nuttig is</li><li>Demping (onder/over), stijgtijd, doorschot en insteltijd uit de simulatie, met uitleg</li></ul>' }
    ],
    questions: [
      { id: 'u15.l7.q1', type: 'multi', prompt: 'Welke pakketten mag je gebruiken in het tijddomeindeel?', options: ['NumPy', 'Matplotlib', 'python-control', 'SciPy (odeint)'], answer: [0, 1], explain: 'In deel 1 schrijf je de integratie zelf; alleen NumPy en Matplotlib zijn toegestaan.' },
      { id: 'u15.l7.q2', type: 'multi', prompt: 'Wat hoort bij het tijddomeindeel?', options: ['Niet-lineair en lineair model vergelijken', 'Invloed van de stapgrootte onderzoeken', 'Minstens twee verschillende ingangen', 'Pool-nulpuntdiagram van de gesloten lus'], answer: [0, 1, 2], explain: 'Het pool-nulpuntdiagram hoort bij deel 2 (s-domein).' },
      { id: 'u15.l7.q3', type: 'tf', statement: 'Het is genoeg als één groepslid de code begrijpt en de vragen beantwoordt.', answer: false, explain: 'Iedereen moet alles kunnen uitleggen; de docenten stellen vragen aan verschillende leden.' },
      { id: 'u15.l7.q4', type: 'order', prompt: 'Zet het s-domeindeel in een logische volgorde.', items: ['Overdrachtsfunctie van het proces afleiden', 'Overdrachtsfunctie van de regelaar opstellen', 'Samenvoegen tot de gesloten lus', 'Staprespons simuleren', 'Karakteristieken bepalen en uitleggen'], explain: 'Proces, regelaar, gesloten lus, simuleren, interpreteren.' },
      { id: 'u15.l7.q5', type: 'tf', statement: 'Voor de presentatie moet je een apart slidedeck maken.', answer: false, explain: 'Je toont gewoon je (draaiende) notebook op het scherm.' },
      { id: 'u15.l7.q6', type: 'mc', prompt: 'Wat moet er vóór elk stuk code in het notebook staan?', options: ['Een markdown-cel met uitleg in tekst en vergelijkingen', 'Een lege cel', 'Alleen de namen van de groepsleden', 'Een screenshot van de uitvoer'], answer: 0, explain: 'Plus commentaar in de code zelf.' },
      { id: 'u15.l7.q7', type: 'mc', prompt: 'Waarom is een pool-nulpuntdiagram nuttig?', options: ['Je ziet direct of het systeem stabiel is en hoe snel en slingerend het reageert', 'Het toont de stapgrootte van de simulatie', 'Het geeft de massa van de slinger', 'Het vervangt de overdrachtsfunctie door een tabel met metingen'], answer: 0, explain: 'Polen links = stabiel; ver naar links = snel; imaginair deel = oscillatie.' }
    ],
    generators: [
      { id: 'u15.g.overshoot', title: 'Doorschot uit simulatiedata', weight: 2, gen: function (R) {
        var fin = R.pick([0.5, 0.8, 1, 2, 5, 10, 20]), pct = R.int(4, 45);
        var peak = fin * (1 + pct / 100);
        return { type: 'num', unit: '%', prompt: String.raw`In je gesimuleerde staprespons is de eindwaarde $${n(fin)}$ en de hoogste waarde $${F.num(peak, 5)}$. Hoeveel procent is het doorschot (overshoot)?`, answer: pct, tol: { rel: 0.02, abs: 0.2 },
          explain: String.raw`$M_p=\frac{${F.num(peak, 5)}-${n(fin)}}{${n(fin)}}\cdot100=${pct}$ %.` };
      } },
      { id: 'u15.g.risetime', title: 'Stijgtijd en insteltijd aflezen', weight: 1, gen: function (R) {
        var fin = R.pick([2, 4, 5, 10, 50]);
        if (R.bool()) {
          var t1 = R.float(0.1, 0.6, 2), dt = R.float(0.4, 3, 2), t2 = Math.round((t1 + dt) * 100) / 100;
          return numq(String.raw`De staprespons gaat naar $${fin}$. Hij bereikt $${n(0.1 * fin)}$ op $t=${n(t1)}$ s en $${n(0.9 * fin)}$ op $t=${n(t2)}$ s. Bepaal de stijgtijd (10–90 %).`, t2 - t1,
            String.raw`$t_r=${n(t2)}-${n(t1)}=${n(t2 - t1)}$ s.`, { unit: 's' });
        }
        var band = R.pick([2, 5]), up = R.bool();
        var val = fin * (1 + (up ? 1 : -1) * band / 100);
        return { type: 'num', prompt: String.raw`Eindwaarde $${fin}$. Voor de insteltijd gebruik je een band van ±${band} %. Wat is de <b>${up ? 'boven' : 'onder'}grens</b> van die band?`, answer: val, tol: { rel: 0.002 },
          explain: String.raw`$${fin}\cdot(1${up ? '+' : '-'}${n(band / 100)})=${n(val)}$.` };
      } },
      { id: 'u15.g.damping', title: 'Soort demping', weight: 1, gen: function (R) {
        var wn = R.int(2, 9), k = R.int(0, 3);
        var z = [0, R.pick([0.1, 0.2, 0.4, 0.6, 0.8]), 1, R.pick([1.5, 2, 3])][k];
        var opts = ['Ongedempt', 'Ondergedempt (underdamped)', 'Kritisch gedempt', 'Overgedempt (overdamped)'];
        return { type: 'mc', fixedOrder: true, prompt: String.raw`Je gesloten lus heeft als noemer $${M.polyStr([1, 2 * z * wn, wn * wn])}$. Welke demping is dit?`, options: opts, answer: k,
          explain: String.raw`$\omega_n=${wn}$ en $2\zeta\omega_n=${n(2 * z * wn)}$, dus $\zeta=${n(z)}$.` };
      } },
      { id: 'u15.g.part', title: 'Welk deel van de opdracht?', weight: 1, variety: 8, gen: function (R) {
        var items = [
          ['De invloed van de stapgrootte onderzoeken', 0], ['Niet-lineair en gelineariseerd model vergelijken', 0], ['Responsies op twee zelfgekozen ingangen plotten, met zelf geschreven integratie', 0], ['Invloed van massa, lengte en wrijving onderzoeken met je eigen Euler- of Heun-code', 0],
          ['Een pool-nulpuntdiagram maken en uitleggen', 1], ['De overdrachtsfunctie van de regelaar programmeren', 1], ['De gesloten-lus overdrachtsfunctie samenstellen', 1], ['Doorschot, stijgtijd en insteltijd van de gesloten lus bepalen', 1], ['De control-library gebruiken', 1]
        ];
        var it = R.pick(items);
        return { type: 'mc', fixedOrder: true, prompt: 'Bij welk deel hoort dit: <b>' + it[0] + '</b>?', options: ['Deel 1: tijddomein (zonder regelaarontwerp)', 'Deel 2: s-domein (met regelaar)'], answer: it[1],
          explain: it[1] === 0 ? 'Dit hoort bij de zelf geschreven tijddomeinsimulatie.' : 'Dit hoort bij het s-domeindeel, waar pakketten zijn toegestaan.' };
      } }
    ]
  };

  DS.registerUnit({
    id: 'u15', order: 15, title: 'Numeriek simuleren', subtitle: 'Euler, Heun, stelsels en eigenwaarden',
    color: '#3C9D4E', icon: '∿', track: 'sim', examWeight: 1,
    lessons: [l1, l2, l3, l4, l5, l6, l7]
  });
})();
