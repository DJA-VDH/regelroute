/* u05 — Laplace-transformatie */
(function () {
  'use strict';
  var M = DS.M, F = DS.F, P = DS.P;
  var n = F.num, r = String.raw;

  /* ---------- helpers ---------- */
  function m(x) { return '$' + x + '$'; }
  /* "s + a" (a signed) */
  function sp(a) { return a === 0 ? 's' : 's' + (a > 0 ? ' + ' : ' − ') + n(Math.abs(a)); }
  function par(a) { return a === 0 ? 's' : '(' + sp(a) + ')'; }
  function poly(c) { return M.polyStr(c); }
  function frac(a, b) { return r`\frac{${a}}{${b}}`; }
  /* sum of terms [coefficient, body] */
  function sum(list) {
    var out = '';
    list.forEach(function (t) {
      var c = t[0], b = t[1];
      if (!c) return;
      var mag = n(Math.abs(c));
      var piece = b ? (mag === '1' ? b : mag + b) : mag;
      out += out ? (c < 0 ? ' − ' : ' + ') + piece : (c < 0 ? '−' : '') + piece;
    });
    return out || '0';
  }
  /* sum of fractions [coefficient, denominator, numeratorBody] */
  function fsum(list) {
    var out = '';
    list.forEach(function (t) {
      var c = t[0];
      if (!c) return;
      var mag = n(Math.abs(c)), body = t[2] || '';
      var top = body ? (mag === '1' ? body : mag + body) : mag;
      out += (out ? (c < 0 ? ' − ' : ' + ') : (c < 0 ? '−' : '')) + frac(top, t[1]);
    });
    return out || '0';
  }
  /* e^{a t} with signed a */
  function ex(a) {
    if (a === 0) return '';
    var mag = Math.abs(a) === 1 ? '' : n(Math.abs(a));
    return 'e^{' + (a < 0 ? '−' : '') + mag + 't}';
  }
  function wt(w) { return (w === 1 ? '' : n(w)) + 't'; }
  function sinw(w) { return r`\sin ` + wt(w); }
  function cosw(w) { return r`\cos ` + wt(w); }
  /* delay factor e^{-p s} */
  function dly(p) { return p === 0 ? '' : 'e^{−' + (p === 1 ? '' : n(p)) + 's}'; }
  /* complex number a + jb */
  function cz(a, b) {
    var im = (Math.abs(b) === 1 ? '' : n(Math.abs(b)));
    if (b === 0) return n(a);
    if (a === 0) return (b < 0 ? '−' : '') + 'j' + im;
    return n(a) + (b < 0 ? ' − ' : ' + ') + 'j' + im;
  }
  function nz(R, lo, hi) { var v = 0; while (v === 0) v = R.int(lo, hi); return v; }
  function fact(k) { var f = 1; for (var i = 2; i <= k; i++) f *= i; return f; }
  function paren(x) { return x < 0 ? '(' + n(x) + ')' : n(x); }

  function mc(R, prompt, right, wrong, explain, extra) {
    var opts = [right];
    wrong.forEach(function (w) { if (opts.length < 4 && opts.indexOf(w) < 0) opts.push(w); });
    var sh = R.shuffle(opts);
    return Object.assign({ type: 'mc', prompt: prompt, options: sh, answer: sh.indexOf(right), explain: explain }, extra || {});
  }
  function num(prompt, answer, explain, extra) {
    return Object.assign({ type: 'num', prompt: prompt, answer: answer, explain: explain, tol: { rel: 0.02, abs: 0.005 } }, extra || {});
  }
  function gen(id, title, weight, fn, variety) {
    var g = { id: 'u05.g.' + id, title: title, weight: weight, gen: fn };
    if (variety !== undefined) g.variety = variety;
    return g;
  }
  function ids(lesson, list) {
    return list.map(function (q, i) { q.id = lesson + '.q' + (i + 1); return q; });
  }
  function smc(prompt, options, answer, explain) { return { type: 'mc', prompt: prompt, options: options, answer: answer, explain: explain }; }
  function stf(statement, answer, explain) { return { type: 'tf', statement: statement, answer: answer, explain: explain }; }
  function sfl(front, back, explain) { return { type: 'flash', front: front, back: back, explain: explain }; }

  /* =============== l1: idea, complex numbers, s-plane =============== */
  var l1 = {
    id: 'u05.l1', title: 'Het idee van Laplace en het s-vlak', minutes: 12, exam: 1, size: 10,
    theory: [
      { title: 'Waarom Laplace?', html: r`<p>Een systeem beschrijf je met een <b>differentiaalvergelijking</b> (DV). Die rechtstreeks oplossen is vaak veel werk. De <b>Laplace-transformatie</b> (Laplace transform) zet een functie van de tijd $f(t)$ om in een functie $F(s)$ in het <b>s-domein</b>. Daar wordt differentiëren gewoon vermenigvuldigen met $s$, dus een DV wordt een algebraïsche vergelijking.</p>
<ol><li>Transformeer de DV naar het s-domein.</li><li>Los $Y(s)$ op met gewone algebra.</li><li>Transformeer terug naar $y(t)$.</li></ol>` },
      { title: 'De definitie', html: r`$$F(s)=\L{f(t)}=\int_0^{\infty} f(t)\,e^{-st}\,dt$$<p>De terugweg heet de <b>inverse Laplace-transformatie</b>: $f(t)=\Linv{F(s)}$.</p><p>Voorbeeld, de eenheidsstap (unit step) $f(t)=1$ voor $t \ge 0$:</p>$$F(s)=\int_0^{\infty} e^{-st}\,dt=\frac{-1}{s}(0-1)=\frac{1}{s}$$` },
      { title: 'Complexe getallen (herhaling)', html: r`<p>In de techniek schrijven we $j=\sqrt{-1}$ (in de wiskunde $i$). Een complex getal is $z=a+jb$: reëel deel $a$, imaginair deel $b$.</p><ul>
<li>Lengte (modulus): $\abs{z}=\sqrt{a^2+b^2}$</li>
<li>Hoek (argument): $\angle z$ volgt uit $\tan\varphi=\frac{b}{a}$ (let op het kwadrant!)</li>
<li>Complex geconjugeerde: $z^*=a-jb$</li>
<li>Vermenigvuldigen: lengtes keer elkaar, hoeken optellen</li>
<li>Delen: teller en noemer keer de geconjugeerde van de noemer</li>
<li>Euler: $e^{j\varphi}=\cos\varphi+j\sin\varphi$ (punt op de eenheidscirkel)</li></ul>` },
      { title: 'Het s-vlak, polen en nulpunten', html: r`<p>$s=\sigma+j\omega$ is zelf complex. Je tekent hem in het <b>s-vlak</b>: horizontaal $\sigma$, verticaal $j\omega$.</p>
<p>Meestal is $F(s)=\frac{T(s)}{N(s)}$.</p><ul><li><b>Nulpunten</b> (zeros): waarden van $s$ waar de teller nul is.</li><li><b>Polen</b> (poles): waarden van $s$ waar de noemer nul is; daar schiet $\abs{F(s)}$ naar oneindig. Teken je $\abs{F(s)}$ als landschap boven het s-vlak, dan zie je bij elke pool een hoge piek.</li><li>Polen zijn reëel of complex; complexe polen komen altijd als <b>geconjugeerd paar</b> $\sigma \pm j\omega$. Ze kunnen ook meervoudig zijn.</li></ul>` + P.pz({ poles: [[-1, 3], [-1, -3]], zeros: [[-3, 0]] }) + r`<p>Kruisje = pool, rondje = nulpunt.</p>` }
    ],
    questions: ids('u05.l1', [
      smc('Wat doet de Laplace-transformatie met een lineaire DV met constante coëfficiënten?', ['Ze maakt er een algebraïsche vergelijking in $s$ van', 'Ze maakt de DV niet-lineair', 'Ze verhoogt de orde van de DV', 'Ze haalt de ingang uit de vergelijking'], 0, 'Differentiëren wordt vermenigvuldigen met $s$ (min beginwaarden), dus er blijft gewone algebra over.'),
      stf('De Laplace-integraal loopt vanaf $t=0$, dus alleen wat er vanaf $t=0$ gebeurt telt mee.', true, r`De ondergrens is 0. Wat er daarvóór gebeurde zit alleen nog in de beginwaarden.`),
      smc('Wat is een <b>pool</b> van $F(s)$?', ['Een waarde van $s$ waar de noemer nul wordt', 'Een waarde van $s$ waar de teller nul wordt', 'De waarde van $F(s)$ bij $s=0$', 'Het tijdstip waarop $f(t)$ maximaal is'], 0, r`Bij een pool is de noemer nul en gaat $\abs{F(s)}$ naar oneindig.`),
      stf('Bij een systeem met reële coëfficiënten komen complexe polen altijd als geconjugeerd paar voor.', true, r`Een polynoom met reële coëfficiënten heeft met elke wortel $\sigma+j\omega$ ook de wortel $\sigma-j\omega$.`),
      sfl(r`Wat zegt de formule van Euler over $e^{j\varphi}$?`, r`$e^{j\varphi}=\cos\varphi+j\sin\varphi$`, r`Het is een punt op de eenheidscirkel met hoek $\varphi$.`),
      smc(r`Je tekent $\abs{F(s)}$ boven het s-vlak voor $F(s)=\frac{1}{s-1}$. Waar staat de hoge piek?`, ['$s=1$', '$s=-1$', '$s=0$', '$s=j$'], 0, r`De noemer $s-1$ is nul bij $s=1$: daar zit de pool.`),
      smc(r`Waar liggen de pieken (polen) van $F(s)=\frac{3}{(s+1)^2+3^2}$?`, [r`$s=-1\pm j3$`, r`$s=1\pm j3$`, r`$s=\pm j3$`, r`$s=-3\pm j$`], 0, r`$(s+1)^2=-9$ geeft $s+1=\pm j3$, dus $s=-1\pm j3$.`),
      sfl('Geef de definitie van de Laplace-transformatie.', r`$$F(s)=\int_0^{\infty} f(t)e^{-st}dt$$`, 'Dit is de definitie; in de praktijk gebruik je de tabel.'),
      { type: 'match', prompt: 'Koppel de begrippen.', pairs: [['nulpunt', 'teller is nul'], ['pool', 'noemer is nul'], [r`$\sigma$`, 'horizontale as van het s-vlak'], [r`$\omega$`, 'verticale as van het s-vlak']], explain: r`$s=\sigma+j\omega$; polen en nulpunten horen bij noemer en teller.` },
      smc('Wat gebeurt er in het complexe vlak als je een getal met $j$ vermenigvuldigt?', ['Het draait 90° tegen de klok in', 'Het draait 90° met de klok mee', 'Het draait 180°', 'Het wordt twee keer zo lang'], 0, r`$j=e^{j90\deg}$: lengte 1, hoek 90°. Hoeken tellen op, lengtes vermenigvuldigen.`),
      { type: 'order', prompt: 'Zet de afleiding van $\\L{1}$ in de goede volgorde.', items: [r`$F(s)=\int_0^{\infty} 1\cdot e^{-st}dt$`, r`$F(s)=\lim_{z\to\infty}\frac{e^{-sz}-e^{0}}{-s}$`, r`$F(s)=\frac{0-1}{-s}$`, r`$F(s)=\frac{1}{s}$`], explain: 'Definitie invullen, integreren, limiet nemen, vereenvoudigen.' },
      smc(r`Wat is de geconjugeerde van $z=4-j3$?`, [r`$4+j3$`, r`$-4+j3$`, r`$-4-j3$`, r`$3-j4$`], 0, 'Alleen het teken van het imaginaire deel draait om.')
    ]),
    generators: [
      gen('cabs', 'Lengte van een complex getal', 1, function (R) {
        var a = nz(R, -9, 9), b = nz(R, -9, 9), v = Math.hypot(a, b);
        return num(r`Bereken $\abs{z}$ voor $z=${cz(a, b)}$ (3 sign. cijfers).`, v,
          r`$\abs{z}=\sqrt{a^2+b^2}=\sqrt{${paren(a)}^2+${paren(b)}^2}=\sqrt{${n(a * a + b * b)}}=${n(v)}$`);
      }),
      gen('carg', 'Argument van een complex getal', 1, function (R) {
        var a = nz(R, -9, 9), b = nz(R, -9, 9);
        var d = Math.atan2(b, a) * 180 / Math.PI;
        return num(r`Bereken de hoek $\angle z$ in graden voor $z=${cz(a, b)}$.`, d,
          r`$\arctan\frac{${n(Math.abs(b))}}{${n(Math.abs(a))}}=${n(Math.atan(Math.abs(b / a)) * 180 / Math.PI)}\deg$. Met ${a > 0 ? 'positief' : 'negatief'} reëel deel en ${b > 0 ? 'positief' : 'negatief'} imaginair deel wordt de hoek $${n(d)}\deg$.`,
          { unit: '°', tol: { rel: 0, abs: 1 }, answers: [d < 0 ? d + 360 : d - 360] });
      }),
      gen('cmul', 'Complex vermenigvuldigen', 1, function (R) {
        var a = nz(R, -6, 6), b = nz(R, -6, 6), c = nz(R, -6, 6), d = nz(R, -6, 6);
        var re = a * c - b * d, im = a * d + b * c, askRe = R.bool();
        return num(r`Gegeven $z_1=${cz(a, b)}$ en $z_2=${cz(c, d)}$. Geef het ${askRe ? 'reële' : 'imaginaire'} deel van $z_1\cdot z_2$.`, askRe ? re : im,
          r`Haakjes uitwerken met $j^2=-1$: reëel deel $= ac-bd = ${n(re)}$, imaginair deel $= ad+bc=${n(im)}$. Dus $z_1z_2=${cz(re, im)}$.`,
          { tol: { rel: 0.001, abs: 0.01 } });
      }),
      gen('cdiv', 'Complex delen', 1, function (R) {
        var x = nz(R, -5, 5), y = nz(R, -5, 5), c = nz(R, -4, 4), d = nz(R, -4, 4);
        var zr = x * c - y * d, zi = x * d + y * c, askRe = R.bool();
        return num(r`Geef het ${askRe ? 'reële' : 'imaginaire'} deel van $\frac{${cz(zr, zi)}}{${cz(c, d)}}$.`, askRe ? x : y,
          r`Vermenigvuldig teller en noemer met $${cz(c, -d)}$. De noemer wordt $${paren(c)}^2+${paren(d)}^2=${n(c * c + d * d)}$, de teller $${cz(x * (c * c + d * d), y * (c * c + d * d))}$. Uitkomst: $${cz(x, y)}$.`,
          { tol: { rel: 0.001, abs: 0.01 } });
      }),
      gen('defint', 'F(s) uit de definitie', 1, function (R) {
        var c = R.int(2, 9), a = R.int(1, 6), k = R.int(1, 6), v = c / (k + a);
        return num(r`$f(t)=${n(c)}${ex(-a)}$. Bereken $F(s)=\int_0^{\infty}f(t)e^{-st}dt$ voor $s=${n(k)}$ (3 sign. cijfers).`, v,
          r`$F(s)=${n(c)}\int_0^{\infty}e^{-${par(a)}t}dt=\frac{${n(c)}}{${sp(a)}}$. Bij $s=${n(k)}$: $\frac{${n(c)}}{${n(k + a)}}=${n(v)}$.`);
      }),
      gen('pzread', 'Polen en nulpunten aflezen', 2, function (R) {
        var s = R.sample([1, 2, 3, 4, 5, 6, 7, 8], 3), z = s[0], p = s[1], q = s[2], K = R.int(2, 9);
        function opt(pa, pb, zz) { return r`polen $s=${n(pa)}$ en $s=${n(pb)}$, nulpunt $s=${n(zz)}$`; }
        return mc(R, r`Wat zijn de polen en nulpunten van $F(s)=\frac{${n(K)}${par(z)}}{${par(p)}${par(q)}}$?`,
          opt(-p, -q, -z), [opt(p, q, z), opt(-z, -q, -p), opt(-p, -z, -q)],
          r`Noemer nul: $s=${n(-p)}$ en $s=${n(-q)}$ (polen). Teller nul: $s=${n(-z)}$ (nulpunt). De factor ${n(K)} verandert niets aan hun plaats.`);
      }),
      gen('cpoles', 'Complexe polen berekenen', 2, function (R) {
        var a = R.int(1, 6), w = R.int(1, 7), K = R.int(1, 9);
        function o(re, im) { return r`$s=${n(re)}\pm j${n(im)}$`; }
        return mc(R, r`Waar liggen de polen van $F(s)=\frac{${n(K)}}{${poly([1, 2 * a, a * a + w * w])}}$?`,
          o(-a, w), [o(a, w), o(-w, a), o(-2 * a, w), o(-a, a * a + w * w), o(-a, 2 * w)],
          r`Kwadraat afsplitsen: $${poly([1, 2 * a, a * a + w * w])}=${par(a)}^2+${n(w)}^2$. Nul als $${sp(a)}=\pm j${n(w)}$, dus $s=${n(-a)}\pm j${n(w)}$.`);
      }),
      gen('pzpick', 'Kies het pool-nulpuntdiagram', 2, function (R) {
        var s = R.sample([1, 2, 3, 4], 2), a = s[0], b = s[1];
        function pl(list) { return P.pz({ poles: list, w: 180, h: 180 }); }
        return mc(R, r`Welk diagram toont de polen van $F(s)=\frac{1}{${par(a)}^2+${n(b)}^2}$?`,
          pl([[-a, b], [-a, -b]]), [pl([[a, b], [a, -b]]), pl([[-b, a], [-b, -a]]), pl([[-a, 0], [-b, 0]])],
          r`$${par(a)}^2=-${n(b)}^2$ geeft $s=${n(-a)}\pm j${n(b)}$: links van de imaginaire as, boven en onder de reële as.`,
          { layout: 'grid' });
      })
    ]
  };

  /* =============== l2: the table =============== */
  var l2 = {
    id: 'u05.l2', title: 'De Laplace-tabel', minutes: 14, exam: 3, size: 11,
    theory: [
      { title: 'De paren die je moet herkennen', html: r`<table><tr><th>$f(t)$</th><th>$F(s)$</th></tr>
<tr><td>impuls $\delta(t)$</td><td>$1$</td></tr>
<tr><td>stap $1$</td><td>$\frac{1}{s}$</td></tr>
<tr><td>helling $t$</td><td>$\frac{1}{s^2}$</td></tr>
<tr><td>$t^n$</td><td>$\frac{n!}{s^{n+1}}$</td></tr>
<tr><td>$e^{-at}$</td><td>$\frac{1}{s+a}$</td></tr>
<tr><td>$t^n e^{-at}$</td><td>$\frac{n!}{(s+a)^{n+1}}$</td></tr>
<tr><td>$\sin\omega t$</td><td>$\frac{\omega}{s^2+\omega^2}$</td></tr>
<tr><td>$\cos\omega t$</td><td>$\frac{s}{s^2+\omega^2}$</td></tr>
<tr><td>$e^{-at}\sin\omega t$</td><td>$\frac{\omega}{(s+a)^2+\omega^2}$</td></tr>
<tr><td>$e^{-at}\cos\omega t$</td><td>$\frac{s+a}{(s+a)^2+\omega^2}$</td></tr></table>` },
      { title: 'Lineariteit', html: r`<p>De transformatie is <b>lineair</b>: constanten mag je naar buiten halen en sommen splits je.</p>$$\L{c_1 f(t)+c_2 g(t)}=c_1F(s)+c_2G(s)$$<p>Let op: een <i>product</i> van tijdfuncties wordt <b>niet</b> $F(s)\cdot G(s)$.</p><p>Voorbeeld: $\L{4-2t+3e^{-5t}}=\frac{4}{s}-\frac{2}{s^2}+\frac{3}{s+5}$</p>` },
      { title: 'Zo houd je sin en cos uit elkaar', html: r`<p>Bij de <b>sinus</b> staat $\omega$ in de teller, bij de <b>cosinus</b> staat $s$ in de teller. Controle: $\cos 0=1$ en $\sin 0=0$. Een uitdempende factor $e^{-at}$ vervangt overal $s$ door $s+a$.</p><p>Bij de digitale toets heb je een formuleblad; zorg dat je de paren snel terugvindt.</p>` }
    ],
    questions: ids('u05.l2', [
      { type: 'match', prompt: 'Koppel $f(t)$ aan $F(s)$.', pairs: [[r`$\delta(t)$`, '$1$'], ['$1$ (stap)', r`$\frac{1}{s}$`], ['$t$', r`$\frac{1}{s^2}$`], ['$e^{-at}$', r`$\frac{1}{s+a}$`]], explain: 'Dit zijn de vier basisparen.' },
      { type: 'match', prompt: 'Koppel de trillende signalen.', pairs: [[r`$\sin\omega t$`, r`$\frac{\omega}{s^2+\omega^2}$`], [r`$\cos\omega t$`, r`$\frac{s}{s^2+\omega^2}$`], [r`$e^{-at}\sin\omega t$`, r`$\frac{\omega}{(s+a)^2+\omega^2}$`], [r`$e^{-at}\cos\omega t$`, r`$\frac{s+a}{(s+a)^2+\omega^2}$`]], explain: r`Sinus: $\omega$ boven. Cosinus: $s$ boven. Demping: $s \to s+a$.` },
      smc(r`Wat is $\L{t^3}$?`, [r`$\frac{6}{s^4}$`, r`$\frac{3}{s^4}$`, r`$\frac{1}{s^3}$`, r`$\frac{6}{s^3}$`], 0, r`$\L{t^n}=\frac{n!}{s^{n+1}}$, met $3!=6$.`),
      stf(r`$\L{f(t)\cdot g(t)}=F(s)\cdot G(s)$`, false, 'Alleen sommen en constante factoren mag je zo splitsen. Een product in het s-domein hoort bij een convolutie in de tijd.'),
      stf(r`$\L{3f(t)-2g(t)}=3F(s)-2G(s)$`, true, 'Dat is lineariteit.'),
      smc(r`Welk signaal heeft $F(s)=1$?`, [r`De impuls $\delta(t)$`, 'De eenheidsstap', 'De helling $t$', r`$e^{-t}$`], 0, 'De Dirac-impuls heeft Laplace-getransformeerde 1. Daarom is de impulsrespons van een systeem gelijk aan de inverse van $G(s)$.'),
      sfl(r`Wat is $\L{e^{-at}\sin\omega t}$?`, r`$\frac{\omega}{(s+a)^2+\omega^2}$`, r`Neem de sinus en vervang $s$ door $s+a$.`),
      { type: 'fill', text: r`$\L{\cos 5t}$ heeft teller {0} en noemer {1}.`, blanks: [{ options: ['$s$', '$5$', '$1$'], answer: 0 }, { options: [r`$s^2+25$`, r`$s^2+5$`, r`$s^2-25$`, r`$(s+5)^2$`], answer: 0 }], explain: r`$\L{\cos\omega t}=\frac{s}{s^2+\omega^2}$ met $\omega=5$.` }
    ]),
    generators: [
      gen('linpoly', 'Polynoom transformeren', 2, function (R) {
        var a = nz(R, -6, 8), b = nz(R, -6, 8), c = nz(R, -5, 6);
        function o(x, y, z, p) { return m(fsum([[x, p[0]], [y, p[1]], [z, p[2]]])); }
        var P3 = ['s', 's^2', 's^3'];
        return mc(R, r`Wat is $F(s)$ voor $f(t)=${sum([[a, ''], [b, 't'], [c, 't^2']])}$?`,
          o(a, b, 2 * c, P3), [o(a, b, c, P3), o(a, b, 2 * c, ['1', 's', 's^2']), o(a, 2 * b, 2 * c, P3), o(b, a, 2 * c, P3)],
          r`Term voor term: $${n(a)}\to ${fsum([[a, 's']])}$, $${sum([[b, 't']])}\to ${fsum([[b, 's^2']])}$ en $${sum([[c, 't^2']])}\to ${fsum([[2 * c, 's^3']])}$ want $\L{t^2}=\frac{2}{s^3}$.`);
      }),
      gen('linexp', 'Som van e-machten', 2, function (R) {
        var ps = R.sample([-6, -5, -4, -3, -2, -1, 1, 2, 3], 2), p = ps[0], q = ps[1];
        var a = nz(R, -5, 8), b = nz(R, -5, 8);
        function o(x, y, u, v) { return m(fsum([[x, sp(-u)], [y, sp(-v)]])); }
        return mc(R, r`Wat is $F(s)$ voor $f(t)=${sum([[a, ex(p)], [b, ex(q)]])}$?`,
          o(a, b, p, q), [o(a, b, -p, -q), o(b, a, p, q), o(a, b, p, -q), o(a, -b, p, q)],
          r`$\L{e^{at}}=\frac{1}{s-a}$. De exponent $${n(p)}$ geeft noemer $${sp(-p)}$ en $${n(q)}$ geeft $${sp(-q)}$.`);
      }),
      gen('lintrig', 'Sinus en cosinus', 3, function (R) {
        var a = nz(R, -6, 8), b = nz(R, -6, 8), w = R.int(2, 9);
        var den = poly([1, 0, w * w]);
        function o(c1, c0, d) { return m(frac(poly([c1, c0]), d || den)); }
        return mc(R, r`Wat is $F(s)$ voor $f(t)=${sum([[a, cosw(w)], [b, sinw(w)]])}$?`,
          o(a, b * w), [o(b, a * w), o(a, b), o(a, b * w, poly([1, 0, -w * w])), o(a * w, b), o(a, -b * w)],
          r`Cosinus geeft $\frac{s}{s^2+${n(w * w)}}$ en sinus geeft $\frac{${n(w)}}{s^2+${n(w * w)}}$. Met de voorfactoren is de teller $${poly([a, b * w])}$.`);
      }),
      gen('damped', 'Uitdempende trilling', 3, function (R) {
        var K = R.int(1, 6), a = R.int(1, 7), w = R.int(2, 8), isSin = R.bool();
        var den = r`${par(a)}^2+${n(w * w)}`, denM = r`${par(-a)}^2+${n(w * w)}`;
        function kp(x) { return K === 1 ? sp(x) : n(K) + par(x); }
        var sinTop = n(K * w), cosTop = kp(a);
        var right = isSin ? frac(sinTop, den) : frac(cosTop, den);
        var wrong = isSin
          ? [frac(cosTop, den), frac(sinTop, denM), frac(n(K), den)]
          : [frac(sinTop, den), frac(kp(-a), denM), frac((K === 1 ? 's' : n(K) + 's'), den)];
        return mc(R, r`Wat is $F(s)$ voor $f(t)=${sum([[K, ex(-a)]])}${isSin ? sinw(w) : cosw(w)}$?`, m(right), wrong.map(m),
          r`Begin met $\L{${isSin ? sinw(w) : cosw(w)}}$ en vervang door de factor $${ex(-a)}$ overal $s$ door $${sp(a)}$.`);
      }),
      gen('tnval', 'Macht van t uitrekenen', 1, function (R) {
        var c = R.int(1, 6), p = R.int(1, 4), k = R.pick([1, 2, 4, 5]);
        var v = c * fact(p) / Math.pow(k, p + 1);
        return num(r`$f(t)=${sum([[c, p === 1 ? 't' : 't^' + p]])}$. Bereken $F(${n(k)})$ (3 sign. cijfers).`, v,
          r`$F(s)=\frac{${n(c)}\cdot ${n(p)}!}{s^{${p + 1}}}=\frac{${n(c * fact(p))}}{s^{${p + 1}}}$, dus $F(${n(k)})=${n(v)}$.`, { tol: { rel: 0.02 } });
      }),
      gen('evalF', 'F(s) in een punt', 2, function (R) {
        var c0 = R.int(1, 9), c1 = R.int(1, 9), a = R.int(1, 5), c2 = R.int(1, 9), w = R.int(1, 5), k = R.int(1, 5);
        var v = c0 / k + c1 / (k + a) + c2 * w / (k * k + w * w);
        return num(r`$f(t)=${sum([[c0, ''], [c1, ex(-a)], [c2, sinw(w)]])}$. Bereken $F(s)$ voor $s=${n(k)}$ (3 sign. cijfers).`, v,
          r`$F(s)=${fsum([[c0, 's'], [c1, sp(a)], [c2 * w, poly([1, 0, w * w])]])}$. Invullen van $s=${n(k)}$: $${n(c0 / k)}+${n(c1 / (k + a))}+${n(c2 * w / (k * k + w * w))}=${n(v)}$.`, { tol: { rel: 0.015 } });
      }),
      gen('revtable', 'Van F(s) terug naar f(t)', 3, function (R) {
        var kind = R.pick(['power', 'exp', 'sin', 'cos', 'damped']), K = R.int(2, 9), a = R.int(2, 7), w = R.int(2, 8);
        var Fs, right, wrong, why;
        if (kind === 'power') {
          var p = R.int(2, 3), top = K * fact(p);
          Fs = frac(n(top), 's^' + (p + 1));
          right = sum([[K, 't^' + p]]); wrong = [sum([[top, 't^' + p]]), sum([[K, 't^' + (p + 1)]]), sum([[top, 't^' + (p + 1)]])];
          why = r`$\L{t^${p}}=\frac{${fact(p)}}{s^{${p + 1}}}$ en $\frac{${n(top)}}{${fact(p)}}=${n(K)}$.`;
        } else if (kind === 'exp') {
          Fs = frac(n(K), sp(a));
          right = sum([[K, ex(-a)]]); wrong = [sum([[K, ex(a)]]), sum([[a, ex(-K)]]), sum([[K, 't' + ex(-a)]])];
          why = r`$\L{e^{-at}}=\frac{1}{s+a}$ met $a=${n(a)}$.`;
        } else if (kind === 'sin') {
          Fs = frac(n(K * w), poly([1, 0, w * w]));
          right = sum([[K, sinw(w)]]); wrong = [sum([[K * w, sinw(w)]]), sum([[K, cosw(w)]]), sum([[K, sinw(w * w)]])];
          why = r`$\omega=\sqrt{${n(w * w)}}=${n(w)}$; haal $\omega$ uit de teller: $${n(K * w)}=${n(K)}\cdot${n(w)}$.`;
        } else if (kind === 'cos') {
          Fs = frac(n(K) + 's', poly([1, 0, w * w]));
          right = sum([[K, cosw(w)]]); wrong = [sum([[K, sinw(w)]]), sum([[K, cosw(w * w)]]), sum([[K * w, cosw(w)]])];
          why = r`Een $s$ in de teller hoort bij de cosinus, met $\omega=${n(w)}$.`;
        } else {
          Fs = frac(n(K * w), r`${par(a)}^2+${n(w * w)}`);
          right = sum([[K, ex(-a) + sinw(w)]]); wrong = [sum([[K, ex(a) + sinw(w)]]), sum([[K, ex(-a) + cosw(w)]]), sum([[K * w, ex(-a) + sinw(w)]])];
          why = r`Verschuiving $${sp(a)}$ geeft $${ex(-a)}$; de rest is $${n(K)}\cdot\frac{${n(w)}}{s^2+${n(w * w)}}$.`;
        }
        return mc(R, r`Welke $f(t)$ hoort bij $F(s)=${Fs}$?`, m(right), wrong.map(m), why);
      }),
      gen('tnexp', 'Macht keer e-macht', 1, function (R) {
        var p = R.int(1, 3), a = R.int(1, 8), c = R.int(1, 5), top = c * fact(p);
        function o(t, s, e) { return m(frac(n(t), s + '^{' + e + '}')); }
        return mc(R, r`Wat is $\L{${sum([[c, (p === 1 ? 't' : 't^' + p) + ex(-a)]])}}$?`,
          o(top, par(a), p + 1), [o(top, par(-a), p + 1), o(top, par(a), p), o(c, par(a), p + 1), o(top * (p + 1), par(a), p + 1)],
          r`$\L{t^n e^{-at}}=\frac{n!}{(s+a)^{n+1}}$ met $n=${p}$ en $a=${n(a)}$.`);
      }),
      gen('tilesexp', 'Bouw F(s)', 2, function (R) {
        var A = R.int(2, 9), B = R.int(2, 9), b = R.int(2, 8);
        var t1 = m(frac(n(A), 's')), t2 = m(frac(n(B), sp(b)));
        return { type: 'tiles', prompt: r`Bouw $\L{${sum([[A, ''], [B, ex(-b)]])}}$.`,
          answer: [t1, '$+$', t2], alt: [[t2, '$+$', t1]],
          distractors: [m(frac(n(B), sp(-b))), m(frac(n(A), 's^2')), '$−$'],
          explain: r`Een constante $${n(A)}$ is een stap: $\frac{${n(A)}}{s}$. $${sum([[B, ex(-b)]])}$ geeft $\frac{${n(B)}}{${sp(b)}}$.` };
      })
    ]
  };

  /* =============== l3: properties =============== */
  var l3 = {
    id: 'u05.l3', title: 'Eigenschappen: afgeleide, verschuiving, dode tijd', minutes: 15, exam: 3, size: 11,
    theory: [
      { title: 'Afgeleide en integraal', html: r`<p>Met partieel integreren volgt (met $Y(s)=\L{y(t)}$):</p>$$\L{\dot{y}}=sY(s)-y(0)$$$$\L{\ddot{y}}=s^2Y(s)-s\,y(0)-\dot{y}(0)$$<p>Zijn alle beginwaarden nul, dan is differentiëren gewoon "$\times s$". Integreren is "delen door $s$":</p>$$\L{\int_0^t f(v)\,dv}=\frac{F(s)}{s}$$` },
      { title: 'Verschuiven in s (dempingsstelling)', html: r`$$\L{e^{-at}f(t)}=F(s+a)$$<p>Een demping $e^{-at}$ in de tijd schuift alles in het s-domein: vervang overal $s$ door $s+a$. Zo gaat een sinus over in een uitdempende sinus.</p>` },
      { title: 'Verschuiven in de tijd (dode tijd)', html: r`<p>De <b>Heaviside-stap</b> $H(t-p)$ is 0 voor $t<p$ en 1 voor $t \ge p$.</p>$$\L{H(t-p)\,f(t-p)}=e^{-sp}F(s)$$<p>Dit is een <b>dode tijd</b> (dead time) van $p$ seconden: overdracht $e^{-sp}$.</p><p>Is de functie wel <i>aangeknipt</i> maar niet verschoven ("afgekapte" functie):</p>$$\L{H(t-p)\,f(t)}=e^{-sp}\,\L{f(t+p)}$$<p>Blokpuls van hoogte $A$ tussen $a$ en $b$: $A\,[H(t-a)-H(t-b)]$.</p>` },
      { title: 'Impuls en periodieke signalen', html: r`<p>De <b>Dirac-impuls</b> $\delta(t)$ is een oneindig smalle, oneindig hoge puls met oppervlakte 1. Hij "prikt" een functiewaarde uit:</p>$$\int \delta(t-p)\,f(t)\,dt=f(p),\quad \L{\delta(t-p)}=e^{-sp}$$<p>Een <b>periodiek</b> signaal met periode $T$ is de eerste periode $f_0$ steeds opnieuw verschoven. Som van de meetkundige reeks:</p>$$F(s)=\frac{F_0(s)}{1-e^{-sT}}$$` },
      { title: 'Overdrachtsfunctie en impulsrespons', html: r`<p>De <b>overdrachtsfunctie</b> (transfer function) is $G(s)=\frac{Y(s)}{U(s)}$ bij beginwaarden nul. Zet je er een impuls op, dan is $U(s)=1$ en dus $Y(s)=G(s)$: de <b>impulsrespons onthult het systeem</b> (als een tik tegen een bal).</p>` }
    ],
    questions: ids('u05.l3', [
      { type: 'tiles', prompt: r`Bouw $\L{\ddot{y}(t)}$.`, answer: ['$s^2Y(s)$', '$−$', '$s\\,y(0)$', '$−$', r`$\dot{y}(0)$`], distractors: ['$+$', '$y(0)$', '$sY(s)$'], explain: r`$\L{\ddot{y}}=s^2Y(s)-sy(0)-\dot{y}(0)$` },
      smc(r`Wat is $\L{\dot{y}(t)}$?`, ['$sY(s)-y(0)$', '$sY(s)+y(0)$', r`$\frac{Y(s)}{s}$`, '$Y(s)-s\\,y(0)$'], 0, 'Vermenigvuldigen met $s$ en de beginwaarde aftrekken.'),
      stf(r`$\L{e^{-at}f(t)}=F(s+a)$`, true, 'Dat is de dempings- of verschuivingsstelling.'),
      smc('Welke overdracht heeft een zuivere dode tijd van $T$ seconden?', [r`$e^{-sT}$`, r`$e^{sT}$`, r`$\frac{1}{1+sT}$`, r`$\frac{1}{s+T}$`], 0, r`Verschuiven in de tijd geeft de factor $e^{-sT}$. $\frac{1}{1+sT}$ is een eerste-orde systeem, geen dode tijd.`),
      smc(r`Je integreert een signaal in de tijd. Wat doe je in het s-domein?`, ['Delen door $s$', 'Vermenigvuldigen met $s$', 'Een factor $e^{-s}$ toevoegen', '$s$ vervangen door $s+1$'], 0, r`$\L{\int_0^t f}=\frac{F(s)}{s}$.`),
      sfl(r`Hoe transformeer je een periodiek signaal met periode $T$, als $F_0(s)$ bij de eerste periode hoort?`, r`$F(s)=\frac{F_0(s)}{1-e^{-sT}}$`, 'De herhalingen vormen een meetkundige reeks.'),
      stf('De inverse Laplace-transformatie van $G(s)$ is de impulsrespons van het systeem.', true, r`Bij $u=\delta$ is $U(s)=1$, dus $Y(s)=G(s)$.`),
      stf(r`$\L{H(t-2)\cdot t}=\frac{e^{-2s}}{s^2}$`, false, r`De functie is niet verschoven. Schrijf $t=(t-2)+2$: $\L{H(t-2)\,t}=e^{-2s}\left(\frac{1}{s^2}+\frac{2}{s}\right)$.`),
      smc(r`Wat is de oppervlakte onder de Dirac-impuls $\delta(t)$?`, ['1', '0', 'oneindig', '$t$'], 0, 'Oneindig hoog en oneindig smal, maar de oppervlakte is precies 1.')
    ]),
    generators: [
      gen('deriv', 'Afgeleide met beginwaarden', 3, function (R) {
        var y0 = nz(R, -6, 9), v0 = nz(R, -6, 9);
        function o(a, b) { return r`$s^2Y(s)${a ? ' ' + (a > 0 ? '+ ' : '− ') + (Math.abs(a) === 1 ? '' : n(Math.abs(a))) + 's' : ''}${b ? (b > 0 ? ' + ' : ' − ') + n(Math.abs(b)) : ''}$`; }
        return mc(R, r`Gegeven $y(0)=${n(y0)}$ en $\dot{y}(0)=${n(v0)}$. Wat is $\L{\ddot{y}}$?`,
          o(-y0, -v0), [o(-v0, -y0), o(y0, v0), o(-y0, v0), o(y0, -v0)],
          r`$\L{\ddot{y}}=s^2Y(s)-s\cdot y(0)-\dot{y}(0)$ met $y(0)=${n(y0)}$ en $\dot{y}(0)=${n(v0)}$.`);
      }),
      gen('derivnum', 'Afgeleide in een punt', 2, function (R) {
        var k = R.int(2, 6), Y = R.int(1, 8), y0 = nz(R, -5, 6), v0 = nz(R, -5, 6), second = R.bool();
        var v = second ? k * k * Y - k * y0 - v0 : k * Y - y0;
        return num(second
          ? r`Voor zekere $y(t)$ geldt $Y(${k})=${n(Y)}$, $y(0)=${n(y0)}$ en $\dot{y}(0)=${n(v0)}$. Bereken $\L{\ddot{y}}$ in $s=${k}$.`
          : r`Voor zekere $y(t)$ geldt $Y(${k})=${n(Y)}$ en $y(0)=${n(y0)}$. Bereken $\L{\dot{y}}$ in $s=${k}$.`, v,
          second ? r`$s^2Y-s\,y(0)-\dot{y}(0)=${n(k * k)}\cdot${n(Y)}-${k}\cdot${paren(y0)}-${paren(v0)}=${n(v)}$`
            : r`$sY-y(0)=${k}\cdot${n(Y)}-${paren(y0)}=${n(v)}$`, { tol: { rel: 0.001, abs: 0.01 } });
      }),
      gen('shift', 'Dempingsstelling toepassen', 3, function (R) {
        var kind = R.pick(['pow', 'sin', 'cos']), a = R.int(1, 7), w = R.int(2, 7), p = R.int(1, 3);
        var f, base, right, wrong;
        if (kind === 'pow') {
          f = p === 1 ? 't' : 't^' + p;
          base = frac(n(fact(p)), 's^' + (p + 1));
          right = frac(n(fact(p)), r`${par(a)}^{${p + 1}}`);
          wrong = [frac(n(fact(p)), r`${par(-a)}^{${p + 1}}`), frac(n(fact(p)), r`s^{${p + 1}}+${n(a)}`), dly(a) + base];
        } else {
          var top = function (x) { return kind === 'sin' ? n(w) : sp(x); };
          f = kind === 'sin' ? sinw(w) : cosw(w);
          base = frac(kind === 'sin' ? n(w) : 's', poly([1, 0, w * w]));
          right = frac(top(a), r`${par(a)}^2+${n(w * w)}`);
          wrong = [frac(top(-a), r`${par(-a)}^2+${n(w * w)}`), frac(kind === 'sin' ? n(w) : 's', r`s^2+${n(w * w)}+${n(a)}`), dly(a) + base];
        }
        return mc(R, r`Wat is $\L{${ex(-a)}${kind === 'pow' ? '\\,' : ''}${f}}$?`, m(right), wrong.map(m),
          r`Eerst $\L{${f}}=${base}$. Door $${ex(-a)}$ vervang je elke $s$ door $${sp(a)}$.`);
      }),
      gen('delay', 'Verschoven functie (dode tijd)', 3, function (R) {
        var p = R.int(1, 8), c = R.int(1, 6), kind = R.pick(['step', 'ramp', 'quad', 'sin', 'exp']), w = R.int(2, 6);
        var f, base, shifted;
        var arg = '(t − ' + p + ')';
        if (kind === 'step') { f = ''; base = frac(n(c), 's'); shifted = frac(n(c), sp(p)); }
        else if (kind === 'ramp') { f = arg; base = frac(n(c), 's^2'); shifted = frac(n(c), par(p) + '^2'); }
        else if (kind === 'quad') { f = arg + '^2'; base = frac(n(2 * c), 's^3'); shifted = frac(n(2 * c), par(p) + '^3'); }
        else if (kind === 'sin') { f = r`\sin(${w}${arg})`; base = frac(n(c * w), poly([1, 0, w * w])); shifted = frac(n(c * w), r`${par(p)}^2+${n(w * w)}`); }
        else { f = 'e^{−' + arg + '}'; base = frac(n(c), sp(1)); shifted = frac(n(c), sp(1 + p)); }
        var shown = (kind === 'step' ? (c === 1 ? '' : n(c)) : (c === 1 ? '' : n(c))) + 'H(t − ' + p + ')' + (f ? r`\,` + f : '');
        return mc(R, r`Wat is $\L{${shown}}$?`, m(dly(p) + base),
          [m('e^{' + (p === 1 ? '' : p) + 's}' + base), m(shifted), m(base), m(dly(p + 1) + base)],
          r`De functie is ${p} s verschoven: $\L{H(t-p)f(t-p)}=e^{-sp}F(s)$ met $F(s)=${base}$.`);
      }),
      gen('cut', 'Afgekapte functie', 2, function (R) {
        var p = R.int(1, 8), c = R.int(1, 6);
        function o(a, b, d) { return m(d + '(' + fsum([[a, 's^2'], [b, 's']]) + ')'); }
        return mc(R, r`Wat is $\L{H(t-${p})\cdot ${sum([[c, 't']])}}$? Let op: $t$ is niet verschoven.`,
          o(c, c * p, dly(p)), [m(dly(p) + frac(n(c), 's^2')), o(c, -c * p, dly(p)), o(c, c * p, ''), m(dly(p) + frac(n(c * p), 's'))],
          r`Gebruik $\L{H(t-p)f(t)}=e^{-sp}\L{f(t+p)}$ met $f(t+${p})=${sum([[c, 't'], [c * p, '']])}$.`);
      }),
      gen('pulse', 'Blokpuls', 2, function (R) {
        var A = R.int(2, 9), a = R.int(0, 4), b = a + R.int(1, 5);
        function e(x) { return x === 0 ? '1' : dly(x); }
        function o(x, y, sign, den) { return m(frac(n(A) + '(' + e(x) + sign + e(y) + ')', den)); }
        return mc(R, r`Een signaal is $${A}$ voor $${a}<t<${b}$ en verder $0$. Wat is $F(s)$?`,
          o(a, b, ' − ', 's'), [o(a, b, ' + ', 's'), o(b, a, ' − ', 's'), o(a, b, ' − ', 's^2'), m(frac(n(A) + e(b - a), 's'))],
          r`Schrijf als $${A}[H(t-${a})-H(t-${b})]$: stap aan op $t=${a}$ en weer uit op $t=${b}$.`);
      }),
      gen('sift', 'De impuls prikt een waarde', 1, function (R) {
        var p = R.int(1, 5), a = R.int(1, 5), b = nz(R, -6, 9), kind = R.bool();
        var f = kind ? sum([[a, 't^2'], [b, '']]) : sum([[a, 't'], [b, '']]);
        var v = kind ? a * p * p + b : a * p + b;
        return num(r`Bereken $\int_0^{\infty}\delta(t-${p})\,(${f})\,dt$.`, v,
          r`De impuls op $t=${p}$ haalt de functiewaarde daar eruit: $f(${p})=${n(v)}$.`, { tol: { rel: 0.001, abs: 0.01 } });
      }),
      gen('integ', 'Integratie in het s-domein', 1, function (R) {
        var c = R.int(2, 9), a = R.int(1, 8), kind = R.bool();
        var inner = kind ? sum([[c, ex(-a).replace('t', 'v')]]) : sum([[c, r`\cos ${a === 1 ? '' : a}v`]]);
        var Fs = kind ? frac(n(c), sp(a)) : frac(n(c) + 's', poly([1, 0, a * a]));
        var right = kind ? frac(n(c), 's' + par(a)) : frac(n(c), poly([1, 0, a * a]));
        var wrong = kind ? [frac(n(c) + 's', sp(a)), Fs, frac(n(c), 's^2' + par(a))]
          : [frac(n(c) + 's^2', poly([1, 0, a * a])), Fs, frac(n(c), 's(' + poly([1, 0, a * a]) + ')')];
        return mc(R, r`Wat is $\L{\int_0^t ${inner}\,dv}$?`, m(right), wrong.map(m), r`$\frac{F(s)}{s}$ met $F(s)=${Fs}$.`);
      }),
      gen('periodic', 'Periodieke blokgolf', 1, function (R) {
        var A = R.int(2, 9), T = R.pick([2, 4, 6, 8, 10]), h = T / 2;
        var top = n(A) + '(1 − ' + dly(h) + ')';
        function o(den) { return m(frac(top, den)); }
        return mc(R, r`Blokgolf: waarde $${A}$ gedurende de eerste $${h}$ s en $0$ gedurende de volgende $${h}$ s, periode $T=${T}$ s. Wat is $F(s)$?`,
          o('s(1 − ' + dly(T) + ')'), [o('s(1 + ' + dly(T) + ')'), o('s'), o('s(1 − ' + dly(h) + ')')],
          r`Eerste periode: $F_0(s)=\frac{${top}}{s}$. Herhalen met periode ${T}: delen door $1-${dly(T)}$.`);
      })
    ]
  };

  /* =============== l4: inverse =============== */
  var l4 = {
    id: 'u05.l4', title: 'Terug naar t: breuksplitsen', minutes: 18, exam: 3, size: 10,
    theory: [
      { title: 'Verschillende reële polen', html: r`<p>Splits $F(s)$ in losse breuken die je in de tabel vindt (partial fractions):</p>$$F(s)=\frac{T(s)}{(s-s_1)(s-s_2)}=\frac{A_1}{s-s_1}+\frac{A_2}{s-s_2}$$<p><b>Afdekmethode</b> (residue method): $A_k=\lim_{s\to s_k}(s-s_k)F(s)$. In woorden: dek de factor van die pool af en vul de pool in de rest in.</p>$$f(t)=A_1e^{s_1t}+A_2e^{s_2t}$$<p>Voorbeeld: $\frac{5s+1}{(s+1)(s+3)}$. $A_1=\frac{-4}{2}=-2$ en $A_2=\frac{-14}{-2}=7$, dus $f(t)=-2e^{-t}+7e^{-3t}$.</p>` },
      { title: 'Meervoudige polen', html: r`<p>Een dubbele pool krijgt twee breuken:</p>$$\frac{T(s)}{(s+a)^2}=\frac{B_2}{(s+a)^2}+\frac{B_1}{s+a}$$<p>$B_2=T(-a)$ en $B_1=T'(-a)$. Terug: $f(t)=(B_2t+B_1)e^{-at}$. In het algemeen:</p>$$\Linv{\frac{1}{(s+a)^n}}=\frac{t^{n-1}}{(n-1)!}e^{-at}$$` },
      { title: 'Complexe polen: kwadraat afsplitsen', html: r`<p>Is de discriminant van de noemer negatief, splits dan niet in factoren maar maak een kwadraat:</p>$$s^2+4s+13=(s+2)^2+3^2$$<p>Maak de teller van de vorm $A(s+2)+B\cdot 3$:</p>$$\frac{2s+10}{(s+2)^2+3^2}=2\frac{s+2}{(s+2)^2+3^2}+2\frac{3}{(s+2)^2+3^2}$$<p>Dus $f(t)=e^{-2t}(2\cos 3t+2\sin 3t)$.</p>` },
      { title: 'Mengvormen', html: r`<p>Bij een ingang zoals een sinus of stap krijg je meerdere soorten polen tegelijk. Elke soort krijgt zijn eigen term, bijvoorbeeld</p>$$\frac{A}{s}+\frac{Bs+C}{s^2+\omega^2}+\frac{D}{s+a}$$<p>Is de afdekmethode niet genoeg, stel dan vergelijkingen op door de tellers te vergelijken (zoveel onbekenden als vergelijkingen).</p>` }
    ],
    questions: ids('u05.l4', [
      smc(r`Welke vorm hoort bij de breuksplitsing van $\frac{1}{(s+1)(s+2)^2}$?`, [r`$\frac{A}{s+1}+\frac{B}{(s+2)^2}+\frac{C}{s+2}$`, r`$\frac{A}{s+1}+\frac{B}{(s+2)^2}$`, r`$\frac{A}{s+1}+\frac{B}{s+2}+\frac{C}{s+2}$`, r`$\frac{A}{s+1}+\frac{Bs}{s+2}$`], 0, 'Een dubbele pool krijgt een term met macht 2 én een term met macht 1.'),
      smc(r`Wat is $s^2+4s+13$ na kwadraat afsplitsen?`, [r`$(s+2)^2+9$`, r`$(s+4)^2-3$`, r`$(s+2)^2+13$`, r`$(s-2)^2+9$`], 0, r`$(s+2)^2=s^2+4s+4$ en $13-4=9$.`),
      smc(r`Wat is $\Linv{\frac{6}{s^2+4}}$?`, [r`$3\sin 2t$`, r`$6\sin 2t$`, r`$3\sin 4t$`, r`$6\cos 2t$`], 0, r`$\omega=2$, dus $\frac{6}{s^2+4}=3\cdot\frac{2}{s^2+4}$.`),
      { type: 'order', prompt: 'Zet de stappen van een inverse transformatie in volgorde.', items: ['Bepaal de polen (ontbind de noemer)', 'Schrijf de breuksplitsing met onbekende constanten', 'Bereken de constanten', 'Zoek elke breuk op in de tabel en tel op'], explain: 'Polen, vorm, constanten, tabel.' },
      sfl(r`Wat is $\Linv{\frac{1}{(s+a)^2}}$?`, r`$t\,e^{-at}$`, 'Dubbele pool: er komt een factor $t$ bij.'),
      stf('Een enkelvoudige pool in $s=-3$ geeft in de tijd een term $Ae^{-3t}$.', true, r`$\Linv{\frac{A}{s+3}}=Ae^{-3t}$.`),
      smc('Welk soort tijdgedrag hoort bij een paar complexe polen $-a\\pm j\\omega$?', [r`Een trilling met omhullende $e^{-at}$`, 'Twee zuivere e-machten', 'Een rechte lijn', r`Een trilling die altijd even groot blijft`], 0, r`Het reële deel bepaalt de demping, het imaginaire deel de trilfrequentie.`),
      smc(r`Met de afdekmethode: wat is $A$ in $\frac{4}{(s+1)(s+3)}=\frac{A}{s+1}+\frac{B}{s+3}$?`, ['$2$', '$-2$', '$4$', '$1$'], 0, r`Dek $(s+1)$ af en vul $s=-1$ in: $\frac{4}{2}=2$.`)
    ]),
    generators: [
      gen('cover', 'Afdekmethode: één constante', 3, function (R) {
        var p, q, c1, c0, A, B, i = 0;
        do { p = R.int(1, 8); q = R.int(1, 8); c1 = R.int(0, 6); c0 = R.int(-10, 20); A = (c0 - c1 * p) / (q - p); B = (c0 - c1 * q) / (p - q); }
        while ((p === q || !A || !B || (c1 === 0 && c0 === 0)) && ++i < 20);
        if (p === q || !A || !B) { p = 1; q = 3; c1 = 5; c0 = 1; A = -2; B = 7; }
        var askA = R.bool();
        return num(r`$$\frac{${poly([c1, c0])}}{${par(p)}${par(q)}}=\frac{A}{${sp(p)}}+\frac{B}{${sp(q)}}$$Bereken $${askA ? 'A' : 'B'}$.`, askA ? A : B,
          askA ? r`Dek $${par(p)}$ af en vul $s=${-p}$ in: $A=\frac{${n(c0 - c1 * p)}}{${n(q - p)}}=${n(A)}$.`
            : r`Dek $${par(q)}$ af en vul $s=${-q}$ in: $B=\frac{${n(c0 - c1 * q)}}{${n(p - q)}}=${n(B)}$.`);
      }),
      gen('pfsteps', 'Inverse in stappen', 3, function (R) {
        var s = R.sample([1, 2, 3, 4, 5, 6], 2), p = s[0], q = s[1], A = nz(R, -6, 8), B = nz(R, -6, 8);
        var t1 = R.pick([0.1, 0.2, 0.5]);
        var v = A * Math.exp(-p * t1) + B * Math.exp(-q * t1);
        var top = poly([A + B, A * q + B * p]);
        return { type: 'steps', intro: r`<p>Gegeven $$F(s)=\frac{${top}}{${par(p)}${par(q)}}=\frac{A}{${sp(p)}}+\frac{B}{${sp(q)}}$$</p>`,
          parts: [
            num('Bereken $A$.', A, r`Vul $s=${-p}$ in na afdekken: $A=${n(A)}$.`),
            num('Bereken $B$.', B, r`Vul $s=${-q}$ in na afdekken: $B=${n(B)}$.`),
            num(r`Bereken $f(t)$ op $t=${n(t1)}$ (3 sign. cijfers).`, v, r`$f(${n(t1)})=${n(v)}$`, { tol: { rel: 0.02, abs: 0.01 } })
          ],
          explain: r`$A=${n(A)}$, $B=${n(B)}$, dus $f(t)=${sum([[A, ex(-p)], [B, ex(-q)]])}$ en $f(${n(t1)})=${n(v)}$.` };
      }),
      gen('inv2', 'Kies f(t) bij twee reële polen', 3, function (R) {
        var s = R.sample([1, 2, 3, 4, 5, 6, 7], 2), p = s[0], q = s[1], A = nz(R, -5, 6), B = nz(R, -5, 6);
        function o(a, b, u, v) { return m(sum([[a, ex(u)], [b, ex(v)]])); }
        return mc(R, r`Wat is $f(t)$ bij $F(s)=\frac{${poly([A + B, A * q + B * p])}}{${par(p)}${par(q)}}$?`,
          o(A, B, -p, -q), [o(B, A, -p, -q), o(A, B, p, q), o(A, -B, -p, -q), o(-A, B, -p, -q)],
          r`Afdekken geeft $F(s)=${fsum([[A, sp(p)], [B, sp(q)]])}$, en elke breuk $\frac{1}{s+a}$ wordt $e^{-at}$.`);
      }),
      gen('pf0', 'Drie polen waarvan één in 0', 2, function (R) {
        var s = R.sample([1, 2, 3, 4, 5], 2), p = s[0], q = s[1], k = R.int(1, 4), K = k * p * q, which = R.int(0, 2);
        var vals = [K / (p * q), K / ((-p) * (q - p)), K / ((-q) * (p - q))];
        var names = ['A', 'B', 'C'];
        return num(r`$$\frac{${n(K)}}{s${par(p)}${par(q)}}=\frac{A}{s}+\frac{B}{${sp(p)}}+\frac{C}{${sp(q)}}$$Bereken $${names[which]}$.`, vals[which],
          r`Dek de bijbehorende factor af en vul de pool in: $A=${n(vals[0])}$, $B=${n(vals[1])}$, $C=${n(vals[2])}$.`);
      }),
      gen('square', 'Kwadraat afsplitsen', 2, function (R) {
        var a = R.int(1, 9), w = R.int(1, 9), askW = R.bool();
        var den = poly([1, 2 * a, a * a + w * w]);
        return num(r`Schrijf $${den}$ als $(s+a)^2+\omega^2$. Wat is $${askW ? '\\omega' : 'a'}$?`, askW ? w : a,
          r`$a=\frac{${n(2 * a)}}{2}=${n(a)}$ en $\omega^2=${n(a * a + w * w)}-${n(a * a)}=${n(w * w)}$, dus $\omega=${n(w)}$.`, { tol: { rel: 0.001, abs: 0.01 } });
      }),
      gen('invcplx', 'Inverse bij complexe polen', 3, function (R) {
        var a = R.int(1, 6), w = R.int(2, 6), c = nz(R, -4, 6), d = nz(R, -4, 6);
        function o(x, y, e) { return m(ex(e) + '(' + sum([[x, cosw(w)], [y, sinw(w)]]) + ')'); }
        return mc(R, r`Wat is $f(t)$ bij $F(s)=\frac{${poly([c, c * a + d * w])}}{${poly([1, 2 * a, a * a + w * w])}}$?`,
          o(c, d, -a), [o(c, d * w, -a), o(c, d, a), o(d, c, -a), o(c, -d, -a)],
          r`Noemer: $${par(a)}^2+${n(w)}^2$. Teller: $${sum([[c, par(a)]])}${d > 0 ? ' + ' : ' − '}${n(Math.abs(d))}\cdot${n(w)}$. Het eerste deel geeft de cosinus, het tweede de sinus, beide met $${ex(-a)}$.`);
      }),
      gen('invrep', 'Inverse bij een meervoudige pool', 2, function (R) {
        var p = R.int(2, 4), a = R.int(1, 8), k = R.int(2, 6), K = k * fact(p - 1);
        function o(c, pow, e) { return m(sum([[c, (pow === 1 ? 't' : 't^' + pow) + ex(e)]])); }
        return mc(R, r`Wat is $f(t)$ bij $F(s)=\frac{${n(K)}}{${par(a)}^{${p}}}$?`,
          o(k, p - 1, -a), [o(k, p, -a), o(K === k ? k * p : K, p - 1, -a), o(k, p - 1, a), o(k * p, p, -a)],
          r`$\Linv{\frac{1}{(s+a)^n}}=\frac{t^{n-1}}{(n-1)!}e^{-at}$ met $n=${p}$, dus $\frac{${n(K)}}{${p - 1}!}=${n(k)}$.`);
      }),
      gen('reppf', 'Dubbele pool: constante', 2, function (R) {
        var a = R.int(1, 7), c1 = nz(R, -5, 8), c0 = R.int(-9, 15), B2 = c0 - c1 * a, i = 0;
        while (!B2 && ++i < 20) { c0 = R.int(-9, 15); B2 = c0 - c1 * a; }
        if (!B2) { c0 += 1; B2 = c0 - c1 * a; }
        var askB2 = R.bool(0.7);
        return num(r`$$\frac{${poly([c1, c0])}}{${par(a)}^2}=\frac{B_2}{${par(a)}^2}+\frac{B_1}{${sp(a)}}$$Bereken $${askB2 ? 'B_2' : 'B_1'}$.`, askB2 ? B2 : c1,
          r`Schrijf de teller als $${sum([[c1, par(a)]])}${B2 > 0 ? ' + ' : ' − '}${n(Math.abs(B2))}$. Dus $B_1=${n(c1)}$ en $B_2=${n(B2)}$.`);
      }),
      gen('repsimple', 'Pool in 0 plus dubbele pool', 1, function (R) {
        var a = R.int(1, 4), k = R.int(1, 6), K = k * a * a, t1 = R.pick([0.5, 1, 2]);
        var v = k * (1 - Math.exp(-a * t1) * (1 + a * t1));
        return { type: 'steps', intro: r`<p>$$F(s)=\frac{${n(K)}}{s${par(a)}^2}=\frac{A}{s}+\frac{B}{${sp(a)}}+\frac{C}{${par(a)}^2}$$</p>`,
          parts: [
            num('Bereken $A$.', k, r`Dek $s$ af, vul 0 in: $A=${n(k)}$.`),
            num('Bereken $C$.', -k * a, r`Dek $(s+a)^2$ af, vul $s=${-a}$ in: $C=${n(-k * a)}$.`),
            num(r`Bereken $f(${n(t1)})$ (3 sign. cijfers).`, v, r`$f(${n(t1)})=${n(v)}$`, { tol: { rel: 0.02, abs: 0.01 } })
          ],
          explain: r`$A=${n(k)}$, $C=${n(-k * a)}$ en $B=-A=${n(-k)}$ (grote $s$: $A+B=0$). Dus $f(t)=${n(k)}-(${sum([[k, ''], [k * a, 't']])})${ex(-a)}$.` };
      }),
      gen('invsin', 'Sinus met schaalfactor', 2, function (R) {
        var w = R.int(2, 6), K = R.int(2, 12), t1 = R.pick([0.1, 0.2, 0.3, 0.5, 1]);
        var v = K / w * Math.sin(w * t1);
        return num(r`$F(s)=\frac{${n(K)}}{s^2+${n(w * w)}}$. Bereken $f(${n(t1)})$ (rekenmachine in radialen, 3 sign. cijfers).`, v,
          r`$f(t)=\frac{${n(K)}}{${n(w)}}${sinw(w)}$, dus $f(${n(t1)})=${n(K / w)}\sin(${n(w * t1)})=${n(v)}$.`, { tol: { rel: 0.02, abs: 0.005 } });
      })
    ]
  };

  /* =============== l5: solving ODEs =============== */
  var l5 = {
    id: 'u05.l5', title: 'DV’s oplossen met Laplace', minutes: 18, exam: 3, size: 9,
    theory: [
      { title: 'Het recept', html: r`<ol><li>Transformeer elke term; neem de beginwaarden mee.</li><li>Zet alle termen met $Y(s)$ links en haal $Y(s)$ buiten haakjes.</li><li>Vul de ingang in, bijvoorbeeld stap $U(s)=\frac{1}{s}$.</li><li>Breuksplitsen.</li><li>Terugtransformeren met de tabel.</li></ol>` },
      { title: 'Uitgewerkt voorbeeld', html: r`<p>$\dot{y}+2y=6$ met $y(0)=1$.</p>$$sY-1+2Y=\frac{6}{s}$$$$Y(s)=\frac{s+6}{s(s+2)}=\frac{3}{s}-\frac{2}{s+2}$$$$y(t)=3-2e^{-2t}$$<p>Controle: $y(0)=1$ en $y(\infty)=3$. Klopt.</p>` },
      { title: 'Overdrachtsfunctie', html: r`<p>Met beginwaarden nul wordt $m\ddot{y}+b\dot{y}+ky=F(t)$:</p>$$G(s)=\frac{Y(s)}{F(s)}=\frac{1}{ms^2+bs+k}$$<p>Daarna is elk antwoord $Y(s)=G(s)\cdot U(s)$. Bij een sinusingang krijg je een blijvende sinus plus een uitdempend inschakelverschijnsel (transient). Dat blijvende deel hangt van de frequentie af: het systeem werkt als filter.</p>` }
    ],
    questions: ids('u05.l5', [
      { type: 'order', prompt: 'Zet het oplosrecept in volgorde.', items: ['Transformeer de DV met de beginwaarden', 'Los $Y(s)$ op', 'Splits $Y(s)$ in partiële breuken', 'Transformeer terug naar $y(t)$'], explain: 'Heen, algebra, splitsen, terug.' },
      smc(r`$\dot{y}+2y=0$ met $y(0)=3$. Wat is $Y(s)$?`, [r`$\frac{3}{s+2}$`, r`$\frac{1}{s+2}$`, r`$\frac{3}{s(s+2)}$`, r`$\frac{2}{s+3}$`], 0, r`$sY-3+2Y=0$, dus $Y=\frac{3}{s+2}$ en $y=3e^{-2t}$.`),
      { type: 'tiles', prompt: r`Bouw de noemer van $G(s)=\frac{Y}{F}$ voor $m\ddot{y}+b\dot{y}+ky=F$.`, answer: ['$ms^2$', '$+$', '$bs$', '$+$', '$k$'], distractors: ['$ks^2$', '$m$', '$bs^2$'], explain: r`Elke afgeleide wordt een macht van $s$.` },
      stf('Een overdrachtsfunctie wordt bepaald met alle beginwaarden gelijk aan nul.', true, r`Alleen dan is $\frac{Y}{U}$ onafhankelijk van de voorgeschiedenis.`),
      smc(r`Gegeven $\ddot{y}+3\dot{y}+2y=4u$. Wat is $G(s)=\frac{Y}{U}$?`, [r`$\frac{4}{s^2+3s+2}$`, r`$\frac{s^2+3s+2}{4}$`, r`$\frac{1}{s^2+3s+2}$`, r`$\frac{4}{2s^2+3s+1}$`], 0, r`$(s^2+3s+2)Y=4U$.`),
      smc('Hoe vind je de uitgang van een lineair systeem bij ingang $U(s)$ (beginwaarden nul)?', ['$Y(s)=G(s)\\cdot U(s)$', '$Y(s)=G(s)+U(s)$', r`$Y(s)=\frac{G(s)}{U(s)}$`, '$y(t)=G(s)\\cdot u(t)$'], 0, 'In het s-domein is het een gewoon product.'),
      stf(r`De oplossing van een stabiel systeem bij een sinusingang bestaat uit een uitdempend deel en een blijvende sinus met dezelfde frequentie.`, true, 'De systeempolen geven het uitdempende deel, de polen van de ingang de blijvende sinus.')
    ]),
    generators: [
      gen('ode1', 'Eerste-orde DV in stappen', 3, function (R) {
        var a = R.int(1, 6), fin = R.int(1, 8), y0 = R.int(0, 9), i = 0;
        while (y0 === fin && ++i < 20) y0 = R.int(0, 9);
        if (y0 === fin) y0 = fin + 1;
        var b = a * fin, t1 = R.pick([0.2, 0.5, 1]);
        var v = fin + (y0 - fin) * Math.exp(-a * t1);
        var right = m(frac(poly([y0, b]), 's' + par(a)));
        var wrongs = [m(frac(n(b), 's' + par(a))), m(frac(poly([y0, b]), sp(a))), m(frac(poly([b, y0]), 's' + par(a))), m(frac(poly([y0, -b]), 's' + par(a)))];
        return { type: 'steps', intro: r`<p>Los op: $\dot{y}+${a === 1 ? '' : a}y=${n(b)}$ met $y(0)=${n(y0)}$ (rechterlid is een constante vanaf $t=0$).</p>`,
          parts: [
            mc(R, 'Wat is $Y(s)$?', right, wrongs, r`$sY-${n(y0)}+${n(a)}Y=\frac{${n(b)}}{s}$`),
            num(r`Wat is de eindwaarde $y(\infty)$?`, fin, r`$\frac{${n(b)}}{${n(a)}}=${n(fin)}$`),
            num(r`Bereken $y(${n(t1)})$ (3 sign. cijfers).`, v, r`$y(${n(t1)})=${n(v)}$`, { tol: { rel: 0.02, abs: 0.01 } })
          ],
          explain: r`$Y(s)=\frac{${poly([y0, b])}}{s${par(a)}}=${fsum([[fin, 's'], [y0 - fin, sp(a)]])}$, dus $y(t)=${sum([[fin, ''], [y0 - fin, ex(-a)]])}$.` };
      }),
      gen('ode2', 'Tweede-orde stapresponsie in stappen', 3, function (R) {
        var s = R.sample([1, 2, 3, 4, 5], 2).sort(), p = s[0], q = s[1], k = (q - p) * R.int(1, 3), t1 = R.pick([0.5, 1]);
        var K = p * q * k;
        var Ap = -q * k / (q - p), Aq = p * k / (q - p);
        var v = k + Ap * Math.exp(-p * t1) + Aq * Math.exp(-q * t1);
        var den = poly([1, p + q, p * q]);
        return { type: 'steps', intro: r`<p>Los op: $\ddot{y}+${p + q}\dot{y}+${p * q === 1 ? '' : p * q}y=${n(K)}u(t)$, met $u$ de eenheidsstap en beginwaarden nul.</p>`,
          parts: [
            mc(R, 'Wat is $Y(s)$?', m(frac(n(K), 's(' + den + ')')), [m(frac(n(K), den)), m(frac(n(K) + 's', den)), m(frac(n(K), 's^2(' + den + ')')), m(frac('1', 's(' + den + ')'))], r`$(${den})Y=\frac{${n(K)}}{s}$`),
            num(r`$y(t)=A_0+A_1e^{-${p === 1 ? '' : p}t}+A_2e^{-${q}t}$. Bereken $A_1$.`, Ap, r`$A_1=\frac{${n(K)}}{(${-p})(${q - p})}=${n(Ap)}$`),
            num(r`Bereken $y(${n(t1)})$ (3 sign. cijfers).`, v, r`$y(${n(t1)})=${n(v)}$`, { tol: { rel: 0.02, abs: 0.01 } })
          ],
          explain: r`$${den}=${par(p)}${par(q)}$. Breuksplitsen geeft $y(t)=${n(k)}${Ap < 0 ? ' − ' : ' + '}${n(Math.abs(Ap))}${ex(-p)}+${n(Aq)}${ex(-q)}$.` };
      }),
      gen('ic2', 'Y(s) met beginwaarden', 3, function (R) {
        var a = R.int(2, 7), b = R.int(1, 12), y0 = R.int(1, 6), v0 = nz(R, -6, 6);
        var den = poly([1, a, b]);
        function o(c1, c0) { return m(frac(poly([c1, c0]), den)); }
        return mc(R, r`$\ddot{y}+${a}\dot{y}+${b === 1 ? '' : b}y=0$ met $y(0)=${y0}$ en $\dot{y}(0)=${n(v0)}$. Wat is $Y(s)$?`,
          o(y0, v0 + a * y0), [o(y0, v0), o(y0, v0 - a * y0), o(v0, y0 + a * v0), o(y0, a * y0), o(y0, v0 + y0)],
          r`$(s^2Y-${y0}s-${paren(v0)})+${a}(sY-${y0})+${b}Y=0$, dus $(${den})Y=${poly([y0, v0 + a * y0])}$.`);
      }),
      gen('tfode', 'Van DV naar overdracht', 3, function (R) {
        var a2 = R.int(1, 5), a1 = R.int(2, 9), a0 = R.int(1, 12), b1 = R.int(0, 4), b0 = R.int(1, 9);
        if (a2 === b0 && a1 === b1) b0 += 1;
        var lhs = sum([[a2, r`\ddot{y}`], [a1, r`\dot{y}`], [a0, 'y']]), rhs = sum([[b1, r`\dot{u}`], [b0, 'u']]);
        var num0 = poly([b1, b0]), den = poly([a2, a1, a0]);
        var wrong = [m(frac(den, num0)), m(frac(num0, poly([a0, a1, a2]))), m(frac(n(b0), den)), m(frac(poly([b0, b1]), den)), m(frac(num0, poly([a2, a1])))];
        return mc(R, r`$$${lhs}=${rhs}$$Wat is $G(s)=\frac{Y(s)}{U(s)}$?`, m(frac(num0, den)), wrong,
          r`Met beginwaarden nul: $(${den})Y=(${num0})U$.`);
      }),
      gen('homog', 'Vrije respons berekenen', 2, function (R) {
        var s = R.sample([1, 2, 3, 4, 5], 2), p = s[0], q = s[1], y0 = R.int(1, 6), v0 = R.int(-5, 6), t1 = R.pick([0.2, 0.5, 1]);
        var C1 = (q * y0 + v0) / (q - p), C2 = -(p * y0 + v0) / (q - p);
        var v = C1 * Math.exp(-p * t1) + C2 * Math.exp(-q * t1);
        return num(r`$\ddot{y}+${p + q}\dot{y}+${p * q}y=0$ met $y(0)=${y0}$ en $\dot{y}(0)=${n(v0)}$. Bereken $y(${n(t1)})$ (3 sign. cijfers).`, v,
          r`$Y(s)=\frac{${poly([y0, v0 + (p + q) * y0])}}{${par(p)}${par(q)}}=${fsum([[C1, sp(p)], [C2, sp(q)]])}$, dus $y(${n(t1)})=${n(v)}$.`, { tol: { rel: 0.02, abs: 0.01 } });
      }),
      gen('expin', 'Ingang is een e-macht', 2, function (R) {
        var s = R.sample([1, 2, 3, 4, 5, 6], 2), a = s[0], b = s[1], c = R.int(2, 12), t1 = R.pick([0.2, 0.5, 1]);
        var v = c / (a - b) * (Math.exp(-b * t1) - Math.exp(-a * t1));
        return num(r`$\dot{y}+${a === 1 ? '' : a}y=${c}${ex(-b)}$ met $y(0)=0$. Bereken $y(${n(t1)})$ (3 sign. cijfers).`, v,
          r`$Y(s)=\frac{${c}}{${par(a)}${par(b)}}=${fsum([[c / (a - b), sp(b)], [c / (b - a), sp(a)]])}$, dus $y(t)=${n(c / (a - b))}(${ex(-b)}-${ex(-a)})$ en $y(${n(t1)})=${n(v)}$.`, { tol: { rel: 0.02, abs: 0.005 } });
      }),
      gen('impulse', 'Impulsrespons uit G(s)', 2, function (R) {
        var s = R.sample([1, 2, 3, 4, 5, 6], 2).sort(), p = s[0], q = s[1], K = R.int(2, 12), t1 = R.pick([0.2, 0.5, 1]);
        var A = K / (q - p), v = A * (Math.exp(-p * t1) - Math.exp(-q * t1));
        return num(r`$G(s)=\frac{${K}}{${poly([1, p + q, p * q])}}$. Er komt een impuls $\delta(t)$ op de ingang. Bereken $y(${n(t1)})$ (3 sign. cijfers).`, v,
          r`$Y(s)=G(s)\cdot 1=\frac{${n(A)}}{${sp(p)}}-\frac{${n(A)}}{${sp(q)}}$, dus $y(t)=${n(A)}(${ex(-p)}-${ex(-q)})$.`, { tol: { rel: 0.02, abs: 0.003 } });
      }),
      gen('sinein', 'Sinusingang: blijvend en transient', 1, function (R) {
        var a = R.int(1, 8), w = R.int(2, 9), K = R.int(2, 20), askT = R.bool();
        var A = K * w / (a * a + w * w), amp = K / Math.hypot(a, w);
        return num(askT
          ? r`$\dot{y}+${a === 1 ? '' : a}y=${K}${sinw(w)}$, $y(0)=0$. De oplossing bevat een term $A${ex(-a)}$. Bereken $A$ (3 sign. cijfers).`
          : r`$\dot{y}+${a === 1 ? '' : a}y=${K}${sinw(w)}$. Hoe groot is de amplitude van de blijvende sinus in $y(t)$ (3 sign. cijfers)?`,
        askT ? A : amp,
        askT ? r`$Y(s)=\frac{${K * w}}{${par(a)}(s^2+${w * w})}$. Afdekken in $s=${-a}$: $A=\frac{${K * w}}{${a * a}+${w * w}}=${n(A)}$.`
          : r`$G(s)=\frac{1}{${sp(a)}}$, dus $\abs{G(j${w})}=\frac{1}{\sqrt{${a * a}+${w * w}}}$ en de amplitude is $${K}\cdot\abs{G}=${n(amp)}$.`, { tol: { rel: 0.02, abs: 0.003 } });
      })
    ]
  };

  /* =============== l6: initial and final value =============== */
  function fv(R) {
    var a1 = R.int(2, 7), a0 = R.int(1, 10), fin = nz(R, -4, 8), b2 = R.int(1, 9), b1 = R.int(1, 9);
    return { a1: a1, a0: a0, fin: fin, b2: b2, b0: a0 * fin, F: frac(poly([b2, b1, a0 * fin]), 's(' + poly([1, a1, a0]) + ')') };
  }
  function fvtCase(R, ok) {
    var a = R.int(1, 8), b = R.int(1, 8), K = R.int(1, 9);
    var good = [
      { F: frac(n(K), 's' + par(a)), why: 'De polen van $sF(s)$ liggen alleen links (de pool in 0 valt weg).' },
      { F: frac(n(K), par(a) + par(b)), why: 'Alle polen zijn negatief reëel.' },
      { F: frac(n(K), 's(' + poly([1, 2 * a, a * a + b * b]) + ')'), why: r`De complexe polen $${n(-a)}\pm j${n(b)}$ liggen links.` }
    ];
    var bad = [
      { F: frac(n(K), 's' + par(-a)), why: r`Er is een pool $s=+${n(a)}$ rechts: $f(t)$ groeit onbegrensd.` },
      { F: frac(n(K), poly([1, 0, (b + 1) * (b + 1)])), why: 'De polen liggen op de imaginaire as: het signaal blijft trillen en heeft geen eindwaarde.' },
      { F: frac(n(K), 's^2' + par(a)), why: 'Er is een dubbele pool in 0: na vermenigvuldigen met $s$ blijft er één over, het signaal blijft stijgen.' },
      { F: frac(n(K), 's(' + poly([1, -2 * a, a * a + b * b]) + ')'), why: r`De complexe polen $${n(a)}\pm j${n(b)}$ liggen rechts.` }
    ];
    return R.pick(ok ? good : bad);
  }
  var l6 = {
    id: 'u05.l6', title: 'Begin- en eindwaardestelling', minutes: 12, exam: 3, size: 10,
    theory: [
      { title: 'De twee stellingen', html: r`<p>Je hoeft niet terug te transformeren om het begin en het einde te weten.</p>$$\text{Beginwaarde: }\quad f(0)=\lim_{s\to\infty}sF(s)$$$$\text{Eindwaarde: }\quad \lim_{t\to\infty}f(t)=\lim_{s\to 0}sF(s)$$` },
      { title: 'Wanneer mag de eindwaardestelling niet?', html: r`<p>Alleen gebruiken als alle polen van $sF(s)$ <b>links</b> van de imaginaire as liggen. Dus niet bij:</p><ul><li>een pool rechts (signaal ontploft)</li><li>polen op de imaginaire as, zoals een zuivere sinus</li><li>een dubbele pool in $s=0$ (signaal blijft stijgen)</li></ul><p>Eén enkele pool in $s=0$ (van een stapingang) mag wel.</p>` },
      { title: 'Snel bij een stapingang', html: r`<p>Stap met grootte $A$ in een stabiel systeem: $Y(s)=G(s)\frac{A}{s}$, dus</p>$$y(\infty)=\lim_{s\to 0}s\,G(s)\frac{A}{s}=A\cdot G(0)$$<p>$G(0)$ is de <b>statische versterking</b>.</p>` }
    ],
    questions: ids('u05.l6', [
      smc('Welke formule is de eindwaardestelling?', [r`$f(\infty)=\lim_{s\to 0}sF(s)$`, r`$f(\infty)=\lim_{s\to\infty}sF(s)$`, r`$f(\infty)=\lim_{s\to 0}F(s)$`, r`$f(\infty)=\lim_{s\to\infty}F(s)$`], 0, r`Groot $t$ hoort bij kleine $s$, en er hoort een factor $s$ bij.`),
      smc('Welke formule is de beginwaardestelling?', [r`$f(0)=\lim_{s\to\infty}sF(s)$`, r`$f(0)=\lim_{s\to 0}sF(s)$`, r`$f(0)=F(0)$`, r`$f(0)=\lim_{s\to\infty}F(s)$`], 0, r`Kleine $t$ hoort bij grote $s$.`),
      stf(r`Voor $f(t)=\sin 3t$ geeft de eindwaardestelling een geldige eindwaarde.`, false, r`$sF(s)\to 0$, maar de polen $\pm j3$ liggen op de imaginaire as: de sinus heeft geen eindwaarde.`),
      stf(r`Voor $Y(s)=\frac{4}{s(s+2)}$ mag je de eindwaardestelling gebruiken.`, true, r`$sY(s)=\frac{4}{s+2}$ heeft alleen een pool links. Eindwaarde 2.`),
      smc(r`Een eenheidsstap gaat in een stabiel systeem $G(s)$. Wat is de eindwaarde van de uitgang?`, ['$G(0)$', r`$G(\infty)$`, '$0$', '$1$'], 0, r`$\lim_{s\to0}s\cdot G(s)\cdot\frac{1}{s}=G(0)$.`),
      stf(r`Voor $F(s)=\frac{1}{s(s-2)}$ is de eindwaarde $-\frac{1}{2}$.`, false, r`De stelling mag niet: er is een pool in $s=2$. In werkelijkheid groeit $f(t)$ onbegrensd.`),
      sfl('Aan welke voorwaarde moet $sF(s)$ voldoen voor de eindwaardestelling?', 'Alle polen van $sF(s)$ liggen links van de imaginaire as.', 'Anders bestaat de limiet in de tijd niet.')
    ]),
    generators: [
      gen('fvt', 'Eindwaarde', 3, function (R) {
        var c = fv(R);
        return num(r`$$F(s)=${c.F}$$Bepaal $\lim_{t\to\infty}f(t)$.`, c.fin,
          r`De polen van $sF(s)$ liggen links, dus de stelling mag. Vermenigvuldigen met $s$ streept de losse $s$ weg; bij $s\to0$ blijft $\frac{${n(c.b0)}}{${n(c.a0)}}=${n(c.fin)}$ over.`);
      }),
      gen('ivt', 'Beginwaarde', 3, function (R) {
        var c = fv(R);
        return num(r`$$F(s)=${c.F}$$Bepaal $f(0)$.`, c.b2,
          r`Voor $s\to\infty$ tellen alleen de hoogste machten: $sF(s)\to\frac{${n(c.b2)}s^2}{s^2}=${n(c.b2)}$.`);
      }),
      gen('allowed', 'Mag de eindwaardestelling?', 3, function (R) {
        var ok = R.bool(), c = fvtCase(R, ok);
        return { type: 'tf', statement: r`Voor $F(s)=${c.F}$ mag je de eindwaardestelling gebruiken.`, answer: ok, explain: c.why };
      }),
      gen('pickfvt', 'Kies de geldige F(s)', 2, function (R) {
        var good = fvtCase(R, true), wrong = [], i = 0;
        while (wrong.length < 3 && i++ < 20) { var w = m(fvtCase(R, false).F); if (wrong.indexOf(w) < 0) wrong.push(w); }
        return mc(R, 'Voor welke $F(s)$ mag je de eindwaardestelling gebruiken?', m(good.F), wrong,
          good.why + ' Bij de andere zit een pool rechts, op de imaginaire as, of dubbel in 0.');
      }),
      gen('bvsteps', 'Begin en einde samen', 2, function (R) {
        var c = fv(R);
        return { type: 'steps', intro: r`<p>$$F(s)=${c.F}$$</p>`,
          parts: [num('Bepaal $f(0)$.', c.b2, r`Hoogste machten: ${n(c.b2)}.`), num(r`Bepaal $f(\infty)$.`, c.fin, r`$\frac{${n(c.b0)}}{${n(c.a0)}}$`)],
          explain: r`$f(0)=\lim_{s\to\infty}sF(s)=${n(c.b2)}$ en $f(\infty)=\lim_{s\to0}sF(s)=\frac{${n(c.b0)}}{${n(c.a0)}}=${n(c.fin)}$.` };
      }),
      gen('stepfinal', 'Eindwaarde van een staprespons', 3, function (R) {
        var A = R.int(2, 9), K = R.int(2, 20), a1 = R.int(2, 8), a0 = R.int(1, 10), v = A * K / a0;
        return num(r`Een stap van grootte $${A}$ gaat in $G(s)=\frac{${K}}{${poly([1, a1, a0])}}$. Wat is de eindwaarde van de uitgang (3 sign. cijfers)?`, v,
          r`$y(\infty)=A\cdot G(0)=${A}\cdot\frac{${K}}{${a0}}=${n(v)}$.`);
      }),
      gen('slope0', 'Beginhelling', 1, function (R) {
        var K = R.int(2, 9), tau = R.pick([0.2, 0.5, 2, 4, 5, 10]), A = R.int(1, 6), v = K * A / tau;
        return num(r`Een stap van grootte $${A}$ gaat in $G(s)=\frac{${K}}{${n(tau)}s+1}$ ($y(0)=0$). Bepaal met de beginwaardestelling de beginhelling $\dot{y}(0)$.`, v,
          r`$\dot{y}$ heeft transformatie $sY(s)$, dus $\dot{y}(0)=\lim_{s\to\infty}s\cdot sY(s)=\lim_{s\to\infty}\frac{${K * A}s}{${n(tau)}s+1}=\frac{${K * A}}{${n(tau)}}=${n(v)}$.`);
      })
    ]
  };
  DS.registerUnit({
    id: 'u05', order: 5, title: 'Laplace-transformatie', subtitle: 'Van DV naar het s-domein en terug',
    color: '#FF4B4B', icon: 'ℒ', track: 'exam', examWeight: 3, independent: false,
    lessons: [l1, l2, l3, l4, l5, l6]
  });

  function table(rows, h1, h2) {
    return '<table><tr><th>' + h1 + '</th><th>' + h2 + '</th></tr>' +
      rows.map(function (x) { return '<tr><td>' + x[0] + '</td><td>' + x[1] + '</td></tr>'; }).join('') + '</table>';
  }
  DS.registerSheet({
    id: 'laplace', title: 'Laplace-tabel',
    html: '<h3>Signalen</h3>' + table([
      [r`impuls $\delta(t)$`, '$1$'],
      ['eenheidsstap $1$', r`$\frac{1}{s}$`],
      ['helling $t$', r`$\frac{1}{s^2}$`],
      ['$t^n$', r`$\frac{n!}{s^{n+1}}$`],
      ['$e^{-at}$', r`$\frac{1}{s+a}$`],
      [r`$1-e^{-at}$`, r`$\frac{a}{s(s+a)}$`],
      ['$t^ne^{-at}$', r`$\frac{n!}{(s+a)^{n+1}}$`],
      [r`$\sin\omega t$`, r`$\frac{\omega}{s^2+\omega^2}$`],
      [r`$\cos\omega t$`, r`$\frac{s}{s^2+\omega^2}$`],
      [r`$e^{-at}\sin\omega t$`, r`$\frac{\omega}{(s+a)^2+\omega^2}$`],
      [r`$e^{-at}\cos\omega t$`, r`$\frac{s+a}{(s+a)^2+\omega^2}$`],
      [r`$t\sin\omega t$`, r`$\frac{2\omega s}{(s^2+\omega^2)^2}$`],
      [r`$t\cos\omega t$`, r`$\frac{s^2-\omega^2}{(s^2+\omega^2)^2}$`]
    ], '$f(t)$', '$F(s)$') + '<h3>Eigenschappen</h3>' + table([
      ['lineariteit $c_1f+c_2g$', '$c_1F+c_2G$'],
      [r`$\dot{f}(t)$`, '$sF(s)-f(0)$'],
      [r`$\ddot{f}(t)$`, r`$s^2F(s)-sf(0)-\dot{f}(0)$`],
      [r`$\int_0^tf$`, r`$\frac{F(s)}{s}$`],
      ['$e^{-at}f(t)$', '$F(s+a)$'],
      ['$H(t-p)f(t-p)$', '$e^{-sp}F(s)$'],
      ['$H(t-p)f(t)$', r`$e^{-sp}\L{f(t+p)}$`],
      [r`$\delta(t-p)$`, '$e^{-sp}$'],
      ['periodiek, periode $T$', r`$\frac{F_0(s)}{1-e^{-sT}}$`]
    ], 'tijd', 's-domein') +
      r`<h3>Begin- en eindwaarde</h3>$$f(0)=\lim_{s\to\infty}sF(s)$$$$f(\infty)=\lim_{s\to0}sF(s)$$<p>De eindwaardestelling geldt alleen als alle polen van $sF(s)$ links liggen.</p>`
  });
})();
