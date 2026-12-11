(function () {
  'use strict';
  var F = DS.F, P = DS.P, r = String.raw;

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
  function choose(R, right, wrongs) {
    var opts = [right];
    wrongs.forEach(function (w) { if (opts.length < 4 && opts.indexOf(w) < 0) opts.push(w); });
    var sh = R.shuffle(opts);
    return { options: sh, answer: sh.indexOf(right) };
  }
  function mc(R, prompt, right, wrongs, explain, extra) {
    var c = choose(R, right, wrongs);
    return Object.assign({ type: 'mc', prompt: prompt, options: c.options, answer: c.answer, explain: explain }, extra || {});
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
  function perms(a) {
    if (a.length < 2) return [a];
    var out = [];
    a.forEach(function (x, i) {
      perms(a.slice(0, i).concat(a.slice(i + 1))).forEach(function (p) { out.push([x].concat(p)); });
    });
    return out;
  }
  /* all orderings of term1 + term2 + … = rhs, also written as rhs = … */
  function sumTiles(terms, rhs) {
    var res = [];
    perms(terms).forEach(function (p) {
      var s = [];
      p.forEach(function (t, i) { if (i) s.push('$+$'); s.push(t); });
      res.push(s.concat(['$=$', rhs]));
      res.push([rhs, '$=$'].concat(s));
    });
    return { answer: res[0], alt: res.slice(1) };
  }

  /* ============ l1: wiskundig model ============ */
  var TERMS = [
    ['Model', 'een vereenvoudigde weergave van een echt systeem'],
    ['Wiskundig model', 'een beschrijving van een systeem met vergelijkingen'],
    ['Differentiaalvergelijking', 'een vergelijking met een onbekende functie en haar afgeleide(n)'],
    ['Beginvoorwaarde', 'de bekende waarde van de oplossing op het starttijdstip'],
    ['Beginwaardeprobleem', 'een DV samen met haar beginvoorwaarde(n)'],
    ['Particuliere oplossing', 'één oplossingskromme uit de hele familie'],
    ['Richtingsveld', 'pijltjes die in elk punt de helling van de oplossing tonen'],
    ['Parameter', 'een constante eigenschap van het systeem, zoals massa of weerstand']
  ];

  var l1 = {
    id: 'u02.l1', title: 'Wat is een wiskundig model?', minutes: 10, exam: 1,
    theory: [
      { title: 'Model en wiskundig model', html: r`<p>Een <b>model</b> is een vereenvoudigde weergave van een echt systeem. Een <b>wiskundig model</b> beschrijft het systeem met wiskunde (vergelijkingen). Door het model te onderzoeken voorspel je hoe het echte systeem zich gedraagt.</p><p>Bekende natuurwetten zijn al modellen: de wet van Ohm $v=iR$ en de wet van Hooke $F=kx$.</p>` },
      { title: 'De modelleercyclus', html: r`<ol><li>Definieer het systeem en zijn onderdelen.</li><li>Formuleer het model en de aannames.</li><li>Stel de differentiaalvergelijkingen op.</li><li>Los op voor de gewenste uitgang.</li><li>Controleer de oplossing en de aannames.</li><li>Pas zo nodig het ontwerp of model aan en begin opnieuw.</li></ol>` },
      { title: 'Differentiaalvergelijkingen', html: r`<p>Een <b>differentiaalvergelijking</b> (DV, differential equation) koppelt een grootheid aan haar eigen verandering. Voorbeeld: een populatie groeit evenredig met haar grootte:</p>$$\frac{dP}{dt}=k\cdot P(t)$$<p>De oplossing is geen getal maar een <b>functie</b>: $P(t)=P_0e^{kt}$. Elke beginwaarde $P_0$ geeft een andere kromme (particuliere oplossing). DV plus beginvoorwaarde heet een <b>beginwaardeprobleem</b> (initial-value problem).</p>` }
    ],
    questions: qs('u02.l1', [
      { type: 'mc', prompt: 'Wat is een wiskundig model?', options: ['Een beschrijving van een systeem met wiskundige begrippen en vergelijkingen', 'Een schaalmodel van het systeem', 'Een tabel met alle meetwaarden', 'Een programma dat het systeem bestuurt'], answer: 0, explain: 'Een wiskundig model gebruikt vergelijkingen om het gedrag te beschrijven en te voorspellen.' },
      { type: 'order', prompt: 'Zet de stappen van het modelleren in de juiste volgorde.', items: ['Systeem en onderdelen definiëren', 'Model en aannames formuleren', 'Differentiaalvergelijkingen opstellen', 'Oplossen voor de gewenste uitgang', 'Oplossing en aannames controleren', 'Zo nodig het ontwerp of model aanpassen'], explain: 'Modelleren is een cyclus: klopt de controle niet, dan pas je aan en begin je opnieuw.' },
      { type: 'tf', statement: r`De oplossing van een differentiaalvergelijking is één getal.`, answer: false, explain: 'De oplossing is een functie (een kromme), bijvoorbeeld $y(t)$.' },
      { type: 'mc', prompt: r`Waarom heb je bij $\frac{dP}{dt}=0{,}1P$ ook $P(0)$ nodig?`, options: ['Om uit alle oplossingskrommen precies één te kiezen', 'Om de constante 0,1 te berekenen', 'Om de DV lineair te maken', 'Om de orde te verlagen'], answer: 0, explain: r`De algemene oplossing is $P=Ce^{0{,}1t}$; de beginvoorwaarde bepaalt $C$.` },
      { type: 'match', prompt: 'Koppel de wet aan wat hij beschrijft.', pairs: [['Wet van Ohm', 'spanning en stroom door een weerstand'], ['Wet van Hooke', 'veerkracht evenredig met uitrekking'], ['2e wet van Newton', 'kracht is massa maal versnelling'], ['Stroomwet van Kirchhoff', 'stromen in een knooppunt'], ['Spanningswet van Kirchhoff', 'spanningen in een gesloten lus']], explain: 'Met deze wetten stel je de meeste modellen van mechanische en elektrische systemen op.' },
      { type: 'tf', statement: r`Een richtingsveld laat zien welke kant oplossingen opgaan vanuit verschillende startpunten.`, answer: true, explain: 'Elk pijltje heeft de helling die de DV in dat punt voorschrijft.' }
    ]),
    generators: [
      gen('u02.g.terms', 'Begrippen koppelen', 1, function (R) {
        var set = R.sample(TERMS, 4);
        return { type: 'match', prompt: 'Koppel elk begrip aan de omschrijving.', pairs: set.map(function (p) { return [p[0], p[1]]; }), explain: set.map(function (p) { return '<b>' + p[0] + '</b>: ' + p[1] + '.'; }).join(' ') };
      }),
      gen('u02.g.growthrate', 'Groeisnelheid uit het model', 2, function (R) {
        var k = R.pick([0.02, 0.05, 0.1, 0.2, 0.25, 0.4]), p = R.int(2, 90) * 10;
        return num(r`Een populatie voldoet aan $\frac{dP}{dt}=${n(k)}\cdot P$ (tijd in uren). Hoe snel groeit ze op het moment dat $P=${p}$?`, k * p,
          r`Vul in: $\frac{dP}{dt}=${n(k)}\cdot${p}=${n(k * p)}$ per uur.`, { unit: 'per uur' });
      }),
      gen('u02.g.particular', 'Juiste oplossingskromme', 2, function (R) {
        var k = R.pick([0.1, 0.2, 0.5, 1, 2]) * R.sign(), p0 = R.int(2, 40);
        var right = '$P(t)=' + p0 + 'e^{' + n(k) + 't}$';
        return mc(R, r`Welke functie lost $\frac{dP}{dt}=${n(k)}P$ met $P(0)=${p0}$ op?`, right,
          ['$P(t)=' + n(k) + 'e^{' + p0 + 't}$', '$P(t)=' + p0 + 'e^{' + n(-k) + 't}$', '$P(t)=' + p0 + '+' + par(k) + 't$', '$P(t)=e^{' + n(k) + 't}+' + p0 + '$'],
          r`Regel: bij $\frac{dP}{dt}=kP$ hoort $P(t)=P(0)\cdot e^{kt}$.<br>1. Het getal vóór $P$: $k=${n(k)}$.<br>2. De beginwaarde: $P(0)=${p0}$.<br>3. Invullen: $P(t)=${p0}e^{${n(k)}t}$.`);
      }),
      gen('u02.g.popvalue', 'Waarde van de groeioplossing', 2, function (R) {
        var k = R.pick([0.05, 0.1, 0.2, 0.3]), p0 = R.int(1, 20) * 5, t = R.int(2, 12);
        var v = p0 * Math.exp(k * t);
        return num(r`De oplossing van een groeimodel is $P(t)=${p0}e^{${n(k)}t}$. Bereken $P(${t})$.`, v,
          r`$P(${t})=${p0}\cdot e^{${n(k * t)}}=${n(v)}$.`);
      })
    ]
  };

  /* ============ l2: afgeleide ============ */
  var l2 = {
    id: 'u02.l2', title: 'Afgeleide als veranderingssnelheid', minutes: 12, exam: 1,
    theory: [
      { title: 'Notaties', html: r`<p>De <b>afgeleide</b> (derivative) is de snelheid waarmee een grootheid verandert. Verschillende notaties betekenen hetzelfde:</p>$$\frac{dy}{dt}=y'(t)=\dot{y}$$<p>De <b>tweede afgeleide</b> $\frac{d^2y}{dt^2}=y''=\ddot{y}$ is de verandering van de verandering. Is $y$ de positie, dan is $\dot{y}$ de snelheid en $\ddot{y}$ de versnelling.</p>` },
      { title: 'Rekenregels', html: r`<table><tr><th>functie</th><th>afgeleide</th></tr><tr><td>$a t^n$</td><td>$n a t^{n-1}$</td></tr><tr><td>$Ae^{kt}$</td><td>$kAe^{kt}$</td></tr><tr><td>$A\sin(\omega t)$</td><td>$A\omega\cos(\omega t)$</td></tr><tr><td>$A\cos(\omega t)$</td><td>$-A\omega\sin(\omega t)$</td></tr><tr><td>constante</td><td>0</td></tr></table>` },
      { title: 'Helling aflezen', html: r`<p>In een grafiek is de afgeleide de <b>helling</b>: $\frac{\Delta y}{\Delta t}$. Een horizontaal stuk betekent afgeleide 0, een dalende lijn een negatieve afgeleide.</p>` }
    ],
    questions: qs('u02.l2', [
      { type: 'mc', prompt: r`Wat betekent $\ddot{x}$?`, options: [r`De tweede afgeleide van $x$ naar de tijd`, r`Het kwadraat van $\dot{x}$`, r`Twee keer de afgeleide van $x$`, r`De integraal van $x$`], answer: 0, explain: r`Twee puntjes staan voor $\frac{d^2x}{dt^2}$, niet voor $(\dot{x})^2$.` },
      { type: 'match', prompt: 'Koppel de functie aan haar afgeleide.', pairs: [[r`$t^3$`, r`$3t^2$`], [r`$e^{3t}$`, r`$3e^{3t}$`], [r`$\sin(3t)$`, r`$3\cos(3t)$`], [r`$\cos(3t)$`, r`$-3\sin(3t)$`], [r`$3t$`, r`$3$`]], explain: 'Bij een samengestelde functie vermenigvuldig je met de afgeleide van het binnenste deel (kettingregel).' },
      { type: 'tf', statement: r`Als $x(t)$ de positie is, dan is $\ddot{x}(t)$ de snelheid.`, answer: false, explain: r`$\dot{x}$ is de snelheid, $\ddot{x}$ de versnelling.` },
      { type: 'mc', prompt: r`Je wilt $F=ma$ schrijven met de positie $x$. Welke is juist?`, options: [r`$F=m\ddot{x}$`, r`$F=m\dot{x}$`, r`$F=mx$`, r`$F=m(\dot{x})^2$`], answer: 0, explain: r`Versnelling $a$ is de tweede afgeleide van de positie.` },
      { type: 'tf', statement: r`De afgeleide van een constante spanning van 5 V is 0 V/s.`, answer: true, explain: 'Een constante verandert niet.' }
    ]),
    generators: [
      gen('u02.g.dpoly', 'Afgeleide van een polynoom', 2, function (R) {
        var a = R.int(-4, 5) || 2, b = R.int(-6, 6) || 3, c = R.int(-5, 9), t = R.int(1, 4);
        var v = 2 * a * t + b;
        var f = lin([[a, 't^2'], [b, 't'], [c, '']]), d = lin([[2 * a, 't'], [b, '']]);
        return num(r`Gegeven $y(t)=${f}$. Bereken $\dot{y}(${t})$.`, v, r`$\dot{y}=${d}$, dus $\dot{y}(${t})=${n(v)}$.`, v === 0 ? { tol: { abs: 0.01 } } : {});
      }),
      gen('u02.g.dexp', 'Afgeleide van een e-macht', 2, function (R) {
        var A = R.int(2, 12), k = R.pick([-3, -2, -1, -0.5, 0.5, 1, 2]), t = R.pick([0, 0.5, 1, 2]);
        var v = A * k * Math.exp(k * t);
        return num(r`Gegeven $v(t)=${A}e^{${n(k)}t}$. Bereken $\frac{dv}{dt}$ op $t=${n(t)}$.`, v,
          r`$\frac{dv}{dt}=${n(k)}\cdot${A}e^{${n(k)}t}$. Op $t=${n(t)}$: ${n(v)}.`);
      }),
      gen('u02.g.accel', 'Versnelling uit de positie', 2, function (R) {
        var a = R.int(1, 5), b = R.int(-6, 6) || 2, c = R.int(1, 8), t = R.int(1, 4);
        var v = 6 * a * t + 2 * b;
        return num(r`De positie is $x(t)=${lin([[a, 't^3'], [b, 't^2'], [c, 't']])}$ (m). Bereken de versnelling $\ddot{x}(${t})$.`, v,
          r`$\dot{x}=${lin([[3 * a, 't^2'], [2 * b, 't'], [c, '']])}$ en $\ddot{x}=${lin([[6 * a, 't'], [2 * b, '']])}$. Dus $\ddot{x}(${t})=${n(v)}$ m/s².`,
          { unit: 'm/s²', tol: v === 0 ? { abs: 0.01 } : { rel: 0.02 } });
      }),
      gen('u02.g.dsin', 'Maximale veranderingssnelheid van een sinus', 1, function (R) {
        var A = R.int(2, 24), w = R.int(2, 50);
        return num(r`Een spanning is $u(t)=${A}\sin(${w}t)$ V. Wat is de grootste waarde van $\frac{du}{dt}$?`, A * w,
          r`$\frac{du}{dt}=${A}\cdot${w}\cos(${w}t)$. De cosinus is maximaal 1, dus ${n(A * w)} V/s.`, { unit: 'V/s' });
      }),
      gen('u02.g.slope', 'Helling aflezen uit een grafiek', 3, function (R) {
        var x = [0, 2, 4, 6, 8], y = [R.int(0, 4) * 2];
        for (var i = 1; i < 5; i++) {
          var next = R.int(0, 8) * 2, tries = 0;
          while (next === y[i - 1] && tries++ < 20) next = R.int(0, 8) * 2;
          y.push(next);
        }
        var k = R.int(0, 3), v = (y[k + 1] - y[k]) / 2;
        return num(r`Lees af: wat is $\frac{dy}{dt}$ tussen $t=${x[k]}$ en $t=${x[k + 1]}$ s?`, v,
          r`Helling $=\frac{\Delta y}{\Delta t}=\frac{${y[k + 1]}-${y[k]}}{2}=${n(v)}$ per seconde.`,
          { figure: P.line({ series: [{ x: x, y: y }], xlabel: 't (s)', ylabel: 'y', xmin: 0, xmax: 8, ymin: 0, ymax: 16 }), tol: v === 0 ? { abs: 0.05 } : { rel: 0.02 } });
      }),
      gen('u02.g.dsign', 'Teken van de afgeleide', 1, function (R) {
        var k = R.pick([0.3, 0.5, 0.8, 1.2, 2]), up = R.bool(), A = R.int(2, 9);
        var x = [], y = [];
        for (var i = 0; i <= 60; i++) { var t = i / 10; x.push(t); y.push(up ? A * (1 - Math.exp(-k * t)) : A * Math.exp(-k * t)); }
        var right = up ? 'positief en steeds kleiner' : 'negatief en in grootte steeds kleiner';
        return mc(R, 'Hoe gedraagt de afgeleide van dit signaal zich?', right,
          ['positief en steeds kleiner', 'negatief en in grootte steeds kleiner', 'positief en steeds groter', 'constant en niet nul'],
          'De kromme ' + (up ? 'stijgt' : 'daalt') + ' en wordt steeds vlakker, dus de helling nadert 0.',
          { figure: P.line({ series: [{ x: x, y: y }], xlabel: 't (s)', ylabel: 'y' }) });
      })
    ]
  };

  /* ============ l3: mechanisch ============ */
  var msdT = sumTiles([r`$m\ddot{y}$`, r`$b\dot{y}$`, r`$ky$`], '$F$');
  var rotT = sumTiles([r`$J\ddot{\theta}$`, r`$b\dot{\theta}$`, r`$k\theta$`], '$T$');

  var l3 = {
    id: 'u02.l3', title: 'DV opstellen: mechanisch', minutes: 15, exam: 2,
    theory: [
      { title: 'Massa, veer en demper', html: P.fig('msd', {}) + r`<p>Drie bouwstenen:</p><ul><li><b>Massa</b> (2e wet van Newton): $\sum F=m\ddot{y}$</li><li><b>Veer</b> (Hooke): kracht $-ky$, tegen de uitrekking in, $k$ in N/m</li><li><b>Demper</b> (wrijving): kracht $-b\dot{y}$, tegen de snelheid in, $b$ in N·s/m</li></ul>` },
      { title: 'De krachtenbalans', html: r`<p>Tel alle krachten op met het juiste teken en zet ze gelijk aan $m\ddot{y}$:</p>$$m\ddot{y}=F-b\dot{y}-ky$$$$m\ddot{y}+b\dot{y}+ky=F(t)$$<p>Dit is een lineaire DV van de 2e orde met constante coëfficiënten.</p>` },
      { title: 'Rotatie en andere ideale elementen', html: r`<p>Bij draaien is het hetzelfde patroon: $J\ddot{\theta}+b\dot{\theta}+k\theta=T$ ($J$ traagheidsmoment, $T$ koppel).</p><table><tr><th>soort</th><th>opslag 1</th><th>opslag 2</th><th>verlies</th></tr><tr><td>elektrisch</td><td>$L$</td><td>$C$</td><td>$R$</td></tr><tr><td>mechanisch</td><td>veer $k$</td><td>massa $m$</td><td>demper $b$</td></tr><tr><td>vloeistof</td><td>traagheid</td><td>capaciteit (tank)</td><td>weerstand</td></tr><tr><td>thermisch</td><td>—</td><td>warmtecapaciteit</td><td>warmteweerstand</td></tr></table>` }
    ],
    questions: qs('u02.l3', [
      { type: 'tiles', prompt: 'Bouw de DV van een massa-veer-demper met uitwendige kracht $F$.', answer: msdT.answer, alt: msdT.alt, distractors: [r`$k\dot{y}$`, r`$b\ddot{y}$`, r`$my$`], explain: r`$m\ddot{y}=F-b\dot{y}-ky$, dus $m\ddot{y}+b\dot{y}+ky=F$.` },
      { type: 'tiles', prompt: r`Bouw de DV van een draaiende massa met demping $b$, torsieveer $k$ en koppel $T$.`, answer: rotT.answer, alt: rotT.alt, distractors: [r`$J\dot{\theta}$`, r`$k\ddot{\theta}$`, r`$b\theta$`], explain: r`Zelfde patroon als translatie: $J\ddot{\theta}+b\dot{\theta}+k\theta=T$.` },
      { type: 'mc', prompt: 'In welke richting werkt de demperkracht?', options: ['Tegen de bewegingssnelheid in', 'Altijd in de richting van de uitwendige kracht', 'Tegen de verplaatsing in', 'Loodrecht op de beweging'], answer: 0, explain: r`De demperkracht is $-b\dot{y}$: evenredig met de snelheid en tegengesteld.` },
      { type: 'match', prompt: 'Koppel het element aan zijn kracht.', pairs: [['veer', r`$ky$`], ['demper', r`$b\dot{y}$`], ['massa', r`$m\ddot{y}$`]], explain: 'Veer: verplaatsing; demper: snelheid; massa: versnelling.' },
      { type: 'tf', statement: r`Bij een massa-veer-demper in rust (alle afgeleiden nul) geldt $ky=F$.`, answer: true, explain: r`Met $\ddot{y}=\dot{y}=0$ blijft alleen $ky=F$ over: de statische uitwijking is $F/k$.` },
      { type: 'mc', prompt: r`Wat is de eenheid van de dempingsconstante $b$ (translatie)?`, options: ['N·s/m', 'N/m', 'kg·m', 'N·m/s'], answer: 0, explain: r`$b\dot{y}$ moet een kracht zijn: N gedeeld door m/s geeft N·s/m.` }
    ]),
    generators: [
      gen('u02.g.msdde', 'De juiste DV kiezen', 3, function (R) {
        var v = R.sample([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20, 25, 30, 40], 3);
        var m = v[0], b = v[1], k = v[2];
        function de(a, c, d) { return '$' + lin([[a, r`\ddot{y}`], [c, r`\dot{y}`], [d, 'y']]) + '=F$'; }
        return mc(R, r`Een massa van ${m} kg hangt aan een veer van ${k} N/m met een demper van ${b} N·s/m. Er werkt een kracht $F(t)$. Welke DV is juist?`,
          de(m, b, k), [de(m, k, b), de(k, b, m), de(m, -b, -k), de(b, m, k)],
          r`$m\ddot{y}+b\dot{y}+ky=F$ met $m=${m}$, $b=${b}$, $k=${k}$.`);
      }),
      gen('u02.g.msdacc', 'Versnelling uit de krachtenbalans', 3, function (R) {
        var m = R.pick([1, 2, 4, 5, 10]), b = R.int(1, 12), k = R.int(2, 15) * 10, y = R.int(1, 9) / 100, v = R.int(-8, 8) / 10, f = R.int(5, 40);
        var a = (f - b * v - k * y) / m;
        return num(r`$m=${m}$ kg, $b=${b}$ N·s/m, $k=${k}$ N/m. Op een moment is $y=${n(y)}$ m, $\dot{y}=${n(v)}$ m/s en $F=${f}$ N. Bereken de versnelling $\ddot{y}$.`, a,
          r`$\ddot{y}=\frac{F-b\dot{y}-ky}{m}=\frac{${f}-${b}\cdot${par(v)}-${k}\cdot${n(y)}}{${m}}=${n(a)}$ m/s².`,
          { unit: 'm/s²', tol: { rel: 0.02, abs: 0.02 } });
      }),
      gen('u02.g.msdnorm', 'DV delen door de massa', 2, function (R) {
        var m = R.pick([2, 4, 5, 8, 10]), b = R.int(1, 30), k = R.int(2, 200);
        var askB = R.bool(), v = askB ? b / m : k / m;
        return num(r`Schrijf $${lin([[m, r`\ddot{y}`], [b, r`\dot{y}`], [k, 'y']])}=F$ in de vorm $\ddot{y}+a_1\dot{y}+a_0y=\frac{F}{m}$. Bepaal $${askB ? 'a_1' : 'a_0'}$.`, v,
          r`Deel alles door ${m}: $a_1=\frac{${b}}{${m}}=${n(b / m)}$ en $a_0=\frac{${k}}{${m}}=${n(k / m)}$.`);
      }),
      gen('u02.g.static', 'Statische uitwijking van een veer', 2, function (R) {
        var k = R.int(2, 40) * 25, m = R.pick([0.2, 0.5, 1, 1.5, 2, 3, 5]);
        var y = m * 9.81 / k * 1000;
        return num(r`Een massa van ${n(m)} kg hangt stil aan een veer met $k=${k}$ N/m. Hoeveel mm rekt de veer uit? ($g=9{,}81$ m/s²)`, y,
          r`In rust: $ky=mg$, dus $y=\frac{${n(m)}\cdot 9{,}81}{${k}}$ m $=${n(y)}$ mm.`, { unit: 'mm' });
      }),
      gen('u02.g.damperforce', 'Veer- en demperkracht', 1, function (R) {
        var spring = R.bool(), c = R.int(2, 60), x = R.int(2, 25);
        if (spring) {
          var F1 = c * 10 * x / 100;
          return num(r`Een veer met $k=${c * 10}$ N/m is ${x} cm ingedrukt. Hoe groot is de veerkracht?`, F1, r`$F=ky=${c * 10}\cdot ${n(x / 100)}=${n(F1)}$ N.`, { unit: 'N' });
        }
        var F2 = c * x / 10;
        return num(r`Een demper met $b=${c}$ N·s/m beweegt met ${n(x / 10)} m/s. Hoe groot is de demperkracht?`, F2, r`$F=b\dot{y}=${c}\cdot ${n(x / 10)}=${n(F2)}$ N.`, { unit: 'N' });
      }),
      gen('u02.g.rotacc', 'Hoekversnelling bij rotatie', 2, function (R) {
        var J = R.pick([0.02, 0.05, 0.1, 0.2, 0.5]), b = R.pick([0.01, 0.02, 0.05, 0.1]), T = R.int(2, 20) / 10, w = R.int(1, 15);
        var a = (T - b * w) / J;
        return num(r`Een schijf met $J=${n(J)}$ kg·m² en demping $b=${n(b)}$ N·m·s draait met ${w} rad/s. Het aandrijfkoppel is ${n(T)} N·m. Bereken de hoekversnelling.`, a,
          r`$J\dot{\omega}=T-b\omega$, dus $\dot{\omega}=\frac{${n(T)}-${n(b)}\cdot${w}}{${n(J)}}=${n(a)}$ rad/s².`, { unit: 'rad/s²', tol: { rel: 0.02, abs: 0.02 } });
      })
    ]
  };

  /* ============ l4: elektrisch ============ */
  var rcT = sumTiles([r`$RC\frac{dv_C}{dt}$`, r`$v_C$`], r`$v_s$`);
  var rlT = sumTiles([r`$L\frac{di}{dt}$`, r`$Ri$`], r`$v_s$`);

  var l4 = {
    id: 'u02.l4', title: 'DV opstellen: elektrisch', minutes: 15, exam: 2,
    theory: [
      { title: 'Componenten en wetten', html: r`<table><tr><th>component</th><th>wet</th></tr><tr><td>weerstand</td><td>$v=Ri$</td></tr><tr><td>spoel</td><td>$v=L\frac{di}{dt}$</td></tr><tr><td>condensator</td><td>$i=C\frac{dv}{dt}$</td></tr></table><p><b>Spanningswet</b> (KVL): de spanningen in een lus tellen op tot 0 (behoud van energie). <b>Stroomwet</b> (KCL): de stromen in een knoop tellen op tot 0 (behoud van lading).</p>` },
      { title: 'RC-kring', html: P.fig('rc-lp', { r: 'R', c: 'C', vin: 'v_s', vout: 'v_C' }) + r`<p>Door de condensator: $i=C\frac{dv_C}{dt}$. Over de weerstand: $i=\frac{v_s-v_C}{R}$. Gelijkstellen geeft</p>$$RC\frac{dv_C}{dt}+v_C=v_s$$<p>Tijdconstante $\tau=RC$. Voor een RL-serieschakeling: $L\frac{di}{dt}+Ri=v_s$ met $\tau=\frac{L}{R}$.</p>` },
      { title: 'Tweede orde en analogie', html: r`<p>Parallelle RLC met stroombron (KCL):</p>$$\frac{v}{R}+C\frac{dv}{dt}+\frac{1}{L}\int_0^t v\,d\tau=i(t)$$<p>Serie RLC (KVL): $L\frac{di}{dt}+Ri+\frac{1}{C}\int i\,dt=v_s$, of met lading $q$: $L\ddot{q}+R\dot{q}+\frac{q}{C}=v_s$. Dat heeft precies de vorm van $m\ddot{y}+b\dot{y}+ky=F$: dezelfde wiskunde, ander domein.</p>` }
    ],
    questions: qs('u02.l4', [
      { type: 'match', prompt: 'Koppel de component aan zijn vergelijking.', pairs: [['weerstand', r`$v=Ri$`], ['spoel', r`$v=L\frac{di}{dt}$`], ['condensator', r`$i=C\frac{dv}{dt}$`]], explain: 'Een spoel reageert op stroomverandering, een condensator op spanningsverandering.' },
      { type: 'tiles', prompt: r`Bouw de DV voor de condensatorspanning in een RC-serieschakeling.`, answer: rcT.answer, alt: rcT.alt, distractors: [r`$\frac{R}{C}\frac{dv_C}{dt}$`, r`$i$`], explain: r`$i=C\dot{v}_C$ en $v_s=Ri+v_C$ geeft $RC\dot{v}_C+v_C=v_s$.` },
      { type: 'tiles', prompt: r`Bouw de DV voor de stroom in een RL-serieschakeling.`, answer: rlT.answer, alt: rlT.alt, distractors: [r`$\frac{i}{R}$`, r`$C\frac{di}{dt}$`], explain: r`KVL: $v_s=v_L+v_R=L\dot{i}+Ri$.` },
      { type: 'mc', prompt: 'Welk behoud zit er in de stroomwet van Kirchhoff?', options: ['behoud van lading', 'behoud van energie', 'behoud van impuls', 'behoud van massa-traagheid'], answer: 0, explain: 'KCL: lading hoopt zich niet op in een knoop. KVL volgt uit behoud van energie.' },
      { type: 'tf', statement: r`In de analogie tussen $L\ddot{q}+R\dot{q}+\frac{q}{C}=v$ en $m\ddot{y}+b\dot{y}+ky=F$ speelt de weerstand $R$ de rol van de demper $b$.`, answer: true, explain: r`Beide zetten energie om in warmte: $R\leftrightarrow b$, $L\leftrightarrow m$, $\frac{1}{C}\leftrightarrow k$.` },
      { type: 'tf', statement: 'De spanning over een condensator kan sprongsgewijs veranderen bij een eindige stroom.', answer: false, explain: r`Een sprong zou $\frac{dv}{dt}$ oneindig maken en dus een oneindige stroom vragen.` }
    ]),
    generators: [
      gen('u02.g.taurc', 'Tijdconstante RC', 2, function (R) {
        var res = R.nice(1, 82), cap = R.nice(1, 82);
        var tau = res * 1000 * cap * 1e-6 * 1000;
        return num(r`Een RC-kring heeft $R=${n(res)}$ kΩ en $C=${n(cap)}$ µF. Bereken de tijdconstante in ms.`, tau,
          r`$\tau=RC=${n(res)}\cdot10^3\cdot${n(cap)}\cdot10^{-6}$ s $=${n(tau)}$ ms.`, { unit: 'ms' });
      }),
      gen('u02.g.taurl', 'Tijdconstante RL', 2, function (R) {
        var L = R.nice(1, 820), res = R.nice(10, 820);
        var tau = L / res * 1000;
        return num(r`Een RL-kring heeft $L=${n(L)}$ mH en $R=${n(res)}$ Ω. Bereken de tijdconstante in µs.`, tau,
          r`$\tau=\frac{L}{R}=\frac{${n(L)}\text{ mH}}{${n(res)}\text{ Ω}}=${n(tau)}$ µs.`, { unit: 'µs' });
      }),
      gen('u02.g.dvc0', 'Begin-verandering van de condensatorspanning', 3, function (R) {
        var vs = R.int(5, 24), v0 = R.int(0, 4), res = R.pick([1, 2, 4.7, 10, 22]), cap = R.pick([1, 10, 47, 100]);
        var d = (vs - v0) / (res * 1000 * cap * 1e-6);
        return num(r`RC-kring: $v_s=${vs}$ V, $R=${n(res)}$ kΩ, $C=${cap}$ µF. De condensator staat op ${v0} V als de schakelaar sluit. Bereken $\frac{dv_C}{dt}$ direct daarna.`, d,
          r`Uit $RC\dot{v}_C+v_C=v_s$ volgt $\dot{v}_C=\frac{${vs}-${v0}}{${n(res)}\cdot10^3\cdot${cap}\cdot10^{-6}}=${n(d)}$ V/s.`, { unit: 'V/s' });
      }),
      gen('u02.g.capcurrent', 'Stroom of spanning bij C en L', 2, function (R) {
        var rate = R.int(2, 80) * 5;
        if (R.bool()) {
          var C1 = R.pick([1, 2.2, 4.7, 10, 22, 47, 100]);
          var i = C1 * 1e-6 * rate * 1000;
          return num(r`De spanning over een condensator van ${n(C1)} µF stijgt met ${rate} V/s. Welke stroom loopt er (in mA)?`, i,
            r`$i=C\frac{dv}{dt}=${n(C1)}\cdot10^{-6}\cdot${rate}$ A $=${n(i)}$ mA.`, { unit: 'mA' });
        }
        var L1 = R.pick([1, 2, 5, 10, 20, 50]);
        var v = L1 * 1e-3 * rate;
        return num(r`De stroom door een spoel van ${L1} mH verandert met ${rate} A/s. Wat is de spanning over de spoel?`, v,
          r`$v=L\frac{di}{dt}=${L1}\cdot10^{-3}\cdot${rate}=${n(v)}$ V.`, { unit: 'V' });
      }),
      gen('u02.g.rlcde', 'DV van een serie-RLC', 2, function (R) {
        var L = R.int(1, 9), res = R.int(2, 40) * 5, inv = R.int(2, 40) * 100;
        var C1 = 1 / inv;
        function de(a, b, c) { return '$' + lin([[a, r`\ddot{q}`], [b, r`\dot{q}`], [c, 'q']]) + '=v_s$'; }
        return mc(R, r`Serie-RLC met $L=${L}$ H, $R=${res}$ Ω en $C=${n(C1)}$ F. Welke DV geldt voor de lading $q$?`, de(L, res, inv),
          [de(L, res, C1), de(res, L, inv), de(inv, res, L), de(L, inv, res)],
          r`$L\ddot{q}+R\dot{q}+\frac{q}{C}=v_s$ met $\frac{1}{C}=${inv}$.`);
      }),
      gen('u02.g.kcl', 'Stroomwet in een parallelschakeling', 2, function (R) {
        var v = R.int(2, 20), res = R.pick([10, 20, 50, 100, 200]), C1 = R.pick([10, 22, 47, 100]), rate = R.int(1, 20) * 100, iT = R.int(3, 9) / 10;
        var iR = v / res, iC = C1 * 1e-6 * rate, iL = iT - iR - iC;
        return num(r`Parallelle RLC met bronstroom ${n(iT)} A. Op dit moment: $v=${v}$ V, $\frac{dv}{dt}=${rate}$ V/s, $R=${res}$ Ω, $C=${C1}$ µF. Bereken de spoelstroom $i_L$.`, iL,
          r`KCL: $i_L=i-\frac{v}{R}-C\frac{dv}{dt}=${n(iT)}-${n(iR)}-${n(iC)}=${n(iL)}$ A.`, { unit: 'A', tol: { rel: 0.02, abs: 0.002 } });
      })
    ]
  };

  /* ============ l5: classificeren ============ */
  /* [tex, order, linear, constant coefficients, homogeneous, reason] */
  var DES = [
    [r`\dot{y}+3y=0`, 1, true, true, true, 'alleen y en ẏ tot de eerste macht, niets rechts'],
    [r`\dot{y}+3y=5`, 1, true, true, false, 'de 5 rechts maakt haar inhomogeen'],
    [r`\ddot{y}+2\dot{y}+5y=0`, 2, true, true, true, 'hoogste afgeleide is ÿ'],
    [r`\ddot{y}+4y=\sin(t)`, 2, true, true, false, 'de ingang sin(t) mag niet-lineair in t zijn'],
    [r`\dot{y}+y^2=0`, 1, false, true, true, 'y² is niet-lineair'],
    [r`\dot{x}=-x^2+\sqrt{u}`, 1, false, true, false, 'x² en √u zijn niet-lineair'],
    [r`\ddot{\theta}+\frac{g}{L}\sin(\theta)=0`, 2, false, true, true, 'sin θ is niet-lineair in θ'],
    [r`\ddot{\theta}+\frac{g}{L}\theta=0`, 2, true, true, true, 'de gelineariseerde slinger'],
    [r`\dot{y}+t\cdot y=0`, 1, true, false, true, 'de coëfficiënt t hangt van de tijd af, maar y staat lineair'],
    [r`t^2\ddot{y}+\dot{y}=\cos(t)`, 2, true, false, false, 'coëfficiënt t² verandert met de tijd'],
    [r`\dot{y}=e^{t}y+e^{2t}`, 1, true, false, false, 'lineair in y, coëfficiënt eᵗ is niet constant'],
    [r`y'''+3y''+2y'+4y=0`, 3, true, true, true, 'de hoogste afgeleide is de derde'],
    [r`y''''+y=t^2`, 4, true, true, false, 'vierde afgeleide, dus 4e orde'],
    [r`y\cdot\dot{y}+y=1`, 1, false, true, false, 'het product y·ẏ is niet-lineair'],
    [r`\ddot{y}+(\dot{y})^3+y=0`, 2, false, true, true, '(ẏ)³ is niet-lineair'],
    [r`L\ddot{q}+R\dot{q}+\frac{q}{C}=v_s(t)`, 2, true, true, false, 'serie-RLC met bron'],
    [r`RC\dot{v}+v=0`, 1, true, true, true, 'ontladende condensator'],
    [r`m\ddot{y}+b\dot{y}+ky=F(t)`, 2, true, true, false, 'massa-veer-demper met uitwendige kracht']
  ];

  var l5 = {
    id: 'u02.l5', title: "DV's classificeren", minutes: 10, exam: 1,
    theory: [
      { title: 'Orde', html: r`<p>De <b>orde</b> is de hoogste afgeleide die voorkomt. $\ddot{y}+\dot{y}=0$ is 2e orde. De orde is ook het aantal beginvoorwaarden dat je nodig hebt.</p>` },
      { title: 'Lineair, constant, homogeen', html: r`<ul><li><b>Lineair</b>: de onbekende en haar afgeleiden staan alleen tot de eerste macht, niet in sin, wortel of e-macht en niet met elkaar vermenigvuldigd.</li><li><b>Constante coëfficiënten</b>: de getallen voor $y,\dot{y},\ldots$ hangen niet van $t$ af.</li><li><b>Homogeen</b> (bij lineaire DV's): zonder ingangssignaal, dus rechts staat 0.</li></ul><p>Let op: een niet-lineaire functie van de <b>tijd</b> of de ingang rechts, zoals $\sin(t)$, maakt de DV niet niet-lineair in $y$.</p>` }
    ],
    questions: qs('u02.l5', [
      { type: 'multi', prompt: 'Welke DV\'s zijn lineair?', options: [r`$\ddot{y}+3\dot{y}+y=\sin(t)$`, r`$\dot{y}+\sin(y)=0$`, r`$\dot{y}+t^2y=1$`, r`$\dot{y}=y^2$`], answer: [0, 2], explain: r`$\sin(t)$ en $t^2$ gaan over de tijd; $\sin(y)$ en $y^2$ zijn niet-lineair in $y$.` },
      { type: 'tf', statement: r`$\ddot{y}+4y=0$ is een homogene DV.`, answer: true, explain: 'Er is geen ingangsterm: rechts staat 0.' },
      { type: 'mc', prompt: r`Wat is de orde van $\ddot{y}+(\dot{y})^3=0$?`, options: ['2', '3', '1', '5'], answer: 0, explain: 'De orde gaat over de hoogste afgeleide, niet over de macht.' },
      { type: 'tf', statement: r`Voor een 3e-orde DV heb je drie beginvoorwaarden nodig.`, answer: true, explain: r`Bijvoorbeeld $y(0)$, $y'(0)$ en $y''(0)$.` }
    ]),
    generators: [
      gen('u02.g.order', 'Orde bepalen', 2, function (R) {
        var d = R.pick(DES);
        var q = { type: 'mc', prompt: r`Wat is de orde van $${d[0]}$?`, options: ['1', '2', '3', '4'], answer: d[1] - 1, fixedOrder: true, explain: 'De hoogste afgeleide bepaalt de orde: hier ' + d[1] + '.' };
        return q;
      }),
      gen('u02.g.linear', 'Lineair of niet', 3, function (R) {
        var d = R.pick(DES);
        return { type: 'tf', statement: r`De DV $${d[0]}$ is lineair.`, answer: d[2], explain: (d[2] ? 'Waar' : 'Niet waar') + ': ' + d[5] + '.' };
      }),
      gen('u02.g.class', 'Volledige classificatie', 2, function (R) {
        var d = R.pick(DES.filter(function (x) { return x[2]; }));
        function label(c, h) { return 'lineair, ' + (c ? 'constante' : 'tijdsafhankelijke') + ' coëfficiënten, ' + (h ? 'homogeen' : 'inhomogeen'); }
        var right = label(d[3], d[4]);
        return mc(R, r`Hoe typeer je $${d[0]}$?`, right, [label(true, true), label(true, false), label(false, true), label(false, false)],
          'Reden: ' + d[5] + '.');
      }),
      gen('u02.g.ics', 'Aantal beginvoorwaarden', 1, function (R) {
        var d = R.pick(DES);
        return num(r`Hoeveel beginvoorwaarden heb je nodig voor één unieke oplossing van $${d[0]}$?`, d[1], 'Evenveel als de orde: ' + d[1] + '.', { tol: { abs: 0.01 } });
      })
    ]
  };

  /* ============ l6: blokschema ============ */
  var PLANTS = [
    ['elektrische verwarming', 'elektrisch vermogen', 'temperatuur'],
    ['gelijkstroommotor', 'ankerspanning', 'toerental'],
    ['energiecentrale', 'brandstofstroom', 'elektrisch vermogen'],
    ['RC-filter', 'ingangsspanning', 'condensatorspanning'],
    ['massa-veer-demper', 'uitwendige kracht', 'verplaatsing'],
    ['watertank met kraan', 'instroomdebiet', 'waterniveau'],
    ['auto met cruisecontrol', 'gaspedaalstand', 'rijsnelheid']
  ];

  var l6 = {
    id: 'u02.l6', title: 'Van DV naar blokschema', minutes: 12, exam: 1,
    theory: [
      { title: 'Eerste kennismaking', html: P.fig('loop', { r: 'setpoint', y: 'uitgang', c: 'regelaar', g: 'proces', h: 'sensor', d: '' }) + r`<p>Een <b>blokschema</b> (block diagram) toont hoe signalen door een systeem lopen. Het <b>proces</b> (plant) zet een ingang om in een uitgang. In een regelkring vergelijk je de gemeten uitgang met het setpoint; het verschil is de <b>fout</b> $e=r-y$.</p>` },
      { title: 'Integratoren', html: r`<p>Een DV teken je door de <b>hoogste afgeleide vrij te maken</b>:</p>$$\ddot{y}=\frac{1}{m}F-\frac{b}{m}\dot{y}-\frac{k}{m}y$$<p>Daarna haal je $\dot{y}$ en $y$ terug met <b>integratoren</b>:</p>` + P.fig('series', { blocks: [r`\int`, r`\int`], r: 'ÿ', y: 'y' }) + r`<p>Versterkingsblokken voeren $\dot{y}$ en $y$ terug naar een sommatiepunt. Je hebt evenveel integratoren als de orde van de DV.</p>` }
    ],
    questions: qs('u02.l6', [
      { type: 'mc', prompt: r`Hoeveel integratoren heeft het blokschema van $m\ddot{y}+b\dot{y}+ky=F$?`, options: ['2', '1', '3', '0'], answer: 0, explain: 'Orde 2, dus twee integratoren.' },
      { type: 'order', prompt: 'Zet de stappen voor het tekenen van een blokschema uit een DV op volgorde.', items: ['Maak de hoogste afgeleide vrij', 'Teken een sommatiepunt dat die hoogste afgeleide vormt', 'Zet integratoren achter elkaar tot je de uitgang hebt', 'Voer de signalen via versterkingsblokken terug naar het sommatiepunt'], explain: 'Het sommatiepunt levert de hoogste afgeleide; integreren levert de rest.' },
      { type: 'mc', prompt: 'Hoe heet het verschil tussen het setpoint en de gemeten waarde?', options: ['de fout (error)', 'de storing', 'de stuurwaarde', 'de versterking'], answer: 0, explain: r`$e=r-y_{gemeten}$; de regelaar werkt hierop.` },
      { type: 'fill', text: 'In een regelkring heet de gewenste waarde het {0}, en het te regelen systeem het {1}.', blanks: [{ options: ['setpoint', 'meetsignaal', 'stoorsignaal'], answer: 0 }, { options: ['sommatiepunt', 'proces', 'meetorgaan'], answer: 1 }], explain: 'Setpoint (reference) en proces (plant).' }
    ]),
    generators: [
      gen('u02.g.plant', 'Ingang en uitgang van een proces', 1, function (R) {
        var p = R.pick(PLANTS), askIn = R.bool();
        var right = askIn ? p[1] : p[2];
        var others = R.shuffle(PLANTS.filter(function (x) { return x !== p; })).map(function (x) { return askIn ? x[1] : x[2]; });
        return mc(R, 'Proces: ' + p[0] + '. Wat is hier de ' + (askIn ? 'ingang' : 'uitgang') + '?', right,
          [askIn ? p[2] : p[1]].concat(others), 'Ingang: ' + p[1] + '. Uitgang: ' + p[2] + '.');
      }),
      gen('u02.g.gains', 'Versterkingen in het blokschema', 3, function (R) {
        var m = R.pick([2, 4, 5, 8, 10]), b = R.int(1, 20), k = R.int(2, 60);
        var which = R.int(0, 2);
        var v = [1 / m, b / m, k / m][which];
        var name = ['van de ingang $F$ naar het sommatiepunt', r`in de terugkoppeling van $\dot{y}$ (zonder het minteken)`, r`in de terugkoppeling van $y$ (zonder het minteken)`][which];
        return num(r`Het blokschema van $${lin([[m, r`\ddot{y}`], [b, r`\dot{y}`], [k, 'y']])}=F$ vormt $\ddot{y}$ in een sommatiepunt. Welke versterking staat er ` + name + '?', v,
          r`$\ddot{y}=${n(1 / m)}F-${n(b / m)}\dot{y}-${n(k / m)}y$.`);
      }),
      gen('u02.g.summer', 'Uitgang van het sommatiepunt', 2, function (R) {
        var a = R.int(1, 6), b = R.int(1, 9), f = R.int(5, 30), v = R.int(-4, 4), y = R.int(-3, 5);
        var res = f - a * v - b * y;
        return num(r`In een blokschema geldt $\ddot{y}=F-${a}\dot{y}-${b}y$. Wat komt er uit het sommatiepunt als $F=${f}$, $\dot{y}=${v}$ en $y=${y}$?`, res,
          r`$\ddot{y}=${f}-${a}\cdot${par(v)}-${b}\cdot${par(y)}=${n(res)}$.`, { tol: { abs: 0.01 } });
      }),
      gen('u02.g.error', 'Fout in de regelkring', 1, function (R) {
        var sp = R.int(18, 90), y = sp + (R.int(1, 12) * R.sign()), H = 1;
        return num(r`Het setpoint is ${sp} °C en de sensor meet ${y} °C. Hoe groot is de fout $e$?`, sp - y * H, r`$e=r-y=${sp}-${y}=${n(sp - y)}$ °C.`, { unit: '°C' });
      })
    ]
  };

  /* eigen overzicht bij het tentamen modelleren; geen officieel formuleblad */
  DS.registerSheet({ id: 'modelleren', title: 'Formules modelleren', html: r`
<p><b>Oefenoverzicht van RegelRoute, niet het officiële formuleblad.</b></p>
<h3>Modellen opstellen</h3>
<table><tr><td>Newton, verschuiven</td><td>$\Sigma F=m\ddot{x}$</td></tr>
<tr><td>Newton, draaien</td><td>$\Sigma T=J\ddot{\theta}$</td></tr>
<tr><td>veer en demper</td><td>$F=kx$ en $F=b\dot{x}$</td></tr>
<tr><td>weerstand</td><td>$u=Ri$</td></tr>
<tr><td>spoel</td><td>$u=L\frac{di}{dt}$</td></tr>
<tr><td>condensator</td><td>$i=C\frac{du}{dt}$</td></tr>
<tr><td>massa-veer-demper</td><td>$m\ddot{x}+b\dot{x}+kx=F$</td></tr></table>
<h3>DC-motor</h3>
<p>Elektrisch: $V=L\frac{di}{dt}+Ri+K_e\omega$</p>
<p>Mechanisch: $K_ti=J\dot{\omega}+B\omega+T_L$</p>
<h3>Eerste orde</h3>
<p>Variabelen scheiden: $\frac{dy}{dt}=f(t)g(y)$, dus $\int\frac{dy}{g(y)}=\int f(t)\,dt$</p>
<p>Integrerende factor voor $\dot{y}+p(t)y=q(t)$:</p>
<p>$$\mu=e^{\int p\,dt}\qquad y=\frac{1}{\mu}\left(\int\mu q\,dt+C\right)$$</p>
<p>Standaardvorm: $\tau\dot{y}+y=Ku$. Stap van grootte $A$ met $y(0)=0$:</p>
<p>$$y(t)=KA(1-e^{-t/\tau})$$</p>
<p>Na $t=\tau$ is 63% van de eindwaarde $KA$ bereikt.</p>
<h3>Tweede orde, homogeen</h3>
<p>$a\ddot{y}+b\dot{y}+cy=0$ geeft de karakteristieke vergelijking $a\lambda^2+b\lambda+c=0$.</p>
<table><tr><th>wortels</th><th>oplossing</th></tr>
<tr><td>twee reële (overgedempt)</td><td>$y=C_1e^{\lambda_1t}+C_2e^{\lambda_2t}$</td></tr>
<tr><td>dubbele (kritisch)</td><td>$y=(C_1+C_2t)e^{\lambda t}$</td></tr>
<tr><td>$\alpha\pm j\beta$ (ondergedempt)</td><td>$y=e^{\alpha t}(C_1\cos\beta t+C_2\sin\beta t)$</td></tr></table>
<p>Massa-veer-demper: $\omega_n=\sqrt{\frac{k}{m}}$ en $\zeta=\frac{b}{2\sqrt{mk}}$</p>
<h3>Tweede orde, inhomogeen</h3>
<p>$y=y_h+y_p$. Vul daarna pas de beginvoorwaarden in.</p>
<table><tr><th>rechterkant</th><th>probeer voor $y_p$</th></tr>
<tr><td>constante</td><td>$A$</td></tr>
<tr><td>$t$</td><td>$At+B$</td></tr>
<tr><td>$t^2$</td><td>$At^2+Bt+C$</td></tr>
<tr><td>$e^{rt}$</td><td>$Ae^{rt}$</td></tr>
<tr><td>$\sin\omega t$ of $\cos\omega t$</td><td>$A\cos\omega t+B\sin\omega t$</td></tr></table>
<p>Zit je keuze al in $y_h$, vermenigvuldig hem dan met $t$.</p>
<h3>Lineariseren</h3>
<p>Evenwichtspunt: zet alle afgeleiden op nul.</p>
<p>$$f(x)\approx f(x_0)+f'(x_0)(x-x_0)$$</p>
<p>Kleine hoek in radialen: $\sin\theta\approx\theta$ en $\cos\theta\approx1$.</p>
<h3>Numeriek, met stapgrootte h</h3>
<p>Euler: $y_{n+1}=y_n+h\,f(t_n,y_n)$</p>
<p>Heun: $k_1=f(t_n,y_n)$ en $k_2=f(t_n+h,\,y_n+hk_1)$</p>
<p>$$y_{n+1}=y_n+\frac{h}{2}(k_1+k_2)$$</p>
<p>Halveer je $h$, dan wordt de fout bij Euler ongeveer 2 keer zo klein en bij Heun ongeveer 4 keer.</p>
<p>Tweede orde als stelsel: $x_1=y$, $x_2=\dot{y}$, dus $\dot{x_1}=x_2$.</p>` });

  DS.registerUnit({
    id: 'u02', order: 2, title: 'Modelleren met differentiaalvergelijkingen', subtitle: 'Van echt systeem naar vergelijking',
    color: '#1CB0F6', icon: 'ẏ', track: 'exam', examWeight: 2,
    lessons: [l1, l2, l3, l4, l5, l6]
  });
})();
