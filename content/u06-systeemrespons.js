/* u06 — Systeemrespons: 1e en 2e orde */
(function () {
  'use strict';
  var M = DS.M, F = DS.F, C = DS.C, P = DS.P;
  var n = F.num, r = String.raw;

  /* ---------- helpers ---------- */
  function m(x) { return '$' + x + '$'; }
  function poly(c) { return M.polyStr(c); }
  function frac(a, b) { return r`\frac{${a}}{${b}}`; }
  function cf(c) { return n(c) === '1' ? '' : n(c); }
  function mc(R, prompt, right, wrong, explain, extra) {
    var opts = [right];
    wrong.forEach(function (w) { if (opts.length < 4 && opts.indexOf(w) < 0) opts.push(w); });
    var sh = R.shuffle(opts);
    return Object.assign({ type: 'mc', prompt: prompt, options: sh, answer: sh.indexOf(right), explain: explain }, extra || {});
  }
  function num(prompt, answer, explain, extra) {
    return Object.assign({ type: 'num', prompt: prompt, answer: answer, explain: explain, tol: { rel: 0.02, abs: 0.002 } }, extra || {});
  }
  function gen(id, title, weight, fn, variety) {
    var g = { id: 'u06.g.' + id, title: title, weight: weight, gen: fn };
    if (variety !== undefined) g.variety = variety;
    return g;
  }
  function ids(lesson, list) {
    return list.map(function (q, i) { q.id = lesson + '.q' + (i + 1); return q; });
  }
  function smc(prompt, options, answer, explain) { return { type: 'mc', prompt: prompt, options: options, answer: answer, explain: explain }; }
  function stf(statement, answer, explain) { return { type: 'tf', statement: statement, answer: answer, explain: explain }; }
  function sfl(front, back, explain) { return { type: 'flash', front: front, back: back, explain: explain }; }

  /* second order K·wn² / (s² + 2·z·wn·s + wn²) */
  function so(K, z, wn) { return C.tf([K * wn * wn], [1, 2 * z * wn, wn * wn]); }
  function first(K, tau, delay) { return C.tf([K], [tau, 1], delay || 0); }
  function small(G, o) { return P.step(G, Object.assign({ w: 240, h: 160 }, o)); }

  /* =============== l1: static and dynamic =============== */
  var l1 = {
    id: 'u06.l1', title: 'Statisch en dynamisch gedrag', minutes: 12, exam: 1, size: 10,
    theory: [
      { title: 'Statisch gedrag', html: r`<p><b>Statisch gedrag</b> (static behaviour) is de uitgang als functie van de ingang nadat alles tot rust is gekomen ($t\to\infty$). Voorbeeld: de eindsnelheid van een auto als functie van de stand van het gaspedaal.</p>
<p>De <b>statische versterking</b> is de helling van die karakteristiek:</p>$$K=\frac{\Delta\text{uitgang}}{\Delta\text{ingang}}$$<p>Oven: in evenwicht is het toegevoerde elektrische vermogen gelijk aan het warmtelek. Met de <b>thermische weerstand</b> $R$ (in K/W):</p>$$P=\frac{T_{oven}-T_{omg}}{R}$$` },
      { title: 'Dynamisch gedrag', html: r`<p><b>Dynamisch gedrag</b> beschrijft hoe de uitgang in de tijd verandert, bijvoorbeeld bij inschakelen of als er een cake in de oven gaat. Daarvoor heb je een DV nodig.</p><p>De <b>warmtecapaciteit</b> $C_w=m\cdot c$ (massa × soortelijke warmte, in J/K) bepaalt hoe snel iets opwarmt:</p>$$P=C_w\frac{dT}{dt}+\frac{T-T_{omg}}{R}$$` },
      { title: 'Het is een RC-filter!', html: r`<p>De oven gedraagt zich als een laagdoorlaatfilter: temperatuur ↔ spanning, warmtestroom ↔ stroom. Eén energieopslag geeft een <b>eerste-orde</b> systeem met</p>$$\tau=R\cdot C_w$$` + P.fig('rc-lp', {}) + r`<p>Warmt eerst de spiraal zelf op en daarna pas de oven, dan zijn er <b>twee</b> energie-opslagen en dus twee tijdconstanten: een <b>tweede-orde</b> systeem (vergelijk een serie-RLC).</p>` },
      { title: 'Niveau met een vlotter', html: r`<p>Een vlotterklep sluit langzaam naarmate het water stijgt. De stijgsnelheid is evenredig met het verschil tot het eindniveau $H$:</p>$$\frac{dh}{dt}=k(H-h)\Rightarrow h(t)=H(1-e^{-kt})$$` }
    ],
    questions: ids('u06.l1', [
      smc('Wat beschrijft het statische gedrag van een systeem?', [r`De uitgang als functie van de ingang in rust ($t\to\infty$)`, 'Hoe snel de uitgang reageert op een stap', 'De frequentie waarbij het systeem trilt', 'De uitgang direct op $t=0$'], 0, 'Statisch = nadat alle overgangsverschijnselen zijn uitgestorven.'),
      stf('Een statisch model van auto en gaspedaal vertelt hoe snel de snelheid opbouwt.', false, 'Een statisch model geeft alleen het eindresultaat. Voor het verloop in de tijd is een dynamisch model (DV) nodig.'),
      { type: 'match', prompt: 'Koppel de thermische grootheid aan zijn elektrische tegenhanger.', pairs: [['temperatuur', 'spanning'], ['warmtestroom (vermogen)', 'stroom'], ['thermische weerstand', 'ohmse weerstand'], ['warmtecapaciteit', 'condensator']], explain: 'Daarom gedraagt een simpele oven zich als een RC-filter.' },
      smc('Wat is de eenheid van de thermische weerstand?', ['K/W', 'W/K', 'J/K', 'J/s'], 0, r`$R=\frac{\Delta T}{P}$: kelvin per watt.`),
      smc('Hoe bereken je de warmtecapaciteit van een voorwerp?', ['massa × soortelijke warmte', 'massa / soortelijke warmte', 'vermogen × tijd', 'temperatuurverschil / vermogen'], 0, r`$C_w=m\cdot c$, eenheid J/K.`),
      stf('Een oven waarbij de verwarmingsspiraal eerst zelf moet opwarmen, gedraagt zich als een tweede-orde systeem.', true, 'Twee elementen die energie opslaan geven twee tijdconstanten.'),
      smc('Waarmee komt een simpele oven (één warmtecapaciteit, één warmteweerstand) elektrisch overeen?', ['Een RC-laagdoorlaatfilter', 'Een CR-hoogdoorlaatfilter', 'Een zuivere integrator', 'Een serie-RLC-kring'], 0, r`Eén opslag en één weerstand: $\tau=RC$.`)
    ]),
    generators: [
      gen('staticgain', 'Statische versterking', 2, function (R) {
        var K = R.int(3, 40) * 5, v1 = R.int(2, 8), dv = R.int(2, 8), n1 = K * v1 + R.int(-2, 4) * 20;
        var n2 = n1 + K * dv;
        return num(r`Een motor draait in rust $${n1}$ tpm bij $${v1}$ V en $${n2}$ tpm bij $${v1 + dv}$ V. Wat is de statische versterking in tpm/V?`, K,
          r`$K=\frac{\Delta n}{\Delta U}=\frac{${n2}-${n1}}{${dv}}=${n(K)}$ tpm/V.`, { unit: 'tpm/V' });
      }),
      gen('ovenT', 'Eindtemperatuur van een oven', 2, function (R) {
        var Pw = R.int(4, 30) * 50, Rth = R.pick([0.05, 0.08, 0.1, 0.12, 0.15, 0.2, 0.25]), Ta = R.int(15, 25);
        var T = Ta + Pw * Rth;
        return num(r`Een oven krijgt continu $${Pw}$ W. $R_{th}=${n(Rth)}$ K/W en de omgeving is $${Ta}$ °C. Welke temperatuur bereikt hij uiteindelijk?`, T,
          r`In rust: $T=T_{omg}+P\cdot R=${Ta}+${Pw}\cdot${n(Rth)}=${n(T, 4)}$ °C.`, { unit: '°C', tol: { rel: 0.01 } });
      }),
      gen('rth', 'Thermische weerstand meten', 2, function (R) {
        var Pw = R.int(2, 20) * 100, Ta = R.int(15, 25), T = R.int(8, 25) * 10, v = (T - Ta) / Pw;
        return num(r`Bij $${Pw}$ W blijft een oven constant op $${T}$ °C, omgeving $${Ta}$ °C. Bereken $R_{th}$ in K/W.`, v,
          r`$R_{th}=\frac{T-T_{omg}}{P}=\frac{${T - Ta}}{${Pw}}=${n(v)}$ K/W.`, { unit: 'K/W', tol: { rel: 0.02 } });
      }),
      gen('heatrate', 'Opwarmsnelheid', 2, function (R) {
        var mass = R.int(2, 20) / 2, c = R.pick([450, 900, 1000, 4190]), Pw = R.int(5, 30) * 100;
        var Cw = mass * c, askC = R.bool(0.35), v = askC ? Cw : Pw / Cw;
        return num(askC
          ? r`Een blok heeft massa $${n(mass)}$ kg en soortelijke warmte $${c}$ J/(kg·K). Bereken de warmtecapaciteit in J/K.`
          : r`$${n(mass)}$ kg materiaal met $c=${c}$ J/(kg·K) wordt verwarmd met $${Pw}$ W. Hoe snel stijgt de temperatuur in het begin (K/s, zonder warmtelek)?`, v,
          askC ? r`$C_w=m\cdot c=${n(mass)}\cdot${c}=${n(Cw, 5)}$ J/K.` : r`$\frac{dT}{dt}=\frac{P}{m c}=\frac{${Pw}}{${n(Cw, 5)}}=${n(v)}$ K/s.`,
          { unit: askC ? 'J/K' : 'K/s', tol: { rel: 0.02 } });
      }),
      gen('tauth', 'Thermische tijdconstante', 2, function (R) {
        var Rth = R.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.8]), Cw = R.int(4, 40) * 500, tau = Rth * Cw / 60;
        return num(r`Een oven heeft $R_{th}=${n(Rth)}$ K/W en $C_w=${Cw}$ J/K. Bereken de tijdconstante in <b>minuten</b> (3 sign. cijfers).`, tau,
          r`$\tau=R C=${n(Rth)}\cdot${Cw}=${n(Rth * Cw, 4)}$ s $=${n(tau)}$ min.`, { unit: 'min' });
      }),
      gen('ovenTt', 'Temperatuur tijdens het opwarmen', 2, function (R) {
        var Pw = R.int(5, 20) * 100, Rth = R.pick([0.1, 0.15, 0.2]), Ta = 20, tau = R.pick([4, 5, 8, 10, 12]), t = R.int(2, 20);
        var T = Ta + Pw * Rth * (1 - Math.exp(-t / tau));
        return num(r`Oven: $P=${Pw}$ W, $R_{th}=${n(Rth)}$ K/W, $\tau=${tau}$ min, start op de omgevingstemperatuur van $20$ °C. Welke temperatuur na $${t}$ min (3 sign. cijfers)?`, T,
          r`Eindstijging $PR=${n(Pw * Rth)}$ K. $T=20+${n(Pw * Rth)}(1-e^{-${t}/${tau}})=${n(T)}$ °C.`, { unit: '°C', tol: { rel: 0.015 } });
      }),
      gen('dtdt', 'Vermogensbalans', 1, function (R) {
        var Pw = R.int(10, 24) * 100, Rth = R.pick([0.1, 0.2]), Cw = R.int(4, 20) * 500, T1 = R.int(5, 11) * 10, Ta = 20;
        var v = (Pw - (T1 - Ta) / Rth) / Cw;
        return num(r`$P=${Pw}$ W, $R_{th}=${n(Rth)}$ K/W, $C_w=${Cw}$ J/K, omgeving $20$ °C. Hoe groot is $\frac{dT}{dt}$ (K/s) op het moment dat de oven $${T1}$ °C is?`, v,
          r`Lek: $\frac{${T1}-20}{${n(Rth)}}=${n((T1 - Ta) / Rth)}$ W. $\frac{dT}{dt}=\frac{P-\text{lek}}{C_w}=${n(v)}$ K/s.`, { unit: 'K/s' });
      }),
      gen('level', 'Waterniveau met vlotter', 1, function (R) {
        var H = R.int(4, 20) * 5, k = R.pick([0.05, 0.1, 0.2, 0.25, 0.5]), t = R.int(2, 15);
        var v = H * (1 - Math.exp(-k * t));
        return num(r`Een tank vult volgens $\frac{dh}{dt}=${n(k)}(${H}-h)$ met $h(0)=0$ ($h$ in cm, $t$ in s). Bereken $h(${t})$ (3 sign. cijfers).`, v,
          r`$h(t)=${H}(1-e^{-${n(k)}t})$, dus $h(${t})=${n(v)}$ cm.`, { unit: 'cm', tol: { rel: 0.015 } });
      }),
      gen('statdyn', 'Statisch of dynamisch?', 1, function (R) {
        var items = [
          ['De eindtemperatuur van een oven als functie van het ingestelde vermogen', true],
          ['De eindsnelheid van een auto als functie van de gaspedaalstand', true],
          ['Het niveau dat een tank uiteindelijk bereikt bij een vaste toevoer', true],
          ['Het toerental in rust als functie van de motorspanning', true],
          ['De tijd die een oven nodig heeft om op temperatuur te komen', false],
          ['Het doorschot van een robotarm bij een nieuwe positie', false],
          ['De temperatuurdip direct na het plaatsen van een cake', false],
          ['Het optrekken van een motor na het inschakelen', false]
        ];
        var it = R.pick(items);
        return mc(R, 'Hoort dit bij statisch of dynamisch gedrag?<br><i>' + it[0] + '</i>', it[1] ? 'Statisch' : 'Dynamisch', [it[1] ? 'Dynamisch' : 'Statisch'],
          it[1] ? 'Het gaat om de waarde in rust, zonder tijdsverloop.' : 'Het gaat om het verloop in de tijd.');
      }, 8)
    ]
  };

  /* =============== l2: first order =============== */
  var demo1 = (function () {
    var res = C.step(first(1, 1), 5, 200);
    return P.line({
      series: [{ x: res.t, y: res.y }, { x: [0, 1], y: [0, 1], dash: true }],
      hlines: [{ y: 1, label: 'eindwaarde' }], vlines: [{ x: 1, label: '\\tau' }],
      markers: [{ x: 1, y: 0.632, label: '63 %' }], xlabel: 't', ylabel: 'y', ymax: 1.15
    });
  })();
  var l2 = {
    id: 'u06.l2', title: 'De eerste-orde respons', minutes: 16, exam: 3, size: 11,
    theory: [
      { title: 'Standaardvorm', html: r`<p>Voorbeelden: RC-kring, thermometer, tank met afvoerweerstand. Algemeen:</p>$$a_1\dot{y}+a_0y=b_0u$$<p>Deel door $a_0$:</p>$$\tau\dot{y}+y=Ku\quad\Rightarrow\quad G(s)=\frac{K}{\tau s+1}$$<p>met de <b>tijdconstante</b> (time constant) $\tau=\frac{a_1}{a_0}$ en de statische versterking $K=\frac{b_0}{a_0}$.</p>` },
      { title: 'Stapresponsie', html: r`<p>Stap met grootte $A$, begin in rust:</p>$$y(t)=KA(1-e^{-t/\tau})$$` + demo1 + r`<ul><li>$t=\tau$: 63 % van de eindwaarde</li><li>$t=3\tau$: 95 % (insteltijd bij 5 %)</li><li>$t=5\tau$: ruim 99 %</li><li>De raaklijn in $t=0$ snijdt de eindwaarde precies op $t=\tau$</li><li>Stijgtijd 10–90 %: $t_r=\tau\cdot\ln 9\approx 2{,}2\tau$</li></ul>` },
      { title: 'Impuls en helling', html: r`<p><b>Impuls</b> (oppervlakte 1):</p>$$y(t)=\frac{K}{\tau}e^{-t/\tau}$$<p><b>Helling</b> $u=At$:</p>$$y(t)=KA(t-\tau+\tau e^{-t/\tau})$$<p>Bij $K=1$ loopt de uitgang uiteindelijk $\tau$ seconden achter: een volgfout van $A\tau$.</p>` }
    ],
    questions: ids('u06.l2', [
      smc(r`Hoeveel van de eindwaarde heeft een eerste-orde staprespons bereikt op $t=\tau$?`, ['ongeveer 63 %', 'ongeveer 37 %', '50 %', 'ongeveer 95 %'], 0, r`$1-e^{-1}=0{,}632$.`),
      stf(r`De raaklijn aan de staprespons in $t=0$ bereikt de eindwaarde op $t=\tau$.`, true, r`De beginhelling is $\frac{KA}{\tau}$; na $\tau$ seconden is dat precies $KA$.`),
      smc('Na hoeveel tijdconstanten zit de respons binnen 5 % van de eindwaarde?', [r`$3\tau$`, r`$\tau$`, r`$2\tau$`, r`$10\tau$`], 0, r`$e^{-3}\approx 0{,}05$.`),
      stf(r`Hoe kleiner $\tau$, hoe sneller het systeem reageert.`, true, r`De exponent $e^{-t/\tau}$ dooft dan sneller uit.`),
      { type: 'match', prompt: 'Koppel de ingang aan de respons van een eerste-orde systeem.', pairs: [['stap', r`$KA(1-e^{-t/\tau})$`], ['impuls', r`$\frac{K}{\tau}e^{-t/\tau}$`], ['helling', r`$KA(t-\tau+\tau e^{-t/\tau})$`]], explain: 'De impulsrespons is de afgeleide van de staprespons; de hellingrespons is de integraal ervan.' },
      { type: 'multi', prompt: 'Welke zijn (bij benadering) eerste-orde systemen?', options: ['RC-kring', 'Thermometer', 'Tank met afvoerweerstand', 'Massa-veer-demper', 'Serie-RLC-kring'], answer: [0, 1, 2], explain: 'Eén energieopslag = eerste orde. Massa-veer en RLC hebben er twee.' },
      sfl('Stapresponsie van een eerste-orde systeem met versterking $K$, stapgrootte $A$?', r`$y(t)=KA(1-e^{-t/\tau})$`, 'Begint op 0 en gaat exponentieel naar $KA$.'),
      smc(r`Wat zijn $\tau$ en $K$ bij $G(s)=\frac{12}{2s+4}$?`, [r`$\tau=0{,}5$ en $K=3$`, r`$\tau=2$ en $K=12$`, r`$\tau=4$ en $K=3$`, r`$\tau=0{,}5$ en $K=12$`], 0, r`Deel door 4: $\frac{3}{0{,}5s+1}$.`)
    ]),
    generators: [
      gen('tauK', 'τ en K uit de DV', 3, function (R) {
        var a0 = R.int(2, 12), a1 = R.int(1, 40), b0 = R.int(1, 30), askTau = R.bool(), v = askTau ? a1 / a0 : b0 / a0;
        return num(r`Gegeven $${cf(a1)}\dot{y}+${cf(a0)}y=${cf(b0)}u$. Bepaal ${askTau ? 'de tijdconstante $\\tau$ (s)' : 'de statische versterking $K$'}.`, v,
          r`Deel door $${n(a0)}$: $${n(a1 / a0)}\dot{y}+y=${n(b0 / a0)}u$. Dus $\tau=${n(a1 / a0)}$ s en $K=${n(b0 / a0)}$.`);
      }),
      gen('yt', 'Waarde op tijdstip t', 3, function (R) {
        var K = R.int(2, 9), tau = R.pick([0.5, 2, 4, 5, 8, 10]), A = R.int(1, 6), t = Math.round(tau * R.pick([0.4, 0.8, 1.2, 1.5, 2, 2.5]) * 100) / 100;
        var v = K * A * (1 - Math.exp(-t / tau));
        return num(r`$G(s)=\frac{${K}}{${n(tau)}s+1}$ krijgt een stap van grootte $${A}$. Bereken $y(${n(t)})$ (3 sign. cijfers).`, v,
          r`$y(t)=${K}\cdot${A}(1-e^{-t/${n(tau)}})$, dus $y(${n(t)})=${n(K * A)}(1-e^{-${n(t / tau)}})=${n(v)}$.`, { tol: { rel: 0.015 } });
      }),
      gen('tpct', 'Tijd tot een percentage', 3, function (R) {
        var tau = R.int(2, 40), p = R.pick([20, 40, 50, 75, 80, 90, 95, 98, 99]), v = -tau * Math.log(1 - p / 100);
        return num(r`Een eerste-orde systeem heeft $\tau=${tau}$ s. Na hoeveel seconden is bij een stap ${p} % van de eindwaarde bereikt?`, v,
          r`$1-e^{-t/\tau}=${n(p / 100)}$ geeft $t=-\tau\cdot\ln(${n(1 - p / 100)})=${n(v)}$ s.`, { unit: 's' });
      }),
      gen('rise', 'Stijgtijd 10–90 %', 2, function (R) {
        var tau = R.int(2, 60) / 4, v = tau * Math.log(9);
        return num(r`Bereken de stijgtijd (10 % → 90 %) van $G(s)=\frac{1}{${cf(tau)}s+1}$ (in s).`, v,
          r`$t_r=\tau\cdot\ln 9=${n(tau)}\cdot 2{,}197=${n(v)}$ s.`, { unit: 's' });
      }),
      gen('readtau', 'τ aflezen uit een grafiek', 3, function (R) {
        var K = R.int(2, 8), tau = R.pick([0.5, 1, 2, 4, 5, 8, 10]);
        var v = K * (1 - Math.exp(-1));
        return num('Dit is de staprespons van een eerste-orde systeem. Lees de tijdconstante $\\tau$ af (in s).', tau,
          r`Eindwaarde $${K}$. Bij 63 % hiervan ($${n(v)}$) lees je op de tijdas $\tau=${n(tau)}$ s.`,
          { figure: P.step(first(K, tau), { tEnd: 5 * tau, hlines: [{ y: K }] }), unit: 's', tol: { rel: 0.15 } });
      }),
      gen('readK', 'K aflezen uit een grafiek', 2, function (R) {
        var A = R.pick([2, 4, 5]), final = R.int(2, 12), K = final / A, tau = R.pick([1, 2, 5]);
        return num(r`De ingang springt van $0$ naar $${A}$. Dit is de uitgang. Bepaal de statische versterking $K$.`, K,
          r`Eindwaarde $${final}$, stapgrootte $${A}$: $K=\frac{${final}}{${A}}=${n(K)}$.`,
          { figure: P.step(C.tf([final], [tau, 1]), { tEnd: 6 * tau, hlines: [{ y: final }] }), tol: { rel: 0.07 } });
      }),
      gen('impulse0', 'Impulsrespons', 2, function (R) {
        var K = R.int(2, 12), tau = R.pick([0.2, 0.5, 2, 4, 5]), t = R.pick([0, 0.5, 1, 2]);
        var v = K / tau * Math.exp(-t / tau);
        return num(r`$G(s)=\frac{${K}}{${n(tau)}s+1}$ krijgt een impuls $\delta(t)$. Bereken $y(${n(t)})$${t === 0 ? ' (direct na de impuls)' : ''} (3 sign. cijfers).`, v,
          r`$y(t)=\frac{K}{\tau}e^{-t/\tau}=${n(K / tau)}e^{-t/${n(tau)}}$, dus $y(${n(t)})=${n(v)}$.`);
      }),
      gen('ramp', 'Hellingrespons', 2, function (R) {
        var A = R.int(1, 8), tau = R.pick([0.5, 1, 2, 4, 5]), t = R.int(1, 6) * 2, askErr = R.bool(0.4);
        var y = A * (t - tau + tau * Math.exp(-t / tau));
        return num(askErr
          ? r`$G(s)=\frac{1}{${cf(tau)}s+1}$ krijgt de helling $u(t)=${cf(A)}t$. Hoe groot is op den duur het verschil $u-y$?`
          : r`$G(s)=\frac{1}{${cf(tau)}s+1}$ krijgt de helling $u(t)=${cf(A)}t$. Bereken $y(${t})$ (3 sign. cijfers).`, askErr ? A * tau : y,
          askErr ? r`$y\to A(t-\tau)$, dus de volgfout is $A\tau=${A}\cdot${n(tau)}=${n(A * tau)}$.`
            : r`$y(t)=A(t-\tau+\tau e^{-t/\tau})=${A}(${t}-${n(tau)}+${n(tau)}e^{-${n(t / tau)}})=${n(y)}$.`);
      }),
      gen('rc', 'RC-kring opladen', 2, function (R) {
        var Rk = R.pick([1, 2.2, 4.7, 10, 22, 47, 100]), Cu = R.pick([1, 4.7, 10, 22, 47, 100]), V = R.pick([3.3, 5, 9, 12, 24]);
        var tau = Rk * 1e3 * Cu * 1e-6, k = R.pick([0.5, 1, 1.5, 2, 3]), t = Number((tau * k).toPrecision(2));
        var v = V * (1 - Math.exp(-t / tau));
        return num(r`RC-laagdoorlaat met $R=${n(Rk)}$ kΩ en $C=${n(Cu)}$ µF. De ingang springt naar $${n(V)}$ V. Wat is de condensatorspanning na $${F.si(t, 's', 2)}$ (3 sign. cijfers)?`, v,
          r`$\tau=RC=${F.si(tau, 's')}$. $v=${n(V)}(1-e^{-t/\tau})=${n(v)}$ V.`, { unit: 'V', tol: { rel: 0.015 } });
      }),
      gen('whichinput', 'Welke ingang was dit?', 2, function (R) {
        var K = R.int(1, 5), tau = R.pick([0.5, 1, 2]), kind = R.pick(['stap', 'impuls', 'helling']);
        var opt = kind === 'stap' ? 'stap' : kind === 'impuls' ? 'impuls' : 'helling';
        var input = kind === 'stap' ? 'step' : kind === 'impuls' ? 'impulse' : 'ramp';
        return mc(R, 'Een eerste-orde systeem geeft deze uitgang (gestippeld bij een helling: de ingang). Welke ingang was dit?', opt, ['stap', 'impuls', 'helling', 'sinus'],
          { stap: 'De uitgang start op 0 en vlakt exponentieel af naar de eindwaarde.', impuls: 'De uitgang springt direct omhoog en dooft exponentieel uit naar 0.', helling: 'De uitgang komt traag op gang en loopt daarna evenwijdig aan de ingang.' }[kind],
          { figure: P.step(first(kind === 'helling' ? 1 : K, tau), { input: input, tEnd: 6 * tau }) });
      }),
      gen('plottau', 'Kies de grafiek bij G(s)', 2, function (R) {
        var K = R.pick([2, 4]), tau = R.pick([1, 2]);
        function o(k, t) { return small(first(k, t), { tEnd: 8, ymin: 0, ymax: 5 }); }
        var other = K === 2 ? 4 : 2, ot = tau === 1 ? 2 : 1;
        return mc(R, r`Welke grafiek is de eenheidsstaprespons van $G(s)=\frac{${K}}{${tau === 1 ? '' : tau}s+1}$?`, o(K, tau), [o(other, tau), o(K, ot), o(other, ot)],
          r`Eindwaarde $K=${K}$ en 63 % daarvan wordt bereikt op $t=\tau=${tau}$ s.`, { layout: 'grid' });
      }, 4),
      gen('steps1', 'Van DV tot waarde', 3, function (R) {
        var a0 = R.int(2, 8), tau = R.pick([0.5, 2, 3, 4, 5]), K = R.int(2, 8), A = R.int(1, 5);
        var a1 = tau * a0, b0 = K * a0;
        var right = m(frac(n(K), cf(tau) + 's+1'));
        return { type: 'steps', intro: r`<p>Systeem: $${cf(a1)}\dot{y}+${a0}y=${b0}u$, in rust. Op $t=0$ springt $u$ van 0 naar $${A}$.</p>`,
          parts: [
            mc(R, r`Wat is $G(s)=\frac{Y}{U}$?`, right, [m(frac(n(tau), cf(K) + 's+1')), m(frac(n(b0), cf(tau) + 's+1')), m(frac(n(K), 's+' + n(tau)))], r`Delen door $${a0}$.`),
            num(r`Wat is de eindwaarde van $y$?`, K * A, r`$KA=${n(K * A)}$`),
            num(r`Bereken $y$ op $t=${n(tau)}$ s.`, K * A * (1 - Math.exp(-1)), r`63 % van ${n(K * A)}.`)
          ],
          explain: r`$G(s)=\frac{${K}}{${cf(tau)}s+1}$. Eindwaarde $${n(K * A)}$; op $t=\tau=${n(tau)}$ s is dat $0{,}632\cdot${n(K * A)}=${n(K * A * 0.6321)}$.` };
      })
    ]
  };

  /* =============== l3: second order standard form =============== */
  var demoZ = (function () {
    var series = [0.2, 0.5, 1, 2].map(function (z) {
      var res = C.step(so(1, z, 1), 15, 250);
      return { x: res.t, y: res.y, label: '\\zeta=' + n(z) };
    });
    return P.line({ series: series, hlines: [{ y: 1 }], xlabel: 't', ylabel: 'y', ymax: 1.7, h: 220 });
  })();
  function zname(z) { return z === 0 ? 'ongedempt' : z < 1 ? 'ondergedempt' : z === 1 ? 'kritisch gedempt' : 'overgedempt'; }
  var l3 = {
    id: 'u06.l3', title: 'Tweede orde: ωn, ζ en K', minutes: 18, exam: 3, size: 11,
    theory: [
      { title: 'Standaardvorm', html: r`$$G(s)=\frac{K\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2}$$<ul><li>$\omega_n$: <b>eigenfrequentie</b> (natural frequency): zo snel trilt het zonder demping.</li><li>$\zeta$: <b>dempingsverhouding</b> (damping ratio).</li><li>$K$: statische versterking.</li></ul><p>Recept: zorg dat er $1\cdot s^2$ in de noemer staat. Dan $\omega_n=\sqrt{\text{constante}}$ en $\zeta=\frac{\text{coëfficiënt van }s}{2\omega_n}$.</p>` },
      { title: 'Vier soorten demping', html: demoZ + r`<table><tr><th>$\zeta$</th><th>naam</th><th>polen</th></tr><tr><td>$0$</td><td>ongedempt</td><td>$\pm j\omega_n$</td></tr><tr><td>$0\lt\zeta\lt 1$</td><td>ondergedempt (underdamped)</td><td>complex paar</td></tr><tr><td>$1$</td><td>kritisch gedempt</td><td>dubbel reëel</td></tr><tr><td>$\zeta\gt 1$</td><td>overgedempt (overdamped)</td><td>twee reële</td></tr></table><p>Bij elke $\zeta\gt0$ gaat de staprespons naar dezelfde eindwaarde.</p>` },
      { title: 'Polen en impulsrespons', html: r`<p>Ondergedempt:</p>$$s_{1,2}=-\zeta\omega_n\pm j\omega_d,\quad\omega_d=\omega_n\sqrt{1-\zeta^2}$$<p>Impulsrespons van de standaardvorm:</p>$$g(t)=\frac{K\omega_n^2}{\omega_d}e^{-\zeta\omega_nt}\sin\omega_dt$$` },
      { title: 'Massa-veer-demper', html: P.fig('msd', {}) + r`$$m\ddot{y}+b\dot{y}+ky=F\Rightarrow\frac{Y}{F}=\frac{1/m}{s^2+\frac{b}{m}s+\frac{k}{m}}$$<p>Dus $\omega_n=\sqrt{\frac{k}{m}}$, $\zeta=\frac{b}{2\sqrt{km}}$ en $K=\frac{1}{k}$.</p>` }
    ],
    questions: ids('u06.l3', [
      { type: 'match', prompt: 'Koppel de waarde van $\\zeta$ aan het gedrag.', pairs: [[r`$\zeta=0$`, 'blijft eindeloos trillen'], [r`$\zeta=0{,}3$`, 'uitdempende trilling'], [r`$\zeta=1$`, 'snelste zonder doorschot'], [r`$\zeta=3$`, 'traag kruipen zonder doorschot']], explain: 'Meer demping betekent minder trillen, maar boven 1 wordt het alleen maar trager.' },
      smc(r`Wat stelt $\omega_n$ voor?`, ['De frequentie waarmee het systeem zonder demping zou trillen', 'De frequentie van het ingangssignaal', 'De tijdconstante', 'De statische versterking'], 0, 'Natural frequency: de eigen trilfrequentie zonder demping.'),
      smc(r`Wat is $\zeta$ bij noemer $s^2+2s+16$?`, [r`$0{,}25$`, r`$0{,}5$`, r`$2$`, r`$0{,}125$`], 0, r`$\omega_n=4$ en $\zeta=\frac{2}{2\cdot4}=0{,}25$.`),
      stf('Een overgedempt systeem heeft twee verschillende negatieve reële polen.', true, r`Bij $\zeta\gt1$ is de discriminant positief.`),
      stf(r`Een grotere $\zeta$ (bij $\zeta\gt1$) maakt het systeem sneller.`, false, 'Boven kritische demping wordt de respons juist trager.'),
      sfl('Geef de standaardvorm van een tweede-orde systeem.', r`$$G(s)=\frac{K\omega_n^2}{s^2+2\zeta\omega_ns+\omega_n^2}$$`, 'Staat ook op het formuleblad.'),
      stf('Een demper-vrij massa-veersysteem heeft een staprespons die nooit tot rust komt.', true, r`$b=0$ geeft $\zeta=0$: een blijvende sinus.`),
      smc(r`De massa van een massa-veer-demper wordt groter ($k$ en $b$ gelijk). Wat gebeurt er?`, [r`$\omega_n$ en $\zeta$ worden kleiner`, r`$\omega_n$ en $\zeta$ worden groter`, r`$\omega_n$ groter, $\zeta$ kleiner`, 'Alleen $K$ verandert'], 0, r`$\omega_n=\sqrt{k/m}$ en $\zeta=\frac{b}{2\sqrt{km}}$ dalen allebei.`)
    ]),
    generators: [
      gen('wn', 'ωn uit de noemer', 3, function (R) {
        var lead = R.pick([1, 1, 2, 4, 5]), w2 = R.int(2, 100), a = R.int(1, 12), v = Math.sqrt(w2);
        return num(r`$G(s)=\frac{${R.int(2, 30)}}{${poly([lead, lead * a, lead * w2])}}$. Bereken $\omega_n$ (rad/s).`, v,
          r`${lead === 1 ? '' : 'Deel eerst door ' + lead + ': noemer $' + poly([1, a, w2]) + '$. '}$\omega_n=\sqrt{${w2}}=${n(v)}$ rad/s.`, { unit: 'rad/s' });
      }),
      gen('zeta', 'ζ uit de noemer', 3, function (R) {
        var lead = R.pick([1, 1, 2, 3, 5]), w2 = R.int(2, 100), a = R.int(1, 16), v = a / (2 * Math.sqrt(w2));
        return num(r`Bereken de dempingsverhouding $\zeta$ van $G(s)=\frac{${R.int(2, 30)}}{${poly([lead, lead * a, lead * w2])}}$ (3 sign. cijfers).`, v,
          r`${lead === 1 ? '' : 'Deel door ' + lead + ': $' + poly([1, a, w2]) + '$. '}$\omega_n=\sqrt{${w2}}$ en $\zeta=\frac{${a}}{2\sqrt{${w2}}}=${n(v)}$.`);
      }),
      gen('Kdc', 'Statische versterking', 2, function (R) {
        var lead = R.int(1, 5), a = R.int(1, 12), c = R.int(2, 25), b0 = R.int(1, 60), v = b0 / c;
        return num(r`Bepaal de statische versterking $K$ van $G(s)=\frac{${b0}}{${poly([lead, a, c])}}$.`, v,
          r`$K=G(0)=\frac{${b0}}{${c}}=${n(v)}$.`);
      }),
      gen('zetaA', 'Coëfficiënt voor gewenste ζ', 3, function (R) {
        var w2 = R.int(3, 200) * R.pick([1, 10]), z = R.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 1]);
        var v = 2 * z * Math.sqrt(w2);
        return num(r`$G(s)=\frac{1}{s^2+as+${w2}}$. Welke waarde van $a$ geeft $\zeta=${n(z)}$?`, v,
          r`$\omega_n=\sqrt{${w2}}$ en $a=2\zeta\omega_n=2\cdot${n(z)}\cdot\sqrt{${w2}}=${n(v)}$.`);
      }),
      gen('classify', 'Soort demping', 3, function (R) {
        var w = R.int(2, 9), z = R.pick([0, 0.25, 0.5, 0.75, 1, 1, 1.25, 1.5, 2, 3]);
        var den = poly([1, 2 * z * w, w * w]);
        return mc(R, r`Hoe is het systeem met noemer $${den}$ gedempt?`, zname(z), ['ongedempt', 'ondergedempt', 'kritisch gedempt', 'overgedempt'],
          r`$\omega_n=${w}$ en $\zeta=\frac{${n(2 * z * w)}}{${2 * w}}=${n(z)}$: ${zname(z)}.`);
      }),
      gen('msd', 'Massa-veer-demper', 3, function (R) {
        var mm = R.pick([0.5, 1, 2, 4, 5, 10]), k = R.pick([8, 20, 50, 80, 100, 200, 500]), z = R.pick([0.2, 0.4, 0.5, 0.7, 1.5, 2]);
        var b = Number((2 * z * Math.sqrt(k * mm)).toPrecision(3));
        var wn = Math.sqrt(k / mm), zz = b / (2 * Math.sqrt(k * mm));
        return { type: 'steps', intro: P.fig('msd', {}) + r`<p>$m=${n(mm)}$ kg, $b=${n(b)}$ Ns/m, $k=${k}$ N/m.</p>`,
          parts: [
            num(r`Bereken $\omega_n$ (rad/s).`, wn, r`$\sqrt{k/m}$`, { unit: 'rad/s' }),
            num(r`Bereken $\zeta$.`, zz, r`$\frac{b}{2\sqrt{km}}$`),
            mc(R, 'Hoe is het gedempt?', zname(zz < 1 ? 0.5 : 2), ['ondergedempt', 'overgedempt', 'ongedempt', 'kritisch gedempt'], r`Vergelijk $\zeta$ met 1.`)
          ],
          explain: r`$\omega_n=\sqrt{${k}/${n(mm)}}=${n(wn)}$ rad/s en $\zeta=\frac{${n(b)}}{2\sqrt{${k}\cdot${n(mm)}}}=${n(zz)}$, dus ${zz < 1 ? 'ondergedempt' : 'overgedempt'}.` };
      }),
      gen('poles', 'Polen uit ζ en ωn', 2, function (R) {
        var pair = R.pick([[0.6, 0.8], [0.8, 0.6]]), z = pair[0], wn = 5 * R.int(1, 4), re = z * wn, im = pair[1] * wn;
        function o(a, b) { return r`$s=${n(a)}\pm j${n(b)}$`; }
        return mc(R, r`Waar liggen de polen bij $\zeta=${n(z)}$ en $\omega_n=${wn}$ rad/s?`, o(-re, im), [o(-im, re), o(re, im), o(-wn, re), o(-re, wn)],
          r`$-\zeta\omega_n=${n(-re)}$ en $\omega_d=\omega_n\sqrt{1-\zeta^2}=${n(im)}$.`);
      }, 4),
      gen('kForZ', 'Veerconstante of demper kiezen', 2, function (R) {
        var mm = R.pick([1, 2, 4, 5]), z = R.pick([0.25, 0.5, 0.7, 1]), askB = R.bool(), k = R.int(2, 40) * 5, b = R.int(2, 30);
        var v = askB ? 2 * z * Math.sqrt(k * mm) : Math.pow(b / (2 * z), 2) / mm;
        return num(askB
          ? r`Massa-veer-demper met $m=${mm}$ kg en $k=${k}$ N/m. Welke $b$ geeft $\zeta=${n(z)}$ (Ns/m)?`
          : r`Massa-veer-demper met $m=${mm}$ kg en $b=${b}$ Ns/m. Welke $k$ geeft $\zeta=${n(z)}$ (N/m)?`, v,
          askB ? r`$b=2\zeta\sqrt{km}=2\cdot${n(z)}\cdot\sqrt{${k}\cdot${mm}}=${n(v)}$.`
            : r`$\zeta=\frac{b}{2\sqrt{km}}$ geeft $k=\frac{1}{m}\cdot(\frac{b}{2\zeta})^2=${n(v)}$.`);
      }),
      gen('buildG', 'Bouw G(s) uit K, ζ en ωn', 2, function (R) {
        var K = R.int(2, 6), z = R.pick([0.25, 0.5, 0.75, 1.5]), w = R.pick([2, 4, 6, 8, 10]);
        function o(top, a, c) { return m(frac(n(top), poly([1, a, c]))); }
        return mc(R, r`Welke overdracht heeft $K=${K}$, $\zeta=${n(z)}$ en $\omega_n=${w}$?`, o(K * w * w, 2 * z * w, w * w),
          [o(K, 2 * z * w, w * w), o(K * w * w, z * w, w * w), o(K * w, 2 * z * w, w), o(K * w * w, 2 * z, w * w)],
          r`$\frac{K\omega_n^2}{s^2+2\zeta\omega_ns+\omega_n^2}$ met $K\omega_n^2=${K * w * w}$ en $2\zeta\omega_n=${n(2 * z * w)}$.`);
      }),
      gen('impresp', 'Impulsrespons ondergedempt', 3, function (R) {
        var a = R.int(1, 4), wd = R.int(1, 6), top = R.int(2, 20), t = R.pick([0.2, 0.5, 1]);
        var v = top / wd * Math.exp(-a * t) * Math.sin(wd * t), i = 0;
        while (Math.abs(v) < 0.05 && ++i < 20) { t = R.pick([0.1, 0.3, 0.4, 0.6]); v = top / wd * Math.exp(-a * t) * Math.sin(wd * t); }
        return num(r`$G(s)=\frac{${top}}{${poly([1, 2 * a, a * a + wd * wd])}}$ krijgt een impuls. Bereken $y(${n(t)})$ (radialen, 3 sign. cijfers).`, v,
          r`Polen $${n(-a)}\pm j${wd}$, dus $y(t)=\frac{${top}}{${wd}}e^{-${a === 1 ? '' : a}t}\sin ${wd === 1 ? '' : wd}t$ en $y(${n(t)})=${n(v)}$.`, { tol: { rel: 0.02, abs: 0.003 } });
      }),
      gen('plotclass', 'Demping herkennen in een grafiek', 2, function (R) {
        var z = R.pick([0, 0.15, 0.35, 1, 2.5]), w = R.pick([1, 2, 3, 5]), K = R.int(1, 4);
        var name = z === 1 || z === 2.5 ? 'kritisch of overgedempt' : z === 0 ? 'ongedempt' : 'ondergedempt';
        return mc(R, 'Hoe is dit systeem gedempt?', name, ['ongedempt', 'ondergedempt', 'kritisch of overgedempt', 'instabiel'],
          { ongedempt: 'De trilling blijft even groot.', ondergedempt: 'Er is doorschot en de trilling dooft uit.', 'kritisch of overgedempt': 'Geen doorschot: de respons kruipt naar de eindwaarde.' }[name],
          { figure: P.step(so(K, z, w), { tEnd: (z === 2.5 ? 25 : 14) / w }) });
      })
    ]
  };

  /* =============== l4: step response characteristics =============== */
  var demoC = (function () {
    var res = C.step(so(1, 0.3, 2), 8, 300), tp = Math.PI / (2 * Math.sqrt(1 - 0.09));
    var peak = 1 + C.so(0.3, 2).Mp;
    return P.line({
      series: [{ x: res.t, y: res.y }], hlines: [{ y: 1.05, label: '±5 %' }, { y: 0.95 }],
      vlines: [{ x: tp }], markers: [{ x: tp, y: peak, label: 'M' }], xlabel: 't', ylabel: 'y', h: 220
    });
  })();
  var l4 = {
    id: 'u06.l4', title: 'Doorschot, stijgtijd en insteltijd', minutes: 18, exam: 3, size: 11,
    theory: [
      { title: 'Definities', html: demoC + r`<ul><li><b>Stijgtijd</b> $t_r$ (rise time): van 10 % naar 90 % van de eindwaarde.</li><li><b>Insteltijd</b> $t_s$ (settling time): vanaf wanneer de uitgang binnen ±5 % van de eindwaarde blijft.</li><li><b>Piektijd</b> $t_p$: tijdstip van de eerste top.</li><li><b>Doorschot</b> $D$ (overshoot):</li></ul>$$D=\frac{M-y_{\infty}}{y_{\infty}}\cdot 100\,\text{%}$$<p>met $M$ de hoogste waarde. De <b>statische fout</b> is het verschil tussen instelwaarde en eindwaarde.</p>` },
      { title: 'Formules (ondergedempt)', html: r`$$\omega_d=\omega_n\sqrt{1-\zeta^2}$$$$t_p=\frac{\pi}{\omega_d}$$$$D=e^{-\pi\zeta/\sqrt{1-\zeta^2}}\cdot100\,\text{%}$$$$t_s\approx\frac{3}{\zeta\omega_n}$$<p>Doorschot hangt <b>alleen</b> van $\zeta$ af. De insteltijd hangt van het reële deel $\zeta\omega_n$ van de polen af.</p>` },
      { title: 'Snel of rustig?', html: r`<p>Weinig demping: snelle stijgtijd, maar veel doorschot en lang natrillen. Veel demping: geen doorschot, maar traag. Voor een regelsysteem is dit steeds een afweging; vaak kiest men $\zeta$ tussen 0,4 en 0,8.</p><p>Doorschot kan ook ontstaan door de regelaar met terugkoppeling, niet alleen door het proces zelf.</p>` }
    ],
    questions: ids('u06.l4', [
      { type: 'match', prompt: 'Koppel het begrip aan de definitie.', pairs: [['stijgtijd', 'van 10 % naar 90 %'], ['insteltijd', 'blijvend binnen ±5 %'], ['piektijd', 'moment van de eerste top'], ['doorschot', 'hoe ver boven de eindwaarde']], explain: 'Dit zijn de standaardkarakteristieken van een staprespons.' },
      stf(r`Het doorschotpercentage van een standaard tweede-orde systeem hangt alleen van $\zeta$ af.`, true, r`$D=e^{-\pi\zeta/\sqrt{1-\zeta^2}}$ bevat geen $\omega_n$.`),
      smc(r`$\omega_n$ wordt twee keer zo groot bij gelijke $\zeta$. Wat gebeurt er?`, ['Alles gaat twee keer zo snel, het doorschot blijft gelijk', 'Het doorschot verdubbelt', 'De eindwaarde verdubbelt', 'Het systeem wordt instabiel'], 0, r`De tijdas schaalt met $\frac{1}{\omega_n}$; de vorm blijft hetzelfde.`),
      stf('Doorschot kan ook veroorzaakt worden door de regelaar met terugkoppeling.', true, 'Een gesloten lus met een sterke regelaar kan gaan doorschieten, ook als het proces zelf dat niet doet.'),
      smc('Welke formule geeft het doorschot uit een meting?', [r`$\frac{M-y_{\infty}}{y_{\infty}}\cdot100\,\text{%}$`, r`$\frac{y_{\infty}}{M}\cdot100\,\text{%}$`, r`$(M-y_{\infty})\cdot t_s$`, r`$\frac{M}{y_{\infty}}\cdot100\,\text{%}$`], 0, 'Het stuk boven de eindwaarde, gedeeld door de eindwaarde.'),
      sfl('Hoe schat je de 5 %-insteltijd van een ondergedempt systeem?', r`$t_s\approx\frac{3}{\zeta\omega_n}$`, r`De omhullende $e^{-\zeta\omega_nt}$ is dan tot ongeveer 5 % gedaald.`),
      smc('Je wilt minder doorschot. Wat moet je doen?', [r`$\zeta$ vergroten`, r`$\zeta$ verkleinen`, r`$\omega_n$ vergroten`, r`$K$ verkleinen`], 0, 'Meer demping geeft minder doorschot.')
    ]),
    generators: [
      gen('Dmeas', 'Doorschot uit meetwaarden', 3, function (R) {
        var fin = R.int(2, 40) * 5, D = R.int(4, 60), Mx = Number((fin * (1 + D / 100)).toFixed(2));
        return num(r`Een staprespons heeft eindwaarde $${fin}$ en piekwaarde $${n(Mx, 5)}$. Bereken het doorschot in %.`, D,
          r`$D=\frac{${n(Mx, 5)}-${fin}}{${fin}}\cdot100=${D}$ %.`, { unit: '%' });
      }),
      gen('Mp', 'Doorschot uit ζ', 3, function (R) {
        var z = R.int(2, 17) / 20, v = C.so(z, 1).Mp * 100;
        return num(r`Bereken het doorschot (%) bij $\zeta=${n(z)}$.`, v,
          r`$D=e^{-\pi\cdot${n(z)}/\sqrt{1-${n(z)}^2}}\cdot100=${n(v)}$ %.`, { unit: '%', tol: { rel: 0.02, abs: 0.05 } });
      }),
      gen('tp', 'Piektijd', 3, function (R) {
        var z = R.int(1, 8) / 10, w = R.int(2, 12), s = C.so(z, w);
        return num(r`$\zeta=${n(z)}$ en $\omega_n=${w}$ rad/s. Bereken de piektijd $t_p$ (s).`, s.tp,
          r`$\omega_d=${w}\sqrt{1-${n(z)}^2}=${n(s.wd)}$ rad/s en $t_p=\frac{\pi}{\omega_d}=${n(s.tp)}$ s.`, { unit: 's' });
      }),
      gen('ts', 'Insteltijd', 3, function (R) {
        var a = R.int(1, 16), w2 = a * a / 4 + R.int(2, 60), c = Math.round(w2), v = 3 / (a / 2);
        if (c <= a * a / 4) c = Math.floor(a * a / 4) + 2;
        return num(r`$G(s)=\frac{${c}}{${poly([1, a, c])}}$. Schat de 5 %-insteltijd (s).`, v,
          r`$2\zeta\omega_n=${a}$, dus $\zeta\omega_n=${n(a / 2)}$ en $t_s\approx\frac{3}{${n(a / 2)}}=${n(v)}$ s.`, { unit: 's' });
      }),
      gen('wd', 'Gedempte frequentie', 2, function (R) {
        var a = R.int(1, 10), c = Math.floor(a * a / 4) + R.int(2, 60), v = Math.sqrt(c - a * a / 4);
        return num(r`Met welke frequentie $\omega_d$ (rad/s) trilt de staprespons van $G(s)=\frac{1}{${poly([1, a, c])}}$?`, v,
          r`$\omega_d=\sqrt{\omega_n^2-(\zeta\omega_n)^2}=\sqrt{${c}-${n(a / 2)}^2}=${n(v)}$ rad/s.`, { unit: 'rad/s' });
      }),
      gen('zetaMp', 'ζ uit gemeten doorschot', 2, function (R) {
        var D = R.int(3, 60), L = Math.log(D / 100), v = -L / Math.sqrt(Math.PI * Math.PI + L * L);
        return num(r`Een gemeten staprespons heeft ${D} % doorschot. Welke $\zeta$ hoort daarbij (3 sign. cijfers)?`, v,
          r`$\ln(${n(D / 100)})=${n(L)}$ en $\zeta=\frac{-\ln D}{\sqrt{\pi^2+(\ln D)^2}}=${n(v)}$.`);
      }),
      gen('readD', 'Doorschot aflezen', 3, function (R) {
        var z = R.pick([0.15, 0.2, 0.3, 0.4, 0.5]), w = R.pick([1, 2, 4]), fin = R.pick([1, 2, 5, 10]);
        var v = C.so(z, w).Mp * 100;
        return num('Bepaal uit de grafiek het doorschot in % (de stippellijn is de eindwaarde).', v,
          r`Eindwaarde $${fin}$, piek ongeveer $${n(fin * (1 + v / 100))}$, dus $D\approx${n(v, 2)}$ %.`,
          { figure: P.step(so(fin, z, w), { tEnd: 14 / w, hlines: [{ y: fin }] }), unit: '%', tol: { rel: 0.1, abs: 3 } });
      }),
      gen('readtp', 'Piektijd aflezen', 2, function (R) {
        var z = R.pick([0.15, 0.2, 0.3, 0.4]), w = R.pick([0.5, 1, 2, 3, 4, 5]), s = C.so(z, w);
        var tEnd = Number((3 * s.tp).toPrecision(1));
        return num('Lees de piektijd $t_p$ (s) af uit de grafiek.', s.tp,
          r`De eerste top ligt rond $t_p\approx${n(s.tp, 2)}$ s.`,
          { figure: P.step(so(1, z, w), { tEnd: tEnd, hlines: [{ y: 1 }] }), unit: 's', tol: { rel: 0.12 } });
      }),
      gen('pickZ', 'Welke respons hoort bij ζ?', 3, function (R) {
        var zs = [0.1, 0.45, 1, 2.5], w = R.pick([1, 2, 4]), k = R.int(0, 3), K = R.pick([1, 2]);
        var opts = zs.map(function (z) { return small(so(K, z, w), { tEnd: 14 / w }); });
        return mc(R, r`Welke staprespons hoort bij $\zeta=${n(zs[k])}$?`, opts[k], opts.filter(function (_, i) { return i !== k; }),
          'Kleine ζ: veel doorschot en natrillen. ζ = 1: net geen doorschot. Grote ζ: traag zonder doorschot.', { layout: 'grid' });
      }),
      gen('chars', 'Alle karakteristieken', 3, function (R) {
        var z = R.pick([0.2, 0.25, 0.4, 0.5, 0.6]), w = R.pick([2, 4, 5, 8, 10]), s = C.so(z, w);
        return { type: 'steps', intro: r`<p>$$G(s)=\frac{${w * w}}{${poly([1, 2 * z * w, w * w])}}$$</p>`,
          parts: [
            num(r`Bereken $\zeta$.`, z, r`$\frac{${n(2 * z * w)}}{2\cdot${w}}$`),
            num('Bereken het doorschot (%).', s.Mp * 100, r`$e^{-\pi\zeta/\sqrt{1-\zeta^2}}$`, { unit: '%' }),
            num(r`Bereken $t_p$ (s).`, s.tp, r`$\pi/\omega_d$`, { unit: 's' }),
            num(r`Schat $t_s$ (5 %, s).`, s.ts5, r`$3/(\zeta\omega_n)$`, { unit: 's' })
          ],
          explain: r`$\omega_n=${w}$, $\zeta=${n(z)}$, $D=${n(s.Mp * 100)}$ %, $\omega_d=${n(s.wd)}$, $t_p=${n(s.tp)}$ s, $t_s\approx${n(s.ts5)}$ s.` };
      }),
      gen('staticerr', 'Statische fout', 2, function (R) {
        var sp = R.int(4, 20) * 5, err = R.int(1, 15), fin = sp - err, askD = R.bool(0.4), Mx = Number((fin * (1 + R.int(5, 40) / 100)).toFixed(2));
        return num(askD
          ? r`Instelwaarde $${sp}$, eindwaarde $${fin}$, piek $${n(Mx, 5)}$. Hoe groot is het doorschot (%) ten opzichte van de <i>eindwaarde</i>?`
          : r`De instelwaarde springt van $0$ naar $${sp}$; de uitgang komt uiteindelijk op $${fin}$ (piek $${n(Mx, 5)}$). Hoe groot is de statische fout?`, askD ? (Mx - fin) / fin * 100 : err,
          askD ? r`$D=\frac{${n(Mx, 5)}-${fin}}{${fin}}\cdot100=${n((Mx - fin) / fin * 100)}$ %. Niet ten opzichte van de instelwaarde.` : r`$e=${sp}-${fin}=${err}$.`);
      })
    ]
  };

  /* =============== l5: special behaviour =============== */
  var KINDS = {
    eerste: { name: 'eerste-orde (traagheid)', G: function (a) { return first(1, a); }, why: 'Start direct, vlakt exponentieel af, geen doorschot.' },
    dood: { name: 'eerste orde met dode tijd', G: function (a) { return first(1, a, 2 * a); }, why: 'Een tijdlang gebeurt er niets, daarna een gewone eerste-orde respons.' },
    integ: { name: 'integrerend gedrag', G: function (a) { return C.tf([0.5], [a, 1, 0]); }, why: 'Bij een constante ingang blijft de uitgang stijgen.' },
    invers: { name: 'omgekeerde (inverse) respons', G: function (a) { return C.tf([-a, 1], [a * a, 2 * a, 1]); }, why: 'De uitgang gaat eerst de verkeerde kant op.' },
    onder: { name: 'ondergedempt (doorschot)', G: function (a) { return so(1, 0.2, 2 / a); }, why: 'De uitgang schiet door en trilt uit.' },
    instabiel: { name: 'instabiel', G: function (a) { return C.tf([0.2], [a, -1]); }, why: 'Begrensde ingang, maar de uitgang groeit steeds sneller.' }
  };
  var KEYS = Object.keys(KINDS);
  function kindPlot(key, a, o) { return P.step(KINDS[key].G(a), Object.assign({ tEnd: 10 * a }, o || {})); }
  var l5 = {
    id: 'u06.l5', title: 'Dode tijd, integrator en instabiliteit', minutes: 14, exam: 2, size: 10,
    theory: [
      { title: 'Dode tijd', html: r`<p><b>Dode tijd</b> (dead time) $L$: na een verandering van de ingang gebeurt er eerst niets, bijvoorbeeld door transport in een leiding of op een lopende band.</p>$$G(s)=e^{-sL}\frac{K}{\tau s+1}$$` + kindPlot('dood', 1) + r`<p>Een <i>variabele</i> dode tijd (afhankelijk van de snelheid) maakt regelen extra lastig.</p>` },
      { title: 'Integrerend gedrag', html: r`<p>"Zolang ik doorrijd, neemt de afgelegde weg toe." Bij een constante ingang blijft de uitgang stijgen: $G(s)$ heeft een factor $\frac{1}{s}$. Voorbeelden: tank zonder afvoer, positie van een motoras.</p>` + kindPlot('integ', 1) },
      { title: 'Omgekeerde respons en doorschot', html: r`<p><b>Omgekeerde stapresponsie</b>: eerst de verkeerde kant op. Takken op een vuur dempen het eerst, daarna brandt het harder. Hetzelfde met koud water in een verdamper of stoomketel. In $G(s)$ zit dan een nulpunt rechts.</p>` + kindPlot('invers', 1) },
      { title: 'Stabiliteit en doelen van regelen', html: r`<p><b>Instabiel</b>: een begrensde ingang geeft een onbegrensde uitgang. Stabiel: elke begrensde ingang geeft een begrensde uitgang (alle polen links).</p>` + kindPlot('instabiel', 1) + r`<p>Twee doelen van regelen:</p><ul><li><b>Storingen</b> onderdrukken (bekijk je per frequentie in een Bodediagram).</li><li>Een goede <b>staprespons</b> op de instelwaarde (volgsysteem).</li></ul><p>Snelheid en stabiliteit werken elkaar vaak tegen. Een krachtige uitgang van de regelaar regelt beter, maar geeft meer slijtage en energieverbruik. Terugkoppeling maakt het systeem robuuster tegen variaties in het proces.</p>` }
    ],
    questions: ids('u06.l5', [
      smc(r`Welke overdracht hoort bij een dode tijd van 3 s?`, [r`$e^{-3s}$`, r`$\frac{1}{3s+1}$`, r`$\frac{1}{s+3}$`, r`$\frac{3}{s}$`], 0, r`Zuivere verschuiving in de tijd: $e^{-sL}$.`),
      smc('Welk proces heeft integrerend gedrag?', ['Het niveau in een tank zonder afvoer met een pomp erop', 'Een thermometer in heet water', 'Een RC-laagdoorlaatfilter', 'Een massa-veer-demper'], 0, 'Zolang de pomp draait blijft het niveau stijgen.'),
      smc('Waar zie je een omgekeerde stapresponsie?', ['Natte takken op een vuur gooien', 'Een condensator opladen', 'Een lege tank vullen', 'Een motor inschakelen'], 0, 'Eerst dooft het vuur wat, daarna wordt het juist heter.'),
      stf('Een systeem is stabiel als elke begrensde ingang een begrensde uitgang geeft.', true, 'Dat is de definitie (BIBO-stabiliteit).'),
      stf('Snelheid en stabiliteit van een regeling gaan altijd vanzelf samen.', false, 'Vaak is het een afweging: harder regelen is sneller, maar komt dichter bij instabiliteit.'),
      { type: 'multi', prompt: 'Wat zijn gevolgen van een sterke (grote) regelaaruitgang?', options: ['Beter en sneller regelen', 'Meer slijtage', 'Meer energieverbruik', 'De dode tijd verdwijnt'], answer: [0, 1, 2], explain: 'Dode tijd is een eigenschap van het proces; die krijg je niet weg met meer vermogen.' },
      stf('Terugkoppeling maakt een systeem minder gevoelig voor variaties in de procesparameters.', true, 'Dat heet robuustheid: de lus corrigeert afwijkingen.')
    ]),
    generators: [
      gen('namePlot', 'Herken het gedrag', 3, function (R) {
        var key = R.pick(KEYS), a = R.pick([0.5, 1, 2, 3]);
        return mc(R, 'Dit is een staprespons. Welk gedrag zie je?', KINDS[key].name, R.shuffle(KEYS.filter(function (k) { return k !== key; })).map(function (k) { return KINDS[k].name; }),
          KINDS[key].why, { figure: kindPlot(key, a) });
      }),
      gen('pickPlot', 'Kies de juiste grafiek', 2, function (R) {
        var keys = R.sample(KEYS, 4), key = keys[0], a = R.pick([0.5, 1, 2]);
        var opts = keys.map(function (k) { return kindPlot(k, a, { w: 240, h: 160 }); });
        return mc(R, 'Welke staprespons toont <b>' + KINDS[key].name + '</b>?', opts[0], opts.slice(1), KINDS[key].why, { layout: 'grid' });
      }),
      gen('fromG', 'Gedrag uit G(s)', 3, function (R) {
        var key = R.pick(KEYS), a = R.int(2, 9), K = R.int(2, 9);
        var G = {
          eerste: frac(n(K), a + 's+1'), dood: 'e^{−' + R.int(2, 6) + 's}' + frac(n(K), a + 's+1'), integ: frac(n(K), 's(' + a + 's+1)'),
          invers: frac('1−' + a + 's', '(s+1)(' + a + 's+1)'), onder: frac(n(a * a), poly([1, a / 2, a * a])), instabiel: frac(n(K), a + 's−1')
        }[key];
        return mc(R, r`Welk gedrag hoort bij $G(s)=${G}$?`, KINDS[key].name, R.shuffle(KEYS.filter(function (k) { return k !== key; })).map(function (k) { return KINDS[k].name; }),
          { eerste: 'Eén pool links.', dood: r`De factor $e^{-sL}$ is een dode tijd.`, integ: r`De losse factor $\frac{1}{s}$ integreert.`, invers: 'Het nulpunt ligt rechts (positief).', onder: r`$\zeta=\frac{1}{4}$: complexe polen.`, instabiel: 'Er is een pool rechts (positief).' }[key]);
      }),
      gen('readL', 'Dode tijd en τ aflezen', 3, function (R) {
        var L = R.int(1, 4), tau = R.pick([1, 2, 3]), askL = R.bool(0.6), K = R.int(2, 6);
        var tEnd = L + 6 * tau;
        return num(askL ? 'Lees de dode tijd $L$ (s) af uit deze staprespons.' : 'Lees de tijdconstante $\\tau$ (s) af uit deze staprespons met dode tijd.', askL ? L : tau,
          askL ? r`De uitgang begint pas te bewegen op $t=${L}$ s.` : r`Na de dode tijd van ${L} s wordt 63 % van $${K}$ bereikt na nog $${tau}$ s.`,
          { figure: P.step(first(K, tau, L), { tEnd: tEnd, hlines: [{ y: K }] }), unit: 's', tol: { rel: 0.12, abs: 0.25 } });
      }),
      gen('deadval', 'Waarde met dode tijd', 3, function (R) {
        var K = R.int(2, 9), tau = R.pick([2, 4, 5, 10]), L = R.int(1, 6), t = L + R.int(1, 10), A = R.int(1, 4);
        var v = K * A * (1 - Math.exp(-(t - L) / tau));
        return num(r`$G(s)=e^{-${L === 1 ? '' : L}s}\frac{${K}}{${tau}s+1}$ krijgt op $t=0$ een stap van grootte $${A}$. Bereken $y(${t})$ (3 sign. cijfers).`, v,
          r`Voor $t\gt${L}$: $y=${K * A}(1-e^{-(t-${L})/${tau}})$, dus $y(${t})=${n(v)}$.`, { tol: { rel: 0.015 } });
      }),
      gen('transport', 'Dode tijd door transport', 2, function (R) {
        var len = R.int(2, 40), v = R.pick([0.2, 0.25, 0.4, 0.5, 0.8, 2]), L = len / v;
        return num(r`Een sensor zit $${len}$ m stroomafwaarts van de mengklep. De vloeistof stroomt met $${n(v)}$ m/s. Hoe groot is de dode tijd (s)?`, L,
          r`$L=\frac{\text{afstand}}{\text{snelheid}}=\frac{${len}}{${n(v)}}=${n(L)}$ s.`, { unit: 's' });
      }),
      gen('integlevel', 'Integrerend niveau', 2, function (R) {
        var A = R.int(2, 10) / 2, q = R.int(2, 30), h0 = R.int(0, 5) / 10, t = R.int(2, 20) * 10;
        var v = h0 + q / 1000 * t / A;
        return num(r`Een tank met bodemoppervlak $${n(A)}$ m² (geen afvoer) staat op $${n(h0)}$ m. Er stroomt $${q}$ liter/s in. Wat is het niveau na $${t}$ s (m)?`, v,
          r`$h=h_0+\frac{q\,t}{A}=${n(h0)}+\frac{${n(q / 1000)}\cdot${t}}{${n(A)}}=${n(v)}$ m.`, { unit: 'm', tol: { rel: 0.015 } });
      }),
      gen('bibo', 'Stabiel of niet?', 2, function (R) {
        var a = R.int(1, 9), b = R.int(1, 9), ok = R.bool(), K = R.int(1, 9);
        var cases = ok
          ? [[poly([1, a + b, a * b]), 'Beide polen zijn negatief.'], [poly([1, 2 * a, a * a + b * b]), 'Complexe polen met negatief reëel deel.']]
          : [[poly([1, a - b - 10, -a * (b + 10)]), 'Er is een positieve pool.'], [poly([1, -2 * a, a * a + b * b]), 'Complexe polen met positief reëel deel.'], [poly([1, a, 0]), 'Pool in 0: bij een stap groeit de uitgang onbegrensd.']];
        var c = R.pick(cases);
        return { type: 'tf', statement: r`$G(s)=\frac{${K}}{${c[0]}}$ geeft bij elke begrensde ingang een begrensde uitgang.`, answer: ok, explain: c[1] };
      })
    ]
  };

  /* =============== l6: resonance =============== */
  function magCurve(z, wn, K, wmax) {
    var xs = [], ys = [];
    for (var i = 0; i <= 200; i++) {
      var w = wmax * i / 200, x = w / wn;
      xs.push(w); ys.push(K / Math.hypot(1 - x * x, 2 * z * x));
    }
    return { x: xs, y: ys };
  }
  var demoR = P.line({
    series: [0.15, 0.3, 0.7].map(function (z) { return Object.assign(magCurve(z, 1, 1, 2.5), { label: '\\zeta=' + n(z) }); }),
    xlabel: '\\omega / \\omega_n', ylabel: '|G|', h: 220
  });
  var l6 = {
    id: 'u06.l6', title: 'Resonantie', minutes: 14, exam: 3, size: 10,
    theory: [
      { title: 'Opslingeren', html: r`<p>Zet je op een ondergedempt systeem een sinus, dan komt er (na inschakelen) een sinus met dezelfde frequentie uit. De amplitude hangt van de frequentie af. Rond een bepaalde frequentie is de uitgang het grootst: <b>resonantie</b>.</p>` + demoR },
      { title: 'Resonantiefrequentie', html: r`$$\omega_r=\omega_n\sqrt{1-2\zeta^2}$$<p>Alleen als $\zeta\lt\frac{1}{\sqrt{2}}\approx 0{,}707$; bij meer demping is er geen piek.</p><p>In hertz: $f_r=\frac{\omega_r}{2\pi}$.</p><p>Hoogte van de piek:</p>$$M_r=\frac{K}{2\zeta\sqrt{1-\zeta^2}}$$` },
      { title: 'Drie frequenties uit elkaar houden', html: r`<table><tr><th>naam</th><th>formule</th><th>waarbij</th></tr><tr><td>eigen</td><td>$\omega_n$</td><td>zonder demping</td></tr><tr><td>gedempt</td><td>$\omega_n\sqrt{1-\zeta^2}$</td><td>natrillen na een stap</td></tr><tr><td>resonantie</td><td>$\omega_n\sqrt{1-2\zeta^2}$</td><td>grootste versterking bij sinus</td></tr></table>$$\omega_r\lt\omega_d\lt\omega_n$$<p>Bij een sinusingang met amplitude $A$ is de uitgangsamplitude $A\cdot\abs{G(j\omega)}$.</p>` }
    ],
    questions: ids('u06.l6', [
      smc('Welke formule geeft de resonantiefrequentie?', [r`$\omega_n\sqrt{1-2\zeta^2}$`, r`$\omega_n\sqrt{1-\zeta^2}$`, r`$\omega_n\sqrt{1+2\zeta^2}$`, r`$\zeta\omega_n$`], 0, r`Met de factor 2. Zonder die 2 is het de gedempte frequentie $\omega_d$.`),
      stf(r`Een systeem met $\zeta=0{,}9$ heeft een resonantiepiek.`, false, r`Alleen bij $\zeta\lt0{,}707$.`),
      { type: 'order', prompt: 'Zet van laag naar hoog (voor een licht gedempt systeem).', items: [r`$\omega_r$`, r`$\omega_d$`, r`$\omega_n$`], explain: r`$\sqrt{1-2\zeta^2}\lt\sqrt{1-\zeta^2}\lt1$.` },
      stf('Hoe kleiner de demping, hoe hoger de resonantiepiek.', true, r`$M_r=\frac{K}{2\zeta\sqrt{1-\zeta^2}}$ wordt groot bij kleine $\zeta$.`),
      smc('Hoe reken je van rad/s naar hertz?', [r`delen door $2\pi$`, r`vermenigvuldigen met $2\pi$`, r`delen door $\pi$`, 'delen door 60'], 0, r`$f=\frac{\omega}{2\pi}$.`),
      sfl('Wanneer heeft een tweede-orde systeem resonantie?', r`Als $\zeta\lt\frac{1}{\sqrt{2}}$.`, r`Dan is $1-2\zeta^2$ positief.`)
    ]),
    generators: [
      gen('wr', 'Resonantiefrequentie in rad/s', 3, function (R) {
        var z = R.int(2, 13) / 20, w = R.int(3, 60), v = w * Math.sqrt(1 - 2 * z * z);
        return num(r`$\omega_n=${w}$ rad/s en $\zeta=${n(z)}$. Bereken $\omega_r$ (rad/s).`, v,
          r`$\omega_r=${w}\sqrt{1-2\cdot${n(z)}^2}=${n(v)}$ rad/s.`, { unit: 'rad/s' });
      }),
      gen('frHz', 'Resonantiefrequentie in Hz', 3, function (R) {
        var w2 = R.pick([100, 250, 400, 500, 900, 1500, 2000, 2500, 4000, 5000, 8000, 10000]), z = R.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.45, 0.6]);
        var a = Number((2 * z * Math.sqrt(w2)).toPrecision(3)), zz = a / (2 * Math.sqrt(w2));
        var wr = Math.sqrt(w2 * (1 - 2 * zz * zz)), v = wr / (2 * Math.PI);
        return num(r`$G(s)=\frac{1}{s^2+${n(a)}s+${w2}}$. Bereken de resonantiefrequentie in <b>Hz</b>.`, v,
          r`$\omega_n=\sqrt{${w2}}=${n(Math.sqrt(w2))}$, $\zeta=\frac{${n(a)}}{2\omega_n}=${n(zz)}$, $\omega_r=\omega_n\sqrt{1-2\zeta^2}=${n(wr)}$ rad/s, dus $f_r=\frac{\omega_r}{2\pi}=${n(v)}$ Hz.`, { unit: 'Hz' });
      }),
      gen('exists', 'Is er resonantie?', 2, function (R) {
        var w = R.int(2, 10), z = R.pick([0.1, 0.3, 0.5, 0.6, 0.8, 0.9, 1, 1.5, 2]), yes = z < 0.707;
        return mc(R, r`Heeft $G(s)=\frac{${w * w}}{${poly([1, 2 * z * w, w * w])}}$ een resonantiepiek?`, yes ? 'Ja' : 'Nee', [yes ? 'Nee' : 'Ja'],
          r`$\zeta=${n(z)}$, ${yes ? 'kleiner' : 'groter'} dan 0,707.`);
      }),
      gen('exam', 'Van ζ tot Hz in stappen', 3, function (R) {
        var w2 = R.pick([200, 400, 600, 800, 1600, 2000, 3000, 5000]), z = R.pick([0.2, 0.3, 0.4, 0.5, 0.6]);
        var a = 2 * z * Math.sqrt(w2), wr = Math.sqrt(w2 * (1 - 2 * z * z));
        return { type: 'steps', intro: r`<p>$$H(s)=\frac{1}{s^2+as+${w2}}$$ Gewenst: $\zeta=${n(z)}$.</p>`,
          parts: [
            num('Welke waarde van $a$ is nodig?', a, r`$a=2\zeta\sqrt{${w2}}$`),
            num('Bereken de resonantiefrequentie in rad/s.', wr, r`$\omega_n\sqrt{1-2\zeta^2}$`, { unit: 'rad/s' }),
            num('En in Hz?', wr / (2 * Math.PI), r`delen door $2\pi$`, { unit: 'Hz' })
          ],
          explain: r`$a=2\cdot${n(z)}\cdot\sqrt{${w2}}=${n(a)}$, $\omega_r=\sqrt{${w2}}\sqrt{1-2\cdot${n(z)}^2}=${n(wr)}$ rad/s $=${n(wr / (2 * Math.PI))}$ Hz.` };
      }),
      gen('peak', 'Hoogte van de piek', 2, function (R) {
        var z = R.int(1, 13) / 20, K = R.int(1, 10), v = K / (2 * z * Math.sqrt(1 - z * z));
        return num(r`$K=${K}$ en $\zeta=${n(z)}$. Hoe groot is de maximale versterking $M_r$?`, v,
          r`$M_r=\frac{${K}}{2\cdot${n(z)}\sqrt{1-${n(z)}^2}}=${n(v)}$.`);
      }),
      gen('amp', 'Amplitude bij een sinus', 2, function (R) {
        var wn = R.pick([2, 4, 5, 10]), z = R.pick([0.1, 0.2, 0.5, 1]), w = wn * R.pick([0.2, 0.5, 1, 2, 3]), A = R.int(1, 5);
        var x = w / wn, g = 1 / Math.hypot(1 - x * x, 2 * z * x), v = A * g;
        return num(r`$G(s)=\frac{${wn * wn}}{${poly([1, 2 * z * wn, wn * wn])}}$ krijgt $u=${cf(A)}\sin ${w === 1 ? '' : n(w)}t$. Hoe groot is de amplitude van de blijvende uitgang?`, v,
          r`$\abs{G(j\omega)}=\frac{${wn * wn}}{\sqrt{(${wn * wn}-${n(w * w)})^2+(${n(2 * z * wn)}\cdot${n(w)})^2}}=${n(g)}$, maal $${A}$ geeft $${n(v)}$.`);
      }),
      gen('zFromWr', 'ζ uit de resonantie', 1, function (R) {
        var wn = R.int(5, 40), wr = Math.round(wn * R.pick([0.5, 0.6, 0.7, 0.8, 0.9, 0.95]) * 10) / 10;
        var v = Math.sqrt((1 - Math.pow(wr / wn, 2)) / 2);
        return num(r`Gemeten: $\omega_n=${wn}$ rad/s en de piek zit op $\omega_r=${n(wr)}$ rad/s. Bereken $\zeta$.`, v,
          r`$\zeta=\sqrt{\frac{1-(\omega_r/\omega_n)^2}{2}}=\sqrt{\frac{1-${n(wr / wn)}^2}{2}}=${n(v)}$.`);
      }),
      gen('pickCurve', 'Welke curve hoort bij ζ?', 2, function (R) {
        var zs = [0.1, 0.3, 0.6, 1.2], wn = R.pick([1, 2, 5]), k = R.int(0, 3);
        var opts = zs.map(function (z) { return P.line({ series: [magCurve(z, wn, 1, 2.5 * wn)], ymin: 0, ymax: 5.5, w: 240, h: 160, xlabel: '\\omega', ylabel: '|G|' }); });
        return mc(R, r`Welke amplitudekarakteristiek hoort bij $\zeta=${n(zs[k])}$ ($\omega_n=${wn}$)?`, opts[k], opts.filter(function (_, i) { return i !== k; }),
          'Kleinere ζ geeft een hogere, scherpere piek; bij ζ ≥ 0,707 is er geen piek.', { layout: 'grid' });
      })
    ]
  };

  DS.registerUnit({
    id: 'u06', order: 6, title: 'Systeemrespons: 1e en 2e orde', subtitle: 'Hoe reageert een systeem?',
    color: '#2B70C9', icon: '📈', track: 'exam', examWeight: 3, independent: false,
    lessons: [l1, l2, l3, l4, l5, l6]
  });
})();
