/* u18 — Examentraining en formuleblad */
(function () {
  'use strict';
  var M = DS.M, F = DS.F, C = DS.C, P = DS.P, Q = DS.Q;
  var n = function (x, s) { return F.num(x, s); };

  /* ---------- helpers ---------- */
  function num(prompt, answer, unit, explain, tol) {
    var q = { type: 'num', prompt: prompt, answer: answer, explain: explain || '' };
    if (unit) q.unit = unit;
    if (tol) q.tol = tol;
    return q;
  }
  function mc(R, prompt, right, wrong, explain) {
    var opts = [right];
    wrong.forEach(function (w) { if (opts.length < 4 && opts.indexOf(w) < 0) opts.push(w); });
    opts = R.shuffle(opts);
    return { type: 'mc', prompt: prompt, options: opts, answer: opts.indexOf(right), explain: explain || '' };
  }
  /* "e^{-2t}", "sin(t)", coefficient before s */
  function co(a) { return n(a) === '1' ? '' : n(a); }
  function ex(a) { return 'e^{-' + co(a) + 't}'; }
  function sn(w) { return '\\sin(' + co(w) + 't)'; }
  function cs(w) { return '\\cos(' + co(w) + 't)'; }
  function d(s) { return '$' + s + '$'; }
  function lin(T) { return co(T) + 's+1'; }

  /* base-excited mass-spring-damper with nice complex poles -sigma +- j wd */
  function drawMsd(R) {
    var m, sig, wd, i;
    for (i = 0; i < 20; i++) {
      m = R.pick([1, 2, 3, 4, 5]); sig = R.pick([1, 2, 3, 4]); wd = R.pick([1, 2, 3, 4, 5]);
      if (!(sig === 1 && wd === 1)) break;
    }
    var wn2 = sig * sig + wd * wd;
    return { m: m, sig: sig, wd: wd, wn2: wn2, wn: Math.sqrt(wn2), b: 2 * sig * m, k: m * wn2, A: wn2 / wd, zeta: sig / Math.sqrt(wn2) };
  }
  function msdIntro(p, tail) {
    return P.fig('msd-base', {}) + String.raw`<p>Punt B wordt horizontaal bewogen (ingang $x$), de massa beweegt mee (uitgang $y$). Alle beginwaarden zijn nul en</p>$$m\ddot{y}=-b\dot{y}+k(x-y)$$<p>${tail}</p>`;
  }

  /* closed loop around K/(tau s + 1) */
  function drawLoop(R) {
    var K, tau, Kp, Ki, i;
    for (i = 0; i < 20; i++) {
      K = R.pick([1, 2, 3, 4, 5]); tau = R.pick([0.5, 1, 2, 4, 5]); Kp = R.pick([1, 2, 3, 4, 5, 8]); Ki = R.pick([1, 2, 3, 4, 6]);
      if (!(K === 1 && tau === 1 && Kp === 1)) break;
    }
    return { K: K, tau: tau, Kp: Kp, Ki: Ki };
  }
  function loopFig(controller, p) {
    return P.fig('loop', { c: controller, g: '\\frac{' + p.K + '}{' + lin(p.tau) + '}', h: '' });
  }

  var HENRY = [100e-6, 470e-6, 1e-3, 2.2e-3, 4.7e-3, 10e-3, 22e-3];
  var FARAD = [10e-9, 22e-9, 47e-9, 100e-9, 470e-9, 1e-6, 4.7e-6];
  var FREQ = [200, 500, 1000, 2000, 2500, 5000, 8000, 20000, 50000];

  /* ---------- formula sheet ---------- */
  var SHEET = String.raw`
<h3>Standaardsignalen</h3>
<table><tr><th>$f(t)$, $t\ge0$</th><th>$F(s)$</th></tr>
<tr><td>impuls $\delta(t)$</td><td>$1$</td></tr>
<tr><td>stap $1$</td><td>$\frac{1}{s}$</td></tr>
<tr><td>helling $t$</td><td>$\frac{1}{s^2}$</td></tr>
<tr><td>$e^{-at}$</td><td>$\frac{1}{s+a}$</td></tr>
<tr><td>$1-e^{-at}$</td><td>$\frac{a}{s(s+a)}$</td></tr>
<tr><td>$\sin(\omega t)$</td><td>$\frac{\omega}{s^2+\omega^2}$</td></tr>
<tr><td>$\cos(\omega t)$</td><td>$\frac{s}{s^2+\omega^2}$</td></tr></table>
<h3>Bewerkingen</h3>
<table><tr><td>$\frac{df}{dt}$</td><td>$sF(s)-f(0)$</td></tr>
<tr><td>$\frac{d^2f}{dt^2}$</td><td>$s^2F(s)-sf(0)-f'(0)$</td></tr>
<tr><td>$\int f(t)\,dt$</td><td>$\frac{1}{s}F(s)$</td></tr></table>
<h3>Tweede orde</h3>
<p>$$G(s)=\frac{1}{s^2+as+b}=\frac{1}{s^2+2\zeta\omega_n s+\omega_n^2}$$</p>
<p>$\omega_n=\sqrt{b}$ (eigenfrequentie), $\zeta=\frac{a}{2\sqrt{b}}$ (relatieve demping).</p>
<table><tr><th>geval</th><th>impulsresponsie $y(t)$</th></tr>
<tr><td>ongedempt, $\zeta=0$</td><td>$\frac{1}{\omega_n}\sin(\omega_n t)$</td></tr>
<tr><td>ondergedempt, $0\lt\zeta\lt1$</td><td>$\frac{1}{\omega_d}e^{-\zeta\omega_n t}\sin(\omega_d t)$ met $\omega_d=\omega_n\sqrt{1-\zeta^2}$</td></tr>
<tr><td>kritisch, $\zeta=1$</td><td>$t\,e^{s_1 t}$ met $s_1=-\zeta\omega_n$</td></tr>
<tr><td>overgedempt, $\zeta\gt1$</td><td>$\frac{1}{s_1-s_2}(e^{s_1t}-e^{s_2t})$ met $s_{1,2}=-\zeta\omega_n\pm\omega_n\sqrt{\zeta^2-1}$</td></tr></table>
<p>Staprespons ondergedempt, $Y(s)=\frac{1}{s(s^2+2\zeta\omega_ns+\omega_n^2)}$:</p>
<p>$$y(t)=\frac{1}{\omega_n^2}-\frac{1}{\omega_n\omega_d}e^{-\zeta\omega_nt}\sin(\omega_dt+\arccos\zeta)$$</p>
<h3>Gesloten lus</h3>
<p>$$\frac{Y(s)}{R(s)}=\frac{G_r(s)G(s)}{1+G_r(s)G(s)H(s)}$$</p>
<h3>Waardestellingen</h3>
<p>Eindwaarde: $\lim_{t\to\infty}y(t)=\lim_{s\to0}sY(s)$</p>
<p>Beginwaarde: $\lim_{t\to0}y(t)=\lim_{s\to\infty}sY(s)$</p>
<h3>Statische fout</h3>
<p>Open lus: $e_{ss}=\lim_{s\to0}s(1-G_rG)R(s)$</p>
<p>Gesloten lus: $e_{ss}=\lim_{s\to0}sE(s)=\lim_{s\to0}\frac{s}{1+G_rGH}R(s)$</p>
<table><tr><th>integratoren in $G_rG$</th><th>stap $R=\frac1s$</th><th>helling $R=\frac1{s^2}$</th></tr>
<tr><td>0</td><td>$\frac{1}{1+\lim G_rG}$</td><td>$\infty$</td></tr>
<tr><td>1</td><td>$0$</td><td>$\frac{1}{\lim sG_rG}$</td></tr>
<tr><td>2</td><td>$0$</td><td>$0$</td></tr></table>
<p>(alle limieten voor $s\to0$)</p>
<h3>Frequentiegedrag</h3>
<p>Laagdoorlaat $\frac{1}{\tau s+1}$: kantelfrequentie $\omega_c=\frac{1}{\tau}$ rad/s.</p>
<p>$\frac{1}{s^2+2\zeta\omega_ns+\omega_n^2}$: resonantiefrequentie $\omega_r=\omega_n\sqrt{1-2\zeta^2}$.</p>
<p>Hertz: $f=\frac{\omega}{2\pi}$.</p>`;

  DS.registerSheet({ id: 'formules', title: 'Formuleblad', html: SHEET });

  DS.registerUnit({
    id: 'u18', order: 18, title: 'Examentraining', subtitle: 'De vier typen tentamenvragen',
    color: '#D33682', icon: '🎓', track: 'examprep', examWeight: 3,
    lessons: [
      /* ================= l1 formula sheet ================= */
      {
        id: 'u18.l1', title: 'Het formuleblad gebruiken', minutes: 12, exam: 3,
        theory: [
          { title: 'Wat heb je op het tentamen?', html: String.raw`<p>Het tentamen is digitaal. Je krijgt een <b>digitaal formuleblad</b>, een rekenmachine in het toetsprogramma en <b>kladpapier</b>. Het kladpapier wordt ingenomen en kan punten opleveren als je eindantwoord fout is: schrijf je stappen dus netjes uit.</p><p>Neem mee: studentenkaart of ID, een wetenschappelijke (niet grafische) rekenmachine en een pen.</p><p>Oefen met het formuleblad onder <b>Naslag</b>: je hoeft het niet te onthouden, wel snel te vinden.</p>` },
          { title: 'Vier soorten vragen', html: String.raw`<ol><li>Mechanisch systeem: DV → overdracht → tijdrespons.</li><li>Gesloten lus: P en PI, type, statische fout, eindwaarde.</li><li>Elektrisch filter: overdracht, component bij kantelfrequentie, staprespons.</li><li>Tweede orde: $\zeta$, $\omega_n$ en resonantiefrequentie.</li></ol>` },
          { title: 'Valkuilen', html: String.raw`<ul><li>Zet je rekenmachine op <b>radialen</b> bij $\sin(\omega_d t)$.</li><li>Het blad gaat uit van teller 1: staat er $\frac{c}{s^2+as+b}$, vermenigvuldig het resultaat met $c$.</li><li>Eerst de noemer zo schalen dat voor $s^2$ een 1 staat.</li><li>$\omega$ is in rad/s, $f$ in Hz.</li></ul>` }
        ],
        questions: [
          { id: 'u18.l1.q1', type: 'match', prompt: 'Welke formule heb je nodig?', pairs: [['Waar eindigt de uitgang na lange tijd?', 'eindwaardestelling'], ['Hoeveel integratoren, welke restfout?', 'tabel statische fout'], ['Piek in het frequentiegedrag', String.raw`$\omega_r=\omega_n\sqrt{1-2\zeta^2}$`], ['Terugkoppeling samenvoegen', String.raw`$\frac{G_rG}{1+G_rGH}$`]], explain: 'Alle vier staan op het formuleblad.' },
          { id: 'u18.l1.q2', type: 'tf', statement: String.raw`De impulsresponsie op het formuleblad geldt direct voor $G(s)=\frac{6}{s^2+2s+5}$.`, answer: false, explain: 'Het blad gaat uit van teller 1: vermenigvuldig het resultaat met 6.' },
          { id: 'u18.l1.q3', type: 'mc', prompt: String.raw`Je ziet $G(s)=\frac{8}{2s^2+4s+10}$. Wat doe je eerst?`, options: [String.raw`Teller en noemer delen door 2`, String.raw`Direct $\omega_n=\sqrt{10}$ nemen`, 'De eindwaardestelling toepassen', 'Breuksplitsen met reële polen'], answer: 0, explain: String.raw`$\frac{4}{s^2+2s+5}$: pas dan is $a=2$ en $b=5$.` },
          { id: 'u18.l1.q4', type: 'fill', text: String.raw`Een ondergedempt systeem heeft {0} polen en zijn staprespons {1}.`, blanks: [{ options: ['complex geconjugeerde', 'twee gelijke reële', 'twee verschillende reële'], answer: 0 }, { options: ['schiet door en slingert uit', 'kruipt zonder doorschot naar de eindwaarde'], answer: 0 }], explain: String.raw`$0\lt\zeta\lt1$.` },
          { id: 'u18.l1.q5', type: 'multi', prompt: 'Wat mag je meenemen of gebruiken op het tentamen?', options: ['Digitaal formuleblad', 'Grafische rekenmachine', 'Kladpapier van de toetszaal', 'Eigen aantekeningen'], answer: [0, 2], explain: 'Wel een wetenschappelijke rekenmachine, geen grafische en geen eigen aantekeningen.' }
        ],
        generators: [
          { id: 'u18.g.sheetpair', title: 'Laplace-paar opzoeken', weight: 3, gen: function (R) {
            var a = R.int(2, 9);
            var pairs = [
              [String.raw`e^{-${a}t}`, String.raw`\frac{1}{s+${a}}`],
              [String.raw`1-e^{-${a}t}`, String.raw`\frac{${a}}{s(s+${a})}`],
              [String.raw`\sin(${a}t)`, String.raw`\frac{${a}}{s^2+${a * a}}`],
              [String.raw`\cos(${a}t)`, String.raw`\frac{s}{s^2+${a * a}}`],
              [String.raw`${a}t`, String.raw`\frac{${a}}{s^2}`]
            ];
            var i = R.int(0, 4), back = R.bool();
            var side = back ? 0 : 1;
            var wrong = pairs.filter(function (p, j) { return j !== i; }).map(function (p) { return d(p[side]); });
            return mc(R, back ? String.raw`Wat is de tijdfunctie bij $F(s)=${pairs[i][1]}$?` : String.raw`Wat is de Laplacegetransformeerde van $f(t)=${pairs[i][0]}$?`, d(pairs[i][side]), R.shuffle(wrong),
              String.raw`Uit de tabel: $${pairs[i][0]}\;\leftrightarrow\;${pairs[i][1]}$.`);
          } },
          { id: 'u18.g.case', title: 'Welk geval van de tweede orde?', weight: 3, gen: function (R) {
            var wn = R.pick([2, 3, 4, 5, 10]), kind = R.int(0, 3);
            var z = [0, R.pick([0.1, 0.25, 0.5, 0.8]), 1, R.pick([1.25, 1.5, 2.5])][kind];
            var names = ['ongedempt', 'ondergedempt', 'kritisch gedempt', 'overgedempt'];
            var a = 2 * z * wn, b = wn * wn;
            return mc(R, String.raw`Welk geval van het formuleblad hoort bij $G(s)=\frac{1}{${M.polyStr([1, a, b])}}$?`, names[kind], names.filter(function (x, j) { return j !== kind; }),
              String.raw`$\omega_n=\sqrt{${b}}=${wn}$ en $\zeta=\frac{${n(a)}}{2\sqrt{${b}}}=${n(z)}$: ${names[kind]}.`);
          } },
          { id: 'u18.g.esscell', title: 'Cel uit de fouttabel', weight: 2, gen: function (R) {
            var type = R.int(0, 2), ramp = R.bool(), K = R.pick([4, 9, 19]);
            var G = type === 0 ? String.raw`\frac{${K}}{s+1}` : type === 1 ? String.raw`\frac{${K}}{s(s+1)}` : String.raw`\frac{${K}}{s^2(s+1)}`;
            var right = type === 0 ? (ramp ? '∞' : n(1 / (1 + K))) : type === 1 ? (ramp ? n(1 / K) : '0') : '0';
            return mc(R, String.raw`$G_rG=${G}$ met eenheidsterugkoppeling. Wat is $e_{ss}$ bij een ${ramp ? 'hellingfunctie' : 'stapfunctie'}? (Neem aan dat de lus stabiel is.)`, right,
              ['0', '∞', n(1 / (1 + K)), n(1 / K), '1'],
              String.raw`Type ${type} bij een ${ramp ? 'helling' : 'stap'}: ${right}.`);
          } },
          { id: 'u18.g.impulse', title: 'Impulsresponsie uit het blad', weight: 2, gen: function (R) {
            var p = drawMsd(R), c = R.int(2, 9), t = R.pick([0.5, 1, 1.5, 2]);
            var v = (c / p.wd) * Math.exp(-p.sig * t) * Math.sin(p.wd * t);
            return num(String.raw`$Y(s)=\frac{${c}}{${M.polyStr([1, 2 * p.sig, p.wn2])}}$. Bereken $y(t)$ op $t=${n(t)}$ s.`, v, '',
              String.raw`$\omega_n^2=${p.wn2}$, $\zeta\omega_n=${p.sig}$, $\omega_d=${p.wd}$. $y(t)=\frac{${c}}{${p.wd}}${ex(p.sig)}${sn(p.wd)}$, op $t=${n(t)}$: $${n(v)}$ (radialen!).`, { rel: 0.02, abs: 0.002 });
          } }
        ]
      },
      /* ================= l2 mass spring damper ================= */
      {
        id: 'u18.l2', title: 'Type 1: massa-veer-demper', minutes: 20, exam: 3,
        theory: [
          { title: 'Het recept', html: String.raw`<ol><li>Laplace van de DV met beginwaarden nul: $\ddot{y}\to s^2Y$, $\dot{y}\to sY$.</li><li>Alle termen met $Y$ naar links, deel: $H(s)=\frac{Y(s)}{X(s)}$.</li><li>Vul de ingang in: impuls $X=1$, stap $X=\frac1s$.</li><li>Vul $m$, $b$, $k$ in, bepaal $\omega_n$ en $\zeta$.</li><li>Kies het geval op het formuleblad en vermenigvuldig met de teller.</li></ol>` },
          { title: 'Uitgewerkt voorbeeld', html: P.fig('msd-base', {}) + String.raw`<p>$m\ddot{y}=-b\dot{y}+k(x-y)$ geeft $(ms^2+bs+k)Y=kX$, dus $\frac{Y}{X}=\frac{k/m}{s^2+\frac{b}{m}s+\frac{k}{m}}$.</p><p>Met $b=6m$, $k=25m$ en $x=\delta(t)$: $Y=\frac{25}{s^2+6s+25}$. $\omega_n=5$, $\zeta=0{,}6$, $\omega_d=4$, dus</p><p>$$y(t)=\frac{25}{4}e^{-3t}\sin(4t)$$</p>` },
          { title: 'De schets', html: String.raw`<p>Een gedempte sinus: begint bij 0, slingert met $\omega_d$ tussen de omhullenden $\pm Ae^{-\zeta\omega_nt}$ en sterft uit.</p>` + P.step(C.tf([25], [1, 2, 25]), { input: 'impulse', tEnd: 5 }) }
        ],
        questions: [
          { id: 'u18.l2.q1', type: 'order', prompt: 'Zet de oplossingsstappen op volgorde.', items: ['DV Laplacetransformeren', 'Overdrachtsfunctie Y/X bepalen', 'Ingangssignaal X(s) invullen', String.raw`$\omega_n$ en $\zeta$ bepalen`, 'Terugtransformeren met het formuleblad'], explain: 'Dit is de vaste route voor vraag type 1.' },
          { id: 'u18.l2.q2', type: 'mc', prompt: 'Punt B wordt heel snel even verplaatst en weer terug. Welk ingangssignaal modelleer je?', options: [String.raw`$x(t)=\delta(t)$, dus $X(s)=1$`, String.raw`$x(t)=1$, dus $X(s)=1/s$`, String.raw`$x(t)=t$, dus $X(s)=1/s^2$`, String.raw`$x(t)=\sin t$`], answer: 0, explain: 'Een korte tik is een impuls.' },
          { id: 'u18.l2.q3', type: 'tiles', prompt: String.raw`Bouw de getransformeerde van $m\ddot{y}+b\dot{y}+ky=kx$ (beginwaarden nul).`, answer: [String.raw`$(ms^2$`, String.raw`$+bs$`, String.raw`$+k)Y(s)$`, String.raw`$=kX(s)$`], distractors: [String.raw`$+b)Y(s)$`, String.raw`$=X(s)$`, String.raw`$(m\ddot{s}$`], explain: 'Elke afgeleide wordt een factor s.' },
          { id: 'u18.l2.q4', type: 'tf', statement: 'Bij een stap op punt B eindigt de massa (door de veer) op dezelfde verplaatsing als B.', answer: true, explain: String.raw`$H(0)=\frac{k}{k}=1$.` },
          { id: 'u18.l2.q5', type: 'mc', prompt: 'Wat bepaalt hoe snel de trilling uitsterft?', options: [String.raw`$\zeta\omega_n=\frac{b}{2m}$`, String.raw`$\omega_d$`, String.raw`De grootte van de ingang`, String.raw`Alleen $k$`], answer: 0, explain: String.raw`De omhullende is $e^{-\zeta\omega_nt}$.` }
        ],
        generators: [
          { id: 'u18.g.msdimp', title: 'Examenvraag: impuls op punt B', weight: 3, gen: function (R) {
            var p = drawMsd(R);
            var H = String.raw`\frac{${p.k}}{${M.polyStr([p.m, p.b, p.k])}}`;
            return { type: 'steps', intro: msdIntro(p, String.raw`Gegeven: $m=${p.m}$, $b=${p.b}$, $k=${p.k}$. Punt B krijgt een korte tik: $x(t)=\delta(t)$.`),
              parts: [
                mc(R, String.raw`a) Wat is $\frac{Y(s)}{X(s)}$?`, d(H), [d(String.raw`\frac{1}{${M.polyStr([p.m, p.b, p.k])}}`), d(String.raw`\frac{${M.polyStr([p.b, p.k])}}{${M.polyStr([p.m, p.b, p.k])}}`), d(String.raw`\frac{${p.k}}{${M.polyStr([p.m, p.k, p.b])}}`)]),
                num(String.raw`b) Wat is $\omega_n$?`, p.wn, 'rad/s'),
                num(String.raw`b) Wat is $\zeta$?`, p.zeta, ''),
                mc(R, String.raw`c) Wat is $y(t)$?`, d(co(p.A) + ex(p.sig) + sn(p.wd)), [d(co(p.A) + ex(p.sig) + cs(p.wd)), d(co(1 / p.wd) + ex(p.sig) + sn(p.wd)), d(co(p.A) + ex(p.wd) + sn(p.sig)), d(co(p.wn2) + ex(p.sig) + sn(p.wd)), d(co(p.A) + ex(2 * p.sig) + sn(p.wd))])
              ],
              explain: String.raw`$(${co(p.m)}s^2+${p.b}s+${p.k})Y=${p.k}X$. Delen door $${p.m}$: $Y=\frac{${p.wn2}}{${M.polyStr([1, 2 * p.sig, p.wn2])}}$. $\omega_n=\sqrt{${p.wn2}}=${n(p.wn)}$, $\zeta=\frac{${2 * p.sig}}{2\cdot${n(p.wn)}}=${n(p.zeta)}$, $\omega_d=${p.wd}$. Dus $y(t)=\frac{${p.wn2}}{${p.wd}}${ex(p.sig)}${sn(p.wd)}$.` };
          } },
          { id: 'u18.g.msdstep', title: 'Examenvraag: stap op punt B', weight: 3, gen: function (R) {
            var p = drawMsd(R), X = R.pick([1, 2, 3, 5]);
            var Mp = Math.exp(-Math.PI * p.sig / p.wd), tp = Math.PI / p.wd;
            return { type: 'steps', intro: msdIntro(p, String.raw`Gegeven: $m=${p.m}$ kg, $b=${p.b}$ Ns/m, $k=${p.k}$ N/m. Punt B verspringt op $t=0$ met ${X} cm.`),
              parts: [
                num(String.raw`Op welke verplaatsing (cm) komt de massa uiteindelijk tot rust?`, X, 'cm'),
                num(String.raw`Wat is de gedempte frequentie $\omega_d$?`, p.wd, 'rad/s'),
                num(String.raw`Op welk tijdstip is de eerste (hoogste) piek?`, tp, 's'),
                num(String.raw`Hoe ver (cm) komt de massa maximaal?`, X * (1 + Mp), 'cm')
              ],
              explain: String.raw`$H(0)=1$ dus eindwaarde ${X} cm. $\zeta\omega_n=\frac{b}{2m}=${p.sig}$, $\omega_d=\sqrt{${p.wn2}-${p.sig * p.sig}}=${p.wd}$. $t_p=\pi/\omega_d=${n(tp)}$ s. Doorschot $e^{-\pi\zeta/\sqrt{1-\zeta^2}}=e^{-\pi\cdot${p.sig}/${p.wd}}=${n(Mp)}$, maximum $${X}(1+${n(Mp)})=${n(X * (1 + Mp))}$ cm.` };
          } },
          { id: 'u18.g.msdforce', title: 'Kracht op de massa', weight: 2, gen: function (R) {
            var p = drawMsd(R), F0 = R.pick([5, 10, 20, 50]);
            return { type: 'steps', intro: P.fig('msd', {}) + String.raw`<p>$m\ddot{y}+b\dot{y}+ky=F(t)$ met $m=${p.m}$, $b=${p.b}$, $k=${p.k}$ (SI-eenheden), beginwaarden nul.</p>`,
              parts: [
                mc(R, String.raw`Wat is $\frac{Y(s)}{F(s)}$?`, d(String.raw`\frac{1}{${M.polyStr([p.m, p.b, p.k])}}`), [d(String.raw`\frac{${p.k}}{${M.polyStr([p.m, p.b, p.k])}}`), d(String.raw`\frac{1}{${M.polyStr([p.k, p.b, p.m])}}`), d(String.raw`\frac{s}{${M.polyStr([p.m, p.b, p.k])}}`)]),
                num(String.raw`Statische uitwijking (m) bij een constante kracht van ${F0} N?`, F0 / p.k, 'm'),
                num(String.raw`$\zeta$?`, p.zeta, '')
              ],
              explain: String.raw`$Y/F=\frac{1}{${M.polyStr([p.m, p.b, p.k])}}$. Eindwaarde $F/k=${F0}/${p.k}=${n(F0 / p.k)}$ m. $\zeta=\frac{b}{2\sqrt{km}}=${n(p.zeta)}$.` };
          } },
          { id: 'u18.g.msdover', title: 'Overgedempte variant', weight: 2, gen: function (R) {
            var ab = R.sample([1, 2, 3, 4, 5, 6, 8], 2).sort(function (x, y) { return x - y; }), a = ab[0], b = ab[1], m = R.pick([1, 2, 3]);
            var c = a * b, A = c / (b - a);
            return mc(R, String.raw`Bij $m=${m}$, $b=${m * (a + b)}$, $k=${m * c}$ geldt $\frac{Y}{X}=\frac{k/m}{s^2+\frac{b}{m}s+\frac{k}{m}}$. Wat is $y(t)$ bij een impuls $x=\delta(t)$?`,
              d(co(A) + '(' + ex(a) + '-' + ex(b) + ')'),
              [d(co(A) + '(' + ex(a) + '+' + ex(b) + ')'), d(co(A) + '(' + ex(b) + '-' + ex(a) + ')'), d(co(c) + '(' + ex(a) + '-' + ex(b) + ')'), d(co(A) + ex(a) + sn(b))],
              String.raw`$Y=\frac{${c}}{(s+${a})(s+${b})}$. Overgedempt: $y=\frac{${c}}{s_1-s_2}(e^{s_1t}-e^{s_2t})$ met $s_1=-${a}$, $s_2=-${b}$.`);
          } },
          { id: 'u18.g.msdsketch', title: 'Kies de juiste schets', weight: 2, gen: function (R) {
            var wd = R.pick([3, 4, 5, 6]), sig = R.pick([0.5, 0.8, 1]);
            var wn2 = wd * wd + sig * sig;
            var o = { tEnd: 5, w: 220, h: 150 };
            function plot(G, input) { var k = { tEnd: o.tEnd, w: o.w, h: o.h, input: input }; return P.step(G, k); }
            var items = [
              plot(C.tf([wn2], [1, 2 * sig, wn2]), 'impulse'),
              plot(C.tf([wn2], [1, 2 * sig, wn2]), 'step'),
              plot(C.tf([wn2], [1, 2 * Math.sqrt(wn2), wn2]), 'impulse'),
              plot(C.tf([wn2], [1, 0, wn2]), 'impulse')
            ];
            var order = R.shuffle([0, 1, 2, 3]);
            return { type: 'mc', layout: 'grid', prompt: String.raw`Welke grafiek is de <b>impulsresponsie</b> van $\frac{${n(wn2)}}{${M.polyStr([1, 2 * sig, wn2])}}$?`,
              options: order.map(function (i) { return items[i]; }), answer: order.indexOf(0),
              explain: String.raw`Ondergedempt met kleine demping: een sinus die vanaf 0 begint, rond 0 slingert en uitsterft. De staprespons slingert rond 1.` };
          } }
        ]
      },
      /* ================= l3 closed loop ================= */
      {
        id: 'u18.l3', title: 'Type 2: gesloten lus met P en PI', minutes: 22, exam: 3,
        theory: [
          { title: 'P-regelaar rond een eerste orde', html: P.fig('loop', { c: 'K_p', g: '\\frac{1}{1+\\tau s}', h: '' }) + String.raw`<p>$$\frac{Y}{R}=\frac{K_pG}{1+K_pG}=\frac{K_p}{\tau s+1+K_p}$$</p><p>Bij een stap $R=\frac1s$:</p><p>$$y(t)=\frac{K_p}{1+K_p}\left(1-e^{-\frac{1+K_p}{\tau}t}\right)$$</p><p>Schets: stijgt als een eerste orde naar $\frac{K_p}{1+K_p}$, dus er blijft een fout over.</p>` },
          { title: 'PI-regelaar', html: String.raw`<p>$G_r=K_p+\frac{K_i}{s}=\frac{K_ps+K_i}{s}$</p><p>$$\frac{Y}{R}=\frac{K_ps+K_i}{\tau s^2+(1+K_p)s+K_i}$$</p><p>Haal de breuken in breuken weg door teller en noemer met $s(1+\tau s)$ te vermenigvuldigen.</p>` },
          { title: 'Type, fout en eindwaarde', html: String.raw`<p>Tel de integratoren in $G_rG$ (losse factoren $s$ in de noemer). PI + eerste orde = <b>type 1</b>: stapfout 0, hellingfout $\frac{1}{\lim sG_rG}$. Alleen P = type 0: hellingfout $\infty$.</p><p>Eindwaarde: $\lim_{s\to0}s\cdot\frac{Y}{R}\cdot R(s)$. Bij een stap is dat gewoon $\frac{Y}{R}$ met $s=0$.</p>` }
        ],
        questions: [
          { id: 'u18.l3.q1', type: 'tf', statement: String.raw`Met alleen een P-regelaar rond $\frac{1}{1+\tau s}$ wordt de stapfout nooit exact nul.`, answer: true, explain: String.raw`$e_{ss}=\frac{1}{1+K_p}$ nadert 0 maar bereikt het niet.` },
          { id: 'u18.l3.q2', type: 'mc', prompt: String.raw`Hoe toon je aan dat $G_rG$ van type 1 is?`, options: ['Er staat precies één losse factor s in de noemer', 'De noemer is van de eerste orde', 'De teller heeft één nulpunt', 'De eindwaarde is 1'], answer: 0, explain: 'Type = aantal integratoren (1/s) in de keten.' },
          { id: 'u18.l3.q3', type: 'tiles', prompt: String.raw`Schrijf de PI-regelaar $K_p+K_i/s$ als één breuk.`, answer: [String.raw`$(K_ps+K_i)$`, String.raw`$/$`, String.raw`$s$`], distractors: [String.raw`$(K_p+K_is)$`, String.raw`$s^2$`], explain: 'Gelijknamig maken.' },
          { id: 'u18.l3.q4', type: 'fill', text: 'Bij een hellingingang geeft een type-0 systeem een {0} fout en een type-1 systeem een {1} fout.', blanks: [{ options: ['oneindig groeiende', 'eindige constante', 'nul'], answer: 0 }, { options: ['oneindig groeiende', 'eindige constante', 'nul'], answer: 1 }], explain: 'Zie de tabel op het formuleblad.' },
          { id: 'u18.l3.q5', type: 'mc', prompt: 'Wat verandert er als je de P-versterking vergroot rond een eerste-orde proces?', options: ['Sneller en een kleinere restfout', 'Trager en een kleinere restfout', 'Sneller en een grotere restfout', 'Alleen de eindwaarde van de storing'], answer: 0, explain: String.raw`De tijdconstante wordt $\frac{\tau}{1+K_p}$.` }
        ],
        generators: [
          { id: 'u18.g.clp', title: 'Examenvraag: P-regelaar', weight: 3, gen: function (R) {
            var p = drawLoop(R), KK = p.K * p.Kp, fin = KK / (1 + KK), rate = (1 + KK) / p.tau;
            function y(a, r) { return d(co(a) + '(1-' + ex(r) + ')'); }
            return { type: 'steps', intro: loopFig(String(p.Kp), p) + String.raw`<p>Een eenheidsstap $r(t)=1$ wordt aangeboden.</p>`,
              parts: [
                mc(R, String.raw`Totale overdracht $Y/R$?`, d(String.raw`\frac{${KK}}{${co(p.tau)}s+${1 + KK}}`), [d(String.raw`\frac{${KK}}{${lin(p.tau)}}`), d(String.raw`\frac{${KK}}{${co(p.tau)}s+${KK}}`), d(String.raw`\frac{1}{${co(p.tau)}s+${1 + KK}}`)]),
                mc(R, String.raw`Tijdresponsie $y(t)$?`, y(fin, rate), [y(KK, rate), y(fin, 1 / p.tau), y(1 / (1 + KK), rate), y(fin, 1 + KK), y(KK / p.tau, rate)]),
                num(String.raw`Statische fout $e_{ss}$?`, 1 / (1 + KK), '')
              ],
              explain: String.raw`$\frac{Y}{R}=\frac{${KK}}{${co(p.tau)}s+${1 + KK}}$. Met $R=\frac1s$ en het paar $1-e^{-at}$: $y(t)=\frac{${KK}}{${1 + KK}}(1-e^{-${n(rate)}t})$. $e_{ss}=\frac{1}{1+${KK}}=${n(1 / (1 + KK))}$.` };
          } },
          { id: 'u18.g.clpi', title: 'Examenvraag: PI-regelaar', weight: 3, gen: function (R) {
            var p = drawLoop(R), KKp = p.K * p.Kp, KKi = p.K * p.Ki;
            var den = M.polyStr([p.tau, 1 + KKp, KKi]), numr = M.polyStr([KKp, KKi]);
            var ramp = 1 / KKi;
            return { type: 'steps', intro: loopFig('\\frac{' + co(p.Kp) + 's+' + p.Ki + '}{s}', p) + String.raw`<p>PI-regelaar met $K_p=${p.Kp}$ en $K_i=${p.Ki}$.</p>`,
              parts: [
                mc(R, String.raw`c) Totale overdracht $Y/R$?`, d(String.raw`\frac{${numr}}{${den}}`), [d(String.raw`\frac{${numr}}{${M.polyStr([p.tau, 1, 0])}}`), d(String.raw`\frac{${numr}}{${M.polyStr([p.tau, 1, KKi])}}`), d(String.raw`\frac{${KKi}}{${den}}`), d(String.raw`\frac{${numr}}{${M.polyStr([p.tau, 1 + KKi, KKp])}}`)]),
                num(String.raw`d) Van welk type is $G_rG$?`, 1, '', '', { abs: 0.01 }),
                num(String.raw`e) $e_{ss}$ bij een eenheidsstap?`, 0, '', '', { abs: 0.001 }),
                num(String.raw`f) Eindwaarde $\lim_{t\to\infty}y(t)$ bij een eenheidsstap?`, 1, ''),
                num(String.raw`g) $e_{ss}$ bij een hellingfunctie $r(t)=t$?`, ramp, '')
              ],
              explain: String.raw`$G_rG=\frac{${p.K}(${M.polyStr([p.Kp, p.Ki])})}{s(${lin(p.tau)})}$: één integrator, type 1. $\frac{Y}{R}=\frac{${numr}}{${den}}$. Stapfout 0, eindwaarde $\frac{${KKi}}{${KKi}}=1$. Hellingfout $\frac{1}{\lim sG_rG}=\frac{1}{${KKi}}=${n(ramp)}$.` };
          } },
          { id: 'u18.g.clramp', title: 'Hellingfout: P of PI?', weight: 2, gen: function (R) {
            var p = drawLoop(R), pi = R.bool();
            var right = pi ? n(1 / (p.K * p.Ki)) : '∞';
            return mc(R, String.raw`Proces $\frac{${p.K}}{${lin(p.tau)}}$ met $K_p=${p.Kp}$ en $K_i=${pi ? p.Ki : 0}$, eenheidsterugkoppeling. Wat is $e_{ss}$ bij $r(t)=t$?`, right,
              ['0', pi ? '∞' : n(1 / (1 + p.K * p.Kp)), n(1 / (p.K * p.Kp)), n(1 / (1 + p.K * p.Kp)), n(p.K * p.Ki)],
              pi ? String.raw`Type 1: $e_{ss}=\frac{1}{K\cdot K_i}=\frac{1}{${p.K * p.Ki}}=${right}$.` : String.raw`Met $K_i=0$ is er geen integrator (type 0): de hellingfout is oneindig.`);
          } },
          { id: 'u18.g.clfinal', title: 'Eindwaarde bij een stapgrootte', weight: 2, gen: function (R) {
            var p = drawLoop(R), A = R.pick([2, 5, 10, 20]), pi = R.bool();
            var v = pi ? A : A * p.K * p.Kp / (1 + p.K * p.Kp);
            return num(String.raw`Proces $\frac{${p.K}}{${lin(p.tau)}}$ met ${pi ? String.raw`PI-regelaar ($K_p=${p.Kp}$, $K_i=${p.Ki}$)` : String.raw`P-regelaar $K_p=${p.Kp}$`}. Het setpoint springt naar ${A}. Waar eindigt $y$?`, v, '',
              pi ? String.raw`De integrator maakt de stapfout nul: $y\to${A}$.` : String.raw`$y(\infty)=${A}\cdot\frac{K_pK}{1+K_pK}=${A}\cdot\frac{${p.K * p.Kp}}{${1 + p.K * p.Kp}}=${n(v)}$.`);
          } },
          { id: 'u18.g.cldesign', title: 'Kies Kp voor een eis', weight: 2, gen: function (R) {
            var K = R.pick([1, 2, 4, 5]), tau = R.pick([1, 2, 5, 10]), pct = R.pick([2, 4, 5, 10, 20]);
            if (R.bool()) {
              var Kp = (100 / pct - 1) / K;
              return num(String.raw`Proces $\frac{${K}}{${lin(tau)}}$ met P-regelaar. Welke $K_p$ geeft een stapfout van precies ${pct} %?`, Kp, '',
                String.raw`$\frac{1}{1+${K}K_p}=${n(pct / 100)}$ → $K_p=${n(Kp)}$.`);
            }
            var f = R.pick([2, 4, 5, 10]), Kp2 = (f - 1) / K;
            return num(String.raw`Proces $\frac{${K}}{${lin(tau)}}$ met P-regelaar. Welke $K_p$ maakt de gesloten lus ${f} keer zo snel als het proces zelf?`, Kp2, '',
              String.raw`Tijdconstante gesloten lus $\frac{\tau}{1+${K}K_p}$, dus $1+${K}K_p=${f}$ → $K_p=${n(Kp2)}$.`);
          } }
        ]
      },
      /* ================= l4 filters ================= */
      {
        id: 'u18.l4', title: 'Type 3: RL- en RC-filter', minutes: 18, exam: 3,
        theory: [
          { title: 'Spanningsdeler in s', html: String.raw`<p>Gebruik de impedanties $R$, $sL$ en $\frac{1}{sC}$ en pas de spanningsdeler toe.</p><p>RL-laagdoorlaat (spoel in serie, uitgang over $R$):</p>` + P.fig('rl-lp', {}) + String.raw`<p>$$\frac{U_o}{U_i}=\frac{R}{R+sL}=\frac{R/L}{s+R/L}$$</p><p>RC-laagdoorlaat: $\frac{1}{1+sRC}$. CR-hoogdoorlaat: $\frac{sRC}{1+sRC}$.</p>` },
          { title: 'Kantelfrequentie en staprespons', html: String.raw`<p>RL: $\omega_c=\frac{R}{L}$ dus $R=\omega_cL=2\pi f_cL$.</p><p>RC: $\omega_c=\frac{1}{RC}$ dus $R=\frac{1}{2\pi f_cC}$.</p><p>Staprespons laagdoorlaat: $u_o(t)=1-e^{-\omega_ct}$. Hoogdoorlaat: $u_o(t)=e^{-\omega_ct}$.</p>` }
        ],
        questions: [
          { id: 'u18.l4.q1', type: 'mc', figure: P.fig('rl-lp', {}), prompt: 'Wat voor filter is dit?', options: ['Laagdoorlaat', 'Hoogdoorlaat', 'Banddoorlaat', 'Bandsper'], answer: 0, explain: 'De spoel houdt hoge frequenties tegen voordat ze de weerstand bereiken.' },
          { id: 'u18.l4.q2', type: 'mc', figure: P.fig('cr-hp', {}), prompt: 'Wat voor filter is dit?', options: ['Hoogdoorlaat', 'Laagdoorlaat', 'Integrator', 'Banddoorlaat'], answer: 0, explain: 'De condensator in serie blokkeert gelijkspanning.' },
          { id: 'u18.l4.q3', type: 'match', prompt: 'Koppel component en impedantie in het s-domein.', pairs: [['weerstand', String.raw`$R$`], ['spoel', String.raw`$sL$`], ['condensator', String.raw`$\frac{1}{sC}$`]], explain: 'Beginwaarden nul.' },
          { id: 'u18.l4.q4', type: 'tf', statement: String.raw`$f_c=10$ kHz betekent $\omega_c=10\,000$ rad/s.`, answer: false, explain: String.raw`$\omega_c=2\pi f_c\approx62\,800$ rad/s.` },
          { id: 'u18.l4.q5', type: 'tiles', prompt: 'Bouw de formule voor R in een RL-laagdoorlaat.', answer: [String.raw`$R=$`, String.raw`$2\pi$`, String.raw`$f_c$`, String.raw`$L$`], distractors: [String.raw`$/C$`, String.raw`$1/$`, String.raw`$C$`], explain: String.raw`$\omega_c=R/L$.` }
        ],
        generators: [
          { id: 'u18.g.rl', title: 'Examenvraag: RL-filter', weight: 3, gen: function (R) {
            var L, f, i;
            for (i = 0; i < 20; i++) { L = R.pick(HENRY); f = R.pick(FREQ); if (!(L === 1e-3 && f === 10000)) break; }
            var Rv = 2 * Math.PI * f * L, tau = L / Rv;
            return { type: 'steps', intro: P.fig('rl-lp', {}) + String.raw`<p>Het filter moet een kantelfrequentie van ${F.si(f, 'Hz')} krijgen. Je hebt een spoel van ${F.si(L, 'H')}.</p>`,
              parts: [
                mc(R, String.raw`a) Overdracht $U_o/U_i$?`, d(String.raw`\frac{R/L}{s+R/L}`), [d(String.raw`\frac{s}{s+R/L}`), d(String.raw`\frac{L/R}{s+L/R}`), d(String.raw`\frac{1}{1+sRL}`)]),
                num(String.raw`b) Welke weerstand (Ω) heb je nodig?`, Rv, 'Ω'),
                mc(R, String.raw`c) $u_o(t)$ bij een eenheidsstap op de ingang?`, d(String.raw`1-e^{-\frac{R}{L}t}`), [d(String.raw`e^{-\frac{R}{L}t}`), d(String.raw`1-e^{-\frac{L}{R}t}`), d(String.raw`\frac{R}{L}e^{-\frac{R}{L}t}`)]),
                num(String.raw`Na hoeveel tijd (in µs) is de uitgang op 63 %?`, tau * 1e6, 'µs')
              ],
              explain: String.raw`$\frac{U_o}{U_i}=\frac{R}{R+sL}$. $R=2\pi f_cL=2\pi\cdot${n(f)}\cdot${n(L)}=${n(Rv)}$ Ω. Staprespons $1-e^{-Rt/L}$. $\tau=L/R=${n(tau * 1e6)}$ µs.` };
          } },
          { id: 'u18.g.rc', title: 'Examenvraag: RC-filter', weight: 3, gen: function (R) {
            var Cc = R.pick(FARAD), f = R.pick(FREQ), U = R.pick([5, 10, 12, 24]);
            var Rv = 1 / (2 * Math.PI * f * Cc), tau = Rv * Cc, k = R.pick([1, 2, 3]);
            var u = U * (1 - Math.exp(-k));
            return { type: 'steps', intro: P.fig('rc-lp', {}) + String.raw`<p>$C=$ ${F.si(Cc, 'F')}, gewenste kantelfrequentie ${F.si(f, 'Hz')}.</p>`,
              parts: [
                mc(R, String.raw`Overdracht $U_o/U_i$?`, d(String.raw`\frac{1}{1+sRC}`), [d(String.raw`\frac{sRC}{1+sRC}`), d(String.raw`\frac{1}{1+sR/C}`), d(String.raw`\frac{sC}{R+sC}`)]),
                num(String.raw`Benodigde $R$ (Ω)?`, Rv, 'Ω'),
                num(String.raw`De ingang springt naar ${U} V. Uitgangsspanning na $t=${k === 1 ? '' : k}\tau$?`, u, 'V')
              ],
              explain: String.raw`$R=\frac{1}{2\pi f_cC}=\frac{1}{2\pi\cdot${n(f)}\cdot${n(Cc)}}=${n(Rv)}$ Ω. $\tau=RC$ = ${F.si(tau, 's')}. $u_o=${U}(1-e^{-${k}})=${n(u)}$ V.` };
          } },
          { id: 'u18.g.hp', title: 'Hoogdoorlaat', weight: 2, gen: function (R) {
            var Rv = R.nice(1000, 47000), Cc = R.pick([100e-9, 1e-6, 4.7e-6, 10e-6]), tau = Rv * Cc, k = R.pick([0.5, 1, 2, 3]), U = R.pick([5, 10, 12]);
            var u = U * Math.exp(-k);
            var q = num(String.raw`$R=$ ${F.si(Rv, 'Ω')}, $C=$ ${F.si(Cc, 'F')}. De ingang springt van 0 naar ${U} V. Hoe groot is $u_o$ na ${F.si(k * tau, 's')}?`, u, 'V',
              String.raw`Hoogdoorlaat: $u_o=${U}e^{-t/RC}$. $RC$ = ${F.si(tau, 's')}, dus $t/RC=${n(k)}$ en $u_o=${n(u)}$ V.`);
            q.figure = P.fig('cr-hp', {});
            return q;
          } },
          { id: 'u18.g.compfc', title: 'Component of kantelfrequentie', weight: 2, gen: function (R) {
            var Rv = R.nice(10, 10000), L = R.pick(HENRY), f = R.pick(FREQ);
            if (R.bool()) {
              var Lneed = Rv / (2 * Math.PI * f);
              return num(String.raw`RL-laagdoorlaat met $R=$ ${F.si(Rv, 'Ω')} en gewenste $f_c=$ ${F.si(f, 'Hz')}. Welke spoel in mH?`, Lneed * 1000, 'mH',
                String.raw`$L=\frac{R}{2\pi f_c}=\frac{${n(Rv)}}{2\pi\cdot${n(f)}}=${n(Lneed * 1000)}$ mH.`);
            }
            return num(String.raw`RL-laagdoorlaat met $R=$ ${F.si(Rv, 'Ω')} en $L=$ ${F.si(L, 'H')}. Kantelfrequentie in Hz?`, Rv / (2 * Math.PI * L), 'Hz',
              String.raw`$f_c=\frac{R}{2\pi L}=${n(Rv / (2 * Math.PI * L))}$ Hz.`);
          } }
        ]
      },
      /* ================= l5 zeta / resonance ================= */
      {
        id: 'u18.l5', title: 'Type 4: demping en resonantie', minutes: 14, exam: 3,
        theory: [
          { title: 'Vergelijk met de standaardvorm', html: String.raw`<p>$$\frac{1}{s^2+as+b}\;\leftrightarrow\;\frac{1}{s^2+2\zeta\omega_ns+\omega_n^2}$$</p><p>Dus $\omega_n=\sqrt{b}$ en $a=2\zeta\omega_n$.</p><p>Resonantiefrequentie: $\omega_r=\omega_n\sqrt{1-2\zeta^2}$ in rad/s, en $f_r=\frac{\omega_r}{2\pi}$ in Hz.</p>` },
          { title: 'Voorbeeld', html: String.raw`<p>$\frac{1}{s^2+as+400}$ met $\zeta=0{,}2$: $\omega_n=20$, $a=2\cdot0{,}2\cdot20=8$. $\omega_r=20\sqrt{1-0{,}08}=19{,}2$ rad/s $=3{,}05$ Hz.</p>` }
        ],
        questions: [
          { id: 'u18.l5.q1', type: 'tf', statement: String.raw`In $\frac{1}{s^2+as+b}$ is $\omega_n=b$.`, answer: false, explain: String.raw`$\omega_n=\sqrt{b}$.` },
          { id: 'u18.l5.q2', type: 'mc', prompt: 'Het resultaat is ωr = 31 rad/s, maar er wordt Hz gevraagd. Wat doe je?', options: [String.raw`Delen door $2\pi$`, String.raw`Vermenigvuldigen met $2\pi$`, 'Niets', 'De wortel nemen'], answer: 0, explain: String.raw`$f=\omega/2\pi$.` },
          { id: 'u18.l5.q3', type: 'mc', prompt: String.raw`Wat gebeurt er met de demping als je $a$ verdubbelt (en $b$ gelijk houdt)?`, options: [String.raw`$\zeta$ verdubbelt`, String.raw`$\zeta$ halveert`, String.raw`$\omega_n$ verdubbelt`, 'Niets'], answer: 0, explain: String.raw`$\zeta=\frac{a}{2\sqrt{b}}$.` },
          { id: 'u18.l5.q4', type: 'tiles', prompt: String.raw`Bouw de formule voor $a$.`, answer: [String.raw`$a=$`, String.raw`$2$`, String.raw`$\zeta$`, String.raw`$\sqrt{b}$`], distractors: [String.raw`$b$`, String.raw`$\zeta^2$`, String.raw`$/2$`], explain: String.raw`$a=2\zeta\omega_n$.` }
        ],
        generators: [
          { id: 'u18.g.zeta', title: 'Examenvraag: a en resonantie', weight: 3, gen: function (R) {
            var b, z, i;
            for (i = 0; i < 20; i++) { b = R.pick([25, 100, 200, 400, 500, 900, 1600, 2000, 2500, 5000, 10000]); z = R.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6]); if (!(b === 1000 && z === 0.5)) break; }
            var wn = Math.sqrt(b), a = 2 * z * wn, wr = wn * Math.sqrt(1 - 2 * z * z);
            return { type: 'steps', intro: String.raw`<p>Een systeem heeft de overdracht</p>$$\frac{U_o}{U_i}=\frac{1}{s^2+as+${b}}$$<p>De relatieve demping moet ${n(z)} zijn.</p>`,
              parts: [num(String.raw`a) Welke waarde heeft $a$?`, a, ''), num(String.raw`b) Resonantiefrequentie in Hz?`, wr / (2 * Math.PI), 'Hz')],
              explain: String.raw`$\omega_n=\sqrt{${b}}=${n(wn)}$, $a=2\cdot${n(z)}\cdot${n(wn)}=${n(a)}$. $\omega_r=${n(wn)}\sqrt{1-2\cdot${n(z)}^2}=${n(wr)}$ rad/s, dus $f_r=${n(wr / (2 * Math.PI))}$ Hz.` };
          } },
          { id: 'u18.g.zetaback', title: 'ζ en ωr uit de overdracht', weight: 3, gen: function (R) {
            var wn = R.pick([4, 5, 8, 10, 20, 25, 40, 50]), z = R.pick([0.05, 0.1, 0.2, 0.3, 0.4, 0.5]), sc = R.pick([1, 2, 4, 5]);
            var den = M.polyStr([sc, sc * 2 * z * wn, sc * wn * wn]), wr = wn * Math.sqrt(1 - 2 * z * z);
            return { type: 'steps', intro: String.raw`<p>Gegeven $G(s)=\frac{${sc * wn * wn}}{${den}}$.</p>`,
              parts: [num(String.raw`$\omega_n$?`, wn, 'rad/s'), num(String.raw`$\zeta$?`, z, ''), num(String.raw`$\omega_r$ in rad/s?`, wr, 'rad/s'), num(String.raw`$f_r$ in Hz?`, wr / (2 * Math.PI), 'Hz')],
              explain: String.raw`Deel door ${sc}: $s^2+${n(2 * z * wn)}s+${wn * wn}$. $\omega_n=${wn}$, $\zeta=\frac{${n(2 * z * wn)}}{2\cdot${wn}}=${n(z)}$, $\omega_r=${n(wr)}$ rad/s $=${n(wr / (2 * Math.PI))}$ Hz.` };
          } },
          { id: 'u18.g.rlc', title: 'RLC-kring ontwerpen', weight: 2, gen: function (R) {
            var L = R.pick([1e-3, 10e-3, 100e-3]), Cc = R.pick([100e-9, 1e-6, 10e-6]), z = R.pick([0.2, 0.5, 0.707, 1]);
            var wn = 1 / Math.sqrt(L * Cc), Rv = 2 * z * Math.sqrt(L / Cc);
            var q = num(String.raw`RLC-kring met $\frac{U_o}{U_i}=\frac{1/LC}{s^2+\frac{R}{L}s+\frac{1}{LC}}$, $L=$ ${F.si(L, 'H')}, $C=$ ${F.si(Cc, 'F')}. Welke $R$ (Ω) geeft $\zeta=${n(z)}$?`, Rv, 'Ω',
              String.raw`$\omega_n=\frac{1}{\sqrt{LC}}=${n(wn)}$ rad/s en $\frac{R}{L}=2\zeta\omega_n$, dus $R=2\cdot${n(z)}\cdot${n(wn)}\cdot${n(L)}=${n(Rv)}$ Ω.`);
            q.figure = P.fig('rlc-series', {});
            return q;
          } },
          { id: 'u18.g.hasres', title: 'Is er een resonantiepiek?', weight: 1, gen: function (R) {
            var wn = R.pick([2, 3, 5, 10, 20]), z = R.pick([0.1, 0.3, 0.5, 0.6, 0.8, 1, 1.5]);
            return { type: 'tf', statement: String.raw`$\frac{1}{${M.polyStr([1, 2 * z * wn, wn * wn])}}$ heeft een resonantiepiek in het Bodediagram.`, answer: z < Math.SQRT1_2,
              explain: String.raw`$\zeta=\frac{${n(2 * z * wn)}}{2\cdot${wn}}=${n(z)}$. Een piek is er alleen als $\zeta\lt0{,}707$.` };
          } }
        ]
      },
      /* ================= l6 mock exam ================= */
      {
        id: 'u18.l6', title: 'Proeftentamen', minutes: 90, exam: 3, mode: 'exam', size: 12, timed: 90,
        theory: [
          { title: 'Zo werkt het', html: String.raw`<p>12 gemengde vragen uit het hele tentamen, met een klok van 90 minuten. Je ziet de uitwerkingen pas aan het eind. Pak kladpapier, een wetenschappelijke rekenmachine en open het formuleblad.</p>` }
        ],
        pool: [
          'u18.g.msdimp', 'u18.g.msdstep', 'u18.g.msdover', 'u18.g.clp', 'u18.g.clpi', 'u18.g.clramp', 'u18.g.rl', 'u18.g.rc', 'u18.g.zeta', 'u18.g.zetaback',
          'u18.g.impulse', 'u18.g.case',
          'u12.g.amp1', 'u12.g.phase1', 'u12.g.bodepick1', 'u12.g.slopes', 'u12.g.wr',
          'u13.g.stable3', 'u13.g.am', 'u13.g.pm', 'u13.g.znfull', 'u13.g.lambdak',
          'u07.g.msdsteps', 'u07.g.filtersteps', 'u09.g.fbtf', 'u09.g.disturb', 'u10.g.pess', 'u10.g.totitd',
          'u04.g.classify', 'u05.g.pfsteps', 'u05.g.fvt', 'u05.g.ode1',
          'u06.g.steps1', 'u06.g.chars', 'u06.g.exam', 'u06.g.zetaA', 'u06.g.frHz',
          'u11.g.stable', 'u11.g.type', 'u11.g.e0', 'u11.g.e1', 'u11.g.yfinal', 'u11.g.kpmin'
        ]
      }
    ]
  });
})();
