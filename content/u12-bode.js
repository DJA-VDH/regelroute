/* u12 — Frequentierespons en Bode */
(function () {
  'use strict';
  var M = DS.M, F = DS.F, C = DS.C, P = DS.P, Q = DS.Q;
  var n = function (x, s) { return F.num(x, s); };
  var DEG = 180 / Math.PI;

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
  function logspace(a, b, count) {
    var out = [], la = Math.log10(a), lb = Math.log10(b);
    for (var i = 0; i < count; i++) out.push(Math.pow(10, la + (lb - la) * i / (count - 1)));
    return out;
  }
  function magPlot(G, o) {
    var ws = logspace(o.wmin, o.wmax, 90);
    var b = C.bode(G, ws);
    return P.line({ series: [{ x: ws, y: b.dB }], xlog: true, xlabel: '\\omega', ylabel: '|G| (dB)', ymin: o.ymin, ymax: o.ymax, w: o.w || 240, h: o.h || 170 });
  }
  function lin(T) { return T === 1 ? 's+1' : n(T) + 's+1'; }
  function db(x) { return 20 * Math.log10(x); }

  DS.registerUnit({
    id: 'u12', order: 12, title: 'Frequentierespons en Bode', subtitle: 'Sinus erin, sinus eruit',
    color: '#12A4A0', icon: '〰', track: 'exam', examWeight: 3,
    lessons: [
      /* ================= l1 ================= */
      {
        id: 'u12.l1', title: 'Sinus in, sinus uit', minutes: 12, exam: 3,
        theory: [
          { title: 'Frequentierespons (frequency response)', html: String.raw`<p>Zet je een <b>sinus</b> op een lineair, stabiel systeem, dan komt er na het inslingeren weer een sinus uit met <b>dezelfde frequentie</b>. Alleen de amplitude en de fase veranderen.</p><p>$$u(t)=A\sin(\omega t)\;\Rightarrow\;y(t)=A\cdot\abs{G(j\omega)}\sin(\omega t+\angle G(j\omega))$$</p><p>Je vindt $G(j\omega)$ door in $G(s)$ overal $s=j\omega$ in te vullen.</p><p>Dit is belangrijk omdat storingen en trillingen vaak sinusvormig zijn, en omdat het frequentiegedrag iets zegt over de stabiliteit.</p>` },
          { title: 'Modulus en argument', html: String.raw`<p>Voor een complex getal $a+jb$:</p><ul><li>modulus (magnitude): $\sqrt{a^2+b^2}$</li><li>argument (phase): $\arctan(b/a)$, let op het kwadrant!</li></ul><p>Bij een product of quotiënt van factoren:</p><ul><li>moduli <b>vermenigvuldigen</b> en delen</li><li>argumenten <b>optellen</b> en aftrekken</li></ul>` },
          { title: 'Voorbeeld: eerste-orde systeem', html: String.raw`<p>$G(s)=\frac{K}{\tau s+1}$ geeft</p><p>$$\abs{G(j\omega)}=\frac{K}{\sqrt{1+(\omega\tau)^2}}\qquad\angle G(j\omega)=-\arctan(\omega\tau)$$</p><p>Hoe hoger de frequentie, hoe kleiner de uitgang en hoe meer die achterloopt (tot $-90\deg$). Een RC-laagdoorlaatfilter doet precies dit met $\tau=RC$.</p>` }
        ],
        questions: [
          { id: 'u12.l1.q1', type: 'mc', prompt: String.raw`Op een stabiel lineair systeem staat een sinus van 5 rad/s. Welke frequentie heeft de uitgang (na inslingeren)?`, options: ['5 rad/s', '10 rad/s', 'De eigenfrequentie van het systeem', 'Dat hangt van de amplitude af'], answer: 0, explain: 'Een lineair systeem verandert alleen amplitude en fase, nooit de frequentie.' },
          { id: 'u12.l1.q2', type: 'tf', statement: String.raw`De frequentierespons vind je door in $G(s)$ de variabele $s$ te vervangen door $j\omega$.`, answer: true, explain: String.raw`Klopt: $G(j\omega)$ is voor elke $\omega$ een complex getal met een modulus en een argument.` },
          { id: 'u12.l1.q3', type: 'tiles', prompt: String.raw`Bouw de uitgang bij ingang $u(t)=A\sin(\omega t)$:  $y(t)=\ldots$`, answer: [String.raw`$A\cdot$`, String.raw`$\abs{G(j\omega)}$`, String.raw`$\sin($`, String.raw`$\omega t$`, String.raw`$+\angle G(j\omega))$`], distractors: [String.raw`$-\angle G(j\omega))$`, String.raw`$\abs{G(0)}$`, String.raw`$\omega^2 t$`], explain: 'Amplitude maal modulus, fase erbij optellen (die is meestal negatief).' },
          { id: 'u12.l1.q4', type: 'fill', text: 'Bij factoren in serie moet je de moduli {0} en de argumenten {1}.', blanks: [{ options: ['optellen', 'vermenigvuldigen', 'middelen'], answer: 1 }, { options: ['optellen', 'vermenigvuldigen', 'delen'], answer: 0 }], explain: 'Complexe getallen in poolvorm: lengtes vermenigvuldigen, hoeken optellen.' },
          { id: 'u12.l1.q5', type: 'tf', statement: String.raw`Het frequentiegedrag beschrijft het inschakelverschijnsel direct na $t=0$.`, answer: false, explain: 'Bode en Nyquist gelden voor de stationaire toestand, dus nadat het inslingeren is uitgedoofd.' },
          { id: 'u12.l1.q6', type: 'match', prompt: 'Koppel elk begrip aan de betekenis.', pairs: [[String.raw`$\abs{G(j\omega)}$`, 'verhouding tussen uit- en ingangsamplitude'], [String.raw`$\angle G(j\omega)$`, 'faseverschuiving van uitgang t.o.v. ingang'], [String.raw`$\omega$`, 'hoekfrequentie in rad/s'], [String.raw`$f$`, 'frequentie in Hz']], explain: String.raw`En onthoud: $\omega=2\pi f$.` }
        ],
        generators: [
          { id: 'u12.g.amp1', title: 'Uitgangsamplitude eerste orde', weight: 3, gen: function (R) {
            var K = R.int(2, 10), tau = R.pick([0.1, 0.2, 0.5, 1, 2, 4, 5]), w = R.pick([0.5, 1, 2, 3, 5, 10]), A = R.int(1, 5);
            var mag = K / Math.sqrt(1 + w * w * tau * tau);
            return num(String.raw`$G(s)=\frac{${K}}{${lin(tau)}}$ krijgt de ingang $u(t)=${A}\sin(${n(w)}t)$. Hoe groot is de amplitude van de uitgang?`, A * mag, '',
              String.raw`$\abs{G(j${n(w)})}=\frac{${K}}{\sqrt{1+(${n(w)}\cdot${n(tau)})^2}}=${n(mag)}$. Uitgangsamplitude: $${A}\cdot${n(mag)}=${n(A * mag)}$.`);
          } },
          { id: 'u12.g.phase1', title: 'Fase eerste orde', weight: 3, gen: function (R) {
            var K = R.int(1, 9), tau = R.pick([0.1, 0.25, 0.5, 1, 2, 3, 5]), w = R.pick([0.2, 0.5, 1, 2, 4, 10]);
            var ph = -Math.atan(w * tau) * DEG;
            return num(String.raw`Bereken de faseverschuiving in graden van $G(s)=\frac{${K}}{${lin(tau)}}$ bij $\omega=${n(w)}$ rad/s. (Negatief = de uitgang loopt achter.)`, ph, '°',
              String.raw`$\angle G=-\arctan(\omega\tau)=-\arctan(${n(w * tau)})=${n(ph)}\deg$. De versterking $K$ heeft geen invloed op de fase.`, { abs: 1 });
          } },
          { id: 'u12.g.ampint', title: 'Modulus met integrator', weight: 2, gen: function (R) {
            var K = R.int(2, 20), tau = R.pick([0.2, 0.5, 1, 2, 3]), w = R.pick([0.5, 1, 2, 4, 5]);
            var mag = K / (w * Math.sqrt(1 + w * w * tau * tau));
            return num(String.raw`$G(s)=\frac{${K}}{s(${lin(tau)})}$. Bereken $\abs{G(j\omega)}$ bij $\omega=${n(w)}$ rad/s.`, mag, '',
              String.raw`Moduli per factor: $\abs{j\omega}=${n(w)}$ en $\abs{1+j\omega\cdot${n(tau)}}=${n(Math.sqrt(1 + w * w * tau * tau))}$. Dus $\abs{G}=\frac{${K}}{${n(w)}\cdot${n(Math.sqrt(1 + w * w * tau * tau))}}=${n(mag)}$.`);
          } },
          { id: 'u12.g.phaseint', title: 'Fase met integrator en twee polen', weight: 2, gen: function (R) {
            var a = R.pick([0.1, 0.2, 0.5, 1, 2]), b = R.pick([0.05, 0.25, 0.4, 1]), w = R.pick([0.5, 1, 2, 3, 5]), K = R.int(2, 9);
            var integ = R.bool();
            var ph = (integ ? -90 : -Math.atan(w * b) * DEG) - Math.atan(w * a) * DEG;
            var G = integ ? String.raw`\frac{${K}}{s(${lin(a)})}` : String.raw`\frac{${K}}{(${lin(a)})(${lin(b)})}`;
            var work = integ ? String.raw`-90\deg-\arctan(${n(w * a)})` : String.raw`-\arctan(${n(w * a)})-\arctan(${n(w * b)})`;
            return num(String.raw`Bepaal $\angle G(j\omega)$ in graden voor $G(s)=${G}$ bij $\omega=${n(w)}$ rad/s.`, ph, '°',
              String.raw`Hoeken van de noemerfactoren trek je af: $\angle G=${work}=${n(ph)}\deg$.`, { abs: 1.2 });
          } },
          { id: 'u12.g.sineout', title: 'Kies de juiste uitgang', weight: 2, gen: function (R) {
            var K = R.int(2, 8), tau = R.pick([0.5, 1, 2]), w = 1 / tau * R.pick([1, 1, 2, 0.5]), A = R.int(2, 5);
            var mag = A * K / Math.sqrt(1 + w * w * tau * tau), ph = Math.atan(w * tau) * DEG;
            function y(a, p, f, sign) { return String.raw`$y=${n(a)}\sin(${n(f)}t${sign}${n(p, 3)}\deg)$`; }
            return mc(R, String.raw`$G(s)=\frac{${K}}{${lin(tau)}}$, ingang $u(t)=${A}\sin(${n(w)}t)$. Wat is de stationaire uitgang?`,
              y(mag, ph, w, '-'),
              [y(mag, ph, w, '+'), y(A * K, ph, w, '-'), y(mag, 90 - ph > 5 && Math.abs(90 - 2 * ph) > 5 ? 90 - ph : 90, w, '-'), y(mag / A, ph, w, '-')],
              String.raw`$\abs{G}=\frac{${K}}{\sqrt{1+(${n(w * tau)})^2}}$, dus amplitude $${A}\cdot\abs{G}=${n(mag)}$. Fase $-\arctan(${n(w * tau)})=-${n(ph)}\deg$. De frequentie blijft ${n(w)} rad/s.`);
          } },
          { id: 'u12.g.readsine', title: 'Aflezen uit twee sinussen', weight: 2, gen: function (R) {
            var T = R.pick([2, 4, 8, 10, 20]), k = R.pick([1, 2, 3]), Ai = R.pick([1, 2, 4]), gain = R.pick([0.5, 0.75, 1.5, 2, 2.5]);
            var dt = T * k / 8, ph = -360 * dt / T, Ao = Ai * gain;
            var t = [], u = [], y = [];
            for (var i = 0; i <= 200; i++) {
              var x = 2 * T * i / 200;
              t.push(x); u.push(Ai * Math.sin(2 * Math.PI * x / T)); y.push(Ao * Math.sin(2 * Math.PI * (x - dt) / T));
            }
            var fig = P.line({ series: [{ x: t, y: u, label: 'u', dash: true }, { x: t, y: y, label: 'y' }], xlabel: 't (s)', ylabel: '', markers: [{ x: T / 4, y: Ai, label: n(T / 4) + ' s' }, { x: T / 4 + dt, y: Ao, label: n(T / 4 + dt) + ' s' }] });
            var q = R.bool()
              ? num(String.raw`De periode is ${n(T)} s. De toppen van $u$ en $y$ zijn gemarkeerd. Hoe groot is de faseverschuiving van $y$ in graden (negatief = naijlen)?`, ph, '°',
                String.raw`Tijdverschil $\Delta t=${n(dt)}$ s. $\varphi=-360\deg\cdot\frac{\Delta t}{T}=-360\cdot\frac{${n(dt)}}{${n(T)}}=${n(ph)}\deg$.`, { abs: 2 })
              : num(String.raw`De ingang $u$ heeft amplitude ${n(Ai)} en de uitgang $y$ heeft amplitude ${n(Ao)}. De periode is ${n(T)} s. Bij welke hoekfrequentie $\omega$ is dit gemeten?`, 2 * Math.PI / T, 'rad/s',
                String.raw`$\omega=\frac{2\pi}{T}=\frac{2\pi}{${n(T)}}=${n(2 * Math.PI / T)}$ rad/s.`);
            q.figure = fig;
            return q;
          } }
        ]
      },
      /* ================= l2 ================= */
      {
        id: 'u12.l2', title: 'Decibel en logschalen', minutes: 10, exam: 2,
        theory: [
          { title: 'Decibel (dB)', html: String.raw`<p>In een Bodediagram staat de versterking in decibel:</p><p>$$\abs{G}_{dB}=20\cdot\log\abs{G}$$</p><p>En terug: $\abs{G}=10^{dB/20}$.</p><table><tr><th>factor</th><th>dB</th></tr><tr><td>0,1</td><td>−20</td></tr><tr><td>0,5</td><td>−6</td></tr><tr><td>0,707</td><td>−3</td></tr><tr><td>1</td><td>0</td></tr><tr><td>2</td><td>6</td></tr><tr><td>10</td><td>20</td></tr><tr><td>100</td><td>40</td></tr></table>` },
          { title: 'Waarom logaritmisch?', html: String.raw`<p>Op lineaire assen is een groot frequentiebereik niet te overzien. Op logschalen:</p><ul><li>worden vermenigvuldigingen <b>optellingen</b> (dB's optellen),</li><li>worden de krommen bijna rechte lijnen (asymptoten),</li><li>is een <b>decade</b> een factor 10 in $\omega$ en een octaaf een factor 2.</li></ul><p>Een helling van $-20$ dB/decade is ongeveer $-6$ dB/octaaf.</p>` }
        ],
        questions: [
          { id: 'u12.l2.q1', type: 'match', prompt: 'Koppel de versterkingsfactor aan de waarde in dB.', pairs: [['1', '0 dB'], ['10', '20 dB'], ['0,1', '−20 dB'], ['2', 'ongeveer 6 dB']], explain: String.raw`$dB=20\log\abs{G}$.` },
          { id: 'u12.l2.q2', type: 'tf', statement: '0 dB betekent dat er helemaal geen uitgangssignaal is.', answer: false, explain: '0 dB is een versterking van precies 1: uitgang even groot als ingang.' },
          { id: 'u12.l2.q3', type: 'mc', prompt: 'Wat is een decade?', options: ['Een factor 10 in frequentie', 'Een verschil van 10 rad/s', 'Een verschil van 10 dB', 'Een factor 2 in frequentie'], answer: 0, explain: 'Van 1 naar 10 rad/s is een decade, van 10 naar 100 ook.' },
          { id: 'u12.l2.q4', type: 'mc', prompt: String.raw`Twee blokken in serie hebben bij een bepaalde $\omega$ een versterking van 12 dB en −5 dB. Totaal?`, options: ['7 dB', '−60 dB', '17 dB', '3,5 dB'], answer: 0, explain: 'Serie = factoren vermenigvuldigen = decibels optellen.' },
          { id: 'u12.l2.q5', type: 'tf', statement: 'Bij −3 dB is de amplitude ongeveer 70,7 % van de oorspronkelijke waarde.', answer: true, explain: String.raw`$10^{-3/20}\approx0{,}707=1/\sqrt{2}$.` }
        ],
        generators: [
          { id: 'u12.g.todb', title: 'Factor naar dB', weight: 3, gen: function (R) {
            var k = R.pick([0.02, 0.05, 0.1, 0.2, 0.25, 0.4, 0.5, 2, 3, 4, 5, 8, 20, 25, 40, 50, 200, 500]);
            return num(String.raw`Hoeveel dB is een versterking van $${n(k)}$ keer?`, db(k), 'dB', String.raw`$20\log(${n(k)})=${n(db(k))}$ dB.`, { abs: 0.2 });
          } },
          { id: 'u12.g.fromdb', title: 'dB naar factor', weight: 3, gen: function (R) {
            var d = R.pick([-40, -34, -26, -20, -14, -12, -10, -8, -6, 6, 8, 10, 12, 14, 18, 26, 34, 40]);
            var k = Math.pow(10, d / 20);
            return num(String.raw`Een Bodediagram toont $${n(d)}$ dB. Met welke factor wordt de amplitude versterkt?`, k, '', String.raw`$\abs{G}=10^{${n(d)}/20}=${n(k)}$.`, { rel: 0.03 });
          } },
          { id: 'u12.g.dbseries', title: 'Blokken in serie', weight: 2, gen: function (R) {
            var a = R.pick([2, 4, 5, 10, 20]), b = R.pick([0.1, 0.25, 0.5, 2, 3]), c = R.pick([0.2, 0.5, 4, 8]);
            var d = db(a * b * c);
            return num(String.raw`Drie blokken in serie versterken $${n(a)}$, $${n(b)}$ en $${n(c)}$ keer. Wat is de totale versterking in dB?`, d, 'dB',
              String.raw`$20\log(${n(a)}\cdot${n(b)}\cdot${n(c)})=20\log(${n(a * b * c)})=${n(d)}$ dB (of tel de drie dB-waarden op).`, { abs: 0.3 });
          } },
          { id: 'u12.g.slopedrop', title: 'Rekenen met hellingen', weight: 2, gen: function (R) {
            var slope = R.pick([-20, -40, -60, 20]), w1 = R.pick([1, 2, 5, 10]), dec = R.pick([1, 2, 3]), start = R.int(-4, 8) * 5;
            var w2 = w1 * Math.pow(10, dec), end = start + slope * dec;
            return num(String.raw`Een asymptoot heeft een helling van $${n(slope)}$ dB/decade. Bij $\omega=${n(w1)}$ rad/s is de waarde $${n(start)}$ dB. Welke waarde heeft hij bij $\omega=${n(w2)}$ rad/s?`, end, 'dB',
              String.raw`Van ${n(w1)} naar ${n(w2)} rad/s is ${dec} decade(s). $${n(start)}+${dec}\cdot(${n(slope)})=${n(end)}$ dB.`, { abs: 0.5 });
          } },
          { id: 'u12.g.dbout', title: 'Uitgang bij gegeven dB', weight: 1, gen: function (R) {
            var A = R.pick([1, 2, 5, 10, 12]), d = R.pick([-26, -20, -14, -6, 6, 14, 20]);
            var out = A * Math.pow(10, d / 20);
            return num(String.raw`Bij de ingangsfrequentie lees je $${n(d)}$ dB af. De ingang heeft amplitude ${n(A)} V. Hoe groot is de uitgangsamplitude?`, out, 'V',
              String.raw`$${n(A)}\cdot10^{${n(d)}/20}=${n(out)}$ V.`, { rel: 0.03 });
          } }
        ]
      },
      /* ================= l3 ================= */
      {
        id: 'u12.l3', title: 'Bodediagram eerste orde', minutes: 14, exam: 3,
        theory: [
          { title: 'Het Bodediagram', html: String.raw`<p>Een <b>Bodediagram</b> (Bode plot) bestaat uit twee grafieken tegen $\omega$ (logschaal): de versterking in dB en de fase in graden.</p>` + P.bode(C.tf([1], [1, 1]), { asymptotes: true, markers: [{ w: 1, label: '\\omega_k' }] }) },
          { title: 'Asymptoten en kantelfrequentie', html: String.raw`<p>Voor $G=\frac{K}{\tau s+1}$:</p><ul><li>lage frequenties: horizontale lijn op $20\log K$ dB, fase $0\deg$</li><li>hoge frequenties: dalende lijn met $-20$ dB/decade, fase $-90\deg$</li><li>de asymptoten snijden bij de <b>kantelfrequentie</b> (corner frequency) $\omega_k=\frac{1}{\tau}$</li></ul><p>Precies op $\omega_k$ ligt de echte kromme <b>3 dB onder</b> het snijpunt en is de fase $-45\deg$.</p>` },
          { title: 'Filters', html: String.raw`<p>Een RC-laagdoorlaatfilter heeft $\omega_k=\frac{1}{RC}$; een RL-laagdoorlaat $\omega_k=\frac{R}{L}$. In hertz: $f_k=\frac{\omega_k}{2\pi}$.</p>` }
        ],
        questions: [
          { id: 'u12.l3.q1', type: 'fill', text: 'Op de kantelfrequentie van een eerste-orde systeem ligt de versterking {0} onder de laagfrequente waarde en is de fase {1}.', blanks: [{ options: ['3 dB', '6 dB', '20 dB'], answer: 0 }, { options: ['−90°', '−45°', '0°'], answer: 1 }], explain: String.raw`$\abs{1+j}=\sqrt{2}$ (−3 dB) en $-\arctan 1=-45\deg$.` },
          { id: 'u12.l3.q2', type: 'mc', prompt: String.raw`Helling van de hoogfrequente asymptoot van $\frac{4}{2s+1}$?`, options: ['−20 dB/decade', '−40 dB/decade', '0 dB/decade', '+20 dB/decade'], answer: 0, explain: 'Eén pool geeft −20 dB per decade.' },
          { id: 'u12.l3.q3', type: 'tf', statement: String.raw`Bij $\omega\to\infty$ gaat de fase van een eerste-orde systeem naar $-180\deg$.`, answer: false, explain: String.raw`Eén pool geeft maximaal $-90\deg$.` },
          { id: 'u12.l3.q4', type: 'mc', prompt: String.raw`Je vergroot $K$ in $\frac{K}{\tau s+1}$. Wat gebeurt er in het Bodediagram?`, options: ['De versterkingskromme schuift omhoog, de fase verandert niet', 'De kantelfrequentie schuift naar rechts', 'De fase schuift omlaag', 'De helling wordt steiler'], answer: 0, explain: String.raw`$K$ telt $20\log K$ dB op en voegt geen fase toe (voor $K\gt0$).` },
          { id: 'u12.l3.q5', type: 'flash', front: 'Wat is de bandbreedte van een eerste-orde laagdoorlaatfilter?', back: String.raw`Tot de kantelfrequentie $\omega_k=1/\tau$ (het −3 dB-punt).`, explain: 'Hoe groter de bandbreedte, hoe sneller het systeem.' }
        ],
        generators: [
          { id: 'u12.g.wk', title: 'Kantelfrequentie', weight: 3, gen: function (R) {
            var K = R.int(1, 20), tau = R.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.25, 0.4, 0.5, 2, 4, 5, 8, 10]);
            return num(String.raw`Wat is de kantelfrequentie van $G(s)=\frac{${K}}{${lin(tau)}}$?`, 1 / tau, 'rad/s', String.raw`$\omega_k=\frac{1}{\tau}=\frac{1}{${n(tau)}}=${n(1 / tau)}$ rad/s.`);
          } },
          { id: 'u12.g.wk2', title: 'Eerst in standaardvorm', weight: 2, gen: function (R) {
            var a = R.pick([2, 3, 4, 5, 8, 10, 20, 50]), c = R.int(2, 40);
            var low = db(c / a);
            if (R.bool()) {
              return num(String.raw`Wat is de kantelfrequentie van $G(s)=\frac{${c}}{s+${a}}$?`, a, 'rad/s', String.raw`Standaardvorm: $\frac{${n(c / a)}}{s/${a}+1}$, dus $\omega_k=${a}$ rad/s.`);
            }
            return num(String.raw`Op welk niveau (in dB) ligt de laagfrequente asymptoot van $G(s)=\frac{${c}}{s+${a}}$?`, low, 'dB',
              String.raw`$G(0)=\frac{${c}}{${a}}=${n(c / a)}$, dus $20\log(${n(c / a)})=${n(low)}$ dB.`, { abs: 0.3 });
          } },
          { id: 'u12.g.rcfc', title: 'Kantelfrequentie RC en RL', weight: 3, gen: function (R) {
            if (R.bool()) {
              var Rr = R.nice(100, 47000), Cc = R.pick([10e-9, 47e-9, 100e-9, 220e-9, 1e-6, 4.7e-6, 10e-6]);
              var f = 1 / (2 * Math.PI * Rr * Cc);
              return num(String.raw`RC-laagdoorlaatfilter met $R=$ ${F.si(Rr, 'Ω')} en $C=$ ${F.si(Cc, 'F')}. Kantelfrequentie in Hz?`, f, 'Hz',
                String.raw`$f_k=\frac{1}{2\pi RC}=\frac{1}{2\pi\cdot${n(Rr)}\cdot${n(Cc)}}$ = ${F.si(f, 'Hz')}.`, { rel: 0.02 });
            }
            var R2 = R.nice(10, 2200), L = R.pick([1e-3, 2.2e-3, 4.7e-3, 10e-3, 47e-3, 100e-3]);
            var w = R2 / L;
            return num(String.raw`RL-laagdoorlaatfilter met $R=$ ${F.si(R2, 'Ω')} en $L=$ ${F.si(L, 'H')}. Kantelfrequentie in rad/s?`, w, 'rad/s',
              String.raw`$\omega_k=\frac{R}{L}=\frac{${n(R2)}}{${n(L)}}=${n(w)}$ rad/s.`);
          } },
          { id: 'u12.g.asym1', title: 'Waarde op de asymptoot', weight: 2, gen: function (R) {
            var K = R.pick([1, 10, 100]), wk = R.pick([0.1, 1, 10]), dec = R.pick([1, 2]);
            var w = wk * Math.pow(10, dec) * R.pick([1, 2, 5]);
            var v = db(K) - 20 * Math.log10(w / wk);
            return num(String.raw`$G(s)=\frac{${K}}{${lin(1 / wk)}}$. Welke waarde in dB heeft de schuine asymptoot bij $\omega=${n(w)}$ rad/s?`, v, 'dB',
              String.raw`$\omega_k=${n(wk)}$. Boven $\omega_k$: $20\log(${K})-20\log\frac{${n(w)}}{${n(wk)}}=${n(db(K))}-${n(20 * Math.log10(w / wk))}=${n(v)}$ dB.`, { abs: 0.5 });
          } },
          { id: 'u12.g.bodepick1', title: 'Welke overdracht hoort bij dit Bodediagram?', weight: 3, gen: function (R) {
            var K = R.pick([0.1, 1, 10]), wk = R.pick([0.1, 1, 10]);
            var G = C.tf([K], [1 / wk, 1]);
            function s(k, w) { return String.raw`$\frac{${n(k)}}{${lin(1 / w)}}$`; }
            var otherK = R.pick([0.1, 1, 10].filter(function (v) { return v !== K; }));
            var otherW = R.pick([0.1, 1, 10].filter(function (v) { return v !== wk; }));
            return mc(R, 'Welke overdrachtsfunctie hoort bij dit Bodediagram?', s(K, wk), [s(otherK, wk), s(K, otherW), s(otherK, otherW), s(K * 100, wk)],
              String.raw`De vlakke lijn ligt op ${n(db(K))} dB, dus $K=${n(K)}$. De fase is $-45\deg$ bij $\omega=${n(wk)}$, dus $\tau=1/\omega_k=${n(1 / wk)}$ s.`,
              { figure: P.bode(G, { wmin: 0.001, wmax: 1000 }) });
          } },
          { id: 'u12.g.pick1', title: 'Kies de juiste versterkingskromme', weight: 2, gen: function (R) {
            var wk = R.pick([0.5, 1, 2, 5, 10]), K = R.pick([1, 10]);
            var list = [C.tf([K], [1 / wk, 1]), C.tf([K / wk, K], [1]), C.tf([K], [1 / (wk * wk), 2 / wk, 1]), C.tf([K], [1 / wk, 0])];
            var names = ['eerste orde', 'D-werking', 'tweede orde', 'integrator'];
            var o = { wmin: wk / 100, wmax: wk * 100, ymin: db(K) - 60, ymax: db(K) + 60, w: 220, h: 150 };
            var order = R.shuffle([0, 1, 2, 3]);
            var target = R.pick([0, 1, 2, 3]);
            var G = [String.raw`\frac{${K}}{${lin(1 / wk)}}`, String.raw`${K}\,(${lin(1 / wk)})`, String.raw`\frac{${K}}{(${lin(1 / wk)})^2}`, String.raw`\frac{${K}}{${n(1 / wk) === '1' ? '' : n(1 / wk)}s}`][target];
            return { type: 'mc', layout: 'grid', prompt: String.raw`Welke versterkingskromme hoort bij $G(s)=${G}$?`,
              options: order.map(function (i) { return magPlot(list[i], o); }), answer: order.indexOf(target),
              explain: String.raw`Dit is ${names[target]}: eerste orde knikt naar −20 dB/dec, tweede orde naar −40 dB/dec, een (1+sτ) in de teller knikt omhoog met +20 dB/dec en een integrator daalt over het hele bereik.` };
          } }
        ]
      },
      /* ================= l4 ================= */
      {
        id: 'u12.l4', title: 'Bode opbouwen uit basisfactoren', minutes: 15, exam: 2,
        theory: [
          { title: 'Knip G(s) in stukken', html: String.raw`<p>Schrijf $G(s)$ als product van basisfactoren. In het Bodediagram <b>tel je de dB's op</b> en <b>tel je de hoeken op</b>.</p><table><tr><th>factor</th><th>helling</th><th>fase</th></tr><tr><td>$K$</td><td>0</td><td>$0\deg$</td></tr><tr><td>$\frac{1}{s}$</td><td>−20 dB/dec</td><td>$-90\deg$</td></tr><tr><td>$s$</td><td>+20 dB/dec</td><td>$+90\deg$</td></tr><tr><td>$\frac{1}{1+s\tau}$</td><td>0 → −20</td><td>$0 \to -90\deg$</td></tr><tr><td>$1+s\tau$</td><td>0 → +20</td><td>$0 \to +90\deg$</td></tr><tr><td>2e orde in noemer</td><td>0 → −40</td><td>$0 \to -180\deg$</td></tr><tr><td>$e^{-sL}$</td><td>0</td><td>$-\omega L$ rad</td></tr></table>` },
          { title: 'Stappenplan', html: String.raw`<ol><li>Zet elke factor in de vorm $(1+s\tau)$ en haal de totale constante eruit.</li><li>Noteer alle kantelfrequenties van laag naar hoog.</li><li>Start links: helling $-20\cdot$(aantal integratoren).</li><li>Bij elke kantelfrequentie verandert de helling: pool −20, nulpunt +20.</li></ol>` },
          { title: 'Dode tijd en minimumfase', html: String.raw`<p>Dode tijd $e^{-sL}$ verandert de amplitude niet ($\abs{e^{-j\omega L}}=1$) maar de fase blijft maar zakken: $-\omega L$ rad.</p><p><b>Minimumfasesysteem</b>: alle polen én nulpunten in de linkerhelft van het s-vlak, en geen dode tijd. Van alle systemen met dezelfde versterkingskromme heeft het de kleinste fasedraaiing en het is het best te regelen.</p>` }
        ],
        questions: [
          { id: 'u12.l4.q1', type: 'match', prompt: 'Koppel de factor aan de fase bij zeer hoge frequenties.', pairs: [[String.raw`$\frac{1}{s}$`, String.raw`$-90\deg$ (ook bij lage frequenties)`], [String.raw`$1+s\tau$`, String.raw`$+90\deg$`], [String.raw`$\frac{1}{(1+s\tau)^2}$`, String.raw`$-180\deg$`], [String.raw`$K$`, String.raw`$0\deg$`], [String.raw`$e^{-sL}$`, 'blijft onbegrensd dalen']], explain: 'Elke pool draait −90°, elk nulpunt in de linkerhelft +90°.' },
          { id: 'u12.l4.q2', type: 'tf', statement: String.raw`Dode tijd verlaagt de versterkingskromme bij hoge frequenties.`, answer: false, explain: String.raw`$\abs{e^{-j\omega L}}=1$: alleen de fase verandert.` },
          { id: 'u12.l4.q3', type: 'mc', prompt: 'Welk systeem is NIET minimumfase?', options: [String.raw`$\frac{1-s}{1+2s}$`, String.raw`$\frac{1+s}{1+2s}$`, String.raw`$\frac{5}{(1+s)(1+3s)}$`, String.raw`$\frac{1+4s}{s(1+s)}$`], answer: 0, explain: String.raw`Het nulpunt $s=+1$ ligt in de rechterhelft.` },
          { id: 'u12.l4.q4', type: 'order', prompt: 'Zet de stappen om een asymptotisch Bodediagram te tekenen op volgorde.', items: ['Splits G(s) in basisfactoren (1+sτ)', 'Sorteer de kantelfrequenties van laag naar hoog', 'Teken de beginhelling en het niveau links', 'Pas bij elke kantelfrequentie de helling aan'], explain: 'Eerst ontleden, dan van links naar rechts opbouwen.' },
          { id: 'u12.l4.q5', type: 'multi', prompt: String.raw`Wat geldt voor $G=\frac{1}{s}$?`, options: ['De helling is overal −20 dB/decade', String.raw`De fase is overal $-90\deg$`, String.raw`Bij $\omega=1$ rad/s is de waarde 0 dB`, 'Er is een kantelfrequentie bij 1 rad/s'], answer: [0, 1, 2], explain: 'Een integrator is één rechte lijn door 0 dB bij ω = 1: geen knik.' }
        ],
        generators: [
          { id: 'u12.g.slopes', title: 'Helling en fase in de uitersten', weight: 3, gen: function (R) {
            var nz = R.int(0, 1), ni = R.int(0, 2), np = R.int(1, 3), K = R.int(2, 20);
            var taus = R.sample([0.1, 0.2, 0.5, 2, 4, 5, 10], np + nz);
            var numS = String(K) + (nz ? '(1+' + n(taus[np]) + 's)' : '');
            var den = (ni ? (ni === 1 ? 's' : 's^2') : '') + taus.slice(0, np).map(function (t) { return '(1+' + n(t) + 's)'; }).join('');
            var G = String.raw`\frac{${numS}}{${den}}`;
            var kind = R.pick(['hs', 'ls', 'hf']);
            var high = -20 * (ni + np - nz), low = -20 * ni, hf = -90 * (ni + np - nz);
            if (kind === 'hs') return num(String.raw`$G(s)=${G}$. Wat is de helling (dB/decade) van de versterkingskromme bij zeer hoge $\omega$?`, high, 'dB/dec', String.raw`Aantal polen ${ni + np}, aantal nulpunten ${nz}: $-20\cdot(${ni + np}-${nz})=${n(high)}$ dB/dec.`, { abs: 0.5 });
            if (kind === 'ls') return num(String.raw`$G(s)=${G}$. Wat is de helling (dB/decade) bij zeer lage $\omega$?`, low, 'dB/dec', String.raw`Bij lage frequenties tellen alleen de integratoren (${ni}): $-20\cdot${ni}=${n(low)}$ dB/dec.`, { abs: 0.5 });
            return num(String.raw`$G(s)=${G}$. Naar welke fase (in graden) gaat het Bodediagram voor $\omega\to\infty$?`, hf, '°', String.raw`$-90\deg\cdot(${ni + np}-${nz})=${n(hf)}\deg$.`, { abs: 1 });
          } },
          { id: 'u12.g.corners', title: 'Kantelfrequenties herkennen', weight: 2, gen: function (R) {
            var ab = R.sample([1, 2, 4, 5, 8, 10, 20, 25, 50], 2).sort(function (x, y) { return x - y; });
            var a = ab[0], b = ab[1], K = R.int(2, 9) * a * b;
            var hi = R.bool();
            return num(String.raw`$G(s)=\frac{${K}}{(s+${a})(s+${b})}$. Wat is de ${hi ? 'hoogste' : 'laagste'} kantelfrequentie?`, hi ? b : a, 'rad/s',
              String.raw`In standaardvorm: $\frac{${n(K / (a * b))}}{(1+s/${a})(1+s/${b})}$. Kantelfrequenties ${a} en ${b} rad/s.`);
          } },
          { id: 'u12.g.asymval', title: 'Asymptoot met twee knikken', weight: 2, gen: function (R) {
            var a = R.pick([0.1, 1]), b = a * R.pick([10, 100]), K = R.pick([1, 10, 100]);
            var w = b * R.pick([1, 10]);
            var v = db(K) - 20 * Math.log10(w / a) - 20 * Math.log10(w / b);
            return num(String.raw`$G(s)=\frac{${K}}{(1+${n(1 / a)}s)(1+${n(1 / b)}s)}$. Wat is de waarde (dB) van de asymptotische versterkingskromme bij $\omega=${n(w)}$ rad/s?`, v, 'dB',
              String.raw`Start op ${n(db(K))} dB. Vanaf $\omega=${n(a)}$ −20 dB/dec, vanaf $\omega=${n(b)}$ −40 dB/dec. Bij ${n(w)}: $${n(db(K))}-20\log\frac{${n(w)}}{${n(a)}}-20\log\frac{${n(w)}}{${n(b)}}=${n(v)}$ dB.`, { abs: 0.5 });
          } },
          { id: 'u12.g.bodepick2', title: 'Herken G(s) uit het Bodediagram', weight: 3, gen: function (R) {
            var T = R.pick([0.2, 1, 5]), K = R.pick([1, 10]);
            var cands = [
              { g: C.tf([K], [T, 1, 0]), s: String.raw`\frac{${K}}{s(${lin(T)})}`, why: 'daalt al links met 20 dB/dec en knikt dan naar −40: integrator plus één pool' },
              { g: C.tf([K], [T * T, 2 * T, 1]), s: String.raw`\frac{${K}}{(${lin(T)})^2}`, why: 'begint vlak en knikt in één keer naar −40 dB/dec; fase 0 → −180°' },
              { g: C.tf([K], [T, 1]), s: String.raw`\frac{${K}}{${lin(T)}}`, why: 'begint vlak en gaat naar −20 dB/dec; fase 0 → −90°' },
              { g: C.tf([K * T, K], [T / 20, 1]), s: String.raw`\frac{${K}(${lin(T)})}{${lin(T / 20)}}`, why: 'gaat omhoog tussen nulpunt en pool; positieve fase (fasevoorijling)' },
              { g: C.tf([K], [1, 0]), s: String.raw`\frac{${K}}{s}`, why: 'één rechte lijn van −20 dB/dec en constant −90°' }
            ];
            var i = R.int(0, cands.length - 1);
            var others = R.sample(cands.filter(function (c, j) { return j !== i; }), 3);
            return mc(R, 'Welke overdracht heeft dit Bodediagram?', '$' + cands[i].s + '$', others.map(function (c) { return '$' + c.s + '$'; }),
              'De kromme ' + cands[i].why + '.', { figure: P.bode(cands[i].g, { wmin: 0.01 / T, wmax: 100 / T }) });
          } },
          { id: 'u12.g.delayph', title: 'Fase door dode tijd', weight: 2, gen: function (R) {
            var L = R.pick([0.05, 0.1, 0.2, 0.5, 1, 2]), w = R.pick([0.5, 1, 2, 4, 5]), tau = R.pick([0.5, 1, 2]);
            if (R.bool()) {
              var p = -w * L * DEG;
              return num(String.raw`Hoeveel graden fasedraaiing geeft een dode tijd $e^{-${n(L)}s}$ bij $\omega=${n(w)}$ rad/s?`, p, '°', String.raw`$-\omega L=-${n(w * L)}$ rad $=-${n(w * L)}\cdot\frac{180}{\pi}=${n(p)}\deg$.`, { abs: 1 });
            }
            var ph = -Math.atan(w * tau) * DEG - w * L * DEG;
            return num(String.raw`$G(s)=\frac{e^{-${n(L)}s}}{${lin(tau)}}$. Totale fase in graden bij $\omega=${n(w)}$ rad/s?`, ph, '°',
              String.raw`$-\arctan(${n(w * tau)})-${n(w * L)}\cdot\frac{180}{\pi}=${n(ph)}\deg$.`, { abs: 1.5 });
          } },
          { id: 'u12.g.product', title: 'Versterking van een serieschakeling', weight: 1, gen: function (R) {
            var K = R.int(2, 20), a = R.pick([0.2, 0.5, 1, 2]), b = R.pick([0.1, 0.25, 4]), w = R.pick([0.5, 1, 2, 5]);
            var d = db(K) - 10 * Math.log10(1 + w * w * a * a) - 10 * Math.log10(1 + w * w * b * b);
            return num(String.raw`Bereken de exacte versterking in dB van $\frac{${K}}{(${lin(a)})(${lin(b)})}$ bij $\omega=${n(w)}$ rad/s.`, d, 'dB',
              String.raw`$20\log ${K}-20\log\sqrt{1+${n(w * w * a * a)}}-20\log\sqrt{1+${n(w * w * b * b)}}=${n(d)}$ dB.`, { abs: 0.4 });
          } }
        ]
      },
      /* ================= l5 ================= */
      {
        id: 'u12.l5', title: 'Tweede orde en resonantie', minutes: 15, exam: 3,
        theory: [
          { title: 'Tweede-orde systeem in frequentiedomein', html: String.raw`<p>$$G(s)=\frac{K\,\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2}$$</p><ul><li>lage frequenties: $20\log K$ dB, fase $0\deg$</li><li>hoge frequenties: $-40$ dB/decade, fase $-180\deg$</li><li>de asymptoten snijden bij $\omega_n$; daar is de fase $-90\deg$ en $\abs{G}=\frac{K}{2\zeta}$</li></ul>` + P.bode(C.tf([1], [1, 0.4, 1]), { wmin: 0.1, wmax: 10, markers: [{ w: 1, label: '\\omega_n' }] }) },
          { title: 'Resonantie (opslingering)', html: String.raw`<p>Is $\zeta\lt0{,}707$, dan is er een piek bij</p><p>$$\omega_r=\omega_n\sqrt{1-2\zeta^2}$$</p><p>met hoogte $\abs{G}_{max}=\frac{K}{2\zeta\sqrt{1-\zeta^2}}$.</p><p>Kleinere $\zeta$ geeft een hogere piek, dichter bij $\omega_n$. Bij toenemende $\zeta$ schuift de piek naar links en verdwijnt. Bij $\zeta=0{,}5$ is $\abs{G(j\omega_n)}$ precies $K$.</p><p>Niet verwarren met de gedempte frequentie van de staprespons: $\omega_d=\omega_n\sqrt{1-\zeta^2}$.</p>` },
          { title: 'Voorbeeld: autovering', html: String.raw`<p>Wegdek $x$, stoel $y$: $\frac{Y}{X}=\frac{bs+k}{ms^2+bs+k}$. Rond $\omega_n=\sqrt{k/m}$ slingert de auto op: de uitgang is groter dan de hobbels zelf. Ver daarboven voel je er weinig van. Meer demping $b$ verlaagt de piek.</p>` }
        ],
        questions: [
          { id: 'u12.l5.q1', type: 'mc', prompt: 'Voor welke demping heeft een tweede-orde systeem een resonantiepiek in het Bodediagram?', options: [String.raw`$\zeta\lt0{,}707$`, String.raw`$\zeta\lt1$`, String.raw`$\zeta\gt1$`, 'Altijd'], answer: 0, explain: String.raw`$\omega_r=\omega_n\sqrt{1-2\zeta^2}$ bestaat alleen als $\zeta\lt\frac{1}{\sqrt2}$.` },
          { id: 'u12.l5.q2', type: 'fill', text: String.raw`Als de demping toeneemt, schuift de resonantiepiek naar {0} en wordt hij {1}.`, blanks: [{ options: ['hogere frequenties', 'lagere frequenties'], answer: 1 }, { options: ['hoger', 'lager'], answer: 1 }], explain: String.raw`$\omega_r$ en de piekhoogte dalen allebei met $\zeta$.` },
          { id: 'u12.l5.q3', type: 'tf', statement: String.raw`Bij $\omega=\omega_n$ is de fase van een standaard tweede-orde systeem $-90\deg$, ongeacht $\zeta$.`, answer: true, explain: String.raw`Bij $\omega_n$ is de noemer $j2\zeta\omega_n^2$, puur imaginair.` },
          { id: 'u12.l5.q4', type: 'match', prompt: 'Welke frequentie is welke?', pairs: [[String.raw`$\omega_n$`, 'ongedempte eigenfrequentie'], [String.raw`$\omega_n\sqrt{1-\zeta^2}$`, 'frequentie van de uitslingerende staprespons'], [String.raw`$\omega_n\sqrt{1-2\zeta^2}$`, 'frequentie van de piek in het Bodediagram']], explain: 'Drie verschillende frequenties die vlak bij elkaar liggen als de demping klein is.' },
          { id: 'u12.l5.q5', type: 'mc', prompt: 'Helling ver boven de eigenfrequentie van een tweede-orde systeem zonder nulpunten?', options: ['−40 dB/decade', '−20 dB/decade', '−60 dB/decade', '0 dB/decade'], answer: 0, explain: 'Twee polen: twee keer −20.' }
        ],
        generators: [
          { id: 'u12.g.wr', title: 'Resonantiefrequentie', weight: 3, gen: function (R) {
            var wn = R.pick([2, 4, 5, 8, 10, 12, 20, 25, 50]), z = R.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6]);
            var wr = wn * Math.sqrt(1 - 2 * z * z);
            return num(String.raw`$G(s)=${M.tfStr([wn * wn], [1, 2 * z * wn, wn * wn])}$. Bij welke $\omega$ ligt de resonantiepiek?`, wr, 'rad/s',
              String.raw`$\omega_n=\sqrt{${n(wn * wn)}}=${wn}$ en $2\zeta\omega_n=${n(2 * z * wn)}$ dus $\zeta=${n(z)}$. $\omega_r=${wn}\sqrt{1-2\cdot${n(z)}^2}=${n(wr)}$ rad/s.`);
          } },
          { id: 'u12.g.peak', title: 'Hoogte van de piek', weight: 2, gen: function (R) {
            var K = R.pick([1, 2, 4, 5]), z = R.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), wn = R.pick([1, 3, 10]);
            var pk = K / (2 * z * Math.sqrt(1 - z * z));
            return num(String.raw`Een tweede-orde systeem heeft $K=${K}$, $\zeta=${n(z)}$ en $\omega_n=${wn}$ rad/s. Hoe groot is de maximale versterking (als factor)?`, pk, '',
              String.raw`$\abs{G}_{max}=\frac{K}{2\zeta\sqrt{1-\zeta^2}}=\frac{${K}}{2\cdot${n(z)}\cdot\sqrt{1-${n(z * z)}}}=${n(pk)}$.`);
          } },
          { id: 'u12.g.atwn', title: 'Versterking bij de eigenfrequentie', weight: 2, gen: function (R) {
            var m = R.pick([1, 2, 4, 5]), wn = R.pick([2, 3, 4, 5, 10]), z = R.pick([0.1, 0.2, 0.25, 0.4, 0.5]), K = R.pick([1, 2, 3, 6]);
            var k = m * wn * wn, b = 2 * z * wn * m, v = K / (2 * z);
            return num(String.raw`$G(s)=\frac{${n(K * k)}}{${M.polyStr([m, b, k])}}$. Bereken $\abs{G(j\omega)}$ bij $\omega=${wn}$ rad/s.`, v, '',
              String.raw`Bij $\omega=${wn}$ valt $-${m}\omega^2+${n(k)}$ weg. Over blijft $\abs{G}=\frac{${n(K * k)}}{${n(b)}\cdot${wn}}=${n(v)}$.`);
          } },
          { id: 'u12.g.zetapick', title: 'Welke kromme hoort bij deze demping?', weight: 2, gen: function (R) {
            var wn = R.pick([1, 2, 5, 10]), zs = [0.05, 0.2, 0.7, 2];
            var order = R.shuffle([0, 1, 2, 3]), k = R.int(0, 3);
            return { type: 'mc', layout: 'grid', prompt: String.raw`Alle systemen hebben $\omega_n=${wn}$ rad/s. Welke versterkingskromme hoort bij $\zeta=${n(zs[k])}$?`,
              options: order.map(function (i) { return magPlot(C.tf([wn * wn], [1, 2 * zs[i] * wn, wn * wn]), { wmin: wn / 10, wmax: wn * 10, ymin: -40, ymax: 25, w: 220, h: 150 }); }),
              answer: order.indexOf(k), explain: 'Hoe kleiner ζ, hoe hoger en scherper de piek. Bij ζ ≥ 0,707 is er geen piek; bij ζ = 2 zakt de kromme al ruim vóór ω_n.' };
          } },
          { id: 'u12.g.zfrompeak', title: 'Demping uit de piek bij ω_n', weight: 2, gen: function (R) {
            var K = R.pick([1, 2, 5, 10]), z = R.pick([0.05, 0.1, 0.2, 0.25, 0.4]), wn = R.pick([4, 6, 8, 15]);
            var v = K / (2 * z);
            return num(String.raw`Je meet: bij lage frequenties versterkt het systeem ${K} keer, en bij $\omega_n=${wn}$ rad/s (fase $-90\deg$) versterkt het ${n(v)} keer. Hoe groot is $\zeta$?`, z, '',
              String.raw`$\abs{G(j\omega_n)}=\frac{K}{2\zeta}$ dus $\zeta=\frac{${K}}{2\cdot${n(v)}}=${n(z)}$.`);
          } },
          { id: 'u12.g.susp', title: 'Autovering', weight: 2, gen: function (R) {
            var m = R.pick([250, 300, 400, 500]), k = R.pick([10000, 16000, 20000, 25000, 40000]), b = R.pick([1000, 1500, 2000, 3000]);
            var wn = Math.sqrt(k / m), z = b / (2 * Math.sqrt(k * m));
            var askZ = R.bool();
            return num(String.raw`Een wielophanging draagt $m=${m}$ kg met veerconstante $k=${k}$ N/m en demping $b=${b}$ Ns/m. Overdracht: $\frac{bs+k}{ms^2+bs+k}$. Bereken ${askZ ? String.raw`de relatieve demping $\zeta$` : String.raw`de eigenfrequentie $\omega_n$`}.`,
              askZ ? z : wn, askZ ? '' : 'rad/s',
              askZ ? String.raw`$\zeta=\frac{b}{2\sqrt{km}}=\frac{${b}}{2\sqrt{${k}\cdot${m}}}=${n(z)}$.` : String.raw`$\omega_n=\sqrt{k/m}=\sqrt{${k}/${m}}=${n(wn)}$ rad/s.`);
          } }
        ]
      },
      /* ================= l6 ================= */
      {
        id: 'u12.l6', title: 'Bode meten en Nyquist', minutes: 12, exam: 1,
        theory: [
          { title: 'Een Bodediagram meten', html: String.raw`<ol><li>Zet met een functiegenerator een sinus op de ingang.</li><li>Wacht tot het inslingeren voorbij is.</li><li>Meet met een oscilloscoop uitgangsamplitude en tijdverschil.</li><li>Bereken $20\log(A_{uit}/A_{in})$ en $\varphi=-360\deg\cdot\Delta t/T$.</li><li>Herhaal dit voor veel frequenties en zet de punten uit.</li></ol>` },
          { title: 'Nyquistdiagram', html: String.raw`<p>In een <b>Nyquistdiagram</b> teken je de punten $G(j\omega)$ voor alle $\omega$ in het complexe vlak: reëel deel horizontaal, imaginair deel verticaal. De afstand tot de oorsprong is de modulus, de hoek is de fase.</p>` + P.nyquist(C.tf([4], [1, 3, 3, 1])) + String.raw`<p>Splits daarvoor in reëel en imaginair: vermenigvuldig teller en noemer met de complex geconjugeerde, bv.</p><p>$$\frac{1}{1+j\omega\tau}=\frac{1}{1+\omega^2\tau^2}-j\frac{\omega\tau}{1+\omega^2\tau^2}$$</p>` },
          { title: 'Nyquist herkennen', html: String.raw`<ul><li>1e orde: halve cirkel onder de reële as, van $K$ naar 0.</li><li>2e orde: door twee kwadranten, eindigt bij 0 onder $-180\deg$.</li><li>3e orde of dode tijd: gaat voorbij $-180\deg$ en kan dus het punt −1 omcirkelen.</li><li>Integrator: komt uit het oneindige onder $-90\deg$.</li><li>Draaiingen van meer dan $360\deg$ (dode tijd) zie je als een spiraal.</li></ul>` }
        ],
        questions: [
          { id: 'u12.l6.q1', type: 'order', prompt: 'Hoe meet je een Bodediagram? Zet op volgorde.', items: ['Sinus van een bekende frequentie op de ingang zetten', 'Wachten tot het inslingeren voorbij is', 'Amplitude en tijdverschil van de uitgang meten', 'Versterking in dB en fase berekenen', 'Herhalen voor andere frequenties'], explain: 'Elke frequentie levert één punt in de versterkings- en één in de fasekromme.' },
          { id: 'u12.l6.q2', type: 'mc', prompt: 'Wat staat er op de assen van een Nyquistdiagram?', options: ['Reëel en imaginair deel van G(jω)', 'Frequentie en versterking in dB', 'Frequentie en fase', 'Tijd en uitgang'], answer: 0, explain: 'ω zit verborgen als parameter langs de kromme.' },
          { id: 'u12.l6.q3', type: 'mc', figure: P.nyquist(C.tf([3], [1, 1])), prompt: 'Van wat voor systeem is dit Nyquistdiagram?', options: ['Eerste orde', 'Tweede orde', 'Derde orde', 'Zuivere integrator'], answer: 0, explain: 'Een halve cirkel in het vierde kwadrant: eerste orde.' },
          { id: 'u12.l6.q4', type: 'tf', statement: String.raw`Een eerste-orde systeem kan nooit het punt −1 in het Nyquistdiagram bereiken (met $K\gt0$).`, answer: true, explain: String.raw`De fase blijft tussen $0\deg$ en $-90\deg$.` },
          { id: 'u12.l6.q5', type: 'multi', prompt: 'Welke apparatuur is nodig om met de hand een Bodediagram te meten?', options: ['Functiegenerator', 'Oscilloscoop', 'Spanningsbron met stapsignaal', 'Soldeerstation'], answer: [0, 1], explain: 'Sinusbron voor de ingang en een scoop om in- en uitgang te vergelijken.' }
        ],
        generators: [
          { id: 'u12.g.reim', title: 'Reëel en imaginair deel', weight: 2, gen: function (R) {
            var K = R.int(2, 10), tau = R.pick([0.5, 1, 2, 3]), w = R.pick([0.5, 1, 2, 3]);
            var x = w * tau, re = K / (1 + x * x), im = -K * x / (1 + x * x), askRe = R.bool();
            return num(String.raw`$G(s)=\frac{${K}}{${lin(tau)}}$. Wat is het ${askRe ? 'reële' : 'imaginaire'} deel van $G(j\omega)$ bij $\omega=${n(w)}$?`, askRe ? re : im, '',
              String.raw`$G(j\omega)=\frac{${K}(1-j${n(x)})}{1+${n(x)}^2}$, dus Re = ${n(re)} en Im = ${n(im)}.`);
          } },
          { id: 'u12.g.start', title: 'Beginpunt van de Nyquistkromme', weight: 1, gen: function (R) {
            var K = R.int(2, 30), a = R.int(1, 6), b = R.int(2, 8);
            var v = K / (a * b);
            return num(String.raw`Waar begint ($\omega=0$) de Nyquistkromme van $\frac{${K}}{(s+${a})(s+${b})}$ op de reële as?`, v, '', String.raw`$G(0)=\frac{${K}}{${a}\cdot${b}}=${n(v)}$.`);
          } },
          { id: 'u12.g.nyqpick', title: 'Herken het Nyquistdiagram', weight: 2, gen: function (R) {
            var K = R.pick([2, 3, 4, 5]), T = R.pick([0.5, 1, 2]);
            var list = [
              { g: C.tf([K], [T, 1]), s: String.raw`\frac{${K}}{${lin(T)}}`, why: 'halve cirkel in het vierde kwadrant (fase tot −90°)' },
              { g: C.tf([K], [T * T, 2 * T, 1]), s: String.raw`\frac{${K}}{(${lin(T)})^2}`, why: 'twee kwadranten (fase tot −180°)' },
              { g: C.tf([K], [T * T * T, 3 * T * T, 3 * T, 1]), s: String.raw`\frac{${K}}{(${lin(T)})^3}`, why: 'drie kwadranten (fase tot −270°)' },
              { g: C.tf([K * T, K], [T / 10, 1]), s: String.raw`\frac{${K}(${lin(T)})}{${lin(T / 10)}}`, why: 'boven de reële as (positieve fase)' }
            ];
            var i = R.int(0, 3);
            return mc(R, 'Welke overdracht hoort bij dit Nyquistdiagram?', '$' + list[i].s + '$', list.filter(function (c, j) { return j !== i; }).map(function (c) { return '$' + c.s + '$'; }),
              'De kromme loopt door ' + list[i].why + '.', { figure: P.nyquist(list[i].g, { limit: i === 3 ? 60 : 6 }) });
          } },
          { id: 'u12.g.measure', title: 'Meetpunt uitwerken', weight: 3, gen: function (R) {
            var f = R.pick([10, 20, 50, 100, 200, 500]), Ai = R.pick([1, 2, 4, 5]), gain = R.pick([0.1, 0.2, 0.45, 0.7, 1.4, 2.2]), phd = R.pick([-18, -36, -45, -72, -90, -126]);
            var T = 1 / f, dt = -phd / 360 * T, Ao = Ai * gain;
            if (R.bool()) {
              return num(String.raw`Meting bij ${f} Hz: ingang ${n(Ai)} V amplitude, uitgang ${n(Ao)} V. Welke waarde zet je in de versterkingsgrafiek (dB)?`, db(gain), 'dB',
                String.raw`$20\log\frac{${n(Ao)}}{${n(Ai)}}=${n(db(gain))}$ dB.`, { abs: 0.3 });
            }
            return num(String.raw`Meting bij ${f} Hz: de uitgang loopt ${F.si(dt, 's')} achter op de ingang. Welke fase (graden, negatief) hoort daarbij?`, phd, '°',
              String.raw`$T=1/${f}$ = ${F.si(T, 's')}. $\varphi=-360\cdot\frac{\Delta t}{T}=-360\cdot\frac{${n(dt * 1000)}}{${n(T * 1000)}}=${n(phd)}\deg$.`, { abs: 2 });
          } }
        ]
      }
    ]
  });
})();
