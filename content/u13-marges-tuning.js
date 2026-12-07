/* u13 — Stabiliteitsmarges en PID-tuning */
(function () {
  'use strict';
  var M = DS.M, F = DS.F, C = DS.C, P = DS.P, Q = DS.Q;
  var n = function (x, s) { return F.num(x, s); };
  var DEG = 180 / Math.PI;
  var ZN = { P: { k: 0.5 }, PI: { k: 0.45, ti: 0.85 }, PID: { k: 0.6, ti: 0.5, td: 0.125 } };

  /* ---------- helpers ---------- */
  function num(prompt, answer, unit, explain, tol) {
    var q = { type: 'num', prompt: prompt, answer: answer, explain: explain };
    if (unit) q.unit = unit;
    if (tol) q.tol = tol;
    return q;
  }
  function mc(R, prompt, right, wrong, explain, extra) {
    var opts = [right];
    wrong.forEach(function (w) { if (opts.length < 4 && opts.indexOf(w) < 0) opts.push(w); });
    opts = R.shuffle(opts);
    var q = { type: 'mc', prompt: prompt, options: opts, answer: opts.indexOf(right), explain: explain };
    if (extra) Object.keys(extra).forEach(function (k) { q[k] = extra[k]; });
    return q;
  }
  function db(x) { return 20 * Math.log10(x); }
  function logspace(a, b, count) {
    var out = [], la = Math.log10(a), lb = Math.log10(b);
    for (var i = 0; i < count; i++) out.push(Math.pow(10, la + (lb - la) * i / (count - 1)));
    return out;
  }
  /* first crossing frequency of w*L + atan(w*T) = pi */
  function wPiDelay(T, L) {
    var lo = 0, hi = Math.PI / L;
    for (var i = 0; i < 60; i++) {
      var m = (lo + hi) / 2;
      if (m * L + Math.atan(m * T) < Math.PI) lo = m; else hi = m;
    }
    return (lo + hi) / 2;
  }
  function sRound(x) { return Number(x.toPrecision(3)); }
  function oscPlot(T0, amp) {
    var t = [], y = [];
    for (var i = 0; i <= 240; i++) {
      var x = 2.5 * T0 * i / 240;
      t.push(x); y.push(amp * (1 - Math.cos(2 * Math.PI * x / T0)));
    }
    return P.line({ series: [{ x: t, y: y }], xlabel: 't (s)', ylabel: 'y', ymin: 0, ymax: 2.7 * amp,
      markers: [{ x: T0 / 2, y: 2 * amp, label: n(T0 / 2) + ' s' }, { x: 3 * T0 / 2, y: 2 * amp, label: n(3 * T0 / 2) + ' s' }] });
  }
  function fopdtPlot(L, T, Ys, unit) {
    var t = [], y = [], end = L + 5 * T;
    for (var i = 0; i <= 200; i++) {
      var x = end * i / 200;
      t.push(x); y.push(x < L ? 0 : Ys * (1 - Math.exp(-(x - L) / T)));
    }
    return P.line({ series: [{ x: t, y: y }], xlabel: 't (' + unit + ')', ylabel: 'y', ymin: 0, ymax: Ys * 1.25,
      hlines: [{ y: Ys, label: 'Y_s = ' + n(Ys) }],
      vlines: [{ x: L }, { x: L + T }],
      markers: [{ x: L, y: 0, label: n(L) }, { x: L + T, y: Ys * 0.632, label: '63 % bij t = ' + n(L + T) }] });
  }
  /* two panels with the values at wc and wpi written next to the curve */
  function marginPlot(G, wc, wpi, dbAtPi, phAtC) {
    var ws = logspace(Math.min(wc, wpi) / 8, Math.max(wc, wpi) * 8, 90);
    var b = C.bode(G, ws);
    return P.line({ series: [{ x: ws, y: b.dB }], xlog: true, ylabel: '|G_k| (dB)', hlines: [{ y: 0 }],
      vlines: [{ x: wc, label: '\\omega_c' }, { x: wpi, label: '\\omega_\\pi' }], markers: [{ x: wpi, y: dbAtPi, label: n(dbAtPi) + ' dB' }], h: 170 }) +
      P.line({ series: [{ x: ws, y: b.phaseDeg }], xlog: true, ylabel: 'fase (°)', xlabel: '\\omega', hlines: [{ y: -180 }],
        vlines: [{ x: wc }, { x: wpi }], markers: [{ x: wc, y: phAtC, label: n(phAtC) + '°' }], h: 170 });
  }

  DS.registerUnit({
    id: 'u13', order: 13, title: 'Stabiliteitsmarges en PID-tuning', subtitle: 'Hoe ver van instabiel?',
    color: '#F2711C', icon: '🎛', track: 'exam', examWeight: 2,
    lessons: [
      /* ================= l1 ================= */
      {
        id: 'u13.l1', title: 'Vereenvoudigd Nyquistcriterium', minutes: 14, exam: 2,
        theory: [
          { title: 'Lusoverdracht (open loop gain)', html: String.raw`<p>De <b>lusoverdracht</b> is alles wat je tegenkomt als je één keer de lus rondgaat:</p><p>$$G_k(s)=G_r(s)\cdot G_p(s)\cdot G_s(s)$$</p><p>(regelaar, proces, sensor). Verwar dit niet met de totale overdracht $\frac{Y}{R}=\frac{G_rG_p}{1+G_k}$.</p>` + P.fig('loop', { c: 'G_r', g: 'G_p', h: 'G_s' }) },
          { title: 'Wanneer wordt het instabiel?', html: String.raw`<p>Stel dat bij frequentie $\omega_\pi$ de lus $-180\deg$ draait. De minpool in het sommatiepunt draait nog eens $180\deg$: het signaal komt precies <b>in fase</b> terug.</p><ul><li>$\abs{G_k(j\omega_\pi)}\ge1$: de trilling houdt aan of groeit → niet stabiel</li><li>$\abs{G_k(j\omega_\pi)}\lt1$: de trilling dooft uit → <b>stabiel</b></li></ul><p>Dit is het vereenvoudigde Nyquistcriterium: teken de Bodeplot van $G_k$, zoek $\omega_\pi$ (fase $-180\deg$) en controleer de versterking daar.</p>` },
          { title: 'Dode tijd is gevaarlijk', html: String.raw`<p>Dode tijd $e^{-sL}$ voegt $-\omega L$ rad fase toe zonder de versterking te verlagen. Daardoor wordt $-180\deg$ al snel bereikt en kan een verder braaf systeem instabiel worden.</p>` }
        ],
        questions: [
          { id: 'u13.l1.q1', type: 'tiles', prompt: 'Bouw de lusoverdracht.', answer: [String.raw`$G_k=$`, String.raw`$G_r$`, String.raw`$\cdot\,G_p$`, String.raw`$\cdot\,G_s$`], distractors: [String.raw`$/(1+G_rG_p)$`, String.raw`$+\,G_s$`], explain: 'Alle blokken in de lus vermenigvuldigen.' },
          { id: 'u13.l1.q2', type: 'mc', prompt: String.raw`Het vereenvoudigde Nyquistcriterium: de gesloten lus is stabiel als...`, options: [String.raw`$\abs{G_k(j\omega_\pi)}\lt1$`, String.raw`$\abs{G_k(j\omega_\pi)}\gt1$`, String.raw`$\abs{G_{tot}(j\omega_\pi)}\lt1$`, String.raw`$\angle G_k(0)\lt-180\deg$`], answer: 0, explain: 'Bij de frequentie met −180° moet de rondgaande versterking kleiner dan 1 zijn.' },
          { id: 'u13.l1.q3', type: 'tf', statement: String.raw`Voor het Nyquistcriterium gebruik je de totale overdracht $Y/R$.`, answer: false, explain: String.raw`Je gebruikt de lusoverdracht $G_k$. Voor de poolmethode gebruik je juist de totale overdracht.` },
          { id: 'u13.l1.q4', type: 'tf', statement: String.raw`Een eerste- of tweede-orde lus zonder dode tijd kan met alleen een P-regelaar niet instabiel worden.`, answer: true, explain: String.raw`De fase komt niet voorbij $-180\deg$ (tweede orde nadert het alleen voor $\omega\to\infty$, met versterking 0).` },
          { id: 'u13.l1.q5', type: 'order', prompt: 'Stabiliteit controleren met een Bodeplot: zet op volgorde.', items: [String.raw`Bepaal de lusoverdracht $G_k$`, String.raw`Teken de Bodeplot van $G_k$`, String.raw`Zoek $\omega_\pi$ waar de fase $-180\deg$ is`, String.raw`Controleer of $\abs{G_k(j\omega_\pi)}\lt1$ (onder 0 dB)`], explain: 'Boven 0 dB bij ω_π betekent instabiel.' }
        ],
        generators: [
          { id: 'u13.g.wpi3', title: 'ω_π bij drie gelijke polen', weight: 2, gen: function (R) {
            var a = R.pick([0.5, 1, 2, 3, 4, 5, 10]), K = R.int(1, 12) * a * a * a;
            return num(String.raw`$G_k(s)=\frac{${n(K)}}{(s+${n(a)})^3}$. Bij welke frequentie $\omega_\pi$ is de fase $-180\deg$?`, a * Math.sqrt(3), 'rad/s',
              String.raw`Elke pool moet $60\deg$ leveren: $\arctan(\omega/${n(a)})=60\deg$, dus $\omega_\pi=${n(a)}\sqrt3=${n(a * Math.sqrt(3))}$ rad/s.`);
          } },
          { id: 'u13.g.mag3', title: 'Lusversterking bij ω_π', weight: 2, gen: function (R) {
            var a = R.pick([1, 2, 3, 4, 5]), fac = R.pick([0.25, 0.5, 0.75, 1.5, 2, 3]), K = fac * 8 * a * a * a;
            return num(String.raw`$G_k(s)=\frac{${n(K)}}{(s+${a})^3}$ heeft $\omega_\pi=${a}\sqrt3$. Hoe groot is $\abs{G_k(j\omega_\pi)}$?`, fac, '',
              String.raw`$\abs{j\omega_\pi+${a}}=\sqrt{3\cdot${a * a}+${a * a}}=${2 * a}$, dus $\abs{G_k}=\frac{${n(K)}}{${2 * a}^3}=${n(fac)}$. ${fac < 1 ? 'Kleiner dan 1: stabiel.' : 'Groter dan 1: instabiel.'}`);
          } },
          { id: 'u13.g.stable3', title: 'Stabiel of niet?', weight: 3, gen: function (R) {
            var a = R.pick([1, 2, 3, 4]), fac = R.pick([0.2, 0.5, 0.8, 0.9, 1.2, 1.5, 2, 4]), K = fac * 8 * a * a * a;
            return { type: 'tf', statement: String.raw`De gesloten lus met $G_k(s)=\frac{${n(K)}}{(s+${a})^3}$ is stabiel.`, answer: fac < 1,
              explain: String.raw`$\omega_\pi=${a}\sqrt3$ en $\abs{G_k(j\omega_\pi)}=\frac{K}{8a^3}=\frac{${n(K)}}{${8 * a * a * a}}=${n(fac)}$, ${fac < 1 ? 'dus kleiner dan 1: stabiel' : 'dus groter dan 1: instabiel'}.` };
          } },
          { id: 'u13.g.kcrit', title: 'Grootste toelaatbare versterking', weight: 2, gen: function (R) {
            var ab = R.sample([1, 2, 4, 5, 8, 10], 2), a = ab[0], b = ab[1], integ = R.bool();
            if (integ) {
              var kc = a * b * (a + b);
              return num(String.raw`$G_k(s)=\frac{K}{s(s+${a})(s+${b})}$. Boven welke waarde van $K$ wordt de gesloten lus instabiel? (Tip: $\omega_\pi=\sqrt{${a}\cdot${b}}$.)`, kc, '',
                String.raw`Bij $\omega_\pi=\sqrt{ab}$ is $\abs{G_k}=\frac{K}{ab(a+b)}$. Grens bij 1: $K=${a}\cdot${b}\cdot(${a}+${b})=${kc}$.`);
            }
            var c = R.pick([1, 2, 3, 5]);
            var k3 = 8 * c * c * c;
            return num(String.raw`$G_k(s)=\frac{K}{(s+${c})^3}$. Boven welke $K$ wordt de gesloten lus instabiel?`, k3, '',
              String.raw`$\omega_\pi=${c}\sqrt3$, $\abs{G_k}=\frac{K}{(2\cdot${c})^3}$. Grens: $K=${k3}$.`);
          } },
          { id: 'u13.g.delayint', title: 'Integrator met dode tijd', weight: 2, gen: function (R) {
            var L = R.pick([0.1, 0.2, 0.5, 1, 2, 4]), fac = R.pick([0.25, 0.5, 0.8, 1.25, 2]);
            var wpi = Math.PI / (2 * L), K = sRound(fac * wpi);
            if (R.bool()) {
              return num(String.raw`$G_k(s)=\frac{${n(K)}\,e^{-${n(L)}s}}{s}$. Bij welke $\omega$ is de fase $-180\deg$?`, wpi, 'rad/s',
                String.raw`De integrator geeft $-90\deg$; de dode tijd moet de andere $90\deg$ leveren: $\omega L=\frac{\pi}{2}$, dus $\omega_\pi=\frac{\pi}{2\cdot${n(L)}}=${n(wpi)}$ rad/s.`);
            }
            return { type: 'tf', statement: String.raw`De gesloten lus met $G_k(s)=\frac{${n(K)}\,e^{-${n(L)}s}}{s}$ is stabiel.`, answer: K < wpi,
              explain: String.raw`$\omega_\pi=\frac{\pi}{2L}=${n(wpi)}$ en $\abs{G_k(j\omega_\pi)}=\frac{${n(K)}}{${n(wpi)}}=${n(K / wpi)}$ (${K < wpi ? 'kleiner' : 'groter'} dan 1).` };
          } }
        ]
      },
      /* ================= l2 ================= */
      {
        id: 'u13.l2', title: 'Amplitude-, fase- en dodetijdsmarge', minutes: 15, exam: 2,
        theory: [
          { title: 'Marges: veilig wegblijven', html: String.raw`<p><b>Amplitudemarge</b> (gain margin): hoeveel keer de versterking nog mag toenemen.</p><p>$$A_m=\frac{1}{\abs{G_k(j\omega_\pi)}}$$</p><p><b>Fasemarge</b> (phase margin): hoeveel graden er nog bij mogen bij de <b>crossoverfrequentie</b> $\omega_c$, waar $\abs{G_k}=1$ (0 dB).</p><p>$$\varphi_m=180\deg+\angle G_k(j\omega_c)$$</p><p>Vuistregel: $A_m$ ongeveer 2 à 5 keer (6 tot 14 dB).</p>` },
          { title: 'Dodetijdsmarge', html: String.raw`<p>Hoeveel extra dode tijd past er nog in de lus?</p><p>$$L_m=\frac{\varphi_m\;(\text{in rad})}{\omega_c}$$</p>` },
          { title: 'Marges in het Nyquistdiagram', html: String.raw`<p>Kijk waar de kromme van $G_k$ de negatieve reële as snijdt (op afstand $K_m$ van de oorsprong): $A_m=\frac{1}{K_m}$. Kijk waar hij de eenheidscirkel snijdt: de hoek tot de negatieve reële as is $\varphi_m$. Stabiel betekent dat de kromme <b>rechts</b> langs het punt −1 loopt.</p>` + P.nyquist(C.tf([4], [1, 3, 3, 1])) },
          { title: 'Gesloten-lus Bode', html: String.raw`<p>Het Bodediagram van $G_{tot}=Y/R$ is bij lage frequenties meestal 1 (0 dB): de uitgang volgt het setpoint. Rond $\omega_p$ zit een <b>resonantiepiek</b> $M_p$; een hoge piek betekent kleine stabiliteitsmarges. De <b>bandbreedte</b> $\omega_b$ (−3 dB) zegt hoe snel het systeem is.</p>` }
        ],
        questions: [
          { id: 'u13.l2.q1', type: 'match', prompt: 'Koppel het begrip aan de definitie.', pairs: [[String.raw`$\omega_c$`, String.raw`frequentie waar $\abs{G_k}=1$`], [String.raw`$\omega_\pi$`, String.raw`frequentie waar $\angle G_k=-180\deg$`], [String.raw`$A_m$`, String.raw`$1/\abs{G_k(j\omega_\pi)}$`], [String.raw`$\varphi_m$`, String.raw`$180\deg+\angle G_k(j\omega_c)$`]], explain: 'Amplitudemarge lees je af bij ω_π, fasemarge bij ω_c.' },
          { id: 'u13.l2.q2', type: 'mc', prompt: 'Een lus heeft een amplitudemarge van 1,1 keer. Wat verwacht je van de staprespons?', options: ['Veel doorschot, slingert lang na', 'Kruipend zonder doorschot', 'Direct instabiel', 'Geen invloed op de staprespons'], answer: 0, explain: 'Stabiel, maar vlak bij de grens: slecht gedempt.' },
          { id: 'u13.l2.q3', type: 'tf', statement: 'Een negatieve fasemarge betekent dat de gesloten lus instabiel is (voor gewone systemen).', answer: true, explain: 'Dan is de fase bij ω_c al voorbij −180°.' },
          { id: 'u13.l2.q4', type: 'fill', text: 'Een grotere bandbreedte van de gesloten lus betekent een {0} systeem, en een hogere resonantiepiek betekent {1} stabiliteitsmarges.', blanks: [{ options: ['sneller', 'trager'], answer: 0 }, { options: ['kleinere', 'grotere'], answer: 0 }], explain: 'Snelheid en stabiliteit zijn vaak tegenstrijdig.' },
          { id: 'u13.l2.q5', type: 'mc', figure: P.nyquist(C.tf([12], [1, 3, 3, 1])), prompt: 'Dit is het Nyquistdiagram van een lusoverdracht. Wat geldt voor de gesloten lus?', options: ['Instabiel: de kromme gaat links langs −1', 'Stabiel met grote marge', 'Stabiel: de kromme komt in de linkerhelft', 'Niet te bepalen zonder staprespons'], answer: 0, explain: String.raw`Het snijpunt met de negatieve reële as ligt bij $-1{,}5$, dus $\abs{G_k(j\omega_\pi)}\gt1$.` },
          { id: 'u13.l2.q6', type: 'mc', prompt: 'Je wilt dat een gesloten systeem twee keer zo snel wordt met dezelfde statische nauwkeurigheid en fasemarge. Wat doe je met de Bodeplot van de lusoverdracht?', options: ['De hele kromme een factor 2 naar hogere frequenties schuiven', 'De hele kromme 2 dB omhoog schuiven', 'De fasekromme 90° verschuiven', 'De kantelfrequenties halveren'], answer: 0, explain: 'Dat kan met een regelaar die de trage polen compenseert met nulpunten en er twee keer zo snelle polen voor terugzet.' }
        ],
        generators: [
          { id: 'u13.g.am', title: 'Amplitudemarge', weight: 3, gen: function (R) {
            var v = R.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.8]), v2 = R.pick([-20, -14, -12, -10, -8, -6, -3]);
            if (R.bool()) {
              return num(String.raw`Bij $\omega_\pi$ is $\abs{G_k}=${n(v)}$. Hoe groot is de amplitudemarge (als factor)?`, 1 / v, '', String.raw`$A_m=\frac{1}{${n(v)}}=${n(1 / v)}$.`);
            }
            return num(String.raw`In de Bodeplot van $G_k$ lees je bij $\omega_\pi$ een versterking van $${n(v2)}$ dB af. Hoeveel <b>keer</b> mag de regelaarversterking nog vergroot worden voordat het instabiel wordt?`, Math.pow(10, -v2 / 20), '',
              String.raw`$A_m=10^{${n(-v2)}/20}=${n(Math.pow(10, -v2 / 20))}$.`, { rel: 0.03 });
          } },
          { id: 'u13.g.pm', title: 'Fasemarge', weight: 3, gen: function (R) {
            var a = R.pick([0.2, 0.5, 1, 2, 4]), wc = R.pick([0.5, 1, 2, 3, 5]);
            if (R.bool()) {
              var ph = -R.int(19, 34) * 5;
              return num(String.raw`Bij $\omega_c=${n(wc)}$ rad/s is de fase van $G_k$ gelijk aan $${n(ph)}\deg$. Hoe groot is de fasemarge?`, 180 + ph, '°', String.raw`$\varphi_m=180\deg+(${n(ph)}\deg)=${n(180 + ph)}\deg$.`, { abs: 0.5 });
            }
            var K = sRound(wc * Math.sqrt(1 + wc * wc * a * a));
            var pm = 90 - Math.atan(wc * a) * DEG;
            return num(String.raw`$G_k(s)=\frac{${n(K)}}{s(1+${n(a)}s)}$ heeft $\omega_c=${n(wc)}$ rad/s. Bereken de fasemarge.`, pm, '°',
              String.raw`$\angle G_k(j${n(wc)})=-90\deg-\arctan(${n(a * wc)})$. $\varphi_m=180\deg+\angle G_k=${n(pm)}\deg$.`, { abs: 1 });
          } },
          { id: 'u13.g.dtm', title: 'Dodetijdsmarge', weight: 2, gen: function (R) {
            var pm = R.pick([20, 30, 36, 45, 54, 60, 72]), wc = R.pick([0.2, 0.5, 1, 2, 4, 5, 10]);
            var L = pm / DEG / wc;
            return num(String.raw`Een lus heeft $\varphi_m=${pm}\deg$ bij $\omega_c=${n(wc)}$ rad/s. Hoeveel extra dode tijd (s) is nog toelaatbaar?`, L, 's',
              String.raw`$L_m=\frac{\varphi_m\cdot\pi/180}{\omega_c}=\frac{${n(pm / DEG)}}{${n(wc)}}=${n(L)}$ s.`);
          } },
          { id: 'u13.g.readbode', title: 'Marges aflezen uit Bode', weight: 3, gen: function (R) {
            var a = R.pick([0.2, 0.4, 0.5, 1]), b = R.pick([0.05, 0.1, 0.15]), K = R.pick([0.5, 1, 1.5, 2, 3]);
            var G = C.tf([K], C.polymul([a, 1, 0], [b, 1]));
            var m = C.margins(G);
            var dbPi = sRound(-m.gmDb), phC = Math.round(m.pmDeg - 180);
            var fig = marginPlot(G, m.wc, m.wpi, dbPi, phC);
            if (R.bool()) {
              var qa = num(String.raw`Bepaal uit de Bodeplot van $G_k$ de <b>amplitudemarge als factor</b>.`, Math.pow(10, -dbPi / 20), '',
                String.raw`Bij $\omega_\pi$ lees je ${n(dbPi)} dB. $A_m=10^{${n(-dbPi)}/20}=${n(Math.pow(10, -dbPi / 20))}$.`, { rel: 0.03 });
              qa.figure = fig;
              return qa;
            }
            var q = num(String.raw`Bepaal uit de Bodeplot van $G_k$ de <b>fasemarge</b>.`, 180 + phC, '°',
              String.raw`Bij $\omega_c$ (0 dB) lees je ${n(phC)}°. $\varphi_m=180\deg+(${n(phC)}\deg)=${n(180 + phC)}\deg$.`, { abs: 1.5 });
            q.figure = fig;
            return q;
          } },
          { id: 'u13.g.nyqm', title: 'Marge uit Nyquist', weight: 2, gen: function (R) {
            var Km = R.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8]), ang = R.pick([25, 30, 40, 45, 50, 60, 70]);
            if (R.bool()) return num(String.raw`De Nyquistkromme van $G_k$ snijdt de negatieve reële as in $-${n(Km)}$. Amplitudemarge?`, 1 / Km, '', String.raw`$A_m=\frac{1}{K_m}=\frac{1}{${n(Km)}}=${n(1 / Km)}$.`);
            return num(String.raw`De Nyquistkromme van $G_k$ snijdt de eenheidscirkel in het punt onder een argument van $-${180 - ang}\deg$. Fasemarge?`, ang, '°', String.raw`$\varphi_m=180\deg-${180 - ang}\deg=${ang}\deg$.`, { abs: 0.5 });
          } },
          { id: 'u13.g.gainfor', title: 'Versterking voor een gewenste marge', weight: 2, gen: function (R) {
            var K1 = R.pick([1, 2, 4, 5]), mag = R.pick([0.05, 0.1, 0.2, 0.25]), Am = R.pick([2, 2.5, 3, 4]);
            var K2 = K1 / (mag * Am);
            return num(String.raw`Met $K_p=${K1}$ is $\abs{G_k(j\omega_\pi)}=${n(mag)}$. Welke $K_p$ geeft een amplitudemarge van ${n(Am)}?`, K2, '',
              String.raw`Gewenst: $\abs{G_k(j\omega_\pi)}=\frac{1}{${n(Am)}}=${n(1 / Am)}$. De versterking schaalt evenredig met $K_p$: $K_p=${K1}\cdot\frac{${n(1 / Am)}}{${n(mag)}}=${n(K2)}$.`);
          } }
        ]
      },
      /* ================= l3 ================= */
      {
        id: 'u13.l3', title: 'Ziegler–Nichols: experiment', minutes: 12, exam: 2,
        theory: [
          { title: 'Vuistregels voor instellen', html: String.raw`<p>In de praktijk wordt meestal een PI- of PID-regelaar gebruikt:</p><p>$$G_r(s)=K\left(1+\frac{1}{T_I s}+T_D s\right)$$</p><p>Vuistregels hebben geen model nodig, werken voor eenvoudige processen en geven een <b>ruwe</b> instelling: een compromis tussen stabiliteit, storingsonderdrukking en snelheid. Controleer daarna met een simulatie of meting en stel eventueel bij.</p>` },
          { title: 'Het experiment', html: String.raw`<ol><li>Alleen P-actie: $T_D=0$ en $T_I=\infty$, gesloten lus.</li><li>Verhoog $K$ tot de uitgang blijvend oscilleert (grens van instabiliteit).</li><li>Noteer die versterking $K_0$ en de periodetijd $T_0$.</li><li>Vul de tabel in.</li></ol><p>Haalt de fase van het systeem nergens $-180\deg$, dan ontstaat er geen oscillatie en is de methode niet bruikbaar.</p>` },
          { title: 'De tabel', html: String.raw`<table><tr><th>regelaar</th><th>$K$</th><th>$T_I$</th><th>$T_D$</th></tr><tr><td>P</td><td>$0{,}5K_0$</td><td>–</td><td>–</td></tr><tr><td>PI</td><td>$0{,}45K_0$</td><td>$0{,}85T_0$</td><td>–</td></tr><tr><td>PID</td><td>$0{,}6K_0$</td><td>$0{,}5T_0$</td><td>$0{,}125T_0$</td></tr></table><p>Typisch resultaat: PID is het snelst (met het meeste doorschot bij een setpointsprong), PI haalt de restfout weg maar is trager, P houdt een restfout.</p>` }
        ],
        questions: [
          { id: 'u13.l3.q1', type: 'order', prompt: 'Ziegler–Nichols experimenteel: zet op volgorde.', items: ['Zet de I- en D-actie uit', 'Verhoog de versterking tot de uitgang blijvend oscilleert', String.raw`Noteer $K_0$ en meet de periodetijd $T_0$`, 'Bereken de parameters met de tabel', 'Controleer de respons en stel zo nodig bij'], explain: 'Eerst alleen P, dan de grens opzoeken.' },
          { id: 'u13.l3.q2', type: 'mc', prompt: 'Hoe schakel je de I-actie uit in de vorm K(1 + 1/(T_I s) + T_D s)?', options: [String.raw`$T_I$ zo groot mogelijk ($\infty$)`, String.raw`$T_I=0$`, String.raw`$T_I=1$`, String.raw`$K=0$`], answer: 0, explain: String.raw`$\frac{1}{T_Is}\to0$ als $T_I\to\infty$. Met $T_I=0$ zou de I-actie juist oneindig sterk zijn.` },
          { id: 'u13.l3.q3', type: 'tf', statement: 'Ziegler–Nichols experimenteel werkt voor een zuiver eerste-orde proces zonder dode tijd.', answer: false, explain: 'Dat komt nooit aan −180°, dus ga je nooit oscilleren.' },
          { id: 'u13.l3.q4', type: 'multi', prompt: 'Wat zijn nadelen van de experimentele Ziegler–Nicholsmethode?', options: ['Je moet het proces op de rand van instabiliteit brengen', 'Niet elk proces gaat oscilleren', 'Je hebt de overdrachtsfunctie nodig', 'Het geeft slechts een ruwe instelling'], answer: [0, 1, 3], explain: 'Het voordeel is juist dat je geen model nodig hebt.' },
          { id: 'u13.l3.q5', type: 'match', prompt: 'Welke regelaar hoort bij welke eigenschap (na Z-N)?', pairs: [['P', 'er blijft een restfout'], ['PI', 'geen restfout, rustiger maar trager'], ['PID', 'het snelst, vaak het meeste doorschot bij een setpointsprong']], explain: 'I haalt de restfout weg, D geeft extra demping en snelheid.' }
        ],
        generators: [
          { id: 'u13.g.znk', title: 'Z-N: versterking', weight: 3, gen: function (R) {
            var K0 = R.int(4, 40), type = R.pick(['P', 'PI', 'PID']), v = ZN[type].k * K0;
            return num(String.raw`Het proces oscilleert blijvend bij $K_0=${K0}$. Welke $K$ kies je volgens Ziegler–Nichols voor een <b>${type}</b>-regelaar?`, v, '', String.raw`${type}: $K=${n(ZN[type].k)}\cdot K_0=${n(v)}$.`);
          } },
          { id: 'u13.g.znt', title: 'Z-N: integratie- en differentiatietijd', weight: 3, gen: function (R) {
            var T0 = R.pick([0.4, 0.8, 1.2, 1.6, 2, 3, 4, 6, 8, 10, 12, 24, 40]), c = R.pick([['PI', 'ti', 'T_I'], ['PID', 'ti', 'T_I'], ['PID', 'td', 'T_D']]);
            var v = ZN[c[0]][c[1]] * T0;
            return num(String.raw`Bij de oscillatiegrens is $T_0=${n(T0)}$ s. Welke $${c[2]}$ volgt voor een <b>${c[0]}</b>-regelaar?`, v, 's', String.raw`${c[0]}: $${c[2]}=${n(ZN[c[0]][c[1]])}\cdot T_0=${n(v)}$ s.`);
          } },
          { id: 'u13.g.znfull', title: 'Z-N: volledige instelling', weight: 3, gen: function (R) {
            var K0 = R.int(3, 30), T0 = R.pick([1, 2, 4, 5, 8, 10, 16]), type = R.pick(['PI', 'PID']);
            var z = ZN[type];
            var parts = [
              num(String.raw`$K=$`, z.k * K0, '', String.raw`$K=${n(z.k)}\cdot${K0}$`),
              num(String.raw`$T_I=$`, z.ti * T0, 's', '')
            ];
            if (type === 'PID') parts.push(num(String.raw`$T_D=$`, z.td * T0, 's', ''));
            return { type: 'steps', intro: oscPlot(T0, 1) + String.raw`<p>Alleen P-actie met $K=${K0}$ geeft deze blijvende oscillatie. Stel een <b>${type}</b>-regelaar in.</p>`, parts: parts,
              explain: String.raw`$K_0=${K0}$ en $T_0=${n(T0)}$ s (afstand tussen twee toppen). $K=${n(z.k * K0)}$, $T_I=${n(z.ti * T0)}$ s` + (type === 'PID' ? String.raw`, $T_D=${n(z.td * T0)}$ s.` : '.') };
          } },
          { id: 'u13.g.znread', title: 'T0 aflezen', weight: 2, gen: function (R) {
            var T0 = R.pick([2, 3, 4, 6, 8, 10, 14, 20]), askF = R.bool();
            var q = num(askF ? String.raw`Op de oscillatiegrens zie je dit signaal. Met welke frequentie $f$ (Hz) oscilleert de lus?` : String.raw`Op de oscillatiegrens zie je dit signaal. Hoe groot is $T_0$?`,
              askF ? 1 / T0 : T0, askF ? 'Hz' : 's',
              askF ? String.raw`$T_0=${n(3 * T0 / 2)}-${n(T0 / 2)}=${n(T0)}$ s, dus $f=1/T_0=${n(1 / T0)}$ Hz.` : String.raw`$T_0$ is de tijd tussen twee toppen: $${n(3 * T0 / 2)}-${n(T0 / 2)}=${n(T0)}$ s.`);
            q.figure = oscPlot(T0, 1);
            return q;
          } },
          { id: 'u13.g.znki', title: 'Omrekenen naar Ki en Kd', weight: 2, gen: function (R) {
            var K0 = R.int(5, 30), T0 = R.pick([1, 2, 4, 5, 8, 10]), askI = R.bool();
            var K = 0.6 * K0, v = askI ? K / (0.5 * T0) : K * 0.125 * T0;
            return num(String.raw`$K_0=${K0}$, $T_0=${n(T0)}$ s. Je maakt een Z-N PID in de parallelvorm $K_p+\frac{K_i}{s}+K_d s$. Hoe groot is $${askI ? 'K_i' : 'K_d'}$?`, v, '',
              String.raw`$K_p=0{,}6K_0=${n(K)}$, $T_I=${n(0.5 * T0)}$, $T_D=${n(0.125 * T0)}$. ` + (askI ? String.raw`$K_i=K_p/T_I=${n(v)}$.` : String.raw`$K_d=K_p\cdot T_D=${n(v)}$.`));
          } }
        ]
      },
      /* ================= l4 ================= */
      {
        id: 'u13.l4', title: 'Ziegler–Nichols uit overdracht of Bode', minutes: 14, exam: 2,
        theory: [
          { title: 'Zonder experiment', html: String.raw`<p>Ken je de overdracht (of de Bodeplot) van het systeem in de lus, dan bereken je de oscillatiegrens:</p><ol><li>Zoek $\omega_\pi$ waar de fase $-180\deg$ is.</li><li>$T_0=\frac{2\pi}{\omega_\pi}$</li><li>$K_0=\frac{1}{\abs{G(j\omega_\pi)}}$, met $G$ de lusoverdracht zonder regelaarversterking.</li><li>Gebruik de Ziegler–Nicholstabel.</li></ol>` },
          { title: 'Met dode tijd', html: String.raw`<p>Voor $\frac{e^{-sL}}{1+sT}$ geldt: modulus $\frac{1}{\sqrt{1+\omega^2T^2}}$ en fase $-\omega L-\arctan(\omega T)$ (in rad). De vergelijking $\omega L+\arctan(\omega T)=\pi$ los je numeriek op (proberen of met je rekenmachine, in <b>radialen</b>!).</p>` }
        ],
        questions: [
          { id: 'u13.l4.q1', type: 'tiles', prompt: String.raw`Bouw de formule voor de periodetijd.`, answer: [String.raw`$T_0=$`, String.raw`$2\pi$`, String.raw`$/\,\omega_\pi$`], distractors: [String.raw`$\cdot\,\omega_\pi$`, String.raw`$/\,\omega_c$`, String.raw`$1$`], explain: 'Periodetijd = 2π gedeeld door de hoekfrequentie.' },
          { id: 'u13.l4.q2', type: 'mc', prompt: String.raw`Hoe vind je $K_0$ uit de Bodeplot van het proces (met $K=1$)?`, options: [String.raw`$K_0=1/\abs{G(j\omega_\pi)}$`, String.raw`$K_0=\abs{G(j\omega_\pi)}$`, String.raw`$K_0=1/\abs{G(j\omega_c)}$`, String.raw`$K_0=\abs{G(0)}$`], answer: 0, explain: 'K₀ is precies de versterking die de lus bij ω_π op 1 brengt.' },
          { id: 'u13.l4.q3', type: 'tf', statement: String.raw`Als je de Bodeplot bij $\omega_\pi$ op $-18$ dB afleest, dan is $K_0$ ongeveer 8.`, answer: true, explain: String.raw`$10^{18/20}\approx7{,}9$.` },
          { id: 'u13.l4.q4', type: 'mc', prompt: 'In welke eenheid moet arctan staan in de vergelijking ωL + arctan(ωT) = π?', options: ['Radialen', 'Graden', 'Hertz', 'Maakt niet uit'], answer: 0, explain: 'ωL is in radialen, dus alles in radialen.' }
        ],
        generators: [
          { id: 'u13.g.zn3', title: 'Z-N uit K/(s+a)^3', weight: 3, gen: function (R) {
            var a = R.pick([0.5, 1, 2, 3, 4]), g = R.pick([1, 2, 4, 5]), K = g * a * a * a;
            var wpi = a * Math.sqrt(3), K0 = 8 / g, T0 = 2 * Math.PI / wpi, type = R.pick(['P', 'PI', 'PID']);
            var parts = [
              num(String.raw`$\omega_\pi$`, wpi, 'rad/s', ''),
              num(String.raw`$K_0$ (de P-versterking op de oscillatiegrens)`, K0, '', ''),
              num(String.raw`$T_0$`, T0, 's', ''),
              num(String.raw`$K$ van de ${type}-regelaar`, ZN[type].k * K0, '', '')
            ];
            return { type: 'steps', intro: String.raw`<p>Proces $G_p(s)=\frac{${n(K)}}{(s+${n(a)})^3}$ in een gesloten lus met een regelaar. Stel een ${type}-regelaar in met Ziegler–Nichols.</p>`, parts: parts,
              explain: String.raw`$\omega_\pi=a\sqrt3=${n(wpi)}$. $\abs{G_p(j\omega_\pi)}=\frac{${n(K)}}{(2\cdot${n(a)})^3}=${n(g / 8)}$ → $K_0=${n(K0)}$. $T_0=2\pi/\omega_\pi=${n(T0)}$ s. $K=${n(ZN[type].k)}K_0=${n(ZN[type].k * K0)}$.` };
          } },
          { id: 'u13.g.znbode', title: 'Z-N uit Bodewaarden', weight: 3, gen: function (R) {
            var wpi = R.pick([0.2, 0.5, 0.8, 1.5, 2, 4, 6]), d = R.pick([-24, -20, -18, -14, -12, -10, -6]);
            var K0 = Math.pow(10, -d / 20), T0 = 2 * Math.PI / wpi, type = R.pick(['PI', 'PID']);
            var which = R.pick(['k', 'ti']);
            var v = which === 'k' ? ZN[type].k * K0 : ZN[type].ti * T0;
            return num(String.raw`Uit de Bodeplot van het proces: bij $\omega_\pi=${n(wpi)}$ rad/s is de versterking $${n(d)}$ dB. Bereken $${which === 'k' ? 'K' : 'T_I'}$ voor een <b>${type}</b>-regelaar volgens Ziegler–Nichols.`, v, which === 'k' ? '' : 's',
              String.raw`$K_0=10^{${n(-d)}/20}=${n(K0)}$ en $T_0=\frac{2\pi}{${n(wpi)}}=${n(T0)}$ s. ` + (which === 'k' ? String.raw`$K=${n(ZN[type].k)}K_0=${n(v)}$.` : String.raw`$T_I=${n(ZN[type].ti)}T_0=${n(v)}$ s.`), { rel: 0.03 });
          } },
          { id: 'u13.g.znfopdt', title: 'Z-N met dode tijd', weight: 2, gen: function (R) {
            var T = R.pick([2, 3, 4, 5, 8, 10]), L = R.pick([0.5, 1, 1.5, 2, 3]), Ks = R.pick([1, 2, 4]);
            var wpi = sRound(wPiDelay(T, L)), K0 = Math.sqrt(1 + wpi * wpi * T * T) / Ks, T0 = 2 * Math.PI / wpi;
            return { type: 'steps', intro: String.raw`<p>Proces $G(s)=\frac{${Ks}\,e^{-${n(L)}s}}{${T}s+1}$. De fase is $-180\deg$ bij $\omega_\pi=${n(wpi)}$ rad/s. Bepaal een PI-regelaar.</p>`,
              parts: [num(String.raw`$K_0$`, K0, '', ''), num(String.raw`$T_0$`, T0, 's', ''), num(String.raw`$K$ (PI)`, 0.45 * K0, '', ''), num(String.raw`$T_I$`, 0.85 * T0, 's', '')],
              explain: String.raw`$\abs{G(j\omega_\pi)}=\frac{${Ks}}{\sqrt{1+(${n(wpi)}\cdot${T})^2}}$ → $K_0=${n(K0)}$. $T_0=2\pi/${n(wpi)}=${n(T0)}$ s. $K=0{,}45K_0=${n(0.45 * K0)}$, $T_I=0{,}85T_0=${n(0.85 * T0)}$ s.` };
          } },
          { id: 'u13.g.znintd', title: 'Integrerend proces met dode tijd', weight: 2, gen: function (R) {
            var L = R.pick([0.5, 1, 2, 4, 5]), Ki = R.pick([0.1, 0.2, 0.5, 1, 2]);
            var wpi = Math.PI / (2 * L), K0 = wpi / Ki, T0 = 4 * L, askK = R.bool();
            return num(String.raw`Proces $G(s)=\frac{${n(Ki)}\,e^{-${n(L)}s}}{s}$. Bereken $${askK ? 'K_0' : 'T_0'}$ voor Ziegler–Nichols.`, askK ? K0 : T0, askK ? '' : 's',
              String.raw`$\omega_\pi=\frac{\pi}{2L}=${n(wpi)}$ rad/s. ` + (askK ? String.raw`$K_0=\frac{\omega_\pi}{${n(Ki)}}=${n(K0)}$.` : String.raw`$T_0=\frac{2\pi}{\omega_\pi}=4L=${n(T0)}$ s.`));
          } }
        ]
      },
      /* ================= l5 ================= */
      {
        id: 'u13.l5', title: 'Lambdamethode (PI)', minutes: 12, exam: 2,
        theory: [
          { title: 'Wanneer?', html: String.raw`<p>Ziegler–Nichols vraagt een oscillatie-experiment. De <b>lambdamethode</b> gebruikt alleen een staprespons (open lus) en past goed bij processen met een S-vormig verloop.</p>` + fopdtPlot(2, 5, 4, 's') },
          { title: 'Stappen', html: String.raw`<ol><li>Geef een ingangsstap $U_s$ en meet de eindwaarde $Y_s$.</li><li>$L$: schijnbare dode tijd. $T$: de tijd vanaf $L$ tot 63 % van de eindwaarde.</li><li>$M=\max(L,T)$</li><li>Kies $p$ tussen 1 en 3 (klein = snel, groot = stabiel) en neem $\lambda=p\cdot M$.</li></ol>` },
          { title: 'De PI-instelling', html: String.raw`<p>$$T_I=T\qquad K=\frac{U_s}{Y_s}\cdot\frac{T}{L+\lambda}$$</p><p>Wil je meer stabiliteit, gebruik dan $3\lambda$ in plaats van $\lambda$.</p>` }
        ],
        questions: [
          { id: 'u13.l5.q1', type: 'fill', text: 'Bij de lambdamethode geeft een kleine p een {0} regeling en een grote p een {1} regeling.', blanks: [{ options: ['snellere', 'stabielere', 'onnauwkeurige'], answer: 0 }, { options: ['snellere', 'stabielere', 'instabiele'], answer: 1 }], explain: 'λ is zoiets als de gewenste traagheid van de gesloten lus.' },
          { id: 'u13.l5.q2', type: 'mc', prompt: String.raw`Wat kies je als integratietijd $T_I$ bij de lambdamethode?`, options: [String.raw`De procestijdconstante $T$`, String.raw`De dode tijd $L$`, String.raw`$\lambda$`, String.raw`$0{,}85T$`], answer: 0, explain: 'Het nulpunt van de PI compenseert zo de pool van het proces.' },
          { id: 'u13.l5.q3', type: 'tf', statement: 'Voor de lambdamethode moet je het proces laten oscilleren.', answer: false, explain: 'Alleen een staprespons is nodig.' },
          { id: 'u13.l5.q4', type: 'order', prompt: 'Lambdamethode: zet op volgorde.', items: ['Neem een staprespons op', String.raw`Lees $L$, $T$ en $Y_s$ af`, String.raw`Bepaal $M=\max(L,T)$ en $\lambda=pM$`, String.raw`Bereken $T_I$ en $K$`], explain: 'Meten, aflezen, λ kiezen, rekenen.' },
          { id: 'u13.l5.q5', type: 'mc', prompt: 'Voor welk type regelaar is de lambdamethode in deze vorm bedoeld?', options: ['PI', 'P', 'PID', 'Aan/uit'], answer: 0, explain: 'Je krijgt alleen K en T_I.' }
        ],
        generators: [
          { id: 'u13.g.lambda', title: 'λ bepalen', weight: 2, gen: function (R) {
            var L = R.pick([1, 2, 3, 4, 6, 10]), T = R.pick([2.5, 5, 8, 12, 15, 20]), p = R.pick([1, 1.5, 2, 3]);
            var mx = Math.max(L, T);
            return num(String.raw`Gemeten: $L=${n(L)}$ s, $T=${n(T)}$ s. Je kiest $p=${n(p)}$. Hoe groot is $\lambda$?`, p * mx, 's', String.raw`$M=\max(${n(L)},${n(T)})=${n(mx)}$, $\lambda=pM=${n(p * mx)}$ s.`);
          } },
          { id: 'u13.g.lambdak', title: 'K met de lambdamethode', weight: 3, gen: function (R) {
            var L = R.pick([1, 2, 3, 4, 5]), T = R.pick([4, 6, 8, 10, 15, 20]), p = R.pick([1, 2, 3]), Us = R.pick([1, 5, 10, 20]), gain = R.pick([0.4, 0.8, 1.5, 2, 2.5, 4]);
            var Ys = Us * gain, lam = p * Math.max(L, T), K = (Us / Ys) * T / (L + lam);
            return num(String.raw`Een stap $U_s=${Us}$ geeft eindwaarde $Y_s=${n(Ys)}$, met $L=${L}$ s en $T=${T}$ s. Neem $p=${p}$. Bereken $K$ van de PI-regelaar.`, K, '',
              String.raw`$\lambda=${p}\cdot${n(Math.max(L, T))}=${n(lam)}$. $K=\frac{${Us}}{${n(Ys)}}\cdot\frac{${T}}{${L}+${n(lam)}}=${n(K)}$.`);
          } },
          { id: 'u13.g.lambdaplot', title: 'Lambda uit een staprespons', weight: 3, gen: function (R) {
            var L = R.pick([1, 2, 3, 4]), T = R.pick([4, 5, 6, 8, 10]), Us = R.pick([2, 5, 10]), gain = R.pick([0.5, 1.5, 2, 3]), p = R.pick([1, 2]);
            var Ys = Us * gain, lam = p * Math.max(L, T), K = T / (gain * (L + lam));
            return { type: 'steps', intro: fopdtPlot(L, T, Ys, 's') + String.raw`<p>Ingangsstap $U_s=${Us}$. Stel een PI-regelaar in met $p=${p}$.</p>`,
              parts: [num(String.raw`$L$`, L, 's', ''), num(String.raw`$T$`, T, 's', ''), num(String.raw`$\lambda$`, lam, 's', ''), num(String.raw`$K$`, K, '', ''), num(String.raw`$T_I$`, T, 's', '')],
              explain: String.raw`$L=${L}$ s; 63 % wordt bereikt op $t=${L + T}$, dus $T=${L + T}-${L}=${T}$ s. $\lambda=${p}\cdot${Math.max(L, T)}=${lam}$. $K=\frac{${Us}}{${n(Ys)}}\cdot\frac{${T}}{${L}+${lam}}=${n(K)}$, $T_I=T=${T}$ s.` };
          } },
          { id: 'u13.g.lambda3', title: 'Extra stabiel met 3λ', weight: 1, gen: function (R) {
            var L = R.pick([1, 2, 4]), T = R.pick([5, 10, 12]), gain = R.pick([0.5, 2, 4]), p = R.pick([1, 2]);
            var lam = p * T, K = T / (gain * (L + 3 * lam));
            return num(String.raw`$L=${L}$ s, $T=${T}$ s, procesversterking $Y_s/U_s=${n(gain)}$, $p=${p}$. Voor extra stabiliteit gebruik je $3\lambda$. Bereken $K$.`, K, '',
              String.raw`$\lambda=${lam}$, dus $3\lambda=${3 * lam}$. $K=\frac{1}{${n(gain)}}\cdot\frac{${T}}{${L}+${3 * lam}}=${n(K)}$.`);
          } }
        ]
      },
      /* ================= l6 ================= */
      {
        id: 'u13.l6', title: 'PID in de praktijk', minutes: 12, exam: 2,
        theory: [
          { title: 'De PID als differentiaalvergelijking', html: String.raw`<p>$$u(t)=K\left(e(t)+\frac{1}{T_I}\int e\,dt+T_D\frac{de}{dt}\right)+u_0\qquad e=r-y$$</p><p>Met een microcontroller reken je dit digitaal uit, waardoor bijstellen en optimaliseren eenvoudig is.</p>` },
          { title: 'Twee taken, twee instellingen', html: String.raw`<p>Een regelaar moet (1) het <b>setpoint volgen</b>: korte stijgtijd, weinig doorschot; en (2) <b>storingen onderdrukken</b>: kleine maximale fout, korte insteltijd. De beste instelling voor het ene is vaak niet de beste voor het andere (storingsoptimaal vraagt meestal meer versterking).</p><p>Een <b>laagdoorlaatfilter op het setpoint</b> vermindert het doorschot bij een setpointsprong en verandert nauwelijks iets aan de storingsrespons.</p>` },
          { title: 'D-actie: kick en ruis', html: String.raw`<p><b>Derivative kick</b>: een stap in $r$ heeft een (bijna) oneindige afgeleide, dus een enorme stuurpiek. Oplossingen: D-actie alleen op de meting $y$ laten werken, of een <b>hellingbegrenzer</b> (ramp limiter) op het setpoint.</p><p><b>Meetruis</b>: de D-actie versterkt een sinus met een factor die evenredig is met $\omega$. Oplossing: een laagdoorlaatfilter in serie met de D-actie, op de ingang van de regelaar, of (veel gebruikt) op het meetsignaal.</p>` },
          { title: 'Grenzen van regelen', html: String.raw`<ul><li>Snelheid en stabiliteit werken elkaar tegen.</li><li>Dode tijd of een omgekeerde staprespons beperkt hoe snel je kunt regelen.</li><li>Meer D-actie helpt de stabiliteit maar maakt gevoeliger voor hoogfrequente ruis.</li><li>Het stuursignaal heeft een maximum (verzadiging); dan kan de integrator "oplopen" (windup) en moet je die begrenzen.</li></ul>` }
        ],
        questions: [
          { id: 'u13.l6.q1', type: 'multi', prompt: 'Wat helpt tegen de derivative kick bij een setpointsprong?', options: ['D-actie alleen op het meetsignaal y', 'Een hellingbegrenzing op het setpoint', 'Een grotere D-actie', 'De I-actie uitschakelen'], answer: [0, 1], explain: 'Het probleem zit in de afgeleide van de sprong in r.' },
          { id: 'u13.l6.q2', type: 'mc', prompt: 'Welke actie is het gevoeligst voor hoogfrequente meetruis?', options: ['D', 'I', 'P', 'Alle even gevoelig'], answer: 0, explain: String.raw`De versterking van de D-actie is $KT_D\omega$.` },
          { id: 'u13.l6.q3', type: 'tf', statement: 'Een laagdoorlaatfilter op het setpoint verandert de storingsonderdrukking sterk.', answer: false, explain: 'Het filter zit buiten de lus: storingen merken er niets van.' },
          { id: 'u13.l6.q4', type: 'fill', text: 'Instellingen die optimaal zijn voor storingsonderdrukking geven bij een setpointsprong meestal {0} doorschot dan setpoint-optimale instellingen.', blanks: [{ options: ['meer', 'minder', 'even veel'], answer: 0 }], explain: 'Storingsoptimaal betekent vaak een agressievere (hogere) versterking.' },
          { id: 'u13.l6.q5', type: 'match', prompt: 'Koppel het probleem aan een oplossing.', pairs: [['Stuurpiek bij setpointsprong', 'D-actie alleen op y'], ['Onrustig stuursignaal door ruis', 'laagdoorlaatfilter op het meetsignaal'], ['Te veel doorschot bij setpointwijziging', 'filter op het setpoint'], ['Integrator loopt op bij verzadiging', 'integrator begrenzen (anti-windup)']], explain: 'Vier typische praktijkmaatregelen.' },
          { id: 'u13.l6.q6', type: 'tf', statement: 'Een proces met dode tijd kun je met een hogere versterking onbeperkt sneller maken.', answer: false, explain: 'De dode tijd draait de fase steeds verder; te veel versterking maakt de lus instabiel.' }
        ],
        generators: [
          { id: 'u13.g.noise', title: 'Ruis door de D-actie', weight: 3, gen: function (R) {
            var K = R.int(2, 10), Td = R.pick([0.05, 0.1, 0.2, 0.5]), f = R.pick([10, 20, 50, 100]), A = R.pick([0.01, 0.02, 0.05, 0.1]);
            var w = 2 * Math.PI * f, v = K * Td * w * A;
            return num(String.raw`Op de fout zit meetruis $${n(A)}\sin(2\pi\cdot${f}\,t)$ V. De regelaar heeft $K=${K}$ en $T_D=${n(Td)}$ s. Welke amplitude heeft de ruis in het D-deel van het stuursignaal?`, v, 'V',
              String.raw`D-deel: $KT_D\frac{de}{dt}$, amplitude $KT_D\omega A=${K}\cdot${n(Td)}\cdot2\pi\cdot${f}\cdot${n(A)}=${n(v)}$ V.`);
          } },
          { id: 'u13.g.noisefilt', title: 'Ruis na een filter', weight: 2, gen: function (R) {
            var Tf = R.pick([0.01, 0.02, 0.05, 0.1]), w = R.pick([50, 100, 200, 500, 1000]);
            var v = 1 / Math.sqrt(1 + w * w * Tf * Tf);
            return num(String.raw`Een filter $\frac{1}{1+${n(Tf)}s}$ staat op het meetsignaal. Met welke factor wordt ruis van $\omega=${w}$ rad/s verzwakt (uit/in)?`, v, '',
              String.raw`$\frac{1}{\sqrt{1+(${w}\cdot${n(Tf)})^2}}=${n(v)}$.`);
          } },
          { id: 'u13.g.rampsp', title: 'Hellingbegrenzer', weight: 1, gen: function (R) {
            var from = R.pick([0, 10, 20, 50]), step = R.pick([10, 15, 30, 40, 60]), rate = R.pick([2, 4, 5, 8, 10]);
            return num(String.raw`Het setpoint springt van ${from} naar ${from + step}. Een hellingbegrenzer laat maximaal ${rate} eenheden per seconde toe. Na hoeveel seconden is het nieuwe setpoint bereikt?`, step / rate, 's',
              String.raw`$\Delta t=\frac{${step}}{${rate}}=${n(step / rate)}$ s.`);
          } },
          { id: 'u13.g.pidu', title: 'Stuursignaal van een PID', weight: 3, gen: function (R) {
            var K = R.int(2, 6), Ti = R.pick([2, 4, 5, 10]), Td = R.pick([0.5, 1, 2]), a = R.pick([0.5, 1, 2, 3]), t = R.int(1, 5), u0 = R.pick([0, 10, 20]);
            var e = a * t, I = a * t * t / 2, D = a;
            var u = K * (e + I / Ti + Td * D) + u0;
            return num(String.raw`PID met $K=${K}$, $T_I=${Ti}$ s, $T_D=${n(Td)}$ s en $u_0=${u0}$. De fout loopt op als $e(t)=${n(a)}t$ vanaf $t=0$. Hoe groot is $u$ op $t=${t}$ s?`, u, '',
              String.raw`$e=${n(e)}$, $\int e\,dt=\frac{${n(a)}t^2}{2}=${n(I)}$, $\frac{de}{dt}=${n(a)}$. $u=${K}(${n(e)}+\frac{${n(I)}}{${Ti}}+${n(Td)}\cdot${n(a)})+${u0}=${n(u)}$.`);
          } },
          { id: 'u13.g.speed2', title: 'Twee keer zo snel maken', weight: 1, gen: function (R) {
            var T1 = R.pick([2, 4, 6, 10]), T2 = R.pick([1, 3, 8, 5].filter(function (v) { return v !== T1; })), f = R.pick([2, 4, 5]);
            function s(a, b, c, d) { return String.raw`$\frac{(1+${n(a)}s)(1+${n(b)}s)}{(1+${n(c)}s)(1+${n(d)}s)}$`; }
            return mc(R, String.raw`Proces $\frac{1}{(1+${T1}s)(1+${T2}s)}$. Welke compensator (op de versterking na) maakt de lus een factor ${f} sneller door de polen te vervangen?`,
              s(T1, T2, T1 / f, T2 / f), [s(T1 / f, T2 / f, T1, T2), s(T1, T2, T1 * f, T2 * f), s(T1 * f, T2 * f, T1, T2)],
              String.raw`Nulpunten bij de oude tijdconstanten strepen de polen weg; nieuwe polen met ${f} keer kleinere tijdconstanten komen ervoor terug.`);
          } }
        ]
      }
    ]
  });
})();
