(function () {
  'use strict';
  var F = DS.F, C = DS.C, P = DS.P, r = String.raw;

  /* ---------- helpers ---------- */
  function n(x, s) { return F.num(x, s); }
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
  /* exponent text: expo(-1,'t') -> e^{−t} */
  function expo(k, v) { return 'e^{' + lin([[k, v || 't']]) + '}'; }
  function mc(R, prompt, right, wrongs, explain, extra) {
    var opts = [right];
    wrongs.forEach(function (w) { if (opts.length < 4 && opts.indexOf(w) < 0) opts.push(w); });
    var sh = R.shuffle(opts);
    return Object.assign({ type: 'mc', prompt: prompt, options: sh, answer: sh.indexOf(right), explain: explain }, extra || {});
  }
  function num(prompt, answer, explain, extra) {
    return Object.assign({ type: 'num', prompt: prompt, answer: answer, explain: explain }, extra || {});
  }
  function gen(id, title, weight, fn, variety) {
    var g = { id: id, title: title, weight: weight, gen: fn };
    if (variety !== undefined) g.variety = variety;
    return g;
  }
  function qs(lesson, list) {
    return list.map(function (q, i) { q.id = lesson + '.q' + (i + 1); return q; });
  }
  function sample(fn, tEnd, m) {
    var x = [], y = [];
    for (var i = 0; i <= m; i++) { var t = tEnd * i / m; x.push(t); y.push(fn(t)); }
    return { x: x, y: y };
  }

  /* ============ l1: scheiding van variabelen ============ */
  var l1 = {
    id: 'u03.l1', title: 'Direct integreren en variabelen scheiden', minutes: 15, exam: 2,
    theory: [
      { title: 'Direct integreren', html: r`<p>Staat er alleen een functie van $x$ rechts, $\frac{dy}{dx}=f(x)$, dan integreer je beide kanten:</p>$$y=\int f(x)\,dx + C$$<p>Voorbeeld: $\frac{dy}{dx}=x^2$ geeft $y=\frac{x^3}{3}+C$. Met een beginvoorwaarde $y(0)=2$ volgt $C=2$.</p>` },
      { title: 'Scheiding van variabelen', html: r`<p>Bij de vorm $\frac{dy}{dx}=f(x)\cdot g(y)$ zet je alles met $y$ links en alles met $x$ rechts (separation of variables):</p>$$\int\frac{1}{g(y)}\,dy=\int f(x)\,dx$$<p>Integreer, voeg één constante toe en los op naar $y$.</p>` },
      { title: 'Uitgewerkt: exponentiële groei', html: r`<p>$\frac{dy}{dt}=ky$</p>$$\int\frac{1}{y}\,dy=\int k\,dt \Rightarrow \ln\abs{y}=kt+C$$$$y=Ae^{kt}\quad\text{met } A=e^{C}$$<p>$A$ volgt uit de beginvoorwaarde: $A=y(0)$.</p>` }
    ],
    questions: qs('u03.l1', [
      { type: 'order', prompt: r`Zet de stappen voor scheiding van variabelen op volgorde.`, items: [r`Schrijf als $\frac{dy}{dx}=f(x)g(y)$`, r`Breng alle $y$ naar links en alle $x$ naar rechts`, 'Integreer beide kanten en voeg een constante toe', r`Los op naar $y$`, 'Bepaal de constante uit de beginvoorwaarde'], explain: 'De beginvoorwaarde gebruik je als laatste.' },
      { type: 'mc', prompt: r`Wat is de algemene oplossing van $\frac{dy}{dx}=\frac{y}{x^2}$?`, options: [r`$y=Ae^{-1/x}$`, r`$y=Ae^{1/x}$`, r`$y=-\frac{1}{x}+C$`, r`$y=Ax^{-2}$`], answer: 0, explain: r`$\int\frac{dy}{y}=\int x^{-2}dx$ geeft $\ln\abs{y}=-\frac{1}{x}+C$, dus $y=Ae^{-1/x}$.` },
      { type: 'mc', prompt: r`Los op: $\frac{dy}{dx}=\sin(x)\cdot(y+1)$.`, options: [r`$y=Ae^{-\cos(x)}-1$`, r`$y=Ae^{\cos(x)}-1$`, r`$y=Ae^{-\cos(x)}+1$`, r`$y=-\cos(x)+C$`], answer: 0, explain: r`$\int\frac{dy}{y+1}=\int\sin x\,dx$, dus $\ln(y+1)=-\cos x+C$.` },
      { type: 'tf', statement: r`De DV $\frac{dy}{dx}=x+y$ kun je direct met scheiding van variabelen oplossen.`, answer: false, explain: r`$x+y$ is niet te schrijven als $f(x)\cdot g(y)$. Gebruik hiervoor een integrerende factor.` },
      { type: 'tf', statement: 'Een algemene oplossing van een 1e-orde DV bevat één vrije constante.', answer: true, explain: 'Eén keer integreren geeft één constante.' }
    ]),
    generators: [
      gen('u03.g.directpoly', 'Direct integreren: macht', 2, function (R) {
        var p = R.int(1, 3), c = R.int(1, 4) * (p + 1), y0 = R.int(-5, 9), t = R.int(1, 3);
        var k = c / (p + 1), v = k * Math.pow(t, p + 1) + y0;
        var tp = p === 1 ? 't' : 't^' + p;
        return num(r`Los op: $\frac{dy}{dt}=${c}${tp}$ met $y(0)=${y0}$. Bereken $y(${t})$.`, v,
          r`$y=${lin([[k, 't^' + (p + 1)], [y0, '']])}$, dus $y(${t})=${n(v)}$.`, v === 0 ? { tol: { abs: 0.01 } } : {});
      }),
      gen('u03.g.directexp', 'Direct integreren: e-macht', 2, function (R) {
        var A = R.int(2, 12), k = R.pick([-2, -1, 1, 2]), x0 = R.int(1, 8), t = R.pick([0.5, 1, 1.5, 2]);
        var v = A / k * (Math.exp(k * t) - 1) + x0;
        return num(r`Beginwaardeprobleem: $\frac{dx}{dt}=${A}${expo(k)}$, $x(0)=${x0}$. Bereken $x(${n(t)})$.`, v,
          r`$x=\frac{${A}}{${n(k)}}${expo(k)}+C$. Uit $x(0)=${x0}$: $C=${n(x0 - A / k)}$. Dus $x(${n(t)})=${n(v)}$.`, { tol: { rel: 0.02, abs: 0.01 } });
      }),
      gen('u03.g.growth', 'Exponentiële groei of afname', 3, function (R) {
        var k = R.pick([-2, -1, -0.5, -0.25, 0.1, 0.2, 0.5]), y0 = R.int(2, 40), t = R.int(1, 5);
        var v = y0 * Math.exp(k * t);
        return num(r`Gegeven $\frac{dy}{dt}=${lin([[k, 'y']])}$ en $y(0)=${y0}$. Bereken $y(${t})$.`, v,
          r`Scheiden geeft $y=${y0}${expo(k)}$, dus $y(${t})=${n(v)}$.`);
      }),
      gen('u03.g.sepxy', 'Scheiden met x en y', 2, function (R) {
        var k = R.pick([1, 2, 4]), y0 = R.int(1, 9), x = R.pick([0.5, 1, 1.5]), sign = R.sign();
        var v = y0 * Math.exp(sign * k * x * x / 2);
        return num(r`Los op: $\frac{dy}{dx}=${lin([[sign * k, 'x'], ])}\cdot y$ met $y(0)=${y0}$. Bereken $y(${n(x)})$.`, v,
          r`$\ln y=${lin([[sign * k / 2, 'x^2']])}+C$, dus $y=${y0}e^{${lin([[sign * k / 2, 'x^2']])}}$ en $y(${n(x)})=${n(v)}$.`);
      }),
      gen('u03.g.sepgeneral', 'Algemene oplossing kiezen', 2, function (R) {
        var a = R.int(2, 7), kind = R.int(0, 3);
        if (kind === 0) return mc(R, r`Algemene oplossing van $\frac{dy}{dt}=-${a}y$?`, '$y=Ae^{-' + a + 't}$', ['$y=Ae^{' + a + 't}$', '$y=-' + a + 't+C$', '$y=e^{-' + a + 't}+C$'], r`$\frac{dy}{y}=-${a}\,dt$ geeft $\ln\abs{y}=-${a}t+C$.`);
        if (kind === 1) return mc(R, r`Algemene oplossing van $\frac{dy}{dt}=${a}(y-1)$?`, '$y=Ae^{' + a + 't}+1$', ['$y=Ae^{' + a + 't}-1$', '$y=Ae^{-' + a + 't}+1$', '$y=Ae^{' + a + 't}$'], r`$\ln\abs{y-1}=${a}t+C$.`);
        if (kind === 2) return mc(R, r`Algemene oplossing van $\frac{dy}{dx}=${a}x\,y^2$?`, r`$y=\frac{-1}{${lin([[a / 2, 'x^2']])}+C}$`, [r`$y=\frac{1}{${lin([[a / 2, 'x^2']])}+C}$`, '$y=Ae^{' + lin([[a / 2, 'x^2']]) + '}$', r`$y=\frac{-1}{${a}x+C}$`], r`$\int y^{-2}dy=\int ${a}x\,dx$ geeft $-\frac{1}{y}=${lin([[a / 2, 'x^2']])}+C$.`);
        return mc(R, r`Algemene oplossing van $\frac{dy}{dx}=\frac{${a}x}{y}$?`, '$y^2=' + a + 'x^2+C$', ['$y^2=' + lin([[a / 2, 'x^2']]) + '+C$', '$y=' + a + 'x+C$', '$y=Ae^{' + a + 'x}$'], r`$\int y\,dy=\int ${a}x\,dx$ geeft $\frac{y^2}{2}=\frac{${a}x^2}{2}+C_1$.`);
      }),
      gen('u03.g.constc', 'Constante uit de beginvoorwaarde', 1, function (R) {
        var a = R.int(2, 9), b = R.int(2, 20), k = R.int(1, 4);
        var c = b - a / k;
        return num(r`De algemene oplossing is $y=\frac{${a}}{${k}}${expo(k)}+C$. Bepaal $C$ als $y(0)=${b}$.`, c,
          r`$y(0)=\frac{${a}}{${k}}+C=${b}$, dus $C=${n(c)}$.`, { tol: { rel: 0.02, abs: 0.01 } });
      })
    ]
  };

  /* ============ l2: integrerende factor ============ */
  var l2 = {
    id: 'u03.l2', title: 'De integrerende factor', minutes: 18, exam: 2,
    theory: [
      { title: 'Standaardvorm', html: r`<p>Voor lineaire 1e-orde DV's schrijf je eerst:</p>$$\frac{dy}{dx}+p(x)\,y=q(x)$$<p>De coëfficiënt van de afgeleide moet 1 zijn, en de term met $y$ staat links.</p>` },
      { title: 'De truc', html: r`<p>De <b>integrerende factor</b> (integrating factor) is $\mu(x)=e^{\int p(x)dx}$. Vermenigvuldig alles ermee: links staat dan precies de productregel achterstevoren:</p>$$\frac{d}{dx}(\mu y)=\mu q$$$$y=\frac{\int\mu q\,dx+C}{\mu}$$` },
      { title: 'Voorbeeld', html: r`<p>$\dot{y}+2y=6$. Hier $p=2$, dus $\mu=e^{2t}$.</p>$$\frac{d}{dt}(e^{2t}y)=6e^{2t}$$$$e^{2t}y=3e^{2t}+C \Rightarrow y=3+Ce^{-2t}$$` }
    ],
    questions: qs('u03.l2', [
      { type: 'order', prompt: 'Zet de methode met de integrerende factor op volgorde.', items: [r`Schrijf in de vorm $y'+p(x)y=q(x)$`, r`Bereken $\mu=e^{\int p\,dx}$`, r`Vermenigvuldig de hele DV met $\mu$`, r`Herken links $(\mu y)'$ en integreer beide kanten`, r`Deel door $\mu$`], explain: r`Na delen door $\mu$ krijgt ook de constante $C$ de factor $\frac{1}{\mu}$.` },
      { type: 'mc', prompt: r`Je hebt $y'=e^{x}y+e^{2x}$. Wat is $p(x)$ in de standaardvorm?`, options: [r`$-e^{x}$`, r`$e^{x}$`, r`$e^{2x}$`, r`$-e^{2x}$`], answer: 0, explain: r`Standaardvorm: $y'-e^{x}y=e^{2x}$, dus $p=-e^{x}$ en $\mu=e^{-e^{x}}$.` },
      { type: 'tf', statement: r`De integrerende factor van $y'+3y=x$ is $e^{3x}$.`, answer: true, explain: r`$\int 3\,dx=3x$.` },
      { type: 'tf', statement: r`Na het integreren mag je de constante $C$ weglaten.`, answer: false, explain: r`Zonder $C$ houd je maar één oplossing over en kun je de beginvoorwaarde niet invullen.` },
      { type: 'mc', prompt: r`Welke regel gebruik je "achterstevoren" bij de integrerende factor?`, options: ['de productregel', 'de quotiëntregel', 'de machtsregel', 'de stelling van Pythagoras'], answer: 0, explain: r`$(\mu y)'=\mu y'+\mu' y$ met $\mu'=p\mu$.` }
    ]),
    generators: [
      gen('u03.g.ifconst', 'Integrerende factor kiezen', 2, function (R) {
        var a = R.int(1, 6), b = R.int(2, 9), lead = R.pick([1, 2, 3, 4, 5]), sign = R.sign();
        var p = sign * a;
        var de = lin([[lead, r`\dot{y}`], [sign * a * lead, 'y']]) + '=' + b;
        return mc(R, r`Wat is de integrerende factor van $${de}$?`, '$' + expo(p) + '$',
          ['$' + expo(-p) + '$', '$' + expo(p * lead === p ? p * 2 : p * lead) + '$', '$' + expo(b) + '$', '$e^{' + n(p / 2) + 't^2}$'],
          (lead === 1 ? '' : r`Deel eerst door ${lead}. `) + r`Dan is $p=${n(p)}$, dus $\mu=${expo(p)}$.`);
      }),
      gen('u03.g.ifpower', 'Integrerende factor met 1/t', 2, function (R) {
        var a = R.int(2, 6), b = R.int(1, 3);
        return mc(R, r`Integrerende factor van $\frac{dy}{dt}+\frac{${a}}{t}y=t^${b}$ (met $t\gt 0$)?`, '$t^' + a + '$',
          ['$e^{' + a + 't}$', '$t^{' + (-a) + '}$', r`$\ln(t^${a})$`, '$' + a + 't$'],
          r`$\int\frac{${a}}{t}dt=${a}\ln t$ en $e^{${a}\ln t}=t^${a}$.`);
      }),
      gen('u03.g.pvalue', 'p(t) uit de standaardvorm', 1, function (R) {
        var a = R.int(2, 8), b = R.int(1, 30) * R.sign(), c = R.int(2, 20);
        return num(r`Zet $${a}\dot{y}=${lin([[b, 'y'], [c, '']])}$ in de vorm $\dot{y}+p\,y=q$. Wat is $p$?`, -b / a,
          r`$\dot{y}${b < 0 ? '+' : '-'}${n(Math.abs(b) / a)}y=${n(c / a)}$, dus $p=${n(-b / a)}$.`);
      }),
      gen('u03.g.linconst', 'Oplossen met constante ingang', 3, function (R) {
        var a = R.pick([0.5, 1, 2, 3, 4]), ss = R.int(2, 12), y0 = R.int(0, 10), t = R.pick([0.5, 1, 2]);
        if (y0 === ss) y0 = ss + 3;
        var b = a * ss, v = ss + (y0 - ss) * Math.exp(-a * t);
        return num(r`Los op: $\dot{y}+${lin([[a, 'y']])}=${n(b)}$ met $y(0)=${y0}$. Bereken $y(${n(t)})$.`, v,
          r`$\mu=${expo(a)}$ geeft $y=${n(ss)}+C${expo(-a)}$. Met $y(0)=${y0}$: $C=${n(y0 - ss)}$. Dus $y(${n(t)})=${n(v)}$.`);
      }),
      gen('u03.g.linexp', 'Oplossen met e-macht als ingang', 3, function (R) {
        var a = R.int(1, 4), k = R.pick([-3, -2, -1, 1, 2]), c = R.int(2, 12), t = R.pick([0.5, 1, 1.5]);
        if (k === -a) k = -a - 1;
        var amp = c / (a + k);
        var v = amp * (Math.exp(k * t) - Math.exp(-a * t));
        return num(r`Los op: $\dot{y}+${lin([[a, 'y']])}=${c}${expo(k)}$ met $y(0)=0$. Bereken $y(${n(t)})$.`, v,
          r`$\mu=${expo(a)}$: $(${expo(a)}y)'=${c}e^{${n(a + k)}t}$. Dus $y=${n(amp)}${expo(k)}+C${expo(-a)}$ met $C=${n(-amp)}$. $y(${n(t)})=${n(v)}$.`,
          { tol: { rel: 0.02, abs: 0.005 } });
      }),
      gen('u03.g.lingeneral', 'Algemene oplossing herkennen', 2, function (R) {
        var a = R.int(2, 6), m = R.int(2, 9), b = a * m;
        return mc(R, r`Algemene oplossing van $\dot{y}+${a}y=${b}$?`, '$y=' + m + '+Ce^{-' + a + 't}$',
          ['$y=' + m + '+Ce^{' + a + 't}$', '$y=' + b + '+Ce^{-' + a + 't}$', '$y=' + m + 'e^{-' + a + 't}+C$', '$y=Ce^{-' + a + 't}$'],
          r`Eindwaarde (met $\dot{y}=0$): $\frac{${b}}{${a}}=${m}$. De homogene oplossing is $Ce^{-${a}t}$.`);
      })
    ]
  };

  /* ============ l3: standaardvorm ============ */
  var l3 = {
    id: 'u03.l3', title: 'Standaardvorm, τ en de 63%-regel', minutes: 15, exam: 3,
    theory: [
      { title: 'De standaardvorm', html: r`$$\tau\dot{y}+y=K\,u$$<ul><li>$\tau$ = <b>tijdconstante</b> (time constant) in seconden: hoe snel het systeem reageert.</li><li>$K$ = <b>statische versterking</b> (gain): eindwaarde gedeeld door ingang.</li></ul><p>Zorg dat de coëfficiënt van $y$ gelijk is aan 1. Voorbeeld: $4\dot{y}+2y=6u$ wordt $2\dot{y}+y=3u$, dus $\tau=2$ en $K=3$.</p>` },
      { title: 'Staprespons', html: r`<p>Stap van grootte $U$ met $y(0)=0$:</p>$$y(t)=KU\left(1-e^{-t/\tau}\right)$$<p>Algemeen, van $y_0$ naar eindwaarde $y_\infty$: $y(t)=y_\infty+(y_0-y_\infty)e^{-t/\tau}$.</p>` + P.line({ series: [sample(function (t) { return 1 - Math.exp(-t); }, 5, 100)], xlabel: 't/\\tau', ylabel: 'y/KU', vlines: [{ x: 1, label: '\\tau' }], hlines: [{ y: 0.632, label: '63%' }] }) },
      { title: 'Vuistregels', html: r`<table><tr><th>tijd</th><th>deel van de eindwaarde</th></tr><tr><td>$\tau$</td><td>63,2 %</td></tr><tr><td>$2\tau$</td><td>86,5 %</td></tr><tr><td>$3\tau$</td><td>95 %</td></tr><tr><td>$4\tau$</td><td>98,2 %</td></tr><tr><td>$5\tau$</td><td>99,3 %</td></tr></table><p>De beginhelling is $\frac{KU}{\tau}$: de raaklijn bij $t=0$ bereikt de eindwaarde op $t=\tau$.</p>` }
    ],
    questions: qs('u03.l3', [
      { type: 'match', prompt: 'Hoeveel procent van de eindwaarde is bereikt?', pairs: [[r`$t=\tau$`, '63,2 %'], [r`$t=2\tau$`, '86,5 %'], [r`$t=3\tau$`, '95 %'], [r`$t=5\tau$`, '99,3 %']], explain: r`Bereken met $1-e^{-t/\tau}$.` },
      { type: 'tf', statement: r`Een grotere $\tau$ betekent een trager systeem.`, answer: true, explain: r`Het duurt langer om 63 % van de eindwaarde te bereiken.` },
      { type: 'tf', statement: r`De statische versterking $K$ bepaalt hoe snel het systeem reageert.`, answer: false, explain: r`$K$ bepaalt de eindwaarde; $\tau$ bepaalt de snelheid.` },
      { type: 'mc', prompt: r`$4\dot{y}+2y=6u$. Wat zijn $\tau$ en $K$?`, options: [r`$\tau=2$ s, $K=3$`, r`$\tau=4$ s, $K=6$`, r`$\tau=0{,}5$ s, $K=3$`, r`$\tau=4$ s, $K=3$`], answer: 0, explain: r`Deel door 2: $2\dot{y}+y=3u$.` },
      { type: 'mc', prompt: r`Wat is de helling van de staprespons $KU(1-e^{-t/\tau})$ op $t=0$?`, options: [r`$\frac{KU}{\tau}$`, r`$KU$`, r`$\frac{\tau}{KU}$`, '0'], answer: 0, explain: r`Afgeleide: $\frac{KU}{\tau}e^{-t/\tau}$, op $t=0$ gelijk aan $\frac{KU}{\tau}$.` }
    ]),
    generators: [
      gen('u03.g.stdtau', 'τ uit de DV', 3, function (R) {
        var a = R.int(2, 40), b = R.pick([2, 4, 5, 8, 10]), c = R.int(2, 60);
        return num(r`Bepaal de tijdconstante van $${a}\dot{y}+${b}y=${c}u$.`, a / b,
          r`Deel door ${b}: $${n(a / b)}\dot{y}+y=${n(c / b)}u$, dus $\tau=${n(a / b)}$ s.`, { unit: 's' });
      }),
      gen('u03.g.stdk', 'K uit de DV', 3, function (R) {
        var a = R.int(2, 20), b = R.pick([2, 4, 5, 8, 10, 20]), c = R.int(2, 90);
        return num(r`Bepaal de statische versterking van $${a}\dot{y}+${b}y=${c}u$.`, c / b,
          r`$K=\frac{${c}}{${b}}=${n(c / b)}$ (stel $\dot{y}=0$).`);
      }),
      gen('u03.g.stepval', 'Waarde van de staprespons', 3, function (R) {
        var K = R.pick([0.5, 2, 3, 4, 5, 10]), tau = R.pick([0.2, 0.5, 1, 2, 4, 5]), U = R.int(1, 6), mult = R.pick([0.5, 1, 1.5, 2, 3]);
        var t = mult * tau, v = K * U * (1 - Math.exp(-t / tau));
        return num(r`Systeem $${n(tau)}\dot{y}+y=${n(K)}u$, $y(0)=0$. Op $t=0$ wordt $u=${U}$. Bereken $y(${n(t)})$.`, v,
          r`$y=${n(K * U)}(1-e^{-t/${n(tau)}})$, dus $y(${n(t)})=${n(v)}$.`);
      }),
      gen('u03.g.stepic', 'Respons vanuit een beginwaarde', 2, function (R) {
        var tau = R.pick([1, 2, 5, 10]), y0 = R.int(2, 20) * 5, yf = R.int(0, 20) * 5, t = R.pick([1, 2, 3, 5, 8]);
        if (yf === y0) yf = y0 + 20;
        var v = yf + (y0 - yf) * Math.exp(-t / tau);
        return num(r`Een 1e-orde systeem met $\tau=${tau}$ s start op $y_0=${y0}$ en gaat naar eindwaarde ${yf}. Wat is $y$ na ${t} s?`, v,
          r`$y=${yf}+(${y0}-${yf})e^{-${t}/${tau}}=${n(v)}$.`, { tol: { rel: 0.02, abs: 0.1 } });
      }),
      gen('u03.g.timetop', 'Tijd tot p procent', 3, function (R) {
        var tau = R.pick([0.5, 1, 2, 3, 5, 8, 20, 40]), p = R.pick([25, 40, 50, 75, 90, 95, 98, 99]);
        var t = -tau * Math.log(1 - p / 100);
        return num(r`Een 1e-orde systeem heeft $\tau=${n(tau)}$ s. Na hoeveel seconden is ${p} % van de eindwaarde bereikt?`, t,
          r`$1-e^{-t/\tau}=${n(p / 100)}$, dus $t=-\tau\ln(${n(1 - p / 100)})=${n(t)}$ s.`, { unit: 's' });
      }),
      gen('u03.g.slope0', 'Beginhelling', 1, function (R) {
        var K = R.int(2, 9), U = R.int(1, 5), tau = R.pick([0.2, 0.5, 2, 4, 5, 10]);
        return num(r`$${n(tau)}\dot{y}+y=${K}u$, $y(0)=0$, stap $u=${U}$. Wat is $\dot{y}(0)$?`, K * U / tau,
          r`Op $t=0$ is $y=0$, dus $${n(tau)}\dot{y}(0)=${K * U}$ en $\dot{y}(0)=${n(K * U / tau)}$.`);
      }),
      gen('u03.g.readplot', 'τ en K aflezen', 3, function (R) {
        var tau = R.pick([1, 2, 4, 5]), K = R.int(2, 8), askTau = R.bool(0.65);
        var s = sample(function (t) { return K * (1 - Math.exp(-t / tau)); }, tau * 6, 120);
        var fig = P.line({ series: [s], xlabel: 't (s)', ylabel: 'y', hlines: [{ y: K * 0.632, label: '63% van eindwaarde' }, { y: K }], ymax: K * 1.15 });
        if (askTau) return num('Eenheidsstap op een 1e-orde systeem. Lees de tijdconstante af.', tau,
          r`De kromme snijdt de 63%-lijn bij $t=\tau=${tau}$ s.`, { figure: fig, unit: 's', tol: { rel: 0.12 } });
        return num('Eenheidsstap op een 1e-orde systeem. Lees de statische versterking $K$ af.', K,
          'De eindwaarde is ' + K + ' bij ingang 1, dus K = ' + K + '.', { figure: fig, tol: { rel: 0.05 } });
      })
    ]
  };

  /* ============ l4: ingangssignalen ============ */
  function responsePlot(kind, tau) {
    var fn = {
      impulse: function (t) { return Math.exp(-t / tau) / tau; },
      step: function (t) { return 1 - Math.exp(-t / tau); },
      ramp: function (t) { return t - tau + tau * Math.exp(-t / tau); },
      sine: function (t) { var w = 1.5; return (Math.sin(w * t) - w * tau * Math.cos(w * t) + w * tau * Math.exp(-t / tau)) / (1 + w * w * tau * tau); },
      delayed: function (t) { return t < 3 ? 0 : 1 - Math.exp(-(t - 3) / tau); },
      twostep: function (t) { return (1 - Math.exp(-t / tau)) + (t < 5 ? 0 : 1 - Math.exp(-(t - 5) / tau)); }
    }[kind];
    return P.line({ series: [sample(fn, 10, 200)], xlabel: 't (s)', ylabel: 'x', w: 300, h: 170 });
  }
  var KINDS = {
    impulse: ['een impuls op t = 0', 'De uitgang springt direct omhoog en dooft uit.'],
    step: ['een stap op t = 0', 'De uitgang kruipt exponentieel naar een constante eindwaarde.'],
    ramp: ['een helling (ramp)', 'De uitgang blijft stijgen en loopt een vaste tijd achter.'],
    sine: ['een sinus', 'Na het inschakelverschijnsel blijft de uitgang sinusvormig.'],
    delayed: ['een uitgestelde stap op t = 3', 'Er gebeurt niets tot t = 3, daarna de gewone staprespons.'],
    twostep: ['twee stappen, op t = 0 en t = 5', 'De tweede staprespons wordt bij de eerste opgeteld (superpositie).']
  };

  var l4 = {
    id: 'u03.l4', title: 'Stap, impuls, helling en sinus', minutes: 18, exam: 2,
    theory: [
      { title: 'Zelfde systeem, andere ingang', html: r`<p>Voor $\dot{x}+x=u(t)$ met $x(0)=0$:</p><table><tr><th>ingang $u$</th><th>uitgang $x(t)$</th></tr><tr><td>0</td><td>0</td></tr><tr><td>impuls $\delta(t)$</td><td>$e^{-t}$</td></tr><tr><td>stap 1</td><td>$1-e^{-t}$</td></tr><tr><td>$\sin t$</td><td>$\frac{\sin t-\cos t+e^{-t}}{2}$</td></tr></table><p>De e-term is het <b>inschakelverschijnsel</b> (transient) en verdwijnt; wat overblijft heet de <b>stationaire respons</b> (steady state).</p>` },
      { title: 'Vertraging en superpositie', html: r`<p>Komt de ingang later, dan schuift de respons mee: een impuls op $t=2$ geeft $e^{-(t-2)}$ voor $t\ge 2$ en 0 ervoor.</p><p>Omdat de DV lineair is, mag je responsen <b>optellen</b>: twee stappen (op 0 en 5 s) geven eerst een stijging naar 1 en daarna naar 2.</p>` },
      { title: 'Particuliere oplossing raden', html: r`<p>De stationaire respons heeft dezelfde soort vorm als de ingang:</p><ul><li>constante ingang → constante $C$</li><li>helling $rt$ → $Ct+D$</li><li>$e^{kt}$ → $Ce^{kt}$</li><li>sinus of cosinus → $C\cos\omega t+D\sin\omega t$</li></ul><p>Bij $\tau\dot{y}+y=\sin\omega t$ is de stationaire amplitude $\frac{1}{\sqrt{1+(\omega\tau)^2}}$.</p>` }
    ],
    questions: qs('u03.l4', [
      { type: 'match', prompt: r`Koppel de ingang van $\dot{x}+x=u$, $x(0)=0$, aan de uitgang.`, pairs: [[r`$\delta(t)$`, r`$e^{-t}$`], ['stap 1', r`$1-e^{-t}$`], [r`$\sin t$`, r`$\frac{\sin t-\cos t+e^{-t}}{2}$`], ['0', '0']], explain: 'De impulsrespons is de afgeleide van de staprespons.' },
      { type: 'tf', statement: 'Bij een lineair systeem is de respons op de som van twee ingangen de som van de twee responsen (bij beginvoorwaarde nul).', answer: true, explain: 'Dat is het superpositiebeginsel.' },
      { type: 'tf', statement: r`Een sinusingang geeft bij een lineair 1e-orde systeem uiteindelijk een sinus met een andere frequentie.`, answer: false, explain: 'De frequentie blijft gelijk; alleen amplitude en fase veranderen.' },
      { type: 'mc', prompt: r`Wat is de oplossing van $\dot{x}+x=\delta(t-2)$, $x(0)=0$, voor $t\gt 2$?`, options: [r`$e^{-(t-2)}$`, r`$e^{-t}$`, r`$1-e^{-(t-2)}$`, r`$e^{-(t+2)}$`], answer: 0, explain: 'De hele impulsrespons schuift 2 s op.' },
      { type: 'mc', prompt: r`Welke vorm kies je voor de stationaire oplossing bij een ingang $5t$?`, options: [r`$Ct+D$`, r`$Ct$`, r`$Ce^{5t}$`, r`$C$`], answer: 0, explain: 'Ook de constante term is nodig, anders kloppen de coëfficiënten niet.' }
    ]),
    generators: [
      gen('u03.g.whichinput', 'Welke ingang hoort bij de respons?', 2, function (R) {
        var kinds = Object.keys(KINDS), k = R.pick(kinds), tau = R.pick([0.6, 0.8, 1, 1.2]);
        var others = R.shuffle(kinds.filter(function (x) { return x !== k; })).map(function (x) { return KINDS[x][0]; });
        return mc(R, 'Een 1e-orde systeem geeft deze uitgang. Wat was de ingang?', KINDS[k][0], others, KINDS[k][1], { figure: responsePlot(k, tau) });
      }),
      gen('u03.g.pickresponse', 'Welke grafiek hoort bij de ingang?', 2, function (R) {
        var set = R.sample(Object.keys(KINDS), 4), tau = R.pick([0.8, 1, 1.2]), a = R.int(0, 3);
        return { type: 'mc', layout: 'grid', prompt: 'Welke grafiek is de uitgang bij ' + KINDS[set[a]][0] + '?', options: set.map(function (k) { return responsePlot(k, tau); }), answer: a, explain: KINDS[set[a]][1] };
      }),
      gen('u03.g.ramp', 'Coëfficiënten bij een hellingingang', 3, function (R) {
        var a = R.pick([1, 2, 4, 5]), m = R.int(1, 9), askC = R.bool();
        var rr = m * a;
        var v = askC ? rr / a : -rr / (a * a);
        return num(r`Voor $\dot{y}+${lin([[a, 'y']])}=${rr}t$ is de particuliere oplossing $y_p=Ct+D$. Bepaal $${askC ? 'C' : 'D'}$.`, v,
          r`Invullen: $C+${a}(Ct+D)=${rr}t$. Dus $${a}C=${rr}$ en $C+${a}D=0$: $C=${n(rr / a)}$, $D=${n(-rr / (a * a))}$.`);
      }),
      gen('u03.g.sinecoef', 'Coëfficiënten bij een sinusingang', 2, function (R) {
        var a = R.int(1, 6), A = R.int(1, 10), askC = R.bool();
        var Cc = -A / (a * a + 1), D = A * a / (a * a + 1);
        return num(r`Voor $\dot{y}+${lin([[a, 'y']])}=${A}\sin t$ is $y_p=C\cos t+D\sin t$. Bepaal $${askC ? 'C' : 'D'}$.`, askC ? Cc : D,
          r`Invullen geeft $\cos$: $D+${a}C=0$ en $\sin$: $-C+${a}D=${A}$. Dus $C=${n(Cc)}$ en $D=${n(D)}$.`);
      }),
      gen('u03.g.sineamp', 'Stationaire amplitude', 2, function (R) {
        var tau = R.pick([0.1, 0.2, 0.5, 1, 2, 5]), w = R.pick([0.5, 1, 2, 4, 10]), K = R.int(1, 6), A = R.int(1, 5);
        var v = K * A / Math.sqrt(1 + w * w * tau * tau);
        return num(r`$${n(tau)}\dot{y}+y=${K}u$ met $u=${A}\sin(${n(w)}t)$. Hoe groot is de amplitude van $y$ na het inschakelverschijnsel?`, v,
          r`$\frac{K A}{\sqrt{1+(\omega\tau)^2}}=\frac{${K * A}}{\sqrt{1+${n(w * tau)}^2}}=${n(v)}$.`);
      }),
      gen('u03.g.expforce', 'Coëfficiënt bij een e-macht', 2, function (R) {
        var a = R.int(2, 6), k = R.pick([-1, 1, 2, 3]), c = R.int(2, 30);
        return num(r`Voor $\dot{y}+${a}y=${c}${expo(k)}$ is $y_p=C${expo(k)}$. Bepaal $C$.`, c / (a + k),
          r`$(${n(k)}+${a})C=${c}$, dus $C=${n(c / (a + k))}$.`);
      }),
      gen('u03.g.delayed', 'Waarde na vertraagde ingangen', 3, function (R) {
        var t0 = R.int(1, 5), t = t0 + R.pick([0.5, 1, 2]);
        if (R.bool()) {
          var v = Math.exp(-t) + Math.exp(-(t - t0));
          return num(r`$\dot{x}+x=\delta(t)+\delta(t-${t0})$, $x(0)=0$. Bereken $x(${n(t)})$.`, v,
            r`Optellen: $x=e^{-t}+e^{-(t-${t0})}$ voor $t\gt ${t0}$, dus $x(${n(t)})=${n(v)}$.`);
        }
        var w = (1 - Math.exp(-t)) + (1 - Math.exp(-(t - t0)));
        return num(r`$\dot{x}+x=u$ krijgt een stap 1 op $t=0$ en nog een stap 1 op $t=${t0}$. Bereken $x(${n(t)})$.`, w,
          r`$x=(1-e^{-${n(t)}})+(1-e^{-${n(t - t0)}})=${n(w)}$.`);
      })
    ]
  };

  /* ============ l5: Newton ============ */
  var l5 = {
    id: 'u03.l5', title: 'De afkoelingswet van Newton', minutes: 12, exam: 1,
    theory: [
      { title: 'Het model', html: r`<p>De afkoelsnelheid is evenredig met het temperatuurverschil met de omgeving $A$:</p>$$\frac{dy}{dt}=k\,(A-y)$$<p>Oplossing: $y(t)=A+(y_0-A)e^{-kt}$. Het is een 1e-orde systeem met $\tau=\frac{1}{k}$ en eindwaarde $A$, ongeacht de starttemperatuur.</p>` },
      { title: 'Schommelende omgevingstemperatuur', html: r`<p>Stel $A(t)=20+5\sin t$. Alle oplossingen komen na een inschakelverschijnsel op dezelfde golf uit: gemiddeld 20°, met een kleinere amplitude en vertraagd:</p>$$\text{amplitude}=\frac{5k}{\sqrt{k^2+1}}$$<p>Grotere $k$ (snellere warmte-uitwisseling): de temperatuur volgt de omgeving beter.</p>` + (function () {
        var amb = sample(function (t) { return 20 + 5 * Math.sin(t); }, 20, 200);
        var heun = C.heun(function (t, y) { return [0.3 * (20 + 5 * Math.sin(t) - y[0])]; }, [50], 0, 0.1, 200);
        return P.line({ series: [{ x: heun.t, y: heun.y.map(function (v) { return v[0]; }), label: 'y' }, { x: amb.x, y: amb.y, label: 'A', dash: true }], xlabel: 't', ylabel: 'T' });
      })() }
    ],
    questions: qs('u03.l5', [
      { type: 'mc', prompt: r`Welke DV beschrijft de afkoelingswet met omgevingstemperatuur $A$?`, options: [r`$\dot{y}=k(A-y)$`, r`$\dot{y}=k(y-A)$`, r`$\dot{y}=kAy$`, r`$\dot{y}=\frac{A}{y}$`], answer: 0, explain: r`Is $y\gt A$, dan moet $\dot{y}$ negatief zijn.` },
      { type: 'tf', statement: 'De eindtemperatuur hangt af van de starttemperatuur.', answer: false, explain: r`Alle krommen gaan naar de omgevingstemperatuur $A$.` },
      { type: 'tf', statement: r`Bij een grotere $k$ koelt een voorwerp sneller af.`, answer: true, explain: r`$\tau=1/k$ wordt kleiner.` },
      { type: 'mc', prompt: 'De omgevingstemperatuur schommelt sinusvormig. Wat doet de temperatuur van het voorwerp op den duur?', options: ['Ze schommelt met dezelfde frequentie, kleiner en vertraagd', 'Ze wordt constant', 'Ze volgt de omgeving exact', 'Ze schommelt steeds sterker'], answer: 0, explain: 'Een lineair 1e-orde systeem werkt als laagdoorlaatfilter.' },
      { type: 'flash', front: r`Wat is de oplossing van $\dot{y}=k(A-y)$ met $y(0)=y_0$?`, back: r`$y(t)=A+(y_0-A)e^{-kt}$`, explain: 'Eindwaarde plus een uitdovend verschil.' }
    ]),
    generators: [
      gen('u03.g.coolval', 'Temperatuur na een tijd', 3, function (R) {
        var A = R.int(15, 25), y0 = R.int(6, 18) * 5, k = R.pick([0.05, 0.1, 0.2, 0.3]), t = R.int(2, 15);
        var v = A + (y0 - A) * Math.exp(-k * t);
        return num(r`Koffie van ${y0} °C staat in een kamer van ${A} °C, $k=${n(k)}$ per minuut. Temperatuur na ${t} minuten?`, v,
          r`$y=${A}+(${y0}-${A})e^{-${n(k)}\cdot${t}}=${n(v)}$ °C.`, { unit: '°C', tol: { rel: 0.01, abs: 0.2 } });
      }),
      gen('u03.g.cooltime', 'Tijd tot een temperatuur', 2, function (R) {
        var A = R.int(15, 22), y0 = R.int(14, 19) * 5, goal = R.int(6, 11) * 5, k = R.pick([0.05, 0.1, 0.2]);
        var t = Math.log((y0 - A) / (goal - A)) / k;
        return num(r`Een voorwerp van ${y0} °C koelt in ${A} °C met $k=${n(k)}$ per minuut. Na hoeveel minuten is het ${goal} °C?`, t,
          r`$${goal}=${A}+${y0 - A}e^{-${n(k)}t}$, dus $t=\frac{1}{${n(k)}}\ln\frac{${y0 - A}}{${goal - A}}=${n(t)}$ min.`, { unit: 'min' });
      }),
      gen('u03.g.coolk', 'k uit een meting', 2, function (R) {
        var A = 20, y0 = R.int(14, 19) * 5, t = R.pick([2, 4, 5, 10]), y1 = y0 - R.int(3, 8) * 5;
        var k = Math.log((y0 - A) / (y1 - A)) / t;
        return num(r`In een kamer van ${A} °C koelt iets in ${t} minuten van ${y0} °C naar ${y1} °C. Bereken $k$ (per minuut).`, k,
          r`$e^{-${t}k}=\frac{${y1 - A}}{${y0 - A}}$, dus $k=${n(k)}$ per minuut.`);
      }),
      gen('u03.g.coolrate', 'Afkoelsnelheid nu', 1, function (R) {
        var A = R.int(10, 25), y = R.int(8, 20) * 5, k = R.pick([0.02, 0.05, 0.1, 0.25, 0.3]);
        return num(r`$\dot{y}=${n(k)}(${A}-y)$. Wat is $\dot{y}$ op het moment dat $y=${y}$ °C?`, k * (A - y),
          r`$\dot{y}=${n(k)}\cdot(${A}-${y})=${n(k * (A - y))}$ °C per tijdseenheid.`);
      }),
      gen('u03.g.coolosc', 'Amplitude bij schommelende omgeving', 2, function (R) {
        var B = R.int(2, 10), k = R.pick([0.1, 0.3, 0.5, 0.9, 1, 2, 3]);
        var v = B * k / Math.sqrt(k * k + 1);
        return num(r`$\dot{y}=${n(k)}(20+${B}\sin t-y)$. Hoe groot is de temperatuuramplitude op den duur?`, v,
          r`$\frac{${B}k}{\sqrt{k^2+1}}$ met $k=${n(k)}$ geeft ${n(v)} °C.`, { unit: '°C' });
      }),
      gen('u03.g.coolplot', 'Welke kromme koelt het snelst?', 1, function (R) {
        var ks = R.sample([0.1, 0.2, 0.4, 0.8, 1.5], 3);
        var y0 = R.int(14, 18) * 5;
        var series = ks.map(function (k, i) { var s = sample(function (t) { return 20 + (y0 - 20) * Math.exp(-k * t); }, 10, 100); s.label = ['kromme 1', 'kromme 2', 'kromme 3'][i]; return s; });
        var want = R.bool();
        var best = ks.indexOf(want ? Math.max.apply(null, ks) : Math.min.apply(null, ks));
        return { type: 'mc', fixedOrder: true, prompt: 'Welke kromme heeft de ' + (want ? 'grootste' : 'kleinste') + ' waarde van $k$?', figure: P.line({ series: series, xlabel: 't', ylabel: 'T' }),
          options: ['kromme 1', 'kromme 2', 'kromme 3'], answer: best, explain: 'Grote k betekent snel naar de omgevingstemperatuur.' };
      })
    ]
  };

  DS.registerUnit({
    id: 'u03', order: 3, title: "Eerste-orde DV's oplossen", subtitle: 'Scheiden, integrerende factor en tijdconstante',
    color: '#CE82FF', icon: 'τ', track: 'exam', examWeight: 2,
    lessons: [l1, l2, l3, l4, l5]
  });
})();
