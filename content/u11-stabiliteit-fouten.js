/* u11 — Stabiliteit, polen en stationaire fout */
(function () {
  'use strict';
  var M = DS.M, F = DS.F, P = DS.P;
  var r = String.raw;
  var n = F.num;

  /* ---------- helpers ---------- */
  function ids(lesson, list) { list.forEach(function (q, i) { q.id = lesson + '.q' + (i + 1); }); return list; }
  function add(q, extra) { Object.keys(extra || {}).forEach(function (k) { q[k] = extra[k]; }); return q; }
  function sMc(prompt, options, answer, explain, extra) { return add({ type: 'mc', prompt: prompt, options: options, answer: answer, explain: explain }, extra); }
  function sTf(statement, answer, explain, extra) { return add({ type: 'tf', statement: statement, answer: answer, explain: explain }, extra); }
  function sMatch(prompt, pairs, explain) { return { type: 'match', prompt: prompt, pairs: pairs, explain: explain }; }
  function mc(R, prompt, right, wrong, explain, extra) {
    var opts = [right];
    wrong.forEach(function (w) { if (opts.length < 4 && opts.indexOf(w) < 0) opts.push(w); });
    var o = R.shuffle(opts);
    return add({ type: 'mc', prompt: prompt, options: o, answer: o.indexOf(right), explain: explain }, extra);
  }
  function fixed(prompt, options, answer, explain, extra) {
    return add({ type: 'mc', fixedOrder: true, prompt: prompt, options: options, answer: answer, explain: explain }, extra);
  }
  function num(prompt, answer, unit, explain, extra) { return add({ type: 'num', prompt: prompt, answer: answer, unit: unit, explain: explain }, extra); }
  function m(x) { return '$' + x + '$'; }
  function sp(a) { return a === 0 ? 's' : '(s' + (a > 0 ? '+' + n(a) : '−' + n(-a)) + ')'; } /* factor with pole at -a */

  /* =====================================================================
     Les 1: polen, nulpunten en stabiliteit
     ===================================================================== */
  var VERDICT = ['Stabiel', 'Instabiel', 'Op de stabiliteitsgrens'];
  var l1 = {
    id: 'u11.l1', title: 'Polen, nulpunten en stabiliteit', minutes: 18, exam: 3,
    theory: [
      { title: 'Polen en nulpunten', html: r`<p>Schrijf een overdracht als $G(s)=\frac{T(s)}{N(s)}$.</p>
<ul><li><b>Nulpunten</b> (zeros): de wortels van de teller $T(s)$. In de pool-nulpuntkaart een rondje.</li>
<li><b>Polen</b> (poles): de wortels van de noemer $N(s)$. In de kaart een kruisje.</li></ul>
<p>Wortels zijn reëel of complex; complexe wortels komen altijd in toegevoegde paren $-\sigma\pm j\omega$.</p>` + P.pz({ poles: [{ re: -1, im: 2 }, { re: -1, im: -2 }, { re: -3, im: 0 }], zeros: [{ re: -2, im: 0 }] }) },
      { title: 'Wanneer is een systeem stabiel?', html: r`<p>Elke pool levert in de tijdrespons een term $e^{pt}$. Daarom:</p>
<ul><li><b>Stabiel</b>: alle polen liggen in het linker halfvlak (reëel deel negatief).</li>
<li><b>Instabiel</b>: minstens één pool in het rechter halfvlak; de uitslag groeit onbegrensd.</li>
<li><b>Grensgeval</b>: enkelvoudige polen precies op de imaginaire as; een trilling of waarde blijft bestaan maar groeit niet (bijvoorbeeld een integrator).</li></ul>
<p>Nulpunten veranderen de vorm van de respons, maar niet de stabiliteit. Hoe verder de polen naar links, hoe sneller verstoringen uitsterven.</p>` },
      { title: 'Gebruik de totale overdracht', html: P.fig('loop', { r: 'R', c: 'G_R', g: 'G_P', h: 'G_G', y: 'Y' }) + r`<p>Bij een geregeld systeem bepaal je de polen van de <b>gesloten lus</b>:</p>
$$G_{TOT}=\frac{G_RG_P}{1+G_RG_PG_G}$$
<p>Niet van de lusoverdracht $G_k=G_RG_PG_G$! Voor hogere ordes is de noemer lastig te ontbinden; dan reken je numeriek of gebruik je het Nyquistcriterium (zie het hoofdstuk over marges).</p>` },
      { title: 'Terugkoppeling verschuift polen', html: r`<p>Neem een instabiel proces $G=\frac{K}{s-a}$ met een P-regelaar $K_p$:</p>
$$G_{TOT}=\frac{K_pK}{s-a+K_pK}$$
<p>De pool ligt op $s=a-K_pK$. Stabiel zodra $K_p \gt a/K$. Terugkoppeling kan dus stabiliseren, maar een te grote versterking kan een hogere-orde systeem juist instabiel maken.</p>` }
    ],
    questions: ids('u11.l1', [
      sMc('Wanneer is een systeem stabiel?', ['Als alle polen in het linker halfvlak liggen', 'Als alle nulpunten in het linker halfvlak liggen', 'Als er meer nulpunten dan polen zijn', 'Als alle polen reëel zijn'], 0, 'Alleen de polen bepalen of de e-machten uitsterven.'),
      sTf('Een nulpunt in het rechter halfvlak maakt een systeem instabiel.', false, 'Stabiliteit hangt alleen van de polen af. Een nulpunt rechts geeft wel een omgekeerde staprespons.'),
      sTf('Voor de poolmethode bij een gesloten regeling bepaal je de polen van de lusoverdracht.', false, 'Je gebruikt de totale (gesloten-lus) overdracht.'),
      sMc(r`Hoe heet een systeem met $G(s)=\frac{4}{s^2+4}$?`, ['Op de stabiliteitsgrens: ongedempte trilling', 'Asymptotisch stabiel', 'Instabiel met groeiende uitslag', 'Overgedempt'], 0, r`Polen op $\pm2j$: precies op de imaginaire as.`),
      sTf('Complexe polen van een fysisch systeem komen altijd in toegevoegde paren voor.', true, 'De coëfficiënten van de noemer zijn reëel.'),
      sMc(r`Waar liggen de nulpunten en polen van $G(s)=\frac{s+2}{s(s+5)}$?`, [r`Nulpunt $-2$; polen $0$ en $-5$`, r`Nulpunt $2$; polen $0$ en $5$`, r`Nulpunten $0$ en $-5$; pool $-2$`, r`Nulpunt $-2$; alleen pool $-5$`], 0, 'Teller nul geeft het nulpunt, noemer nul de polen.')
    ]),
    generators: [
      { id: 'u11.g.stable', title: 'Stabiel of niet?', weight: 3, gen: function (R) {
        var kind = R.int(0, 5), a = R.int(1, 5), b = R.int(1, 5), w = R.int(1, 4), den, verdict, poles;
        if (kind === 0) { den = [1, a + b, a * b]; verdict = 0; poles = r`$−${n(a)}$ en $−${n(b)}$`; }
        else if (kind === 1) { den = [1, 2 * a, a * a + w * w]; verdict = 0; poles = r`$−${n(a)}\pm${n(w)}j$`; }
        else if (kind === 2) { if (a === b) b += 1; den = [1, b - a, -a * b]; verdict = 1; poles = r`$${n(a)}$ en $−${n(b)}$`; }
        else if (kind === 3) { den = [1, -2 * a, a * a + w * w]; verdict = 1; poles = r`$${n(a)}\pm${n(w)}j$`; }
        else if (kind === 4) { den = [1, 0, w * w]; verdict = 2; poles = r`$\pm${n(w)}j$`; }
        else { den = [1, a, 0]; verdict = 2; poles = r`$0$ en $−${n(a)}$`; }
        var K = R.int(1, 9);
        return fixed(r`Beoordeel $G(s)=${M.tfStr([K], den)}$.`, VERDICT, verdict, r`De polen zijn ${poles}.`);
      } },
      { id: 'u11.g.pzpick', title: 'Stabiele pool-nulpuntkaart kiezen', weight: 2, gen: function (R) {
        function pair(re, im) { return [{ re: re, im: im }, { re: re, im: -im }]; }
        var a = R.int(1, 3), w = R.int(1, 3), b = R.int(1, 4);
        var good = P.pz({ poles: pair(-a, w).concat([{ re: -b, im: 0 }]), zeros: [{ re: R.pick([2, 3, -2.5]), im: 0 }], w: 180, h: 180 });
        var c = R.int(1, 3), d = R.int(1, 3);
        var bad = [
          P.pz({ poles: pair(c, d), zeros: [{ re: -2, im: 0 }], w: 180, h: 180 }),
          P.pz({ poles: [{ re: R.int(1, 3), im: 0 }, { re: -R.int(1, 4), im: 0 }], w: 180, h: 180 }),
          P.pz({ poles: pair(-c, d).concat([{ re: R.int(1, 2), im: 0 }]), zeros: [{ re: -1.5, im: 0 }], w: 180, h: 180 })
        ];
        return mc(R, 'Welke pool-nulpuntkaart hoort bij een stabiel systeem?', good, bad, 'Bij een stabiel systeem staan alle kruisjes (polen) links van de imaginaire as; waar de rondjes (nulpunten) staan maakt niet uit.', { layout: 'grid' });
      } },
      { id: 'u11.g.poles', title: 'Pool uitrekenen', weight: 2, gen: function (R) {
        var p1 = R.int(1, 6), p2 = p1 + R.int(1, 6), z = R.int(1, 9), askNear = R.bool();
        return num(r`$G(s)=\frac{s+${n(z)}}{${M.polyStr([1, p1 + p2, p1 * p2])}}$. Geef de pool die het ${askNear ? 'dichtst bij' : 'verst van'} de imaginaire as ligt.`,
          askNear ? -p1 : -p2, '', r`$${M.polyStr([1, p1 + p2, p1 * p2])}=(s+${n(p1)})(s+${n(p2)})$, dus polen $−${n(p1)}$ en $−${n(p2)}$.`, { tol: { rel: 0.001 } });
      } },
      { id: 'u11.g.closedpole', title: 'Pool van de gesloten lus', weight: 3, gen: function (R) {
        var a = R.int(1, 8), K = R.pick([1, 2, 4, 5]), Kp = R.pick([0.5, 1, 2, 3, 4, 6, 10]), unstable = R.bool();
        var pole = unstable ? a - Kp * K : -a - Kp * K;
        if (Math.abs(pole) < 1e-9) { Kp += 1; pole = a - Kp * K; }
        var proc = unstable ? r`\frac{${n(K)}}{s−${n(a)}}` : r`\frac{${n(K)}}{s+${n(a)}}`;
        return num(r`Proces $G=${proc}$ met P-regelaar $K_p=${n(Kp)}$ en eenheidsterugkoppeling. Waar ligt de pool van de gesloten lus?`, pole, '',
          r`Noemer: $1+K_pG=0\Rightarrow s ${unstable ? '−' : '+'} ${n(a)}+${n(Kp * K)}=0$, dus $s=${n(pole)}$ (${pole < 0 ? 'stabiel' : 'instabiel'}).`,
          { figure: P.fig('loop', { c: 'K_p', g: proc, h: '' }), tol: { rel: 0.001 } });
      } },
      { id: 'u11.g.kmin', title: 'Minimale versterking om te stabiliseren', weight: 2, gen: function (R) {
        var a = R.int(2, 12), K = R.pick([0.5, 1, 2, 4, 5]), second = R.bool(), b = R.int(1, 6);
        var proc = second ? r`\frac{${n(K)}}{${M.polyStr([1, b, -a])}}` : r`\frac{${n(K)}}{s−${n(a)}}`;
        return num(r`Het proces $G=${proc}$ is instabiel. Boven welke waarde van $K_p$ (P-regelaar, eenheidsterugkoppeling) wordt de gesloten lus stabiel?`, a / K, '',
          second ? r`Noemer: $${M.polyStr([1, b])}+(K_p\cdot${n(K)}−${n(a)})=0$. Alle coëfficiënten van een tweede-orde noemer moeten positief zijn: $K_p \gt ${n(a / K)}$.`
            : r`Pool op $s=${n(a)}−${n(K)}K_p$; negatief als $K_p \gt ${n(a / K)}$.`);
      } },
      { id: 'u11.g.whichpoles', title: 'Polen herkennen', weight: 1, gen: function (R) {
        var z = R.int(1, 4), p1 = R.int(5, 8), s = R.int(1, 4), w = R.int(2, 5);
        function set(a, b, c) { return m(a + r`,\ ` + b + r`\pm` + c + 'j'); }
        return mc(R, r`Wat zijn de <b>polen</b> van $G(s)=\frac{s+${n(z)}}{(s+${n(p1)})((s+${n(s)})^2+${n(w * w)})}$?`,
          set('−' + n(p1), '−' + n(s), n(w)),
          [set(n(p1), n(s), n(w)), set('−' + n(z), '−' + n(s), n(w)), set('−' + n(p1), '−' + n(s), n(w * w)), set('−' + n(p1), n(s), n(w))],
          r`$(s+${n(s)})^2=−${n(w * w)}$ geeft $s=−${n(s)}\pm${n(w)}j$; de andere pool is $−${n(p1)}$. Het nulpunt is $−${n(z)}$.`);
      } }
    ]
  };

  /* =====================================================================
     Les 2: polen en tijdrespons
     ===================================================================== */
  var KINDS = ['decay', 'dosc', 'osc', 'gosc', 'grow', 'const'];
  var KINDTEXT = {
    decay: 'een reële pool links geeft een uitdovende e-macht', dosc: 'complexe polen links geven een uitdempende trilling',
    osc: 'polen op de imaginaire as geven een blijvende trilling', gosc: 'complexe polen rechts geven een aangroeiende trilling',
    grow: 'een reële pool rechts geeft een groeiende e-macht', const: 'een pool in de oorsprong (integrator) geeft een constante impulsrespons'
  };
  function kindData(R, kind) {
    var a = R.pick([0.5, 0.8, 1.2]), s = R.pick([0.3, 0.5]), w = R.pick([2, 3, 4]), g = R.pick([0.25, 0.35]);
    if (kind === 'decay') return { poles: [{ re: -a, im: 0 }], f: function (t) { return Math.exp(-a * t); } };
    if (kind === 'dosc') return { poles: [{ re: -s, im: w }, { re: -s, im: -w }], f: function (t) { return Math.exp(-s * t) * Math.sin(w * t); } };
    if (kind === 'osc') return { poles: [{ re: 0, im: w }, { re: 0, im: -w }], f: function (t) { return Math.sin(w * t); } };
    if (kind === 'gosc') return { poles: [{ re: g, im: w }, { re: g, im: -w }], f: function (t) { return Math.exp(g * t) * Math.sin(w * t); } };
    if (kind === 'grow') return { poles: [{ re: g, im: 0 }], f: function (t) { return Math.exp(g * t); } };
    return { poles: [{ re: 0, im: 0 }], f: function () { return 1; } };
  }
  function respPlot(d) {
    var x = [], y = [];
    for (var i = 0; i <= 200; i++) { var t = 8 * i / 200; x.push(t); y.push(d.f(t)); }
    return P.line({ series: [{ x: x, y: y }], xlabel: 't', ylabel: 'y', w: 240, h: 150 });
  }
  var l2 = {
    id: 'u11.l2', title: 'Polen en tijdrespons', minutes: 18, exam: 3,
    theory: [
      { title: 'Elke pool, een stukje respons', html: r`<table><tr><th>Pool(en)</th><th>In de tijdrespons</th></tr>
<tr><td>$-a$</td><td>$e^{-at}$, tijdconstante $1/a$</td></tr>
<tr><td>$0$</td><td>constante (integrator)</td></tr>
<tr><td>$\pm j\omega$</td><td>$\sin\omega t$, blijft trillen</td></tr>
<tr><td>$-\sigma\pm j\omega_d$</td><td>$e^{-\sigma t}\sin\omega_dt$</td></tr>
<tr><td>rechts van de as</td><td>groeit onbegrensd</td></tr></table>
<p>Het reële deel bepaalt hoe snel iets uitdooft, het imaginaire deel de trilfrequentie.</p>` },
      { title: 'Dominante polen', html: r`<p>De polen het <b>dichtst bij de imaginaire as</b> doven het langzaamst uit en bepalen het gedrag. Polen die veel verder naar links liggen mag je vaak verwaarlozen.</p>
<p>Vuistregel voor de insteltijd (5 %):</p>
$$t_s\approx\frac{3}{\sigma}$$` },
      { title: 'ωn en ζ in het s-vlak', html: r`<p>Voor $p=-\sigma\pm j\omega_d$ geldt:</p>
$$\omega_n=\sqrt{\sigma^2+\omega_d^2},\qquad \zeta=\frac{\sigma}{\omega_n}$$
<p>$\omega_n$ is de afstand tot de oorsprong; $\zeta$ is de cosinus van de hoek met de negatieve reële as. Hoe dichter de polen bij de imaginaire as (grote hoek), hoe meer doorschot.</p>` + P.pz({ poles: [{ re: -2, im: 3 }, { re: -2, im: -3 }] }) }
    ],
    questions: ids('u11.l2', [
      sMc('Welke pool hoort bij de snelst uitdovende term?', [r`$-10$`, r`$-2$`, r`$-0{,}5$`, r`$0$`], 0, r`$e^{-10t}$ dooft het snelst uit.`),
      sTf('Complexe polen met een negatief reëel deel geven een uitdempende trilling.', true, r`$e^{-\sigma t}\sin(\omega_dt)$.`),
      sMc(r`Een systeem heeft polen $-0{,}5$ en $-20$. Welke bepaalt vooral hoe snel het is?`, [r`$-0{,}5$`, r`$-20$`, 'Beide even sterk', 'Geen van beide'], 0, 'De pool bij de imaginaire as is dominant: tijdconstante 2 s tegen 0,05 s.'),
      sTf(r`Verder van de reële as (groter imaginair deel) betekent een lagere trilfrequentie.`, false, 'Het imaginaire deel is juist de trilfrequentie.'),
      sMc('Wat gebeurt er met het doorschot als de polen (bij gelijke afstand tot de oorsprong) dichter naar de imaginaire as draaien?', ['Het doorschot wordt groter', 'Het doorschot wordt kleiner', 'Het doorschot verdwijnt', 'Er verandert niets'], 0, r`$\zeta$ wordt kleiner.`)
    ]),
    generators: [
      { id: 'u11.g.pz2resp', title: 'Van polen naar respons', weight: 3, gen: function (R) {
        var kinds = R.sample(KINDS, 4), pickK = kinds[0];
        var data = kinds.map(function (k) { return kindData(R, k); });
        var plots = data.map(respPlot);
        return mc(R, 'Welke impulsrespons hoort bij deze polen?', plots[0], plots.slice(1), 'Kijk naar de plaats van de polen: ' + KINDTEXT[pickK] + '.',
          { layout: 'grid', figure: P.pz({ poles: data[0].poles, w: 190, h: 190 }) });
      } },
      { id: 'u11.g.resp2pz', title: 'Van respons naar polen', weight: 3, gen: function (R) {
        var kinds = R.sample(KINDS, 4);
        var data = kinds.map(function (k) { return kindData(R, k); });
        var maps = data.map(function (d) { return P.pz({ poles: d.poles, w: 180, h: 180 }); });
        return mc(R, 'Welke poolkaart hoort bij deze impulsrespons?', maps[0], maps.slice(1), 'In deze respons geldt: ' + KINDTEXT[kinds[0]] + '.',
          { layout: 'grid', figure: respPlot(data[0]) });
      } },
      { id: 'u11.g.domtau', title: 'Dominante tijdconstante', weight: 2, gen: function (R) {
        var a = R.pick([0.2, 0.25, 0.4, 0.5, 0.8, 1]), b = R.pick([4, 5, 8, 10]), c = R.pick([20, 25, 40, 50]);
        var fs = R.shuffle([sp(a), sp(b), sp(c)]);
        return num(r`$G(s)=\frac{${n(R.pick([10, 20, 50, 100]))}}{${fs.join('')}}$. Hoe groot is de dominante tijdconstante?`, 1 / a, 's',
          r`De pool $−${n(a)}$ ligt het dichtst bij de imaginaire as: $\tau=1/${n(a)}=${n(1 / a)}$ s.`);
      } },
      { id: 'u11.g.settle', title: 'Insteltijd uit de polen', weight: 2, gen: function (R) {
        var s = R.pick([0.5, 1, 1.5, 2, 3, 4, 5, 6]), w = R.pick([1, 2, 4, 5, 8]);
        return num(r`Een systeem heeft polen $−${n(s)}\pm${n(w)}j$. Schat de 5 %-insteltijd.`, 3 / s, 's', r`$t_s\approx3/\sigma=3/${n(s)}=${n(3 / s)}$ s. Het imaginaire deel speelt hiervoor geen rol.`);
      } },
      { id: 'u11.g.zetawn', title: 'ζ en ωn uit de polen', weight: 2, gen: function (R) {
        var s = R.int(1, 6), w = R.int(1, 8), askZ = R.bool();
        var wn = Math.sqrt(s * s + w * w);
        return num(r`De polen zijn $−${n(s)}\pm${n(w)}j$. Bereken ${askZ ? r`$\zeta$` : r`$\omega_n$`}.`, askZ ? s / wn : wn, askZ ? '' : 'rad/s',
          r`$\omega_n=\sqrt{${n(s)}^2+${n(w)}^2}=${n(wn)}$ en $\zeta=\sigma/\omega_n=${n(s / wn)}$.`,
          { figure: P.pz({ poles: [{ re: -s, im: w }, { re: -s, im: -w }], w: 190, h: 190 }) });
      } },
      { id: 'u11.g.timeform', title: 'Welke tijdfunctie?', weight: 2, gen: function (R) {
        var a = R.int(1, 5), s = R.int(1, 4), w = R.int(2, 6);
        var right = m(r`Ae^{−${n(a)}t}+Be^{−${n(s)}t}\sin(${n(w)}t+\varphi)`);
        return mc(R, r`Een systeem heeft de polen $−${n(a)}$ en $−${n(s)}\pm${n(w)}j$. Welke vorm heeft de impulsrespons?`, right,
          [m(r`Ae^{${n(a)}t}+Be^{${n(s)}t}\sin(${n(w)}t+\varphi)`), m(r`Ae^{−${n(a)}t}+Be^{−${n(w)}t}\sin(${n(s)}t+\varphi)`), m(r`Ae^{−${n(a)}t}+Be^{−${n(s)}t}+Ce^{−${n(w)}t}`), m(r`A\sin(${n(a)}t)+Be^{−${n(s)}t}\cos(${n(w)}t)`)],
          'Reële pool: e-macht. Complex paar: e-macht met het reële deel maal een sinus met het imaginaire deel als frequentie.');
      } }
    ]
  };

  /* =====================================================================
     Les 3: systeemtype
     ===================================================================== */
  var CTRL = [
    { t: function (R) { return 'K_p'; }, name: 'P', i: 0 },
    { t: function (R) { var a = R.int(1, 9); return r`K_p+\frac{${n(a)}}{s}`; }, name: 'PI', i: 1 },
    { t: function (R) { var a = R.int(1, 9); return r`\frac{${n(a)}}{s}`; }, name: 'I', i: 1 },
    { t: function (R) { var a = R.int(1, 9); return r`${n(a)}(1+0{,}5s)`; }, name: 'PD', i: 0 }
  ];
  var PROC = [
    { t: function (K, a) { return r`\frac{${n(K)}}{s+${n(a)}}`; }, i: 0 },
    { t: function (K, a) { return r`\frac{${n(K)}}{(s+${n(a)})(s+${n(a + 2)})}`; }, i: 0 },
    { t: function (K, a) { return r`\frac{${n(K)}}{s(s+${n(a)})}`; }, i: 1 },
    { t: function (K) { return r`\frac{${n(K)}}{s}`; }, i: 1 },
    { t: function (K, a) { return r`\frac{${n(K)}}{s^2(s+${n(a)})}`; }, i: 2 }
  ];
  var TYPEOPTS = ['Type 0', 'Type 1', 'Type 2', 'Type 3'];
  var l3 = {
    id: 'u11.l3', title: 'Systeemtype', minutes: 12, exam: 3,
    theory: [
      { title: 'Integraties tellen', html: P.fig('loop', { c: 'G_c(s)', g: 'G(s)', h: 'H(s)' }) + r`<p>Het <b>type</b> (system type) is het aantal zuivere integraties, dus factoren $\frac{1}{s}$, in de lus $G_c(s)G(s)H(s)$.</p>
<ul><li>$\frac{1}{1+\tau s}$: type 0 (de pool ligt niet in de oorsprong)</li>
<li>$\frac{1}{s(s+2)}$: type 1</li>
<li>$\frac{s+1}{s^2(s+4)}$: type 2</li></ul>` },
      { title: 'Waar komt de integrator vandaan?', html: r`<ul><li>Uit de <b>regelaar</b>: I- of PI-actie, bijvoorbeeld $K_p+\frac{K_i}{s}=\frac{K_ps+K_i}{s}$.</li>
<li>Uit het <b>proces</b>: een niveautank met pompafvoer, of een motor met de hoek als uitgang.</li></ul>
<p>Laat je zien dat een lus type 1 is, schrijf $G_cG$ dan als één breuk en wijs de losse factor $s$ in de noemer aan. Voorbeeld:</p>
$$\left(3+\frac{4}{s}\right)\frac{1}{1+2s}=\frac{3s+4}{s(1+2s)}$$` },
      { title: 'Let op wegstrepen', html: r`<p>Staat er ook een factor $s$ in de teller (een differentiator), dan valt die weg tegen een integrator. $\frac{s}{s^2(s+1)}$ is dus maar type 1.</p>` }
    ],
    questions: ids('u11.l3', [
      sMc(r`Welk type is $G_cG=\frac{5}{s(s+3)}$?`, TYPEOPTS, 1, 'Eén losse factor s in de noemer.'),
      sMc('Welke regelaar voegt een integrator toe aan de lus?', ['PI', 'P', 'PD', 'Aan/uit'], 0, r`De I-actie $K_i/s$ is een integrator.`),
      sTf('Een P-regelaar verhoogt het systeemtype.', false, 'Een constante versterking voegt geen pool in de oorsprong toe.'),
      sMc(r`Een DC-motor met de hoek als uitgang en een P-regelaar. Welk type is de lus?`, TYPEOPTS, 1, r`$\theta/V$ bevat al een integrator: $\frac{K}{s(1+\tau s)}$.`),
      sTf(r`$\frac{1}{s+4}$ is een type-1 systeem omdat er een $s$ in de noemer staat.`, false, r`De pool ligt op $-4$, niet in de oorsprong.`),
      sMc(r`Welk type is $\frac{(s+1)}{s^2(s+4)}$?`, TYPEOPTS, 2, r`$s^2$ betekent twee integraties.`)
    ]),
    generators: [
      { id: 'u11.g.type', title: 'Type van de lus', weight: 3, gen: function (R) {
        var c = R.pick(CTRL), p = R.pick(PROC), K = R.int(1, 8), a = R.int(1, 6);
        var type = c.i + p.i;
        return fixed(r`$G_c(s)=${c.t(R)}$ en $G(s)=${p.t(K, a)}$. Welk type heeft de lus $G_cG$?`, TYPEOPTS, type,
          r`De ${c.name}-regelaar levert ${n(c.i)} en het proces ${n(p.i)} integratie(s): samen type ${n(type)}.`,
          { figure: P.fig('loop', { c: 'G_c', g: 'G', h: '' }) });
      } },
      { id: 'u11.g.typepoly', title: 'Type uit een uitgeschreven noemer', weight: 2, gen: function (R) {
        var type = R.int(0, 3), a = R.int(2, 8), b = R.int(2, 9), K = R.int(1, 20);
        var den = [1, a, b];
        for (var i = 0; i < type; i++) den.push(0);
        return fixed(r`Welk type is $G_k(s)=${M.tfStr([K], den)}$?`, TYPEOPTS, type,
          r`Haal zo veel mogelijk factoren $s$ buiten haakjes: de noemer is $s^${n(type)}(${M.polyStr([1, a, b])})$.`);
      } },
      { id: 'u11.g.typecancel', title: 'Type met een factor s in de teller', weight: 1, gen: function (R) {
        var dp = R.int(1, 3), nz = R.int(0, 1), a = R.int(1, 9), K = R.int(2, 12);
        var top = nz ? n(K) + 's' : n(K) + '(s+' + n(a + 1) + ')';
        var bottom = (dp === 1 ? 's' : 's^' + n(dp)) + '(s+' + n(a) + ')';
        return fixed(r`Welk type is $G_k(s)=\frac{${top}}{${bottom}}$?`, TYPEOPTS, dp - nz,
          nz ? r`De $s$ in de teller streept tegen één integratie weg: type ${n(dp - nz)}.` : r`Er staan ${n(dp)} integratie(s) in de noemer; $(s+${n(a + 1)})$ is geen differentiator.`);
      } },
      { id: 'u11.g.whichctrl', title: 'Welke regelaar is nodig?', weight: 2, gen: function (R) {
        var hasInt = R.bool(), ramp = R.bool(), K = R.int(1, 9), a = R.int(1, 8);
        var proc = hasInt ? r`\frac{${n(K)}}{s(s+${n(a)})}` : r`\frac{${n(K)}}{s+${n(a)}}`;
        var req = ramp ? 'de fout bij een helling nul wordt' : 'de fout bij een stap nul wordt';
        var need = (ramp ? 2 : 1) - (hasInt ? 1 : 0);
        var opts = ['Een P-regelaar is genoeg', 'De regelaar moet één integratie hebben (PI)', 'De regelaar moet twee integraties hebben'];
        return fixed(r`Proces $G=${proc}$. Wat is minimaal nodig zodat ${req} (stabiliteit aangenomen)?`, opts, need,
          r`Voor een ${ramp ? 'helling' : 'stap'} is lustype ${ramp ? 2 : 1} nodig; het proces heeft type ${hasInt ? 1 : 0}.`);
      } }
    ]
  };

  /* =====================================================================
     Les 4: stationaire fout
     ===================================================================== */
  var ERRKIND = [r`$0$`, 'Een eindige waarde, niet nul', r`$\infty$`];
  var l4 = {
    id: 'u11.l4', title: 'Stationaire fout', minutes: 22, exam: 3,
    theory: [
      { title: 'De fout in het s-domein', html: P.fig('loop', { c: 'G_c', g: 'G', h: 'H', e: 'E' }) + r`<p>Met $E=R-HY$ en $Y=G_cGE$ volgt</p>
$$E(s)=\frac{R(s)}{1+G_c(s)G(s)H(s)}$$
<p>De <b>stationaire fout</b> (steady-state error) komt uit de eindwaardestelling:</p>
$$e_{ss}=\lim_{s\to0}sE(s)=\lim_{s\to0}\frac{sR(s)}{1+G_cGH}$$
<p>Dit mag alleen als de gesloten lus stabiel is. Zonder terugkoppeling (open loop) is $e_{ss}=\lim_{s\to0}s(1-G_cG)R(s)$.</p>` },
      { title: 'De tabel', html: r`<table><tr><th>Type</th><th>Stap $R=\frac{1}{s}$</th><th>Helling $R=\frac{1}{s^2}$</th></tr>
<tr><td>0</td><td>$\frac{1}{1+\lim G_cG}$</td><td>$\infty$</td></tr>
<tr><td>1</td><td>$0$</td><td>$\frac{1}{\lim sG_cG}$</td></tr>
<tr><td>2</td><td>$0$</td><td>$0$</td></tr></table>
<p>De limieten zijn voor $s\to0$. Deze tabel staat ook op het formuleblad. Is de stap $a$ hoog of de helling $h\cdot t$, vermenigvuldig dan met $a$ of $h$.</p>` },
      { title: 'e₀ en e₁', html: r`<ul><li>$e_0$: blijvende fout na een stap in de instelwaarde.</li>
<li>$e_1$: blijvende fout bij een lineair oplopende instelwaarde (volgfout).</li>
<li>$e_v$: blijvende fout na een stap in een verstoring (zie de laatste les).</li></ul>
<p>$e_0=0$ vraagt een integrator in de regelaar <b>of</b> in het proces.</p>` },
      { title: 'Voorbeeld', html: r`<p>$G_c=4$, $G=\frac{2}{1+3s}$: type 0, $\lim G_cG=8$, dus $e_0=\frac{1}{1+8}=\frac{1}{9}$.</p>
<p>$G_c=5$, $G=\frac{2}{s(s+4)}$: type 1, $\lim sG_cG=\frac{10}{4}$, dus $e_0=0$ en $e_1=0{,}4$.</p>` }
    ],
    questions: ids('u11.l4', [
      sMatch('Koppel type en ingang aan de stationaire fout (eenheidsingang).', [['type 0, stap', r`$\frac{1}{1+\lim G_cG}$`], ['type 0, helling', r`$\infty$`], ['type 1, stap', r`$0$`], ['type 1, helling', r`$\frac{1}{\lim sG_cG}$`]], 'Dit is de tabel van het formuleblad.'),
      { type: 'tiles', prompt: r`Bouw de uitdrukking voor $E(s)$ in de gesloten lus.`, answer: ['$R(s)$', '/', '$(1+G_cGH)$'], distractors: ['$(1−G_cGH)$', '$G_cG$', '$Y(s)$'], explain: r`$E=R-HG_cGE$, dus $E(1+G_cGH)=R$.` },
      sMc('Een type-0 lus volgt een helling. Wat gebeurt er met de fout?', ['Die blijft oplopen (oneindig)', 'Die wordt nul', 'Die wordt 1', 'Die wordt gelijk aan de stapfout'], 0, 'Zonder integrator kan de uitgang de oplopende instelwaarde niet bijbenen.'),
      sTf('Met een grotere versterking wordt de stapfout van een type-0 lus kleiner, maar niet nul.', true, r`$e_0=\frac{1}{1+K}$.`),
      sTf('De eindwaardestelling voor de fout mag je ook gebruiken als de gesloten lus instabiel is.', false, 'Bij een instabiele lus bestaat er geen eindwaarde.'),
      sMc(r`$G_cG=\frac{10}{s(s+5)}$. Hoe groot is de fout bij $r(t)=t$?`, [r`$0{,}5$`, r`$2$`, r`$0$`, r`$\infty$`], 0, r`$\lim sG_cG=10/5=2$, dus $e_1=1/2$.`)
    ]),
    generators: [
      { id: 'u11.g.e0', title: 'Stapfout bij type 0', weight: 3, gen: function (R) {
        var Kp = R.pick([1, 2, 4, 5, 8, 10, 20]), K = R.pick([0.5, 1, 2, 3, 5]), a = R.pick([1, 1, 2, 5, 10]), H = R.pick([1, 1, 1, 2, 0.5]), tau = R.int(1, 9);
        var L = Kp * K * H, e = a / (1 + L);
        var G = r`\frac{${n(K)}}{1+${n(tau)}s}`;
        return num(r`P-regelaar $K_p=${n(Kp)}$, proces $G=${G}$, ${H === 1 ? 'eenheidsterugkoppeling' : r`terugkoppeling $H=${n(H)}$`}. De instelwaarde maakt een stap van ${n(a)}. Hoe groot is de stationaire fout $E=R−HY$?`, e, '',
          r`Type 0: $e_0=\frac{a}{1+\lim G_cGH}=\frac{${n(a)}}{1+${n(L)}}=${n(e)}$.`, { figure: P.fig('loop', { c: n(Kp), g: G, h: H === 1 ? '' : n(H) }) });
      } },
      { id: 'u11.g.e1', title: 'Volgfout bij type 1', weight: 3, gen: function (R) {
        var Kp = R.pick([2, 4, 5, 8, 10, 20]), K = R.pick([1, 2, 3, 5]), a = R.pick([1, 2, 4, 5, 10]), h = R.pick([1, 1, 2, 3, 5]);
        var Kv = Kp * K / a, e = h / Kv;
        var G = r`\frac{${n(K)}}{s(s+${n(a)})}`;
        return num(r`$K_p=${n(Kp)}$, $G=${G}$, eenheidsterugkoppeling, instelwaarde $r(t)=${h === 1 ? '' : n(h)}t$. Bereken de stationaire fout.`, e, '',
          r`Type 1: $\lim_{s\to0}sG_cG=\frac{${n(Kp * K)}}{${n(a)}}=${n(Kv)}$ en $e_1=\frac{${n(h)}}{${n(Kv)}}=${n(e)}$.`, { figure: P.fig('loop', { c: n(Kp), g: G, h: '' }) });
      } },
      { id: 'u11.g.esstable', title: 'Nul, eindig of oneindig?', weight: 3, gen: function (R) {
        var type = R.int(0, 2), ramp = R.bool(), K = R.int(1, 20), a = R.int(1, 9);
        var den = type === 0 ? '(s+' + n(a) + ')' : type === 1 ? 's(s+' + n(a) + ')' : 's^2(s+' + n(a) + ')';
        var top = type === 2 ? n(K) + '(s+0{,}1)' : n(K);
        var ans = ramp ? (type === 0 ? 2 : type === 1 ? 1 : 0) : (type === 0 ? 1 : 0);
        return fixed(r`$G_cG=\frac{${top}}{${den}}$ in een stabiele eenheidsterugkoppeling. Ingang: een ${ramp ? 'helling' : 'stap'}. Hoe is de stationaire fout?`, ERRKIND, ans,
          r`De lus is type ${n(type)}; kijk in de tabel bij ${ramp ? 'helling' : 'stap'}.`);
      } },
      { id: 'u11.g.pie1', title: 'Volgfout met PI-regelaar', weight: 2, gen: function (R) {
        var Kp = R.int(1, 6), Ki = R.pick([1, 2, 4, 5, 8]), K = R.pick([1, 2, 3, 5]), tau = R.int(1, 6), h = R.pick([1, 2, 4]);
        var e = h / (Ki * K);
        return num(r`PI-regelaar $G_c=${n(Kp)}+\frac{${n(Ki)}}{s}$, proces $G=\frac{${n(K)}}{1+${n(tau)}s}$, eenheidsterugkoppeling, $r(t)=${h === 1 ? '' : n(h)}t$. Bereken de stationaire fout.`, e, '',
          r`$\lim sG_cG=K_iK=${n(Ki * K)}$, dus $e_{ss}=\frac{${n(h)}}{${n(Ki * K)}}=${n(e)}$. $K_p$ en $\tau$ doen niet mee.`);
      } },
      { id: 'u11.g.kpmin', title: 'Versterking voor een maximale fout', weight: 2, gen: function (R) {
        var pct = R.pick([2, 4, 5, 8, 10, 20, 25]), K = R.pick([0.5, 1, 2, 4, 5]), tau = R.int(1, 8);
        var Kp = (100 / pct - 1) / K;
        return num(r`Proces $G=\frac{${n(K)}}{1+${n(tau)}s}$ met een P-regelaar en eenheidsterugkoppeling. Welke $K_p$ is minimaal nodig om de stapfout op hoogstens ${n(pct)} % te houden?`, Kp, '',
          r`$\frac{1}{1+${n(K)}K_p}\le${n(pct / 100)}$, dus $K_p\ge\frac{1/${n(pct / 100)}−1}{${n(K)}}=${n(Kp)}$.`, { tol: { rel: 0.01 } });
      } },
      { id: 'u11.g.openloop', title: 'Fout zonder terugkoppeling', weight: 1, gen: function (R) {
        var Gc, K, a = R.pick([1, 2, 5, 10]);
        for (var i = 0; i < 20; i++) { Gc = R.pick([0.2, 0.25, 0.4, 0.5, 0.8]); K = R.pick([0.5, 1, 1.5, 2, 3]); if (Math.abs(1 - Gc * K) > 0.05) break; }
        var e = a * (1 - Gc * K), tau = R.int(1, 5);
        return num(r`Open sturing (geen terugkoppeling): $G_c=${n(Gc)}$, $G=\frac{${n(K)}}{1+${n(tau)}s}$, stap van ${n(a)}. Bereken $e_{ss}=r−y$.`, e, '',
          r`$e_{ss}=\lim s(1−G_cG)\frac{${n(a)}}{s}=${n(a)}(1−${n(Gc * K)})=${n(e)}$.`);
      } }
    ]
  };

  /* =====================================================================
     Les 5: eindwaarde in de gesloten lus
     ===================================================================== */
  function piTF(K, Kp, Ki, tau) { return m(M.tfStr([K * Kp, K * Ki], [tau, 1 + K * Kp, K * Ki])); }
  var l5 = {
    id: 'u11.l5', title: 'Eindwaarde in de gesloten lus', minutes: 20, exam: 3,
    theory: [
      { title: 'Eindwaardestelling', html: r`<p>Voor een stap van hoogte $a$:</p>
$$y_\infty=\lim_{s\to0}sY(s)=\lim_{s\to0}s\,G_{TOT}(s)\frac{a}{s}=a\,G_{TOT}(0)$$
<p>Controleer eerst of alle polen van $G_{TOT}$ links liggen. Verwar de <b>eindwaarde</b> van de uitgang niet met de <b>fout</b>: bij eenheidsterugkoppeling is $e_{ss}=a-y_\infty$.</p>` },
      { title: 'P-regelaar', html: P.fig('loop', { c: 'K_p', g: r`\frac{K}{1+\tau s}`, h: '' }) + r`$$G_{TOT}=\frac{K_pK}{\tau s+1+K_pK}$$
$$y_\infty=a\frac{K_pK}{1+K_pK}$$
<p>Altijd iets lager dan de instelwaarde. De gesloten lus is wel sneller: $\tau_{TOT}=\frac{\tau}{1+K_pK}$.</p>` },
      { title: 'PI-regelaar', html: r`<p>Met $G_c=K_p+\frac{K_i}{s}=\frac{K_ps+K_i}{s}$:</p>
$$G_{TOT}=\frac{K(K_ps+K_i)}{\tau s^2+(1+KK_p)s+KK_i}$$
<p>$G_{TOT}(0)=1$: de uitgang bereikt de instelwaarde precies. Met sensorversterking $H$ geldt $y_\infty=a/H$.</p>
<p>Deel teller en noemer door $\tau$ als je $\omega_n$ en $\zeta$ wilt aflezen.</p>` }
    ],
    questions: ids('u11.l5', [
      sMc('Welke eindwaarde geeft een stabiele lus met PI-regelaar en eenheidsterugkoppeling bij een eenheidsstap?', ['1', r`$\frac{K_p}{1+K_p}$`, '0', r`$K_i$`], 0, 'De integrator werkt door tot de fout nul is.'),
      sTf(r`Bij terugkoppeling $H=2$ en een integrator in de lus wordt de eindwaarde bij een eenheidsstap $0{,}5$.`, true, r`De regelaar maakt $HY=R$, dus $y=1/H$.`),
      sMc(r`Voor welke $Y(s)$ mag je de eindwaardestelling <b>niet</b> gebruiken?`, [r`$\frac{2}{s(s-1)}$`, r`$\frac{2}{s(s+1)}$`, r`$\frac{s+3}{s(s^2+2s+5)}$`, r`$\frac{1}{(s+1)^2}$`], 0, 'Er ligt een pool rechts: de respons groeit onbegrensd.'),
      sTf('Een P-regelaar maakt een eerste-orde proces in de gesloten lus sneller.', true, r`$\tau_{TOT}=\tau/(1+K_pK)$.`),
      sMc(r`$G_{TOT}=\frac{8}{s^2+4s+10}$, ingang een eenheidsstap. Wat is de eindwaarde?`, [r`$0{,}8$`, r`$1$`, r`$8$`, r`$2$`], 0, r`$G_{TOT}(0)=8/10$.`)
    ]),
    generators: [
      { id: 'u11.g.yfinal', title: 'Eindwaarde met P-regelaar', weight: 3, gen: function (R) {
        var Kp = R.pick([1, 2, 3, 4, 9, 19]), K = R.pick([0.5, 1, 2, 5]), a = R.pick([1, 2, 5, 10, 20]), H = R.pick([1, 1, 0.5, 2]), tau = R.int(1, 8);
        var y = a * Kp * K / (1 + Kp * K * H);
        var G = r`\frac{${n(K)}}{1+${n(tau)}s}`;
        return num(r`$K_p=${n(Kp)}$, $G=${G}$, $H=${n(H)}$. De instelwaarde maakt een stap van ${n(a)}. Naar welke waarde gaat de uitgang?`, y, '',
          r`$y_\infty=a\frac{K_pK}{1+K_pKH}=${n(a)}\cdot\frac{${n(Kp * K)}}{1+${n(Kp * K * H)}}=${n(y)}$.`, { figure: P.fig('loop', { c: n(Kp), g: G, h: H === 1 ? '' : n(H) }) });
      } },
      { id: 'u11.g.pitf', title: 'Gesloten lus met PI', weight: 3, gen: function (R) {
        var K = R.pick([1, 2, 3]), Kp = R.int(1, 5), Ki = R.int(2, 9), tau = R.pick([1, 2, 4, 5]);
        return mc(R, r`$G_c=${n(Kp)}+\frac{${n(Ki)}}{s}$ en $G=\frac{${n(K)}}{1+${n(tau)}s}$ met eenheidsterugkoppeling. Wat is $\frac{Y(s)}{R(s)}$?`, piTF(K, Kp, Ki, tau),
          [m(M.tfStr([K * Kp, K * Ki], [tau, 1, 0])), m(M.tfStr([K * Kp, K * Ki], [tau, K * Kp, 1 + K * Ki])), m(M.tfStr([K * Kp], [tau, 1 + K * Kp])), m(M.tfStr([K * Ki], [tau, 1 + K * Kp, K * Ki]))],
          r`$G_cG=\frac{${M.polyStr([K * Kp, K * Ki])}}{s(1+${n(tau)}s)}$; noemer van de gesloten lus is $s(1+${n(tau)}s)+(${M.polyStr([K * Kp, K * Ki])})$.`,
          { figure: P.fig('loop', { c: r`G_c`, g: 'G', h: '' }) });
      } },
      { id: 'u11.g.examq2', title: 'Examenopgave: P en PI', weight: 3, gen: function (R) {
        var Kp = R.int(1, 5), Ki = R.int(2, 8), tau = R.pick([1, 2, 4, 5]), a = R.pick([1, 2, 3, 5]);
        var G = r`\frac{1}{1+${n(tau)}s}`;
        return {
          type: 'steps',
          intro: P.fig('loop', { c: 'G_c', g: G, h: '' }) + r`<p>PI-regelaar met $K_p=${n(Kp)}$ en $K_i=${n(Ki)}$.</p>`,
          parts: [
            mc(R, r`<b>a)</b> Wat is $\frac{Y}{R}$?`, piTF(1, Kp, Ki, tau),
              [m(M.tfStr([Kp, Ki], [tau, 1, Ki])), m(M.tfStr([Kp, Ki], [tau, Kp, 1 + Ki])), m(M.tfStr([Ki], [tau, 1 + Kp, Ki]))], 'Teller en noemer als polynoom in s.'),
            fixed(r`<b>b)</b> Van welk type is $G_cG$?`, TYPEOPTS, 1, 'Eén integratie uit de I-actie.'),
            num(r`<b>c)</b> Stationaire fout bij een stap van ${n(a)}?`, 0, '', 'Type 1: geen stapfout.', { tol: { abs: 0.001 } }),
            num(r`<b>d)</b> Eindwaarde van $y$ bij die stap?`, a, '', 'De uitgang bereikt de instelwaarde.'),
            fixed(r`<b>e)</b> Nu $K_i=0$ en de ingang is $r(t)=t$. Hoe groot is de fout?`, ERRKIND, 2, 'Zonder integrator is de lus type 0.')
          ],
          explain: r`$G_cG=\frac{${M.polyStr([Kp, Ki])}}{s(1+${n(tau)}s)}$ (type 1). $\frac{Y}{R}=${M.tfStr([Kp, Ki], [tau, 1 + Kp, Ki])}$, $G_{TOT}(0)=1$ dus $y_\infty=${n(a)}$ en $e_{ss}=0$. Met alleen P is de lus type 0 en wordt de hellingfout oneindig.`
        };
      } },
      { id: 'u11.g.fvt', title: 'Eindwaarde uit Y(s)', weight: 2, gen: function (R) {
        var b = R.int(1, 8), c = R.int(2, 12), K = R.int(1, 30), z = R.int(1, 6);
        var y = K * z / c;
        return num(r`$Y(s)=\frac{${n(K)}(s+${n(z)})}{s(${M.polyStr([1, b, c])})}$. Bereken $\lim_{t\to\infty}y(t)$.`, y, '',
          r`Beide overige polen liggen links, dus $\lim sY(s)=\frac{${n(K)}\cdot${n(z)}}{${n(c)}}=${n(y)}$.`);
      } },
      { id: 'u11.g.tauclosed', title: 'Snelheid van de gesloten lus', weight: 1, gen: function (R) {
        var Kp = R.pick([1, 3, 4, 9]), K = R.pick([1, 2, 5]), tau = R.pick([5, 10, 20, 30, 60]);
        var t = tau / (1 + Kp * K);
        return num(r`Proces $\frac{${n(K)}}{1+${n(tau)}s}$ met P-regelaar $K_p=${n(Kp)}$ en eenheidsterugkoppeling. Wat is de tijdconstante van de gesloten lus?`, t, 's',
          r`$\tau_{TOT}=\frac{\tau}{1+K_pK}=\frac{${n(tau)}}{${n(1 + Kp * K)}}=${n(t)}$ s.`);
      } }
    ]
  };

  /* =====================================================================
     Les 6: verstoringen, gevoeligheid, robuustheid
     ===================================================================== */
  var DIST = r`Een stapverstoring $V$ van hoogte`;
  var l6 = {
    id: 'u11.l6', title: 'Verstoringen, gevoeligheid en robuustheid', minutes: 20, exam: 2,
    theory: [
      { title: 'Soorten verstoringen', html: r`<ul><li><b>Procesverstoring</b> (load disturbance): grijpt aan op het proces, bijvoorbeeld een belasting.</li>
<li><b>Meetruis</b> (measurement noise): zit in het sensorsignaal; de regelaar reageert erop en de uitlezing klopt niet.</li></ul>
<p>Verstoringen kunnen snel en willekeurig zijn (ruis), langzaam verlopen (drift) of een duidelijke frequentie hebben (externe stoorbron).</p>
<p>Zonder terugkoppeling heeft meetruis geen invloed op het proces; met terugkoppeling wel.</p>` },
      { title: 'Gevoeligheidsfuncties', html: P.fig('loop', { c: 'G_R', g: 'G_P', h: '', d: 'V' }) + r`<p>Verstoring $V$ aan de ingang van het proces:</p>
$$\frac{Y}{V}=\frac{G_P}{1+G_RG_P}$$
<p>Verstoring direct op de uitgang: <b>gevoeligheidsfunctie</b> (sensitivity)</p>
$$S=\frac{1}{1+G_RG_P}$$
<p>Instelwaarde en meetruis: <b>complementaire gevoeligheid</b></p>
$$T=\frac{G_RG_P}{1+G_RG_P},\qquad S+T=1$$
<p>Je kunt dus niet tegelijk $S$ en $T$ klein maken bij dezelfde frequentie.</p>` },
      { title: 'Restfout door een stapverstoring', html: r`<p>Met $R=0$ is de blijvende fout $e_v=-a\lim_{s\to0}\frac{G_P}{1+G_RG_P}$.</p>
<ul><li>P-regelaar en $G_P(0)=K$: de uitgang blijft $\frac{aK}{1+K_pK}$ verschoven.</li>
<li>Integrator in de <b>regelaar</b>: $e_v=0$.</li>
<li>Integrator alleen in het <b>proces</b> ($\frac{1}{s}$) met P-regelaar: er blijft $\frac{a}{K_p}$ over.</li></ul>` },
      { title: 'Per frequentiegebied', html: r`<ul><li><b>Laag</b>: lusversterking groot, dus $\frac{Y}{V}\approx\frac{1}{G_R}$: goede onderdrukking, zeker met I-actie.</li>
<li><b>Midden</b>: onderdrukking matig, soms zelfs slechter dan zonder regeling.</li>
<li><b>Hoog</b>: het trage proces filtert de verstoring zelf weg.</li></ul>
<p>Het Bodediagram van $G_{TOT}$ is meestal 1 bij lage frequentie, heeft een resonantiepiek $M_p$ bij $\omega_p$ en daalt daarna. Een grote $M_p$ betekent kleine stabiliteitsmarges; een grote <b>bandbreedte</b> $\omega_b$ betekent een snel systeem.</p>` },
      { title: 'Robuustheid en beperkingen', html: r`<p>Verandert het proces met een relatieve modelfout $\Delta_G$ (veroudering, andere belasting), dan blijft de lus stabiel als</p>
$$\abs{T(j\omega)}\cdot\abs{\Delta_G(j\omega)}\lt1\quad\text{voor alle }\omega$$
<ul><li>Stabiliteit en snelheid werken elkaar vaak tegen, net als stabiliteit en storingsonderdrukking.</li>
<li>D-actie helpt de stabiliteit maar versterkt hoogfrequente ruis.</li>
<li>Dode tijd en een omgekeerde staprespons begrenzen hoe snel je kunt regelen.</li>
<li>Een instabiel proces mag je niet willekeurig traag regelen.</li></ul>` }
    ],
    questions: ids('u11.l6', [
      sMc('Wat heb je nodig om de blijvende fout door een stapverstoring aan de procesingang nul te maken?', ['Een integrator in de regelaar', 'Een integrator in het proces', 'Een D-actie', 'Een kleinere versterking'], 0, 'Alleen een integrator vóór het aangrijpingspunt van de verstoring kan die volledig opheffen.', { figure: P.fig('loop', { c: 'G_R', g: 'G_P', h: '', d: 'V' }) }),
      sTf(r`Voor de gevoeligheid $S$ en de complementaire gevoeligheid $T$ geldt $S+T=1$.`, true, r`$\frac{1}{1+L}+\frac{L}{1+L}=1$.`),
      sMatch('Koppel de overdracht aan wat hij beschrijft.', [[r`$\frac{1}{1+G_RG_P}$`, 'verstoring op de uitgang'], [r`$\frac{G_P}{1+G_RG_P}$`, 'verstoring aan de procesingang'], [r`$\frac{G_RG_P}{1+G_RG_P}$`, 'invloed van instelwaarde en meetruis']], 'Het aangrijpingspunt bepaalt de teller; de noemer is steeds gelijk.'),
      sTf('Terugkoppeling verbetert de storingsonderdrukking bij elke regeling en bij elke frequentie.', false, 'Rond de middenfrequenties kan het zelfs slechter worden, en de lus kan instabiel raken.'),
      { type: 'multi', prompt: 'Welke uitspraken over beperkingen kloppen?', options: ['Dode tijd begrenst de regelsnelheid', 'D-actie maakt de lus gevoeliger voor hoogfrequente ruis', 'Meer snelheid geeft vaak minder stabiliteit', 'Met voldoende versterking verdwijnen alle beperkingen'], answer: [0, 1, 2], explain: 'Meer versterking vergroot de problemen met dode tijd en ruis juist.' },
      sMc('Wat zegt een grote bandbreedte van de gesloten lus?', ['Het systeem volgt snel', 'Het systeem is instabiel', 'De stapfout is groot', 'Meetruis wordt beter onderdrukt'], 0, 'Het systeem kan snellere signalen volgen, maar laat daarmee ook meer meetruis door.'),
      sTf('Zonder terugkoppeling kan meetruis in de sensor de uitgang van het proces niet beïnvloeden.', true, 'De meting wordt dan niet gebruikt om te sturen.')
    ]),
    generators: [
      { id: 'u11.g.ev', title: 'Verstoring met P-regelaar', weight: 3, gen: function (R) {
        var Kp = R.pick([1, 3, 4, 5, 9]), K = R.pick([0.5, 1, 2, 4]), a = R.pick([1, 2, 5, 10]), tau = R.int(1, 9);
        var dy = a * K / (1 + Kp * K);
        var G = r`\frac{${n(K)}}{1+${n(tau)}s}`;
        return num(r`${DIST} ${n(a)} werkt op de procesingang ($K_p=${n(Kp)}$, $G=${G}$). Hoeveel verschuift de uitgang blijvend?`, dy, '',
          r`$\Delta y=a\lim\frac{G_P}{1+G_RG_P}=${n(a)}\cdot\frac{${n(K)}}{1+${n(Kp * K)}}=${n(dy)}$ (dus $e_v=−${n(dy)}$).`, { figure: P.fig('loop', { c: n(Kp), g: G, h: '', d: 'V' }) });
      } },
      { id: 'u11.g.evint', title: 'Verstoring bij een integrerend proces', weight: 2, gen: function (R) {
        var Kp = R.pick([2, 4, 5, 8, 10, 20]), a = R.pick([1, 2, 3, 5, 6]), b = R.int(1, 8);
        var G = r`\frac{1}{s(s+${n(b)})}`;
        var dy = a / Kp;
        return num(r`${DIST} ${n(a)} werkt op de procesingang van $G=${G}$ met P-regelaar $K_p=${n(Kp)}$. Hoeveel verschuift de uitgang blijvend?`, dy, '',
          r`$\frac{Y}{V}=\frac{1}{s(s+${n(b)})+${n(Kp)}}$, bij $s=0$ is dat $1/${n(Kp)}$: $\Delta y=${n(dy)}$. De integrator in het proces helpt hier niet.`, { figure: P.fig('loop', { c: n(Kp), g: G, h: '', d: 'V' }) });
      } },
      { id: 'u11.g.evzero', title: 'Wordt de verstoring weggeregeld?', weight: 2, gen: function (R) {
        var pi = R.bool(), integ = R.bool(), K = R.int(1, 9), a = R.int(1, 8), Kp = R.int(2, 9);
        var Gc = pi ? n(Kp) + r`+\frac{${n(a)}}{s}` : n(Kp);
        var G = integ ? r`\frac{${n(K)}}{s(s+${n(a + 4)})}` : r`\frac{${n(K)}}{s+${n(a)}}`;
        var opts = ['Ja, de blijvende afwijking wordt nul', 'Nee, er blijft een afwijking'];
        return fixed(r`$G_R=${Gc}$, $G_P=${G}$ (stabiele lus). Verdwijnt de invloed van een stapverstoring aan de procesingang?`, opts, pi ? 0 : 1,
          pi ? 'De regelaar heeft een integrator, dus e_v = 0.' : 'Zonder integrator in de regelaar blijft er een afwijking, ook als het proces zelf integreert.');
      } },
      { id: 'u11.g.sens', title: 'S en T bij lage frequentie', weight: 2, gen: function (R) {
        var Kp = R.pick([1, 4, 9, 19, 24, 49]), K = R.pick([1, 2, 3]), tau = R.int(1, 9), askS = R.bool();
        var L = Kp * K, v = askS ? 1 / (1 + L) : L / (1 + L);
        return num(r`Lus $L(s)=\frac{${n(L)}}{1+${n(tau)}s}$. Bereken ${askS ? r`de gevoeligheid $S$` : r`de complementaire gevoeligheid $T$`} bij $s=0$.`, v, '',
          askS ? r`$S(0)=\frac{1}{1+L(0)}=\frac{1}{${n(1 + L)}}=${n(v)}$.` : r`$T(0)=\frac{L(0)}{1+L(0)}=\frac{${n(L)}}{${n(1 + L)}}=${n(v)}$.`, { tol: { rel: 0.01 } });
      } },
      { id: 'u11.g.sw', title: 'S bij een frequentie', weight: 1, gen: function (R) {
        var K = R.pick([2, 5, 10, 20]), tau = R.pick([0.5, 1, 2, 5]), w = R.pick([0.5, 1, 2, 4, 10]);
        var s = Math.sqrt(1 + tau * w * tau * w) / Math.sqrt((1 + K) * (1 + K) + tau * w * tau * w);
        return num(r`Lus $L(s)=\frac{${n(K)}}{1+${n(tau)}s}$. Bereken $\abs{S(j\omega)}$ bij $\omega=${n(w)}$ rad/s.`, s, '',
          r`$S=\frac{1+${n(tau)}s}{${n(1 + K)}+${n(tau)}s}$, dus $\abs{S}=\frac{\sqrt{1+${n(tau * w)}^2}}{\sqrt{${n(1 + K)}^2+${n(tau * w)}^2}}=${n(s)}$.`);
      } },
      { id: 'u11.g.robust', title: 'Toegestane modelfout', weight: 1, gen: function (R) {
        var Tm = R.pick([1.2, 1.25, 1.5, 1.6, 2, 2.5, 3, 4, 5]), w = R.pick([0.5, 1, 2, 5, 8]);
        return num(r`De complementaire gevoeligheid heeft haar piek $\abs{T}=${n(Tm)}$ bij $\omega=${n(w)}$ rad/s. Hoe groot mag de relatieve modelfout $\abs{\Delta_G}$ daar hoogstens zijn (in %)?`, 100 / Tm, '%',
          r`$\abs{T}\cdot\abs{\Delta_G}\lt1$ dus $\abs{\Delta_G}\lt1/${n(Tm)}=${n(100 / Tm)}$ %.`);
      } }
    ]
  };

  DS.registerUnit({
    id: 'u11', order: 11, title: 'Stabiliteit, polen en stationaire fout', subtitle: 'Wat doet de lus op de lange termijn?',
    color: '#FFC800', icon: '✕', track: 'exam', examWeight: 3, independent: false,
    lessons: [l1, l2, l3, l4, l5, l6]
  });
})();
