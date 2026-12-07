/* u07 — Fysische systemen modelleren */
(function () {
  'use strict';
  var M = DS.M, F = DS.F, C = DS.C, P = DS.P;
  var r = String.raw;
  var n = F.num;

  /* ---------- helpers ---------- */
  function ids(lesson, list) { list.forEach(function (q, i) { q.id = lesson + '.q' + (i + 1); }); return list; }
  function sMc(prompt, options, answer, explain, extra) { return add({ type: 'mc', prompt: prompt, options: options, answer: answer, explain: explain }, extra); }
  function sTf(statement, answer, explain, extra) { return add({ type: 'tf', statement: statement, answer: answer, explain: explain }, extra); }
  function sMatch(prompt, pairs, explain) { return { type: 'match', prompt: prompt, pairs: pairs, explain: explain }; }
  function sNum(prompt, answer, unit, explain, extra) { return add({ type: 'num', prompt: prompt, answer: answer, unit: unit, explain: explain }, extra); }
  function add(q, extra) { Object.keys(extra || {}).forEach(function (k) { q[k] = extra[k]; }); return q; }
  function mc(R, prompt, right, wrong, explain, extra) {
    var opts = [right];
    wrong.forEach(function (w) { if (opts.length < 4 && opts.indexOf(w) < 0) opts.push(w); });
    var o = R.shuffle(opts);
    return add({ type: 'mc', prompt: prompt, options: o, answer: o.indexOf(right), explain: explain }, extra);
  }
  function num(prompt, answer, unit, explain, extra) { return add({ type: 'num', prompt: prompt, answer: answer, unit: unit, explain: explain }, extra); }
  function m(x) { return '$' + x + '$'; }
  function co(c) { return c === 1 ? '' : n(c); }
  function tfm(a, b) { return m(M.tfStr(a, b)); }

  /* step response of two time constants T and aT: normalised time where y = f */
  function y2(x, a) { return 1 - (Math.exp(-x) - a * Math.exp(-x / a)) / (1 - a); }
  function solve2(a, f) {
    var lo = 0, hi = 20;
    for (var i = 0; i < 50; i++) { var mid = (lo + hi) / 2; if (y2(mid, a) < f) lo = mid; else hi = mid; }
    return (lo + hi) / 2;
  }
  function series(fn, tEnd) {
    var x = [], y = [];
    for (var i = 0; i <= 200; i++) { var t = tEnd * i / 200; x.push(t); y.push(fn(t)); }
    return { x: x, y: y };
  }

  /* =====================================================================
     Les 1: massa-veer-demper
     ===================================================================== */
  var l1 = {
    id: 'u07.l1', title: 'Massa-veer-demper', minutes: 20, exam: 3,
    theory: [
      { title: 'Drie mechanische bouwstenen', html: r`<p>Een mechanisch model (mechanical system) bestaat meestal uit drie elementen:</p>
<table><tr><th>Element</th><th>Kracht</th><th>Eenheid constante</th></tr>
<tr><td>Massa (mass)</td><td>$F=m\ddot{y}$</td><td>kg</td></tr>
<tr><td>Veer (spring)</td><td>$F=k y$</td><td>N/m</td></tr>
<tr><td>Demper (damper)</td><td>$F=b\dot{y}$</td><td>N·s/m</td></tr></table>
<p>Teken een <b>vrijlichaamsschema</b> (free body diagram): alle krachten op de massa, en pas de tweede wet van Newton toe: $m\ddot{y}=\sum F$. Veer en demper werken de beweging tegen.</p>
<p>Let op: de dempingsconstante $b$ is iets anders dan de relatieve demping $\zeta$. Echte demping is vaak een benadering: luchtweerstand groeit bijvoorbeeld met $v^2$ en is dus niet lineair.</p>` },
      { title: 'Kracht op de massa', html: P.fig('msd', {}) + r`<p>Duwt een externe kracht tegen de massa (force excitation), dan:</p>
$$m\ddot{y}+b\dot{y}+ky=F(t)$$
<p>Met beginwaarden nul wordt dit in het s-domein $(ms^2+bs+k)Y(s)=F(s)$, dus</p>
$$G(s)=\frac{Y(s)}{F(s)}=\frac{1}{ms^2+bs+k}$$
<p>Bij een constante kracht $F_0$ is de eindstand $y_{\infty}=F_0/k$ (dan bewegen massa en demper niet meer).</p>` },
      { title: 'Het steunpunt beweegt', html: P.fig('msd-base', {}) + r`<p>Hier is de ingang de <b>positie</b> $x(t)$ van punt B (base excitation). De veer wordt $x-y$ ingedrukt:</p>
$$m\ddot{y}=-b\dot{y}+k(x-y)$$
$$\frac{Y(s)}{X(s)}=\frac{k}{ms^2+bs+k}=\frac{k/m}{s^2+(b/m)s+k/m}$$
<p>De statische versterking is 1: schuif je B één meter op, dan komt de massa uiteindelijk ook één meter verder.</p>` },
      { title: 'Eigenfrequentie en demping', html: r`<p>Vergelijk de noemer met de standaardvorm $s^2+2\zeta\omega_n s+\omega_n^2$:</p>
$$\omega_n=\sqrt{\frac{k}{m}},\qquad \zeta=\frac{b}{2\sqrt{mk}}$$
<ul><li>$\zeta \lt 1$: ondergedempt, de massa trilt na. Hoe kleiner $b$, hoe langer.</li>
<li>$\zeta=1$: kritisch gedempt, $b=2\sqrt{mk}$.</li>
<li>$\zeta \gt 1$: overgedempt, geen trillingen.</li></ul>` },
      { title: 'Impulsrespons uitrekenen', html: r`<p>Een heel snelle tik aan punt B modelleer je als $x(t)=\delta(t)$, dus $X(s)=1$. Bij complexe polen splits je het kwadraat af:</p>
$$Y(s)=\frac{k/m}{(s+\sigma)^2+\omega_d^2}$$
$$y(t)=\frac{k/m}{\omega_d}e^{-\sigma t}\sin(\omega_d t)$$
<p>Voorbeeld: $Y(s)=\frac{10}{s^2+2s+10}=\frac{10}{(s+1)^2+3^2}$, dus $y(t)=\frac{10}{3}e^{-t}\sin(3t)$.</p>` },
      { title: 'Meer veren of massa’s', html: r`<p>Zit de massa met veer $k_1$ aan de bewegende ingang $x$ en met veer $k_2$ aan een vaste wand, dan:</p>
$$m\ddot{y}=k_1(x-y)-k_2 y-b\dot{y}$$
$$\frac{Y}{X}=\frac{k_1}{ms^2+bs+k_1+k_2}$$
<p>Veren parallel tel je op ($k_1+k_2$); in serie geldt $\frac{1}{k}=\frac{1}{k_1}+\frac{1}{k_2}$. Bij twee massa’s schrijf je voor elke massa een aparte krachtenvergelijking; de orde wordt dan meestal 4.</p>` }
    ],
    questions: ids('u07.l1', [
      sMc('Welke differentiaalvergelijking hoort bij deze opstelling?', [
        r`$m\ddot{y}+b\dot{y}+ky=F(t)$`, r`$m\ddot{y}+k\dot{y}+by=F(t)$`, r`$m\dot{y}+by+k\int y\,dt=\ddot{F}$`, r`$m\ddot{y}-b\dot{y}-ky=F(t)$`
      ], 0, r`Newton: $m\ddot{y}=F-b\dot{y}-ky$. De demper werkt op de snelheid, de veer op de verplaatsing.`, { figure: P.fig('msd', {}) }),
      { type: 'tiles', prompt: r`Bouw de overdracht $\frac{Y(s)}{X(s)}$ van dit systeem (teller, deelstreep, noemer).`, figure: P.fig('msd-base', {}),
        answer: ['$k$', '/', '$ms^2+bs+k$'], distractors: ['$1$', '$bs+k$', '$ms^2+k$', '$ms^2+bs$'],
        explain: r`$m\ddot{y}=-b\dot{y}+k(x-y)$ geeft $(ms^2+bs+k)Y=kX$.` },
      sMatch('Koppel elk element aan zijn krachtwet.', [['Massa', r`$F=m\ddot{y}$`], ['Veer', r`$F=ky$`], ['Demper', r`$F=b\dot{y}$`]], 'Massa reageert op versnelling, veer op verplaatsing, demper op snelheid.'),
      sTf(r`De dempingsconstante $b$ en de relatieve demping $\zeta$ zijn hetzelfde getal.`, false, r`$b$ is een fysische constante in N·s/m; $\zeta=\frac{b}{2\sqrt{mk}}$ is dimensieloos.`),
      sMc('Wat is de eenheid van de dempingsconstante $b$?', ['N·s/m', 'N/m', 'kg·m', 'N·m/s²'], 0, r`$F=b\dot{y}$, dus $b$ = N / (m/s) = N·s/m.`),
      sTf(r`Bij een erg kleine $b$ blijft het systeem na een verstoring lang natrillen.`, true, r`Een kleine $b$ geeft een kleine $\zeta$: de trilling dempt langzaam uit.`),
      sMc(r`Wat is de statische versterking $G(0)$ van $\frac{Y}{X}=\frac{k}{ms^2+bs+k}$?`, ['$1$', '$k$', r`$\frac{1}{k}$`, r`$\frac{k}{m}$`], 0, r`Vul $s=0$ in: $k/k=1$.`),
      sMc(r`Een luchtweerstand $F_w=c\,v^2$ vervangt de demper. Wat verandert er?`, ['De DV wordt niet-lineair', 'De DV wordt eerste orde', 'Er verandert niets', 'De massa valt uit de vergelijking'], 0, r`Door het kwadraat van de snelheid is superpositie niet meer geldig; je moet lineariseren of numeriek oplossen.`)
    ]),
    generators: [
      { id: 'u07.g.msdsteps', title: 'Examenopgave: steunpunt-excitatie', weight: 3, gen: function (R) {
        var mm, sg, wd, t1, A, y1, i;
        for (i = 0; i < 20; i++) {
          mm = R.int(1, 5); sg = R.int(1, 3); wd = R.int(1, 4); t1 = R.pick([0.25, 0.5, 1]);
          if (Math.abs(Math.sin(wd * t1)) > 0.2) break;
        }
        var b = 2 * sg * mm, k = mm * (sg * sg + wd * wd), W = sg * sg + wd * wd;
        A = W / wd;
        y1 = A * Math.exp(-sg * t1) * Math.sin(wd * t1);
        var sol = m(co(A) + r`e^{−${co(sg)}t}\sin(${co(wd)}t)`);
        return {
          type: 'steps',
          intro: P.fig('msd-base', {}) + r`<p>Gegeven: $m=${n(mm)}$ kg, $b=${n(b)}$ N·s/m, $k=${n(k)}$ N/m. Alle beginwaarden zijn nul.</p>`,
          parts: [
            mc(R, r`<b>a)</b> Wat is de overdracht $\frac{Y(s)}{X(s)}$?`, tfm([k], [mm, b, k]),
              [tfm([1], [mm, b, k]), tfm([b, k], [mm, b, k]), tfm([k], [mm, k, b]), tfm([k], [mm, b, 0])],
              r`$(ms^2+bs+k)Y=kX$.`),
            num(r`<b>b)</b> Bereken de eigenfrequentie $\omega_n$.`, Math.sqrt(W), 'rad/s', r`$\omega_n=\sqrt{k/m}$.`),
            mc(R, r`<b>c)</b> Punt B krijgt een korte tik: $x(t)=\delta(t)$. Wat is $y(t)$?`, sol,
              [m(co(A) + r`e^{−${co(sg)}t}\cos(${co(wd)}t)`), m(r`\frac{1}{${n(wd)}}e^{−${co(sg)}t}\sin(${co(wd)}t)`),
                m(co(A) + r`e^{−${co(2 * sg)}t}\sin(${co(wd)}t)`), m(co(A) + r`e^{${co(sg)}t}\sin(${co(wd)}t)`)],
              r`Kwadraat afsplitsen en terugtransformeren.`),
            num(r`<b>d)</b> Bereken $y$ op $t=${n(t1)}$ s (radialen!).`, y1, 'm', r`Vul $t$ in de gevonden $y(t)$ in.`, { tol: { rel: 0.02, abs: 0.002 } })
          ],
          explain: r`$\frac{Y}{X}=${M.tfStr([k], [mm, b, k])}$. Delen door $m$: $Y(s)=\frac{${n(W)}}{s^2+${n(2 * sg)}s+${n(W)}}=\frac{${n(W)}}{(s+${n(sg)})^2+${n(wd)}^2}$. Dus $y(t)=${co(A)}e^{−${co(sg)}t}\sin(${co(wd)}t)$, met $\omega_n=\sqrt{${n(W)}}=${n(Math.sqrt(W))}$ rad/s en $y(${n(t1)})=${n(y1)}$ m.`
        };
      } },
      { id: 'u07.g.msdtf', title: 'Overdracht opstellen', weight: 3, gen: function (R) {
        var mm = R.pick([1, 2, 3, 4, 5, 8]), b = R.int(2, 12), k = R.pick([10, 15, 20, 30, 40, 50, 60]);
        var base = R.bool();
        var right = base ? tfm([k], [mm, b, k]) : tfm([1], [mm, b, k]);
        return mc(R, r`$m=${n(mm)}$ kg, $b=${n(b)}$ N·s/m, $k=${n(k)}$ N/m. Wat is de overdracht van ${base ? r`steunpunt $x$ naar positie $y$` : r`kracht $F$ naar positie $y$`}?`, right,
          [base ? tfm([1], [mm, b, k]) : tfm([k], [mm, b, k]), tfm([b, k], [mm, b, k]), tfm([base ? k : 1], [mm, k, b]), tfm([base ? k : 1], [k, b, mm])],
          base ? r`Veerkracht $k(x-y)$: $(ms^2+bs+k)Y=kX$.` : r`$m\ddot{y}+b\dot{y}+ky=F$, dus $Y/F=1/(ms^2+bs+k)$.`,
          { figure: P.fig(base ? 'msd-base' : 'msd', {}) });
      } },
      { id: 'u07.g.msdforce', title: 'Eindstand bij constante kracht', weight: 2, gen: function (R) {
        var F0 = R.pick([2, 5, 8, 10, 12, 20, 25, 40]), k = R.pick([40, 50, 80, 100, 200, 250, 400, 500]), mm = R.int(1, 6), b = R.int(3, 20);
        return num(r`Op een massa-veer-demper ($m=${n(mm)}$ kg, $b=${n(b)}$ N·s/m, $k=${n(k)}$ N/m) werkt vanaf $t=0$ een constante kracht van ${n(F0)} N. Waar komt de massa uiteindelijk tot stilstand?`,
          F0 / k, 'm', r`In rust zijn $\dot{y}$ en $\ddot{y}$ nul, dus $ky=F$: $y=\frac{${n(F0)}}{${n(k)}}=${n(F0 / k)}$ m. Massa en demping spelen geen rol voor de eindstand.`);
      } },
      { id: 'u07.g.msdzeta', title: 'ωn en ζ uit m, b, k', weight: 2, gen: function (R) {
        var mm = R.pick([0.5, 1, 2, 3, 4, 5]), k = R.pick([8, 18, 20, 32, 50, 72, 100, 200]), b = R.pick([1, 2, 3, 4, 6, 8, 12]);
        var wn = Math.sqrt(k / mm), z = b / (2 * Math.sqrt(mm * k));
        var askZ = R.bool();
        return num(r`$m=${n(mm)}$ kg, $b=${n(b)}$ N·s/m, $k=${n(k)}$ N/m. Bereken ${askZ ? r`de relatieve demping $\zeta$` : r`de ongedempte eigenfrequentie $\omega_n$`}.`,
          askZ ? z : wn, askZ ? '' : 'rad/s',
          askZ ? r`$\zeta=\frac{b}{2\sqrt{mk}}=\frac{${n(b)}}{2\sqrt{${n(mm)}\cdot${n(k)}}}=${n(z)}$.` : r`$\omega_n=\sqrt{k/m}=\sqrt{${n(k)}/${n(mm)}}=${n(wn)}$ rad/s.`);
      } },
      { id: 'u07.g.msdcrit', title: 'Demper kiezen', weight: 2, gen: function (R) {
        var mm = R.pick([1, 2, 4, 5, 10]), k = R.pick([40, 90, 100, 160, 250, 400, 500]), z = R.pick([0.5, 0.7, 1]);
        var b = 2 * z * Math.sqrt(mm * k);
        return num(r`Een massa van ${n(mm)} kg hangt aan een veer met $k=${n(k)}$ N/m. Welke dempingsconstante $b$ geeft $\zeta=${n(z)}$?`,
          b, 'N·s/m', r`$b=2\zeta\sqrt{mk}=2\cdot${n(z)}\cdot\sqrt{${n(mm)}\cdot${n(k)}}=${n(b)}$ N·s/m.`);
      } },
      { id: 'u07.g.msdimpulse', title: 'Impulsrespons zonder trilling', weight: 2, gen: function (R) {
        var p1 = R.int(1, 3), p2 = p1 + R.int(1, 3), mm = R.int(1, 3);
        var b = mm * (p1 + p2), k = mm * p1 * p2, A = (p1 * p2) / (p2 - p1);
        var right = m(r`${n(A)}(e^{−${co(p1)}t}−e^{−${co(p2)}t})`);
        return mc(R, r`$m=${n(mm)}$ kg, $b=${n(b)}$ N·s/m, $k=${n(k)}$ N/m en $x(t)=\delta(t)$ aan punt B. Wat is $y(t)$?`, right,
          [m(r`${n(A)}(e^{−${co(p1)}t}+e^{−${co(p2)}t})`), m(r`${n(p1 * p2)}(e^{−${co(p1)}t}−e^{−${co(p2)}t})`), m(r`${n(A)}(e^{${co(p1)}t}−e^{${co(p2)}t})`), m(r`${n(A)}e^{−${co(p1)}t}\sin(${co(p2)}t)`)],
          r`$Y=\frac{${n(p1 * p2)}}{(s+${n(p1)})(s+${n(p2)})}$. Breuksplitsen geeft residuen $\pm\frac{${n(p1 * p2)}}{${n(p2)}−${n(p1)}}=\pm${n(A)}$.`,
          { figure: P.fig('msd-base', {}) });
      } },
      { id: 'u07.g.msd2spring', title: 'Twee veren', weight: 1, gen: function (R) {
        var k1 = R.pick([10, 20, 30, 40, 60]), k2 = R.pick([10, 20, 40, 50, 80]), x0 = R.pick([2, 3, 4, 5, 6, 10]);
        var y = x0 * k1 / (k1 + k2);
        return num(r`Een massa zit met veer $k_1=${n(k1)}$ N/m aan een steunpunt dat je ${n(x0)} cm verschuift, en met veer $k_2=${n(k2)}$ N/m aan een vaste wand (er is ook demping). Hoeveel cm verschuift de massa uiteindelijk?`,
          y, 'cm', r`In rust: $k_1(x-y)=k_2 y$, dus $y=\frac{k_1}{k_1+k_2}x=\frac{${n(k1)}}{${n(k1 + k2)}}\cdot${n(x0)}=${n(y)}$ cm.`);
      } }
    ]
  };

  /* =====================================================================
     Les 2: elektrische systemen
     ===================================================================== */
  var NETS = [
    { fig: 'rc-lp', tf: r`\frac{1}{RCs+1}`, name: 'RC-laagdoorlaat', why: r`Spanningsdeler: $\frac{1/(sC)}{R+1/(sC)}$.` },
    { fig: 'rl-lp', tf: r`\frac{R}{Ls+R}`, name: 'RL-laagdoorlaat', why: r`Spanningsdeler: $\frac{R}{sL+R}$.` },
    { fig: 'cr-hp', tf: r`\frac{RCs}{RCs+1}`, name: 'CR-hoogdoorlaat', why: r`Spanningsdeler: $\frac{R}{R+1/(sC)}$.` },
    { fig: 'rlc-series', tf: r`\frac{1}{LCs^2+RCs+1}`, name: 'RLC-seriekring', why: r`Spanningsdeler: $\frac{1/(sC)}{R+sL+1/(sC)}$.` }
  ];
  var l2 = {
    id: 'u07.l2', title: 'Elektrische systemen', minutes: 20, exam: 3,
    theory: [
      { title: 'R, L en C in het s-domein', html: r`<table><tr><th>Element</th><th>Tijddomein</th><th>Impedantie</th></tr>
<tr><td>Weerstand (resistor)</td><td>$u=Ri$</td><td>$R$</td></tr>
<tr><td>Spoel (inductor)</td><td>$u=L\frac{di}{dt}$</td><td>$sL$</td></tr>
<tr><td>Condensator (capacitor)</td><td>$u=\frac{1}{C}\int i\,dt+u_0$</td><td>$\frac{1}{sC}$</td></tr></table>
<p>Met beginwaarden nul reken je met impedanties zoals met weerstanden. Voor een spanningsdeler:</p>
$$\frac{U_o}{U_i}=\frac{Z_2}{Z_1+Z_2}$$` },
      { title: 'RC-laagdoorlaat', html: P.fig('rc-lp', {}) + r`$$G(s)=\frac{1}{1+sRC}$$
<p>Tijdconstante $\tau=RC$, kantelfrequentie (cutoff) $\omega_k=\frac{1}{\tau}$ rad/s, dus $f_c=\frac{1}{2\pi RC}$ Hz. Staprespons: $u_o(t)=1-e^{-t/RC}$.</p>` },
      { title: 'RL-laagdoorlaat en CR-hoogdoorlaat', html: P.fig('rl-lp', {}) + r`$$G(s)=\frac{R}{sL+R}=\frac{1}{1+s\frac{L}{R}}$$
<p>$\tau=\frac{L}{R}$, $f_c=\frac{R}{2\pi L}$, dus voor een gewenste $f_c$ kies je $R=2\pi f_c L$. Staprespons: $1-e^{-tR/L}$.</p>
<p>Wissel je C en R om, dan krijg je een hoogdoorlaatfilter:</p>` + P.fig('cr-hp', {}) + r`$$G(s)=\frac{sRC}{1+sRC}$$` },
      { title: 'Twee energieopslagers: tweede orde', html: P.fig('rlc-series', {}) + r`<p>Spoel en condensator slaan allebei energie op, dus de noemer wordt van de tweede orde:</p>
$$G(s)=\frac{1}{LCs^2+RCs+1}$$
$$\omega_n=\frac{1}{\sqrt{LC}},\qquad \zeta=\frac{R}{2}\sqrt{\frac{C}{L}}$$
<p>Staat $L$ in serie en staan $R$ en $C$ parallel over de uitgang, dan is $G(s)=\frac{1}{LCs^2+\frac{L}{R}s+1}$. Bij kleine demping kan zo’n kring resoneren.</p>` },
      { title: 'Netwerk met twee weerstanden', html: r`<p>Serie $R_1$, en naar massa $R_2$ in serie met $C$ geeft</p>
$$G(s)=\frac{1+sR_2C}{1+s(R_1+R_2)C}$$
<p>Controleer altijd de uitersten: bij $s=0$ is de condensator een open klem (versterking 1), bij hoge frequentie een kortsluiting (versterking $\frac{R_2}{R_1+R_2}$).</p>` }
    ],
    questions: ids('u07.l2', [
      sMatch('Koppel elk element aan zijn impedantie.', [['Weerstand', '$R$'], ['Spoel', '$sL$'], ['Condensator', r`$\frac{1}{sC}$`]], 'Differentiëren wordt vermenigvuldigen met s, integreren delen door s.'),
      sMc('Welke kantelfrequentie in Hz heeft een RL-laagdoorlaat?', [r`$\frac{R}{2\pi L}$`, r`$\frac{L}{2\pi R}$`, r`$\frac{1}{2\pi LR}$`, r`$\frac{R}{L}$`], 0, r`$\omega_k=R/L$ rad/s, delen door $2\pi$ geeft Hz.`),
      sMc('Wat voor filter is dit?', ['Hoogdoorlaat', 'Laagdoorlaat', 'Bandsper', 'Een pure integrator'], 0, 'Voor gelijkspanning is de condensator een open klem, dus lage frequenties komen niet door.', { figure: P.fig('cr-hp', {}) }),
      sTf(r`Bij gelijkspanning ($s=0$) is de versterking van een RC-laagdoorlaat gelijk aan 1.`, true, r`$G(0)=\frac{1}{1+0}=1$: er loopt geen stroom, dus geen spanningsval over R.`),
      sMc('Van welke orde is een schakeling met één spoel en één condensator (en weerstand)?', ['Tweede orde', 'Eerste orde', 'Derde orde', 'Orde nul'], 0, 'Elke onafhankelijke energieopslager verhoogt de orde met één.'),
      sMc('Wat is de staprespons van de RL-laagdoorlaat (eenheidsstap)?', [r`$1-e^{-tR/L}$`, r`$e^{-tR/L}$`, r`$1-e^{-tL/R}$`, r`$\frac{R}{L}e^{-t}$`], 0, r`$U_o=\frac{R/L}{s(s+R/L)}$, terugtransformeren geeft $1-e^{-tR/L}$.`, { figure: P.fig('rl-lp', {}) }),
      sTf('Een grotere weerstand maakt een RL-laagdoorlaat trager.', false, r`$\tau=L/R$ wordt juist kleiner: het filter wordt sneller.`)
    ]),
    generators: [
      { id: 'u07.g.rfc', title: 'R kiezen voor een kantelfrequentie', weight: 3, gen: function (R) {
        var L = R.pick([0.5, 1, 2, 2.2, 4.7, 5, 10, 22, 47]), f = R.pick([100, 200, 500, 1000, 2000, 5000, 10000, 20000]);
        var res = 2 * Math.PI * f * L * 1e-3;
        return num(r`Een RL-laagdoorlaat met een spoel van ${n(L)} mH moet een kantelfrequentie van ${F.si(f, 'Hz')} krijgen. Welke weerstand heb je nodig?`,
          res, 'Ω', r`$R=2\pi f_c L=2\pi\cdot${n(f)}\cdot${n(L * 1e-3)}=${n(res)}$ Ω. Vergeet $2\pi$ niet.`, { figure: P.fig('rl-lp', {}) });
      } },
      { id: 'u07.g.filtersteps', title: 'Examenopgave: filter', weight: 3, gen: function (R) {
        var isRL = R.bool();
        var U = R.pick([2, 5, 6, 10, 12]), f = R.pick([100, 200, 500, 1000, 2000, 5000]);
        var comp, val, unit, tau, tfs, step, figure, wrongStep;
        if (isRL) {
          comp = R.pick([1, 2, 5, 10, 20]);
          val = 2 * Math.PI * f * comp * 1e-3; unit = 'Ω'; tfs = r`\frac{R}{sL+R}`; figure = P.fig('rl-lp', {});
          step = r`$1−e^{−tR/L}$`; wrongStep = [r`$e^{−tR/L}$`, r`$1−e^{−tL/R}$`, r`$\frac{R}{L}e^{−tR/L}$`];
        } else {
          comp = R.pick([0.1, 0.22, 0.47, 1, 2.2, 4.7]);
          val = 1 / (2 * Math.PI * f * comp * 1e-6); unit = 'Ω'; tfs = r`\frac{1}{RCs+1}`; figure = P.fig('rc-lp', {});
          step = r`$1−e^{−t/(RC)}$`; wrongStep = [r`$e^{−t/(RC)}$`, r`$1−e^{−tRC}$`, r`$\frac{1}{RC}e^{−t/(RC)}$`];
        }
        tau = 1 / (2 * Math.PI * f);
        var k = R.pick([1, 2, 3]);
        var uo = U * (1 - Math.exp(-k));
        return {
          type: 'steps',
          intro: figure + r`<p>Dit filter moet een kantelfrequentie van ${F.si(f, 'Hz')} krijgen, met ${isRL ? r`$L=${n(comp)}$ mH` : r`$C=${n(comp)}$ µF`}.</p>`,
          parts: [
            mc(R, r`<b>a)</b> Wat is de overdracht $\frac{U_o}{U_i}$?`, m(tfs), isRL ? [m(r`\frac{sL}{sL+R}`), m(r`\frac{1}{sLR+1}`), m(r`\frac{R}{sL}`)] : [m(r`\frac{RCs}{RCs+1}`), m(r`\frac{1}{RCs}`), m(r`\frac{R}{RCs+1}`)], 'Spanningsdeler met impedanties.'),
            num(r`<b>b)</b> Welke weerstand $R$ is nodig?`, val, unit, isRL ? r`$R=2\pi f_c L$.` : r`$R=\frac{1}{2\pi f_c C}$.`),
            mc(R, r`<b>c)</b> Op de ingang komt een eenheidsstap. Wat is $u_o(t)$?`, step, wrongStep, 'Eerste-orde staprespons.'),
            num(r`<b>d)</b> De stap is nu ${n(U)} V hoog. Wat is $u_o$ op $t=${k === 1 ? '' : n(k)}\tau$?`, uo, 'V', r`$u_o=U(1-e^{-${n(k)}})$.`)
          ],
          explain: r`$G=${tfs}$. ${isRL ? r`$R=2\pi\cdot${n(f)}\cdot${n(comp * 1e-3)}=${n(val)}$ Ω` : r`$R=\frac{1}{2\pi\cdot${n(f)}\cdot${n(comp * 1e-6)}}=${n(val)}$ Ω`}. $\tau=\frac{1}{2\pi f_c}=${n(tau * 1000)}$ ms en $u_o(${n(k)}\tau)=${n(U)}(1-e^{-${n(k)}})=${n(uo)}$ V.`
        };
      } },
      { id: 'u07.g.taurc', title: 'Tijdconstante RC', weight: 2, gen: function (R) {
        var res = R.pick([1, 2.2, 4.7, 10, 22, 47, 100]), c = R.pick([0.1, 0.47, 1, 2.2, 4.7, 10, 47]);
        var tau = res * c;
        return num(r`$R=${n(res)}$ kΩ en $C=${n(c)}$ µF. Bereken de tijdconstante.`, tau, 'ms', r`$\tau=RC=${n(res)}\cdot10^3\cdot${n(c)}\cdot10^{-6}$ s $=${n(tau)}$ ms.`, { figure: P.fig('rc-lp', {}) });
      } },
      { id: 'u07.g.fcrc', title: 'Kantelfrequentie RC', weight: 2, gen: function (R) {
        var res = R.nice(1, 82), c = R.pick([0.01, 0.047, 0.1, 0.22, 1, 2.2]);
        var f = 1 / (2 * Math.PI * res * 1000 * c * 1e-6);
        return num(r`$R=${n(res)}$ kΩ en $C=${n(c)}$ µF. Bereken de kantelfrequentie $f_c$ in Hz.`, f, 'Hz', r`$f_c=\frac{1}{2\pi RC}=\frac{1}{2\pi\cdot${n(res * 1000)}\cdot${n(c * 1e-6)}}=${n(f)}$ Hz.`);
      } },
      { id: 'u07.g.taurl', title: 'Tijdconstante RL', weight: 1, gen: function (R) {
        var L = R.pick([1, 2, 5, 10, 20, 50, 100]), res = R.pick([10, 20, 47, 50, 100, 220]);
        var tau = L / res * 1000;
        return num(r`$L=${n(L)}$ mH en $R=${n(res)}$ Ω. Bereken de tijdconstante in µs.`, tau, 'µs', r`$\tau=L/R=\frac{${n(L)}\cdot10^{-3}}{${n(res)}}$ s $=${n(tau)}$ µs.`, { figure: P.fig('rl-lp', {}) });
      } },
      { id: 'u07.g.rcstep', title: 'Spanning tijdens opladen', weight: 2, gen: function (R) {
        var U = R.pick([3.3, 5, 9, 12, 24]), tau = R.pick([2, 4, 5, 8, 10, 20]), mult = R.pick([0.5, 1, 1.5, 2, 3]);
        var t = mult * tau, u = U * (1 - Math.exp(-mult));
        return num(r`Een ongeladen RC-laagdoorlaat met $\tau=${n(tau)}$ ms krijgt een stap van ${n(U)} V. Hoe groot is $u_o$ na ${n(t)} ms?`, u, 'V',
          r`$u_o=U(1-e^{-t/\tau})=${n(U)}(1-e^{-${n(mult)}})=${n(u)}$ V.`);
      } },
      { id: 'u07.g.rlcparam', title: 'ωn en ζ van een RLC-kring', weight: 2, gen: function (R) {
        var L = R.pick([10, 20, 50, 100]), c = R.pick([1, 2.2, 4.7, 10]), res = R.pick([10, 22, 47, 100, 150]);
        var wn = 1 / Math.sqrt(L * 1e-3 * c * 1e-6), z = res / 2 * Math.sqrt(c * 1e-6 / (L * 1e-3));
        var askZ = R.bool();
        return num(r`RLC-seriekring met $R=${n(res)}$ Ω, $L=${n(L)}$ mH, $C=${n(c)}$ µF (uitgang over C). Bereken ${askZ ? r`$\zeta$` : r`$\omega_n$`}.`,
          askZ ? z : wn, askZ ? '' : 'rad/s', askZ ? r`$\zeta=\frac{R}{2}\sqrt{C/L}=${n(z)}$.` : r`$\omega_n=1/\sqrt{LC}=${n(wn)}$ rad/s.`, { figure: P.fig('rlc-series', {}) });
      } },
      { id: 'u07.g.netfig', title: 'Schema naar overdracht', weight: 2, variety: 4, gen: function (R) {
        var net = R.pick(NETS);
        return mc(R, r`Welke overdracht $\frac{U_o}{U_i}$ hoort bij dit schema?`, m(net.tf), R.shuffle(NETS.filter(function (x) { return x !== net; })).map(function (x) { return m(x.tf); }),
          net.why + ' Dit is de ' + net.name + '.', { figure: P.fig(net.fig, {}) });
      } },
      { id: 'u07.g.leadlag', title: 'Netwerk bij lage en hoge frequentie', weight: 1, gen: function (R) {
        var r1 = R.pick([1, 2, 3, 4, 9]), r2 = R.pick([1, 2, 4, 6]), c = R.pick([1, 10, 100]);
        var hf = r2 / (r1 + r2);
        var askHF = R.bool(0.65);
        var tau = (r1 + r2) * c;
        return num(r`Voor een netwerk geldt $G(s)=\frac{1+sR_2C}{1+s(R_1+R_2)C}$ met $R_1=${n(r1)}$ kΩ, $R_2=${n(r2)}$ kΩ, $C=${n(c)}$ µF. ${askHF ? 'Naar welke waarde gaat de versterking bij zeer hoge frequenties?' : 'Hoe groot is de tijdconstante van de noemer (in ms)?'}`,
          askHF ? hf : tau, askHF ? '' : 'ms',
          askHF ? r`Voor $s\to\infty$ blijft $\frac{R_2}{R_1+R_2}=${n(hf)}$ over.` : r`$\tau=(R_1+R_2)C=${n(r1 + r2)}$ kΩ $\cdot ${n(c)}$ µF $=${n(tau)}$ ms.`);
      } }
    ]
  };

  /* =====================================================================
     Les 3: thermische systemen en looptijd
     ===================================================================== */
  var MATERIALS = [['aluminium', 900], ['staal', 460], ['water', 4180], ['koper', 385], ['olie', 2000]];
  var l3 = {
    id: 'u07.l3', title: 'Thermische systemen en looptijd', minutes: 18, exam: 2,
    theory: [
      { title: 'Warmte en warmtecapaciteit', html: r`<p>Energie is vermogen maal tijd: $E=Pt$. Voor een thermisch systeem (thermal system) geldt de balans</p>
$$\frac{dE}{dt}=P_{in}-P_{uit}$$
<p>Om een hoeveelheid stof $\Delta T$ op te warmen is nodig $E=mc\Delta T=V\rho c\Delta T$, met $c$ de soortelijke warmte (specific heat, J/(kg·K)) en $\rho$ de dichtheid. De <b>warmtecapaciteit</b> (heat capacity) is $C_w=mc$ in J/K, dus</p>
$$C_w\frac{dT}{dt}=P_{in}-P_{uit}$$
<p>Smelten en verdampen (fase-overgangen) zitten hier niet in: die zijn niet-lineair. Ook $c$ en $\rho$ kunnen van de temperatuur afhangen.</p>` },
      { title: 'Opwarmen met warmteverlies', html: r`<p>Warmte lekt weg via een warmteweerstand (thermal resistance) $R_{th}$ in K/W: $P_{verlies}=\frac{T-T_o}{R_{th}}$. Met $\theta=T-T_o$:</p>
$$C_w\dot{\theta}=P-\frac{\theta}{R_{th}}$$
$$\frac{Θ(s)}{P(s)}=\frac{R_{th}}{1+R_{th}C_w s}$$
<p>Eerste orde: $\tau=R_{th}C_w$ en de eindtemperatuur ligt $PR_{th}$ boven de omgeving.</p>` },
      { title: 'Doorstroomverwarmer', html: r`<p>Een goed geroerde tank met inhoud $V$ wordt doorstroomd met debiet $Q$ en verwarmd met $P$:</p>
$$\rho Vc\frac{dT}{dt}=\rho Qc(T_i-T)+P$$
$$T=\frac{1}{1+\frac{V}{Q}s}T_i+\frac{1/(\rho cQ)}{1+\frac{V}{Q}s}P$$
<p>Tijdconstante $\tau=V/Q$. De temperatuurstijging door het vermogen is in rust $\frac{P}{\rho cQ}$.</p>` },
      { title: 'Looptijd (dode tijd)', html: r`<p>Meet je de temperatuur pas verderop in een (geïsoleerde) leiding, dan komt elke verandering vertraagd aan. Die <b>looptijd</b> (dead time) is</p>
$$T_D=\frac{\text{afstand}}{\text{snelheid}}=\frac{\text{inhoud van de leiding}}{\text{debiet}}$$
<p>In de overdracht zet je er een factor $e^{-sT_D}$ bij. Hetzelfde gebeurt op een transportband.</p>` },
      { title: 'Elektrisch analogon', html: r`<table><tr><th>Thermisch</th><th>Elektrisch</th></tr>
<tr><td>temperatuurverschil $\Delta T$</td><td>spanning $U$</td></tr>
<tr><td>warmtestroom $P$</td><td>stroom $I$</td></tr>
<tr><td>warmteweerstand $R_{th}$</td><td>weerstand $R$</td></tr>
<tr><td>warmtecapaciteit $C_w$</td><td>capaciteit $C$</td></tr></table>` }
    ],
    questions: ids('u07.l3', [
      sMc('Wat is de eenheid van de warmtecapaciteit $C_w$?', ['J/K', 'J/(kg·K)', 'W/K', 'K/W'], 0, r`$C_w=mc$: kg · J/(kg·K) = J/K.`),
      sMatch('Koppel de thermische grootheid aan zijn elektrische tegenhanger.', [['temperatuurverschil', 'spanning'], ['warmtestroom', 'stroom'], [r`$R_{th}$`, 'weerstand'], [r`$C_w$`, 'capaciteit']], 'Zo kun je een thermisch systeem als RC-netwerk zien.'),
      sTf(r`Een looptijd $T_D$ in een leiding komt in de overdracht terug als factor $e^{-sT_D}$.`, true, r`Een verschuiving in de tijd is in het s-domein een vermenigvuldiging met $e^{-sT_D}$.`),
      sMc('Het debiet door een doorstroomverwarmer wordt twee keer zo groot. Wat gebeurt er met de tijdconstante?', ['Die halveert', 'Die verdubbelt', 'Die blijft gelijk', 'Die wordt vier keer zo klein'], 0, r`$\tau=V/Q$.`),
      sTf('Het smelten van ijs past zonder problemen in het lineaire model met een warmtecapaciteit.', false, 'Bij een fase-overgang stijgt de temperatuur niet terwijl je energie toevoert: dat is niet-lineair.'),
      { type: 'tiles', prompt: r`Bouw de warmtebalans van een voorwerp met verlies naar de omgeving: $C_w\dot{T}=\ldots$`, answer: ['$P$', '$−$', r`$\frac{T−T_o}{R_{th}}$`], distractors: ['$+$', r`$R_{th}(T−T_o)$`, r`$\frac{T_o−P}{R_{th}}$`], explain: r`Toegevoerd vermogen minus verlies: $P-\frac{T-T_o}{R_{th}}$.` }
    ]),
    generators: [
      { id: 'u07.g.heattime', title: 'Opwarmtijd zonder verlies', weight: 2, gen: function (R) {
        var mm = R.pick([0.5, 1, 1.5, 2, 5, 10, 20]), dT = R.pick([10, 20, 30, 50, 60, 80]), p = R.pick([1, 1.5, 2, 3, 6]);
        var t = mm * 4180 * dT / (p * 1000);
        return num(r`Hoe lang duurt het om ${n(mm)} kg water ${n(dT)} K op te warmen met ${n(p)} kW, zonder verliezen? ($c=4180$ J/(kg·K))`, t, 's',
          r`$t=\frac{mc\Delta T}{P}=\frac{${n(mm)}\cdot4180\cdot${n(dT)}}{${n(p * 1000)}}=${n(t)}$ s.`);
      } },
      { id: 'u07.g.thermtau', title: 'Thermische tijdconstante', weight: 2, gen: function (R) {
        var mat = R.pick(MATERIALS), mm = R.pick([0.2, 0.5, 1, 2, 3]), rth = R.pick([0.4, 0.5, 1, 2, 4]);
        var tau = rth * mm * mat[1];
        return num(r`Een blok van ${n(mm)} kg ${mat[0]} ($c=${n(mat[1], 4)}$ J/(kg·K)) verliest warmte via $R_{th}=${n(rth)}$ K/W. Bereken de tijdconstante in seconden.`, tau, 's',
          r`$\tau=R_{th}mc=${n(rth)}\cdot${n(mm)}\cdot${n(mat[1], 4)}=${n(tau)}$ s.`);
      } },
      { id: 'u07.g.thermend', title: 'Eindtemperatuur', weight: 2, gen: function (R) {
        var p = R.pick([5, 10, 15, 20, 40, 60]), rth = R.pick([0.5, 0.8, 1.2, 1.5, 2, 3]), To = R.int(15, 25);
        var T = To + p * rth;
        return num(r`Een onderdeel dissipeert ${n(p)} W en heeft $R_{th}=${n(rth)}$ K/W naar een omgeving van ${n(To)} °C. Welke eindtemperatuur bereikt het?`, T, '°C',
          r`$T_\infty=T_o+PR_{th}=${n(To)}+${n(p)}\cdot${n(rth)}=${n(T)}$ °C.`);
      } },
      { id: 'u07.g.thermtemp', title: 'Temperatuur na een tijd', weight: 2, gen: function (R) {
        var To = R.int(16, 22), rise = R.pick([20, 30, 40, 50, 60]), tau = R.pick([4, 5, 8, 10, 12]), t = R.pick([3, 6, 9, 15, 20]);
        var T = To + rise * (1 - Math.exp(-t / tau));
        return num(r`Een oven (eerste orde, $\tau=${n(tau)}$ min) start op ${n(To)} °C. De verwarming gaat aan; de eindtemperatuur zou ${n(To + rise)} °C zijn. Welke temperatuur heeft hij na ${n(t)} min?`, T, '°C',
          r`$T=${n(To)}+${n(rise)}(1-e^{-${n(t)}/${n(tau)}})=${n(T)}$ °C.`, { tol: { rel: 0.01 } });
      } },
      { id: 'u07.g.deadtime', title: 'Looptijd', weight: 2, gen: function (R) {
        if (R.bool()) {
          var d = R.pick([4, 6, 8, 12, 13, 18, 25]), v = R.pick([0.5, 0.8, 1.5, 2, 2.5, 3.7, 4]);
          return num(r`Op een transportband ligt de sensor ${n(d)} m na de vultrechter. De band loopt met ${n(v)} m/s. Hoe groot is de looptijd?`, d / v, 's',
            r`$T_D=\frac{s}{v}=\frac{${n(d)}}{${n(v)}}=${n(d / v)}$ s, in de overdracht $e^{-${n(d / v)}s}$.`);
        }
        var len = R.pick([5, 10, 15, 20, 30]), A = R.pick([3, 5, 8, 12, 20]), Q = R.pick([0.2, 0.4, 0.5, 1, 2]);
        var T = A * len / (10 * Q);
        return num(r`Een leiding van ${n(len)} m met doorsnede ${n(A)} cm² wordt doorstroomd met ${n(Q)} L/s. Hoe groot is de looptijd?`, T, 's',
          r`Inhoud $=${n(A)}\cdot10^{-4}\cdot${n(len)}=${n(A * len * 1e-4)}$ m³ $=${n(A * len / 10)}$ L. $T_D=\frac{${n(A * len / 10)}}{${n(Q)}}=${n(T)}$ s.`);
      } },
      { id: 'u07.g.tankheat', title: 'Doorstroomverwarmer', weight: 2, gen: function (R) {
        var p = R.pick([3, 6, 9, 12, 18]), q = R.pick([3, 4, 6, 8, 10]), V = R.pick([10, 15, 20, 30, 60]);
        if (R.bool()) {
          var dT = p * 1000 / (4180 * q / 60);
          return num(r`Een doorstroomverwarmer van ${n(p)} kW verwarmt ${n(q)} L water per minuut. Hoeveel stijgt de temperatuur in rust? ($c=4180$ J/(kg·K), 1 L = 1 kg)`, dT, 'K',
            r`Massastroom $=${n(q)}/60=${n(q / 60)}$ kg/s. $\Delta T=\frac{P}{\dot{m}c}=${n(dT)}$ K.`);
        }
        var tau = V / q * 60;
        return num(r`Een geroerde tank van ${n(V)} L wordt doorstroomd met ${n(q)} L per minuut. Hoe groot is de thermische tijdconstante in seconden?`, tau, 's',
          r`$\tau=V/Q=${n(V)}/${n(q)}=${n(V / q)}$ min $=${n(tau)}$ s.`);
      } }
    ]
  };

  /* =====================================================================
     Les 4: hydraulische systemen
     ===================================================================== */
  var l4 = {
    id: 'u07.l4', title: 'Vloeistofsystemen en analogieën', minutes: 18, exam: 2,
    theory: [
      { title: 'Niveau in een tank', html: P.fig('tank', {}) + r`<p>Volume = oppervlak × hoogte, $V=Ah$. De volumeverandering is wat erin gaat min wat eruit gaat:</p>
$$A\frac{dh}{dt}=q_{in}-q_{uit}$$
<p>Wordt de uitstroom door een pomp bepaald (niet door het niveau), dan is $H(s)=\frac{Q_{in}-Q_{uit}}{As}$: de tank is een <b>integrator</b>.</p>` },
      { title: 'Uitstroom via een klep', html: r`<p>Bij een hydraulische weerstand (hydraulic resistance) $R$ in s/m² is $q_{uit}=h/R$:</p>
$$A\dot{h}=q_{in}-\frac{h}{R}$$
$$\frac{H}{Q_{in}}=\frac{R}{1+ARs},\qquad \frac{Q_{uit}}{Q_{in}}=\frac{1}{1+ARs}$$
<p>Eerste orde met $\tau=AR$. Stijgt de toevoer, dan stijgt het niveau tot de uitstroom weer even groot is.</p>
<p>Reken je met druk $p=\rho gh$, dan is de hydraulische capaciteit $C=\frac{\Delta V}{\Delta p}=\frac{A}{\rho g}$ en met $q=p/R_p$ weer $\tau=R_pC$.</p>` },
      { title: 'Communicerende vaten', html: r`<p>Twee vaten, verbonden via $R_1$; vat 2 loopt leeg via $R_2$:</p>
$$A_1\dot{h}_1=q_{in}-\frac{h_1-h_2}{R_1}$$
$$A_2\dot{h}_2=\frac{h_1-h_2}{R_1}-\frac{h_2}{R_2}$$
<p>Elimineer $h_1$:</p>
$$\frac{H_2}{Q_{in}}=\frac{R_2}{A_1A_2R_1R_2s^2+(A_1R_1+A_1R_2+A_2R_2)s+1}$$
<p>Twee opslagvaten, dus tweede orde. In rust: $h_2=q_{in}R_2$ en $h_1=q_{in}(R_1+R_2)$.</p>` },
      { title: 'Analogieën en niet-lineariteit', html: r`<table><tr><th>Vloeistof</th><th>Elektrisch</th></tr>
<tr><td>hoogteverschil $\Delta h$</td><td>spanning $U$</td></tr>
<tr><td>volumestroom $q$</td><td>stroom $I$</td></tr>
<tr><td>smoorweerstand $R_h$</td><td>weerstand $R$</td></tr>
<tr><td>tankoppervlak $A$</td><td>capaciteit $C$</td></tr></table>
<p>In het echt is uitstroom door een gat niet lineair: volgens Bernoulli is $q=a\sqrt{2gh}$. Ook een liggende ronde tank heeft een niet-lineair verband tussen $V$ en $h$. Je lineariseert dan rond een werkpunt of simuleert numeriek.</p>` }
    ],
    questions: ids('u07.l4', [
      sMatch('Koppel de hydraulische grootheid aan zijn elektrische tegenhanger.', [['hoogteverschil', 'spanning'], ['volumestroom', 'stroom'], ['smoorweerstand', 'weerstand'], ['tankoppervlak', 'capaciteit']], 'Een tank met klep gedraagt zich als een RC-netwerk.'),
      sTf('Een tank waaruit een pomp een vaste hoeveelheid zuigt, gedraagt zich als een integrator van toevoer naar niveau.', true, r`$A\dot{h}=q_{in}-q_{uit}$ en $q_{uit}$ hangt niet van $h$ af.`, { figure: P.fig('tank', {}) }),
      sMc(r`Een tank heeft $q_{uit}=h/R$. Wat is $\frac{H}{Q_{in}}$?`, [r`$\frac{R}{1+ARs}$`, r`$\frac{1}{As}$`, r`$\frac{A}{1+ARs}$`, r`$\frac{1}{R+As}$`], 0, r`$AsH=Q_{in}-H/R$ geeft $H(ARs+1)=RQ_{in}$.`, { figure: P.fig('tank', {}) }),
      sMc('Van welke orde is een systeem van twee communicerende vaten met uitstroom?', ['Tweede orde', 'Eerste orde', 'Vierde orde', 'Het is altijd een integrator'], 0, 'Twee vaten slaan elk energie op.'),
      sTf('Bij een liggende ronde tank is het volume recht evenredig met het niveau.', false, 'Het vloeistofoppervlak hangt van de hoogte af, dus het verband is niet lineair.'),
      sMc('Waarom lineariseer je de uitstroom uit een gat?', [r`Omdat $q$ van $\sqrt{h}$ afhangt`, 'Omdat de tank een integrator is', 'Omdat water niet samendrukbaar is', 'Omdat de uitstroom een looptijd heeft'], 0, r`Bernoulli: $q=a\sqrt{2gh}$ is niet lineair.`)
    ]),
    generators: [
      { id: 'u07.g.tanklevel', title: 'Evenwichtsniveau', weight: 2, gen: function (R) {
        var c = R.pick([0.01, 0.02, 0.04, 0.05, 0.08, 0.1]), q = R.pick([0.02, 0.04, 0.06, 0.1, 0.15, 0.2]);
        return num(r`Voor een tank geldt $q_{uit}=${n(c)}\,h$ (m³/s). De toevoer is constant ${n(q)} m³/s. Op welk niveau stabiliseert de tank?`, q / c, 'm',
          r`In evenwicht is $q_{in}=q_{uit}$: $h=\frac{${n(q)}}{${n(c)}}=${n(q / c)}$ m.`, { figure: P.fig('tank', {}) });
      } },
      { id: 'u07.g.tanktf', title: 'Overdracht van een niveautank', weight: 3, gen: function (R) {
        var c = R.pick([0.02, 0.04, 0.05, 0.1, 0.2, 0.5]), A = R.pick([1.5, 2, 4, 5, 6.2, 8]);
        var K = 1 / c, tau = A / c;
        function g(k, t) { return m(r`\frac{${n(k)}}{1+${n(t)}s}`); }
        return mc(R, r`Tankoppervlak $A=${n(A)}$ m², uitstroom $q_{uit}=${n(c)}\,h$. Wat is $\frac{H(s)}{Q_{in}(s)}$?`, g(K, tau),
          [g(c, tau), g(K, A), m(r`\frac{1}{${n(A)}s}`), m(r`\frac{${n(K)}}{s(1+${n(tau)}s)}`), g(K, A * c)],
          r`$A\dot{h}+${n(c)}h=q_{in}$. Delen door ${n(c)}: $${n(tau)}\dot{h}+h=${n(K)}q_{in}$.`, { figure: P.fig('tank', {}) });
      } },
      { id: 'u07.g.tanktau', title: 'Tijdconstante van een tank', weight: 2, gen: function (R) {
        var A = R.pick([0.5, 1, 2, 3, 4, 6]), res = R.pick([20, 50, 100, 150, 200, 400]);
        return num(r`Een tank met oppervlak ${n(A)} m² loopt leeg via een klep met $R=${n(res)}$ s/m². Hoe groot is de tijdconstante?`, A * res, 's',
          r`$\tau=AR=${n(A)}\cdot${n(res)}=${n(A * res)}$ s.`);
      } },
      { id: 'u07.g.tankfill', title: 'Integrerende tank', weight: 2, gen: function (R) {
        var A = R.pick([2, 4, 5, 8, 10]), h0 = R.pick([0.5, 1, 1.5, 2]), qi = R.pick([0.05, 0.08, 0.1, 0.12]), qo = R.pick([0.02, 0.03, 0.04]), t = R.pick([20, 30, 60, 90, 120]);
        var h = h0 + (qi - qo) * t / A;
        return num(r`Een tank (${n(A)} m²) staat op ${n(h0)} m. Er stroomt ${n(qi)} m³/s in en een pomp haalt er ${n(qo)} m³/s uit. Wat is het niveau na ${n(t)} s?`, h, 'm',
          r`$h=h_0+\frac{(q_{in}-q_{uit})t}{A}=${n(h0)}+\frac{(${n(qi)}-${n(qo)})\cdot${n(t)}}{${n(A)}}=${n(h)}$ m.`);
      } },
      { id: 'u07.g.tankstep', title: 'Niveau na een stap', weight: 1, gen: function (R) {
        var K = R.pick([10, 20, 25, 50]), tau = R.pick([50, 80, 100, 124, 200]), dq = R.pick([0.01, 0.02, 0.05, 0.1]), k = R.pick([0.5, 1, 2, 3]);
        var t = k * tau, dh = K * dq * (1 - Math.exp(-k));
        return num(r`$\frac{H}{Q_{in}}=\frac{${n(K)}}{1+${n(tau)}s}$. De toevoer springt ${n(dq)} m³/s omhoog. Hoeveel is het niveau gestegen na ${n(t)} s?`, dh, 'm',
          r`$\Delta h=K\Delta q(1-e^{-t/\tau})=${n(K)}\cdot${n(dq)}\cdot(1-e^{-${n(k)}})=${n(dh)}$ m.`);
      } },
      { id: 'u07.g.vessels', title: 'Communicerende vaten in rust', weight: 1, gen: function (R) {
        var r1 = R.pick([20, 40, 50, 80]), r2 = R.pick([60, 100, 150, 200]), q = R.pick([0.005, 0.01, 0.02]);
        var first = R.bool();
        var h = first ? q * (r1 + r2) : q * r2;
        return num(r`Twee communicerende vaten: $R_1=${n(r1)}$ s/m² tussen de vaten, $R_2=${n(r2)}$ s/m² in de uitlaat van vat 2. De toevoer in vat 1 is ${n(q)} m³/s. Wat is in rust $h_${first ? 1 : 2}$?`, h, 'm',
          first ? r`Dezelfde stroom gaat door beide weerstanden: $h_1=q(R_1+R_2)=${n(h)}$ m.` : r`$h_2=qR_2=${n(q)}\cdot${n(r2)}=${n(h)}$ m.`);
      } }
    ]
  };

  /* =====================================================================
     Les 5: procesidentificatie
     ===================================================================== */
  var SHAPES = [
    { key: 'one', tf: r`\frac{K}{1+Ts}`, why: 'Direct maximale helling en een vlakke eindwaarde: één tijdconstante.' },
    { key: 'delay', tf: r`\frac{Ke^{−Ls}}{1+Ts}`, why: 'Eerst gebeurt er niets (dode tijd), daarna een eerste-orde kromme.' },
    { key: 'int', tf: r`\frac{K}{s}`, why: 'Een rechte lijn die blijft stijgen: pure integratie.' },
    { key: 'inttau', tf: r`\frac{K}{s(1+Ts)}`, why: 'Start vlak, wordt daarna een rechte stijgende lijn: integrator met tijdconstante.' },
    { key: 'intdelay', tf: r`\frac{Ke^{−Ls}}{s}`, why: 'Eerst niets, daarna meteen een rechte lijn: integrator met dode tijd.' },
    { key: 'two', tf: r`\frac{K}{(1+T_1s)(1+T_2s)}`, why: 'Een S-vorm zonder doorschot: twee tijdconstanten.' },
    { key: 'over', tf: r`\frac{K\omega_n^2}{s^2+2\zeta\omega_ns+\omega_n^2}`, why: 'Doorschot en trillen: complexe polen.' }
  ];
  function shapePlot(key, K, T, L) {
    var tEnd = 6 * T, f;
    if (key === 'one') f = function (t) { return K * (1 - Math.exp(-t / T)); };
    else if (key === 'delay') f = function (t) { return t < L ? 0 : K * (1 - Math.exp(-(t - L) / T)); };
    else if (key === 'int') f = function (t) { return K * t / 4; };
    else if (key === 'inttau') f = function (t) { return K / 4 * (t - T + T * Math.exp(-t / T)); };
    else if (key === 'intdelay') f = function (t) { return t < L ? 0 : K * (t - L) / 4; };
    else if (key === 'two') f = function (t) { var a = 0.8; return K * y2(t / (0.8 * T), a); };
    else {
      var z = 0.25, wn = 5 / T, wd = wn * Math.sqrt(1 - z * z);
      f = function (t) { return K * (1 - Math.exp(-z * wn * t) * (Math.cos(wd * t) + z / Math.sqrt(1 - z * z) * Math.sin(wd * t))); };
    }
    var s = series(f, tEnd);
    return P.line({ series: [s], xlabel: 't (s)', ylabel: 'y', ymin: 0 });
  }
  var l5 = {
    id: 'u07.l5', title: 'Procesidentificatie uit de staprespons', minutes: 22, exam: 2,
    theory: [
      { title: 'Drie routes naar een model', html: r`<ul><li><b>Theoretisch modelleren</b>: natuurwetten geven differentiaalvergelijkingen (motor, verwarming, niveau).</li>
<li><b>Experimentele identificatie</b> (system identification): via de staprespons, een frequentie-analyse (Bodediagram) of parametrisch met de kleinste-kwadratenmethode op gemeten in- en uitgangen.</li>
<li><b>Combinatie</b>: theoretisch model, ontbrekende parameters meten.</li></ul>
<p>Een model is altijd een benadering; het hoeft alleen goed genoeg te zijn om de regeling mee te ontwerpen.</p>` },
      { title: 'Herken de vorm', html: r`<table><tr><th>Staprespons</th><th>Model</th></tr>
<tr><td>springt direct</td><td>$K$</td></tr>
<tr><td>exponentieel naar eindwaarde</td><td>$\frac{K}{1+Ts}$</td></tr>
<tr><td>idem, na wachttijd</td><td>$\frac{Ke^{-Ls}}{1+Ts}$</td></tr>
<tr><td>blijft lineair stijgen</td><td>$\frac{K}{s}$</td></tr>
<tr><td>vlakke start, dan lineair</td><td>$\frac{K}{s(1+Ts)}$</td></tr>
<tr><td>S-vorm</td><td>$\frac{K}{(1+T_1s)(1+T_2s)}$</td></tr>
<tr><td>doorschot</td><td>complexe polen</td></tr></table>
<p>Let op: $e^{-sL}$ in het s-domein is een <b>dode tijd</b>, terwijl $e^{-t/T}$ in het tijddomein bij een <b>tijdconstante</b> hoort.</p>` },
      { title: 'K, L en T aflezen', html: r`<ul><li>Statische versterking: $K=\frac{\text{verandering van de uitgang}}{\text{hoogte van de ingangsstap}}$.</li>
<li>$L$: de tijd waarin nog niets gebeurt.</li>
<li>$T$: tijd na $L$ tot 63 % van de eindwaarde (of waar de raaklijn bij de start de eindwaarde snijdt).</li>
<li>Integrator: de helling is $K\cdot$ staphoogte. Bij integrator plus tijdconstante snijdt de verlengde rechte lijn de tijd-as op $t=T$.</li></ul>` },
      { title: 'S-vorm: twee tijdconstanten', html: r`<p>Lees de tijden af waarop 1/3 en 2/3 van de eindwaarde bereikt zijn en bereken</p>
$$Q=\frac{t_{2/3}}{t_{1/3}}$$
<p>Ligt $Q$ tussen ongeveer 1,9 en 2,7, dan past een tweede-orde model. Lees met $Q$ uit twee hulpgrafieken de getallen $a$ en $P$ af en bereken</p>
$$T=\frac{t_{2/3}}{P(1+a)},\qquad G(s)=\frac{K}{(1+Ts)(1+aTs)}$$
<p>Is $Q \lt 1,9$, dan is een model van hogere orde nodig. Rond $Q=2,7$ is er in feite maar één tijdconstante.</p>` },
      { title: 'Doorschot: complexe polen', html: r`<p>Meet de eerste uitschieter $a$ boven de eindwaarde, de volgende positieve uitschieter $b$ en de trillingstijd $T_0$. Met $d=b/a$:</p>
$$\zeta=\frac{1}{\sqrt{\left(\frac{2\pi}{\ln d}\right)^2+1}}$$
$$\omega_n=\frac{2\pi}{T_0\sqrt{1-\zeta^2}}$$
$$G(s)=\frac{K\omega_n^2}{s^2+2\zeta\omega_ns+\omega_n^2}$$` }
    ],
    questions: ids('u07.l5', [
      sMatch('Koppel het gedrag in de staprespons aan het model.', [['S-vorm zonder doorschot', 'twee tijdconstanten'], ['blijft lineair stijgen', 'integrator'], ['eerst een tijd niets', 'dode tijd'], ['doorschot en trillen', 'complexe polen']], 'Dit zijn de vier vormen die je meteen moet herkennen.'),
      { type: 'order', prompt: 'Zet de identificatie van een S-vormige staprespons in volgorde.', items: ['Zet een stap op de ingang en meet de uitgang', 'Lees de eindwaarde af en bereken K', r`Lees $t_{1/3}$ en $t_{2/3}$ af`, r`Bereken $Q=t_{2/3}/t_{1/3}$`, r`Lees $a$ en $P$ uit de hulpgrafiek`, r`Bereken $T$ en stel $G(s)$ op`], explain: 'Eerst meten, dan de statische versterking, daarna de dynamiek.' },
      sTf(r`Een factor $e^{-3s}$ in $G(s)$ betekent een tijdconstante van 3 s.`, false, 'Het is een dode tijd van 3 s.'),
      sMc(r`Je vindt $Q=t_{2/3}/t_{1/3}=1{,}6$. Wat is de conclusie?`, ['Een model van hogere orde is nodig', 'Eén tijdconstante volstaat', 'Het proces is een integrator', 'Het proces is instabiel'], 0, 'Onder ongeveer 1,9 kan een tweede-orde model de vorm niet nabootsen.'),
      sTf('Doorschot in de staprespons kan niet verklaard worden met twee reële polen zonder nulpunt.', true, 'Twee reële stabiele polen geven altijd een monotone staprespons.'),
      sMc('Hoe vind je de statische versterking uit een gemeten staprespons?', ['Verandering van de uitgang delen door de staphoogte van de ingang', 'De tijd tot 63 % aflezen', 'De helling bij de start meten', 'De trillingstijd omrekenen naar Hz'], 0, r`$K=\Delta y_\infty/\Delta u$.`),
      sMc('Welke methode levert via een Bodediagram de overdracht?', ['Experimentele frequentie-analyse', 'Alleen de krachtenbalans', 'De kleinste-kwadratenmethode zonder metingen', 'Het aflezen van de dode tijd'], 0, 'Bij frequentie-analyse zet je sinussen op de ingang en meet je versterking en fase.')
    ]),
    generators: [
      { id: 'u07.g.idplot', title: 'Welk model hoort bij de staprespons?', weight: 3, gen: function (R) {
        var sh = R.pick(SHAPES), K = R.int(1, 4), T = R.pick([2, 2.5, 3, 4]), L = R.pick([0.8, 1, 1.5]) * T;
        return mc(R, 'Welk model past het beste bij deze gemeten staprespons?', m(sh.tf), R.shuffle(SHAPES.filter(function (x) { return x !== sh; })).map(function (x) { return m(x.tf); }),
          sh.why, { figure: shapePlot(sh.key, K, T, L) });
      } },
      { id: 'u07.g.readk', title: 'Statische versterking aflezen', weight: 2, gen: function (R) {
        var y = R.pick([2, 3, 4, 6, 8, 9, 12]), h = R.pick([0.5, 2, 4, 5, 10]), T = R.pick([2, 3, 5]);
        var s = series(function (t) { return y * (1 - Math.exp(-t / T)); }, 6 * T);
        return num(r`De ingang springt van 0 naar ${n(h)} V. Dit is de gemeten uitgang. Bereken de statische versterking $K$.`, y / h, '',
          r`$K=\frac{\Delta y}{\Delta u}=\frac{${n(y)}}{${n(h)}}=${n(y / h)}$.`,
          { figure: P.line({ series: [s], xlabel: 't (s)', ylabel: 'y (V)', ymin: 0, hlines: [{ y: y, label: n(y) + ' V' }] }) });
      } },
      { id: 'u07.g.readtau', title: 'Tijdconstante en dode tijd aflezen', weight: 2, gen: function (R) {
        var L = R.pick([1, 2, 3, 4]), T = R.pick([2, 3, 4, 5, 6]), K = R.pick([2, 3, 4, 5]);
        var tEnd = L + 5 * T;
        var s = series(function (t) { return t < L ? 0 : K * (1 - Math.exp(-(t - L) / T)); }, tEnd);
        var y63 = 0.632 * K;
        var askT = R.bool(0.7);
        return num(askT ? r`Het model is $\frac{Ke^{−Ls}}{1+Ts}$. Hoe groot is de tijdconstante $T$?` : r`Het model is $\frac{Ke^{−Ls}}{1+Ts}$. Hoe groot is de dode tijd $L$?`,
          askT ? T : L, 's', r`Dode tijd $L=${n(L)}$ s. 63 % wordt bereikt op $t=${n(L + T)}$ s, dus $T=${n(L + T)}-${n(L)}=${n(T)}$ s.`,
          { figure: P.line({ series: [s], xlabel: 't (s)', ylabel: 'y', ymin: 0, hlines: [{ y: y63, label: '63 %' }], vlines: [{ x: L, label: n(L) }, { x: L + T, label: n(L + T) }] }) });
      } },
      { id: 'u07.g.intk', title: 'Versterking van een integrator', weight: 1, gen: function (R) {
        var h = R.pick([0.5, 1, 2, 4]), t1 = R.pick([4, 5, 8, 10]), y1 = R.pick([2, 3, 6, 12, 15]);
        var slope = y1 / t1;
        var s = series(function (t) { return slope * t; }, t1 * 1.5);
        return num(r`De ingang springt van 0 naar ${n(h)}. De uitgang loopt op zoals in de grafiek. Bereken $K$ in $G(s)=\frac{K}{s}$.`, slope / h, '',
          r`Helling $=\frac{${n(y1)}}{${n(t1)}}=${n(slope)}$ per seconde $=K\cdot${n(h)}$, dus $K=${n(slope / h)}$.`,
          { figure: P.line({ series: [s], xlabel: 't (s)', ylabel: 'y', ymin: 0, markers: [{ x: t1, y: y1, label: '(' + n(t1) + '; ' + n(y1) + ')' }] }) });
      } },
      { id: 'u07.g.twotc', title: 'Methode t1/3 en t2/3', weight: 2, gen: function (R) {
        var a = R.pick([0.1, 0.2, 0.3, 0.4, 0.5]), T = R.pick([2, 3, 4, 5, 6, 8, 10]), K = R.pick([1, 2, 3, 5]), h = R.pick([1, 2]);
        var t13 = Number((solve2(a, 1 / 3) * T).toFixed(2)), t23 = Number((solve2(a, 2 / 3) * T).toFixed(2));
        var Pp = Number((solve2(a, 2 / 3) / (1 + a)).toFixed(3));
        var Q = t23 / t13, Tc = t23 / (Pp * (1 + a));
        function g(k, t1, t2) { return m(r`\frac{${n(k)}}{(1+${n(t1, 2)}s)(1+${n(t2, 2)}s)}`); }
        return {
          type: 'steps',
          intro: r`<p>Een stap van ${n(h)} op de ingang geeft een S-vormige respons met eindwaarde ${n(K * h)}. Gemeten: $t_{1/3}=${n(t13)}$ s en $t_{2/3}=${n(t23)}$ s.</p>`,
          parts: [
            num(r`<b>a)</b> Bereken $Q$.`, Q, '', r`$Q=t_{2/3}/t_{1/3}$.`),
            num(r`<b>b)</b> Uit de hulpgrafiek lees je $a=${n(a)}$ en $P=${n(Pp, 4)}$. Bereken de grootste tijdconstante $T$.`, Tc, 's', r`$T=\frac{t_{2/3}}{P(1+a)}$.`),
            mc(R, '<b>c)</b> Welk model hoort erbij?', g(K, Tc, a * Tc), [g(K * h === K ? K * 2 : K * h, Tc, a * Tc), g(K, Tc, Tc), g(K, t13, t23), g(1 / K === K ? 4 : 1 / K, Tc, a * Tc)], r`$K$ = eindwaarde / staphoogte; tijdconstanten $T$ en $aT$.`)
          ],
          explain: r`$Q=\frac{${n(t23)}}{${n(t13)}}=${n(Q)}$. $T=\frac{${n(t23)}}{${n(Pp, 4)}\cdot${n(1 + a)}}=${n(Tc)}$ s, $aT=${n(a * Tc, 2)}$ s en $K=\frac{${n(K * h)}}{${n(h)}}=${n(K)}$.`
        };
      } },
      { id: 'u07.g.qorder', title: 'Welke orde past?', weight: 1, gen: function (R) {
        var kind = R.int(0, 2), t13 = R.pick([1.2, 1.5, 2, 2.4, 3, 4]);
        var q = kind === 0 ? R.pick([1.4, 1.5, 1.6, 1.7]) : kind === 1 ? R.pick([2.0, 2.1, 2.2, 2.3, 2.4]) : R.pick([2.69, 2.7, 2.71]);
        var t23 = Number((q * t13).toFixed(2));
        var opts = ['Een model van hogere orde is nodig', 'Een tweede-orde model met twee tijdconstanten', 'In feite één tijdconstante'];
        return { type: 'mc', fixedOrder: true, prompt: r`Gemeten: $t_{1/3}=${n(t13)}$ s en $t_{2/3}=${n(t23)}$ s. Welk model kies je?`, options: opts, answer: kind,
          explain: r`$Q=\frac{${n(t23)}}{${n(t13)}}=${n(t23 / t13)}$. Onder 1,9: hogere orde; 1,9 tot 2,7: tweede orde; rond 2,7: eerste orde.` };
      } },
      { id: 'u07.g.overshoot', title: 'Model uit doorschot', weight: 2, gen: function (R) {
        var d = R.pick([0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), a = R.pick([0.4, 0.6, 0.8, 1, 1.2]), T0 = R.pick([2, 4, 5, 6, 8]);
        var b = a * d;
        var z = 1 / Math.sqrt(Math.pow(2 * Math.PI / Math.log(d), 2) + 1);
        var wn = 2 * Math.PI / (T0 * Math.sqrt(1 - z * z));
        return {
          type: 'steps',
          intro: r`<p>In een staprespons met doorschot meet je: eerste uitschieter boven de eindwaarde $a=${n(a)}$, de volgende uitschieter boven de eindwaarde (één periode later) $b=${n(b)}$, trillingstijd $T_0=${n(T0)}$ s.</p>`,
          parts: [
            num(r`<b>a)</b> Bereken $d=b/a$.`, d, '', r`$d=b/a$.`),
            num(r`<b>b)</b> Bereken $\zeta$.`, z, '', r`$\zeta=1/\sqrt{(2\pi/\ln d)^2+1}$.`),
            num(r`<b>c)</b> Bereken $\omega_n$.`, wn, 'rad/s', r`$\omega_n=\frac{2\pi}{T_0\sqrt{1-\zeta^2}}$.`)
          ],
          explain: r`$d=${n(d)}$, $\zeta=${n(z)}$, $\omega_n=\frac{2\pi}{${n(T0)}\sqrt{1-${n(z)}^2}}=${n(wn)}$ rad/s.`
        };
      } }
    ]
  };

  DS.registerUnit({
    id: 'u07', order: 7, title: 'Fysische systemen modelleren', subtitle: 'Mechanisch, elektrisch, thermisch en vloeistof',
    color: '#00C2A8', icon: '⚙', track: 'exam', examWeight: 3, independent: false,
    lessons: [l1, l2, l3, l4, l5]
  });
})();
