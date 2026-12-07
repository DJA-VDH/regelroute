(function () {
  'use strict';
  var M = DS.M, F = DS.F, C = DS.C, P = DS.P, Q = DS.Q;

  function mini(x, y, opt) {
    var o = { series: [{ x: x, y: y }], xlabel: 't', ylabel: (opt && opt.ylabel) || 'u', w: 230, h: 150 };
    if (opt) Object.keys(opt).forEach(function (k) { if (k !== 'ylabel') o[k] = opt[k]; });
    return P.line(o);
  }
  function gridT(tEnd, n) {
    var t = [];
    for (var i = 0; i <= n; i++) t.push(tEnd * i / n);
    return t;
  }
  function plotMc(R, prompt, plots, rightIndex, explain) {
    var order = R.shuffle(plots.map(function (_, i) { return i; }));
    return { type: 'mc', layout: 'grid', prompt: prompt, options: order.map(function (i) { return plots[i]; }), answer: order.indexOf(rightIndex), explain: explain };
  }
  function mcOf(R, prompt, right, wrong, explain) {
    var options = [right];
    wrong.forEach(function (w) { if (options.indexOf(w) < 0 && options.length < 4) options.push(w); });
    options = R.shuffle(options);
    return { type: 'mc', prompt: prompt, options: options, answer: options.indexOf(right), explain: explain };
  }

  /* kamer/oven als eerste-orde proces, gesimuleerd met Euler */
  function thermal(kind, o) {
    var dt = 0.02, tEnd = 20, t = [], y = [], T = 0, I = 0, on = true;
    for (var k = 0; k * dt <= tEnd + 1e-9; k++) {
      var e = o.sp - T, u;
      if (kind === 'onoff') {
        if (T > o.sp + o.h / 2) on = false;
        else if (T < o.sp - o.h / 2) on = true;
        u = on ? o.umax : 0;
      } else if (kind === 'p') u = o.kp * e;
      else if (kind === 'pi') { I += e * dt; u = o.kp * (e + I / o.ti); }
      else u = o.umax;
      if (k % 5 === 0) { t.push(Number((k * dt).toFixed(2))); y.push(T); }
      T += dt * (u - T) / o.tau;
    }
    return { t: t, y: y };
  }

  /* trapeziumvormige fout en de P-, I- en D-aandelen */
  function trapezoid(a, b, c, d, H) {
    var t = gridT(d + 3, 240);
    var e = t.map(function (x) {
      if (x < a) return 0;
      if (x < b) return H * (x - a) / (b - a);
      if (x < c) return H;
      if (x < d) return H * (d - x) / (d - c);
      return 0;
    });
    var dd = t.map(function (x) {
      if (x >= a && x < b) return H / (b - a);
      if (x >= c && x < d) return -H / (d - c);
      return 0;
    });
    var sum = 0, dt = t[1] - t[0];
    var integ = e.map(function (v) { sum += v * dt; return sum; });
    return { t: t, p: e, d: dd, i: integ, nd: dd.map(function (v) { return -v; }) };
  }

  /* ================= les 1 ================= */
  var l1 = {
    id: 'u10.l1', title: 'Aan/uit, meerstanden en hysterese', minutes: 12, exam: 2, size: 10,
    theory: [
      { title: 'Soorten regelaars', html: String.raw`<p>Een <b>analoge</b> regelaar werkt traploos en continu (opamps, R en C, of mechanisch). Een <b>digitale</b> regelaar bemonstert het signaal (sampling) met een ADC, rekent, en stuurt via een DAC of PWM.</p><p>Een <b>lineair</b> systeem beschrijf je met lineaire differentiaalvergelijkingen. Veel echte processen zijn niet-lineair (dubbele ventilatorspanning is geen dubbele luchtstroom). Toch zijn ze goed te regelen: rond een werkpunt <b>lineariseer</b> je ze.</p>` },
      { title: 'Aan/uit-regeling (on/off)', html: String.raw`<p>De actuator kent twee standen: vol aan of uit (koelkast, oven, ventilatorkachel). Simpel en goedkoop, maar de uitgang blijft <b>schommelen</b> rond de instelwaarde.</p><p><b>Hysterese</b>: aan- en uitschakelpunt verschillen. Bij verwarmen met bandbreedte $h$ rond $r$:</p><ul><li>aan als $T \lt r−\frac{h}{2}$</li><li>uit als $T \gt r+\frac{h}{2}$</li><li>ertussen: de stand blijft wat hij was</li></ul><p>Zo voorkom je dat het relais razendsnel gaat klapperen. Bredere band = minder schakelen, grotere schommeling.</p>` },
      { title: 'Meerstandenregeling', html: String.raw`<p>Meer dan twee standen: een oven met uit / half / vol vermogen, ventilatorstanden in een auto, een versnellingsbak. Fijner dan aan/uit, maar nog niet traploos.</p>` }
    ],
    questions: [
      { id: 'u10.l1.q1', type: 'mc', prompt: 'Waarvoor dient hysterese in een thermostaat?', options: ['Om te snel achter elkaar schakelen te voorkomen', 'Om de temperatuur exact constant te houden', 'Om het vermogen traploos te regelen', 'Om de sensor te ijken'], answer: 0, explain: 'Met gescheiden aan- en uitpunten gaat het relais niet klapperen.' },
      { id: 'u10.l1.q2', type: 'tf', statement: 'Bij een aan/uit-regeling met hysterese blijft de temperatuur uiteindelijk precies constant op de instelwaarde.', answer: false, explain: 'Hij blijft op en neer gaan tussen (ongeveer) de schakelgrenzen.' },
      { id: 'u10.l1.q3', type: 'multi', prompt: 'Welke zijn voorbeelden van een meerstandenregeling?', options: ['Ventilator met vier standen', 'Versnellingsbak', 'Traploze dimmer', 'Oven met uit, half en vol vermogen'], answer: [0, 1, 3], explain: 'Een traploze dimmer heeft juist oneindig veel standen.' },
      { id: 'u10.l1.q4', type: 'order', prompt: 'Zet de stappen van een digitale regelaar in volgorde.', items: ['Meetsignaal bemonsteren', 'Omzetten met de ADC', 'Stuurwaarde berekenen', 'Uitsturen via DAC of PWM'], explain: 'Sample → ADC → rekenen → uitgang, steeds opnieuw.' },
      { id: 'u10.l1.q5', type: 'tf', statement: 'Een niet-lineair proces is per definitie niet te regelen.', answer: false, explain: 'Je kunt het rond een werkpunt lineariseren en daarvoor een regelaar ontwerpen.' },
      { id: 'u10.l1.q6', type: 'mc', prompt: 'Je maakt de hysteresebreedte groter. Wat gebeurt er?', options: ['Minder vaak schakelen, grotere schommeling', 'Vaker schakelen, kleinere schommeling', 'Geen verschil', 'De regeling wordt proportioneel'], answer: 0, explain: 'De temperatuur moet verder lopen voordat er geschakeld wordt.' }
    ],
    generators: [
      { id: 'u10.g.hystpoint', title: 'Schakelpunten', weight: 2, gen: function (R) {
        var cool = R.bool(0.35), h = R.pick([1, 2, 3, 4, 6]), on = R.bool();
        var sp = cool ? R.int(3, 24) : R.pick([R.int(17, 23), R.int(16, 24) * 10]);
        var v = (on !== cool) ? sp - h / 2 : sp + h / 2;
        return { type: 'num', unit: '°C', tol: { abs: 0.05, rel: 0 }, prompt: String.raw`Een aan/uit-regeling die ${cool ? '<b>koelt</b>' : '<b>verwarmt</b>'} heeft instelwaarde ${sp} °C en een totale hysteresebreedte van ${h} °C (symmetrisch). Bij welke temperatuur schakelt hij <b>${on ? 'in' : 'uit'}</b>?`, answer: v, explain: String.raw`Bij ${cool ? 'koelen ga je aan als het te warm is' : 'verwarmen ga je aan als het te koud is'}. Grens: $${sp} ${v > sp ? '+' : '−'} \frac{${h}}{2}=${F.num(v)}$ °C.` };
      } },
      { id: 'u10.g.hyststate', title: 'Staat de verwarming aan?', weight: 2, variety: 8, gen: function (R) {
        var sp = R.int(18, 22), h = 2, lo = sp - 1, hi = sp + 1;
        var seq = [sp - 3], on = true, x = sp - 3, n = R.int(3, 5);
        for (var i = 0; i < n; i++) {
          x = R.pick([sp - 2, sp - 0.5, sp, sp + 0.5, sp + 2]);
          seq.push(x);
          if (x > hi) on = false; else if (x < lo) on = true;
        }
        return { type: 'mc', fixedOrder: true, prompt: String.raw`Verwarming met hysterese: aan onder ${lo} °C, uit boven ${hi} °C. De temperatuur doorloopt achtereenvolgens: ${seq.map(function (v) { return F.num(v); }).join(' → ')} °C. Wat is nu de stand?`, options: ['Aan', 'Uit'], answer: on ? 0 : 1, explain: 'Alleen een waarde buiten de band verandert de stand; binnen de band blijft de vorige stand. Eindstand: ' + (on ? 'aan' : 'uit') + '.' };
      } },
      { id: 'u10.g.period', title: 'Schakelperiode', weight: 2, gen: function (R) {
        var up = R.pick([0.5, 1, 2, 3]), down = R.pick([0.2, 0.25, 0.5, 1]), h = R.pick([1, 2, 3, 4]), duty = R.bool(0.4);
        var T = h / up + h / down;
        var v = duty ? (h / up) / T * 100 : T;
        return { type: 'num', unit: duty ? '%' : 'min', tol: { rel: 0.01 }, prompt: String.raw`Met de verwarming aan stijgt de temperatuur ${F.num(up)} °C/min, uit daalt ze ${F.num(down)} °C/min. De hysteresebreedte is ${h} °C. ${duty ? 'Welk percentage van de tijd staat de verwarming aan?' : 'Hoe lang duurt één volledige schakelcyclus?'}`, answer: v, explain: String.raw`Aan: $\frac{${h}}{${F.num(up)}}=${F.num(h / up)}$ min. Uit: $\frac{${h}}{${F.num(down)}}=${F.num(h / down)}$ min. ${duty ? 'Aandeel aan: ' + F.num(v) + ' %.' : 'Periode: ' + F.num(T) + ' min.'}` };
      } },
      { id: 'u10.g.ctrlplot', title: 'Herken de regeling', weight: 2, gen: function (R) {
        var o = { sp: R.pick([10, 15, 20]), tau: R.pick([3, 4, 5]), h: R.pick([1.5, 2, 3]), kp: R.pick([2, 3, 4]), ti: R.pick([1.2, 1.5, 2]) };
        o.umax = o.sp * 2;
        var kinds = ['onoff', 'p', 'pi'];
        var which = R.int(0, 2);
        var plots = kinds.map(function (k) { var s = thermal(k, o); return mini(s.t, s.y, { ylabel: 'T', ymin: 0, ymax: o.sp * 1.5, hlines: [{ y: o.sp, label: 'r' }] }); });
        var names = ['aan/uit-regeling met hysterese', 'P-regeling', 'PI-regeling'];
        return plotMc(R, 'Welke temperatuurrespons hoort bij een <b>' + names[which] + '</b>?', plots, which, 'Aan/uit blijft zagen rond de instelwaarde; P komt vloeiend uit <i>onder</i> de instelwaarde (blijvende fout); PI komt precies op de instelwaarde uit.');
      } }
    ]
  };

  /* ================= les 2 ================= */
  var l2 = {
    id: 'u10.l2', title: 'De P-regelaar', minutes: 14, exam: 3, size: 10,
    theory: [
      { title: 'Proportioneel', html: String.raw`<p>Het stuursignaal is evenredig met de fout $e=r−y$:</p>$$u=u_0+K_p\,e \qquad \frac{U(s)}{E(s)}=K_p$$<p>$u_0$ is de instelling bij fout nul. Een actuator kan niet onbeperkt: $u$ wordt begrensd (bijv. 0…100 %). Het foutgebied waarin de regelaar nog evenredig reageert heet het <b>proportionaliteitsgebied</b>:</p>$$\text{breedte}=\frac{u_{max}−u_{min}}{K_p}$$` },
      { title: 'Effect van Kp', html: String.raw`<p>Bijvoorbeeld bij een koersregeling van een schip: kleine $K_p$ geeft een traag, rustig gedrag; grote $K_p$ is sneller maar geeft doorschot en slingeren. Hoe het precies uitpakt hangt af van het proces.</p><p><b>P is snel, maar niet nauwkeurig.</b></p>` },
      { title: 'Blijvende fout', html: String.raw`<p>Heeft het proces statische versterking $K$ (zonder integrator), dan blijft bij een stap van grootte $r$ een <b>statische fout</b> over:</p>$$e_{ss}=\frac{r}{1+K\,K_p}$$<p>Dat moet wel: zonder fout is er geen stuursignaal om het proces op zijn plaats te houden. Grotere $K_p$ verkleint de fout, maar maakt de lus onrustiger.</p>` }
    ],
    questions: [
      { id: 'u10.l2.q1', type: 'mc', prompt: 'Wat is de overdrachtsfunctie van een P-regelaar?', options: ['$K_p$', '$\\frac{K_p}{s}$', '$K_ps$', '$\\frac{1}{1+K_ps}$'], answer: 0, explain: 'Alleen een versterking, zonder dynamica.' },
      { id: 'u10.l2.q2', type: 'tf', statement: 'Met een P-regelaar op een proces zonder integrator is de statische fout bij een stap precies nul als je $K_p=10$ kiest.', answer: false, explain: '$e_{ss}=r/(1+10K)$ is klein, maar niet nul.' },
      { id: 'u10.l2.q3', type: 'mc', prompt: 'Je verhoogt $K_p$ flink. Wat is een typisch gevolg?', options: ['Sneller, kleinere fout, meer doorschot', 'Trager en grotere fout', 'Fout wordt precies nul en geen doorschot', 'Geen enkel effect'], answer: 0, explain: 'Meer versterking = agressiever.' },
      { id: 'u10.l2.q4', type: 'tf', statement: 'Buiten het proportionaliteitsgebied staat de actuator in een uiterste stand.', answer: true, explain: 'Het stuursignaal is dan begrensd (verzadiging).' },
      { id: 'u10.l2.q5', type: 'tiles', prompt: 'Bouw de regelwet van een P-regelaar met basisinstelling.', answer: ['$u$', '$=$', '$u_0$', '$+$', '$K_p$', '$e$'], alt: [['$u$', '$=$', '$K_p$', '$e$', '$+$', '$u_0$']], distractors: ['$\\int e\\,dt$', '$\\dot{e}$'], explain: '$u=u_0+K_pe$.' }
    ],
    generators: [
      { id: 'u10.g.pu', title: 'Stuursignaal met begrenzing', weight: 2, gen: function (R) {
        var u0 = R.pick([20, 40, 50, 60]), kp = R.pick([2, 4, 5, 8, 10]), e = R.int(-15, 15);
        if (e === 0) e = 3;
        var raw = u0 + kp * e, u = Math.max(0, Math.min(100, raw));
        return { type: 'num', unit: '%', tol: { abs: 0.05, rel: 0 }, prompt: String.raw`P-regelaar: $u=${u0}+${kp}\cdot e$ (in %), met een actuatorbereik van 0 tot 100 %. Wat is $u$ bij $e=${F.num(e)}$?`, answer: u, explain: String.raw`$${u0}+${kp}\cdot(${F.num(e)})=${F.num(raw)}$` + (raw !== u ? String.raw`, maar de actuator begrenst op ${u} %.` : ' %.') };
      } },
      { id: 'u10.g.pfit', title: 'Bepaal Kp uit twee metingen', weight: 2, gen: function (R) {
        var u0 = R.pick([80, 100, 120, 150]), kp = R.pick([1.5, 2, 2.5, 3, 4]), e1 = R.int(2, 8), e2 = e1 + R.int(2, 6);
        return { type: 'num', tol: { rel: 0.01 }, prompt: String.raw`Een P-regelaar geeft $u=${F.num(u0 + kp * e1)}$ bij $e=${e1}$ en $u=${F.num(u0 + kp * e2)}$ bij $e=${e2}$. Bepaal $K_p$.`, answer: kp, explain: String.raw`$K_p=\frac{\Delta u}{\Delta e}=\frac{${F.num(kp * (e2 - e1))}}{${e2 - e1}}=${F.num(kp)}$ (en $u_0=${u0}$).` };
      } },
      { id: 'u10.g.band', title: 'Proportionaliteitsgebied', weight: 2, gen: function (R) {
        var umax = R.pick([2, 4, 8, 10, 12, 20]), kp = R.pick([0.1, 0.2, 0.4, 0.5, 0.8, 2]), inv = R.bool(0.4);
        var band = umax / kp;
        if (inv) return { type: 'num', unit: 'kW/°C', tol: { rel: 0.01 }, prompt: String.raw`Een verwarming regelt van 0 tot ${umax} kW met een P-regelaar. Het proportionaliteitsgebied is ${F.num(band)} °C breed. Hoe groot is $K_p$?`, answer: kp, explain: String.raw`$K_p=\frac{${umax}}{${F.num(band)}}=${F.num(kp)}$ kW/°C.` };
        return { type: 'num', unit: '°C', tol: { rel: 0.01 }, prompt: String.raw`Een verwarming regelt van 0 tot ${umax} kW met een P-regelaar, $K_p=${F.num(kp)}$ kW/°C. Hoe breed is het proportionaliteitsgebied?`, answer: band, explain: String.raw`$\frac{${umax}}{${F.num(kp)}}=${F.num(band)}$ °C.` };
      } },
      { id: 'u10.g.pess', title: 'Statische fout met P', weight: 3, gen: function (R) {
        var K = R.pick([0.5, 1, 2, 4, 5]), kp = R.pick([1, 2, 3, 4, 8, 10, 20]), r = R.pick([1, 5, 10, 50, 100]), wantY = R.bool(0.35);
        var e = r / (1 + K * kp), v = wantY ? r - e : e;
        return { type: 'num', tol: { rel: 0.01 }, figure: P.fig('loop', { c: 'K_p', g: '\\frac{' + F.num(K) + '}{1+\\tau s}', h: '', r: 'R', y: 'Y' }), prompt: String.raw`$K_p=${kp}$. De instelwaarde springt van 0 naar ${r}. Wat is ${wantY ? 'de eindwaarde van $y$' : 'de blijvende fout'}?`, answer: v, explain: String.raw`$e_{ss}=\frac{r}{1+KK_p}=\frac{${r}}{1+${F.num(K * kp)}}=${F.num(e)}$` + (wantY ? String.raw`, dus $y_{\infty}=${r}−${F.num(e)}=${F.num(v)}$.` : '.') };
      } },
      { id: 'u10.g.kpmin', title: 'Benodigde Kp', weight: 3, gen: function (R) {
        var K = R.pick([0.5, 1, 2, 4, 5]), p = R.pick([1, 2, 4, 5, 10, 20, 25]);
        var kp = (100 / p - 1) / K;
        return { type: 'num', tol: { rel: 0.01 }, prompt: String.raw`Een proces met statische versterking $K=${F.num(K)}$ krijgt een P-regelaar (eenheidsterugkoppeling). De blijvende fout mag hoogstens ${p} % van de stap zijn. Welke $K_p$ is minimaal nodig?`, answer: kp, explain: String.raw`$\frac{1}{1+KK_p}\le${F.num(p / 100)} \Rightarrow KK_p\ge${F.num(100 / p - 1)} \Rightarrow K_p\ge${F.num(kp)}$.` };
      } },
      { id: 'u10.g.dryer', title: 'Droogkamer met P-regelaar', weight: 2, gen: function (R) {
        var P0 = R.pick([3, 4, 5, 6]), K = R.pick([0.2, 0.25, 0.4, 0.5, 0.8]), sp = R.pick([50, 60, 65, 70, 80]), need = P0;
        for (var i = 0; i < 20 && need === P0; i++) need = P0 + R.int(-2, 4);
        var T = sp - (need - P0) / K;
        return { type: 'num', unit: '°C', tol: { abs: 0.1, rel: 0 }, prompt: String.raw`Een droogkamer: $P=${P0}+${F.num(K)}\cdot(${sp}−T)$ kW. Door het weer is nu ${F.num(need)} kW nodig om de temperatuur vast te houden. Op welke temperatuur stelt de kamer zich in?`, answer: T, explain: String.raw`$${need}=${P0}+${F.num(K)}(${sp}−T) \Rightarrow ${sp}−T=${F.num((need - P0) / K)} \Rightarrow T=${F.num(T)}$ °C. Dit is de blijvende fout van een P-regelaar.` };
      } },
      { id: 'u10.g.kpplot', title: 'Welke Kp hoort erbij?', weight: 2, gen: function (R) {
        var a = R.pick([1.4, 1.6, 2]), kps = [R.pick([0.7, 1, 1.3]), R.pick([4, 5]), R.pick([14, 18, 22])], which = R.int(0, 2);
        var plots = kps.map(function (k) { return P.step(C.tf([k], [1, a, 1 + k]), { tEnd: 8, ymin: 0, ymax: 1.7, w: 230, h: 150, hlines: [{ y: 1, label: 'r' }] }); });
        var words = ['de kleinste', 'de middelste', 'de grootste'];
        return plotMc(R, 'Drie stapresponsies van dezelfde lus met verschillende $K_p$. Welke hoort bij <b>' + words[which] + '</b> $K_p$?', plots, which, 'Grotere $K_p$: eindwaarde dichter bij 1 (kleinere fout), maar sneller slingeren en meer doorschot.');
      } }
    ]
  };

  /* ================= les 3 ================= */
  var l3 = {
    id: 'u10.l3', title: 'I-actie en de PI-regelaar', minutes: 15, exam: 3, size: 10,
    theory: [
      { title: 'Integreren van de fout', html: String.raw`<p>Een <b>I-regelaar</b> telt de fout in de tijd op:</p>$$u(t)=\frac{K}{T_i}\int_0^t e(\tau)\,d\tau \qquad \frac{U}{E}=\frac{K}{T_is}$$<p>Zolang $e\ne0$ blijft $u$ veranderen. Rust is er pas als de fout <b>nul</b> is, en dan houdt $u$ zijn opgebouwde waarde vast. <b>I is niet snel, maar wel nauwkeurig.</b></p>` },
      { title: 'PI: het beste van twee', html: String.raw`$$u(t)=K\left(e(t)+\frac{1}{T_i}\int_0^t e\,d\tau\right) \qquad \frac{U}{E}=K\left(1+\frac{1}{T_is}\right)=K\frac{T_is+1}{T_is}$$<p>Bij een constante fout $e$ vanaf $t=0$:</p>$$u(t)=Ke\left(1+\frac{t}{T_i}\right)$$<p>Er is direct een P-sprong $Ke$, daarna loopt $u$ lineair op. De <b>integratietijd</b> $T_i$ is de tijd waarin het I-deel even groot wordt als het P-deel. Kleine $T_i$ = sterke I-actie.</p>` },
      { title: 'Voorbeeld: kamertemperatuur', html: String.raw`<p>Het wordt buiten kouder, de kamer zakt weg. De I-actie voert het verwarmingsvermogen geleidelijk op tot de kamer weer exact op de instelwaarde zit, en houdt dan dat hogere vermogen aan. Te sterke I-actie geeft doorschot of slingeren.</p>` }
    ],
    questions: [
      { id: 'u10.l3.q1', type: 'tf', statement: 'Een I-regelaar geeft uitgang nul zodra de fout nul is.', answer: false, explain: 'De integraal onthoudt het verleden: de uitgang blijft op de bereikte waarde staan.' },
      { id: 'u10.l3.q2', type: 'mc', prompt: 'Wat is de belangrijkste reden om I-actie toe te voegen?', options: ['De blijvende fout wegwerken', 'Sneller reageren op plotselinge veranderingen', 'Meetruis onderdrukken', 'De proportionaliteitsband verkleinen'], answer: 0, explain: 'Integreren stopt pas bij $e=0$.' },
      { id: 'u10.l3.q3', type: 'mc', prompt: 'Wat is $U/E$ van een PI-regelaar?', options: ['$K(1+\\frac{1}{T_is})$', '$K(1+T_is)$', '$\\frac{K}{1+T_is}$', '$K+T_is$'], answer: 0, explain: 'Integreren is delen door $s$.' },
      { id: 'u10.l3.q4', type: 'fill', text: 'Maak je de integratietijd {0}, dan wordt de I-actie sterker. Te veel I-actie geeft meer {1}.', blanks: [{ options: ['kleiner', 'groter'], answer: 0 }, { options: ['doorschot en slingeren', 'blijvende fout'], answer: 0 }], explain: 'Het I-deel is evenredig met $1/T_i$.' },
      { id: 'u10.l3.q5', type: 'tf', statement: 'Na precies $T_i$ seconden constante fout is de uitgang van een PI-regelaar twee keer zo groot als de P-sprong aan het begin.', answer: true, explain: '$Ke(1+T_i/T_i)=2Ke$.' }
    ],
    generators: [
      { id: 'u10.g.piu', title: 'PI-uitgang bij constante fout', weight: 3, gen: function (R) {
        var K = R.pick([0.5, 1, 2, 3, 4, 5]), Ti = R.pick([2, 4, 5, 8, 10, 20]), e = R.int(1, 8), t = R.int(1, 30);
        var u = K * e * (1 + t / Ti);
        return { type: 'num', tol: { rel: 0.01 }, prompt: String.raw`PI-regelaar met $K=${F.num(K)}$ en $T_i=${Ti}$ s. Vanaf $t=0$ is de fout constant $e=${e}$. Bereken $u$ op $t=${t}$ s.`, answer: u, explain: String.raw`$u=Ke(1+\frac{t}{T_i})=${F.num(K)}\cdot${e}\cdot(1+\frac{${t}}{${Ti}})=${F.num(u)}$.` };
      } },
      { id: 'u10.g.iarea', title: 'Integreren van een foutblok', weight: 2, gen: function (R) {
        var K = R.pick([1, 2, 4]), Ti = R.pick([2, 4, 5, 10]), e1 = R.int(2, 6), t1 = R.int(2, 8), e2 = R.int(1, 5) * R.sign(), t2 = R.int(2, 8);
        var area = e1 * t1 + e2 * t2, u = K / Ti * area;
        return { type: 'num', tol: { rel: 0.01, abs: 0.005 }, prompt: String.raw`Een zuivere I-regelaar: $u=\frac{${K}}{${Ti}}\int e\,dt$, startwaarde 0. Eerst is $e=${e1}$ gedurende ${t1} s, daarna $e=${F.num(e2)}$ gedurende ${t2} s, daarna $e=0$. Welke waarde houdt $u$ vast?`, answer: u, explain: String.raw`Oppervlak onder $e$: $${e1}\cdot${t1}+(${F.num(e2)})\cdot${t2}=${F.num(area)}$. Dus $u=\frac{${K}}{${Ti}}\cdot${F.num(area)}=${F.num(u)}$.` };
      } },
      { id: 'u10.g.findti', title: 'Ti aflezen uit de respons', weight: 3, gen: function (R) {
        var K = R.pick([1, 2, 3, 4]), e = R.pick([1, 2, 5]), Ti = R.pick([2, 4, 5, 8, 10]), t1 = R.pick([5, 10, 12, 20]);
        var a = K * e, b = a * (1 + t1 / Ti);
        var t = gridT(t1 * 1.2, 60);
        var askK = R.bool(0.3);
        return { type: 'num', tol: { rel: 0.02 }, unit: askK ? '' : 's', figure: P.line({ series: [{ x: t, y: t.map(function (x) { return a * (1 + x / Ti); }) }], xlabel: 't (s)', ylabel: 'u', ymin: 0, markers: [{ x: 0, y: a, label: F.num(a) }, { x: t1, y: b, label: F.num(b) }] }), prompt: String.raw`Stapvormige fout $e=${e}$ op een PI-regelaar. De uitgang springt naar ${F.num(a)} en is na ${t1} s gestegen tot ${F.num(b)}. Bepaal ${askK ? '$K$' : '$T_i$'}.`, answer: askK ? K : Ti, explain: String.raw`Sprong: $Ke=${F.num(a)} \Rightarrow K=${K}$. Helling: $\frac{Ke}{T_i}=\frac{${F.num(b - a)}}{${t1}} \Rightarrow T_i=${Ti}$ s.` };
      } },
      { id: 'u10.g.pitfform', title: 'PI als één breuk', weight: 2, gen: function (R) {
        var K = R.int(2, 9), Ti = R.int(2, 9);
        return mcOf(R, String.raw`Schrijf de PI-regelaar met $K=${K}$ en $T_i=${Ti}$ als één breuk.`, '$' + M.tfStr([K * Ti, K], [Ti, 0]) + '$', ['$' + M.tfStr([Ti, K], [Ti, 0]) + '$', '$' + M.tfStr([K * Ti, K], [1, 0]) + '$', '$' + M.tfStr([K], [Ti, 1]) + '$', '$' + M.tfStr([K * Ti, 1], [Ti, 0]) + '$'], String.raw`$${K}\left(1+\frac{1}{${Ti}s}\right)=\frac{${K}\cdot(${Ti}s+1)}{${Ti}s}$. Er zit een pool in 0 en een nulpunt in $s=−1/${Ti}$.`);
      } },
      { id: 'u10.g.actionplot', title: 'Herken de regelaar aan de stap', weight: 3, gen: function (R) {
        var K = R.pick([1, 1.5, 2]), Ti = R.pick([2, 3, 4]), Td = R.pick([1, 1.5, 2]), which = R.int(0, 3);
        var t = gridT(8, 160), N = 0.25;
        var f = [
          function () { return K; },
          function (x) { return K * x / Ti; },
          function (x) { return K * (1 + x / Ti); },
          function (x) { return K * (1 + Td / N * Math.exp(-x / N) * 0.35); }
        ];
        var plots = f.map(function (g) {
          var x = [0, 1].concat(t.map(function (v) { return v + 1; }));
          var y = [0, 0].concat(t.map(g));
          return mini(x, y, { ymin: 0, ymax: K * 5.5 });
        });
        var names = ['P-regelaar', 'I-regelaar', 'PI-regelaar', 'PD-regelaar'];
        return plotMc(R, 'De fout springt op een zeker moment van 0 naar een constante waarde. Welke uitgang $u(t)$ hoort bij een <b>' + names[which] + '</b>?', plots, which, 'P: sprong en constant. I: loopt vanaf 0 op. PI: sprong en daarna oplopend. PD: piek (door de D-actie) en daarna terug naar het P-niveau.');
      } }
    ]
  };

  /* ================= les 4 ================= */
  var l4 = {
    id: 'u10.l4', title: 'D-actie en de PD-regelaar', minutes: 13, exam: 2, size: 10,
    theory: [
      { title: 'Reageren op verandering', html: String.raw`<p>De <b>D-actie</b> kijkt naar de helling van de fout:</p>$$u_D=K\,T_d\,\frac{de}{dt}$$<p>Ze reageert alleen op <b>verandering</b>, dan wel heel snel (bij een stap in theorie oneindig groot). Bij een constante fout is $u_D=0$. Daarom gebruik je <b>nooit alleen een D-regelaar</b>: die bereikt geen eindwaarde.</p>` },
      { title: 'PD kijkt vooruit', html: String.raw`$$u=K\left(e+T_d\frac{de}{dt}\right) \qquad \frac{U}{E}=K(1+T_ds)$$<p>$e+T_d\,\dot{e}$ is de fout die je via de raaklijn $T_d$ seconden vooruit verwacht. PD <b>anticipeert</b>. Bij een hellingvormige fout geeft PD een waarde $T_d$ seconden eerder dan P.</p>` },
      { title: 'Dempende werking', html: String.raw`<p>Nadert de uitgang snel de instelwaarde, dan neemt $e$ af: $\dot{e}\lt0$. De D-actie remt dan vast af, wat <b>doorschot</b> vermindert en de stabiliteit kan verbeteren. Wel vraagt D een krachtige actuator en versterkt het meetruis.</p>` }
    ],
    questions: [
      { id: 'u10.l4.q1', type: 'tf', statement: 'Een D-regelaar alleen is voldoende om een blijvende fout weg te regelen.', answer: false, explain: 'Bij een constante fout is de helling nul, dus doet de D-actie niets.' },
      { id: 'u10.l4.q2', type: 'mc', prompt: 'De fout neemt af (je nadert het doel). Wat doet de D-actie?', options: ['Ze werkt tegen en remt, waardoor het doorschot kleiner wordt', 'Ze versterkt de sturing in dezelfde richting', 'Ze is altijd nul', 'Ze integreert de fout'], answer: 0, explain: '$\\dot{e}\\lt0$ geeft een negatieve bijdrage.' },
      { id: 'u10.l4.q3', type: 'mc', prompt: 'Wat is $U/E$ van een ideale PD-regelaar?', options: ['$K(1+T_ds)$', '$K(1+\\frac{1}{T_ds})$', '$\\frac{K}{T_ds}$', '$KT_d$'], answer: 0, explain: 'Differentiëren is vermenigvuldigen met $s$.' },
      { id: 'u10.l4.q4', type: 'tf', statement: 'De D-actie maakt een regeling gevoeliger voor hoogfrequente meetruis.', answer: true, explain: 'De versterking van $s$ groeit evenredig met de frequentie.' },
      { id: 'u10.l4.q5', type: 'match', prompt: 'Koppel de actie aan waar ze op reageert.', pairs: [['P', 'de fout van nu'], ['I', 'de opgetelde fout uit het verleden'], ['D', 'de verandersnelheid van de fout']], explain: 'Nu, verleden en (verwachte) toekomst.' }
    ],
    generators: [
      { id: 'u10.g.pdramp', title: 'PD bij een oplopende fout', weight: 3, gen: function (R) {
        var K = R.pick([1, 2, 3, 4, 5]), Td = R.pick([0.5, 1, 2, 3, 4]), a = R.pick([0.2, 0.5, 1, 2]), t = R.int(1, 10);
        var u = K * (a * t + Td * a);
        return { type: 'num', tol: { rel: 0.01 }, prompt: String.raw`PD-regelaar met $K=${K}$, $T_d=${F.num(Td)}$ s. De fout loopt lineair op: $e(t)=${F.num(a)}\,t$. Bereken $u$ op $t=${t}$ s.`, answer: u, explain: String.raw`$u=K(e+T_d\dot{e})=${K}(${F.num(a * t)}+${F.num(Td)}\cdot${F.num(a)})=${F.num(u)}$.` };
      } },
      { id: 'u10.g.pdform', title: 'P- en D-bijdrage optellen', weight: 2, gen: function (R) {
        var u0 = R.pick([100, 120, 140]), K = R.pick([2, 2.5, 3, 4]), Kd = R.pick([1.5, 2, 3, 5]), e = R.int(-5, 8), de = R.int(-6, 6);
        if (de === 0) de = 4;
        var u = u0 + K * e + Kd * de;
        return { type: 'num', tol: { abs: 0.05, rel: 0 }, prompt: String.raw`Voor een regelaar geldt $u=${u0}+${F.num(K)}e+${F.num(Kd)}\dot{e}$. Nu is $e=${F.num(e)}$ en de fout verandert met ${F.num(de)} per seconde. Bereken $u$.`, answer: u, explain: String.raw`$${u0}+${F.num(K)}\cdot(${F.num(e)})+${F.num(Kd)}\cdot(${F.num(de)})=${F.num(u)}$.` };
      } },
      { id: 'u10.g.dpart', title: 'D-aandeel uit een helling', weight: 2, gen: function (R) {
        var K = R.pick([2, 4, 5, 10]), Td = R.pick([0.2, 0.5, 1, 2]), e1 = R.int(0, 6), e2 = e1, dt = R.pick([2, 4, 5, 8]);
        for (var i = 0; i < 20 && e2 === e1; i++) e2 = R.int(0, 12);
        var u = K * Td * (e2 - e1) / dt;
        return { type: 'num', tol: { rel: 0.01 }, prompt: String.raw`De fout verandert gelijkmatig van ${e1} naar ${e2} in ${dt} s. Hoe groot is tijdens die periode het D-aandeel bij $K=${K}$ en $T_d=${F.num(Td)}$ s?`, answer: u, explain: String.raw`$u_D=KT_d\frac{\Delta e}{\Delta t}=${K}\cdot${F.num(Td)}\cdot\frac{${F.num(e2 - e1)}}{${dt}}=${F.num(u)}$.` };
      } },
      { id: 'u10.g.lead', title: 'Hoeveel eerder?', weight: 1, gen: function (R) {
        var K = R.pick([2, 4, 5]), a = R.pick([0.5, 1, 2]), Td = R.pick([0.5, 1, 1.5, 2]), t = R.int(3, 10);
        var U = K * a * t, v = t - Td;
        return { type: 'num', unit: 's', tol: { abs: 0.02, rel: 0 }, prompt: String.raw`Fout $e(t)=${F.num(a)}t$. Een P-regelaar met $K=${K}$ bereikt $u=${F.num(U)}$ op $t=${t}$ s. Op welk tijdstip bereikt een PD-regelaar met dezelfde $K$ en $T_d=${F.num(Td)}$ s die waarde?`, answer: v, explain: String.raw`PD: $K a(t+T_d)=${F.num(U)} \Rightarrow t=${t}−${F.num(Td)}=${F.num(v)}$ s. De PD-regelaar loopt $T_d$ voor.` };
      } },
      { id: 'u10.g.pidplot', title: 'Welk aandeel is dit?', weight: 3, gen: function (R) {
        var a = R.int(1, 2), b = a + R.int(2, 3), c = b + R.int(2, 5), d = c + R.int(2, 3), H = R.pick([1, 2]);
        var s = trapezoid(a, b, c, d, H), which = R.int(0, 2);
        var keys = ['p', 'i', 'd'];
        var plots = ['p', 'i', 'd', 'nd'].map(function (k) { return mini(s.t, s[k]); });
        var names = ['P-aandeel', 'I-aandeel', 'D-aandeel'];
        return plotMc(R, '<p>De fout verloopt zo:</p>' + P.line({ series: [{ x: s.t, y: s[keys[0]] }], xlabel: 't', ylabel: 'e', h: 130 }) + 'Welke grafiek toont het <b>' + names[which] + '</b>?', plots, which, 'P heeft dezelfde vorm als $e$. I is het oppervlak onder $e$ (blijft op de eindwaarde staan). D is de helling: positief bij stijgen, nul bij constant, negatief bij dalen.');
      } }
    ]
  };

  /* ================= les 5 ================= */
  var l5 = {
    id: 'u10.l5', title: 'De PID-regelaar in twee vormen', minutes: 14, exam: 3, size: 10,
    theory: [
      { title: 'Differentiaalvergelijking', html: String.raw`$$u(t)=K_p\left(e(t)+\frac{1}{T_i}\int_0^t e\,d\tau+T_d\frac{de}{dt}\right) \qquad e=r−y$$<p>In het s-domein:</p>$$\frac{U(s)}{E(s)}=K_p\left(1+\frac{1}{T_is}+T_ds\right)$$` },
      { title: 'Parallelle vorm', html: String.raw`$$\frac{U}{E}=K_p+\frac{K_i}{s}+K_ds=\frac{K_ds^2+K_ps+K_i}{s}$$<p>Omrekenen:</p>$$K_i=\frac{K_p}{T_i} \qquad K_d=K_pT_d$$$$T_i=\frac{K_p}{K_i} \qquad T_d=\frac{K_d}{K_p}$$<p>De PID voegt dus één pool in $s=0$ (de integrator) en twee nulpunten toe.</p>` },
      { title: 'Wie doet wat?', html: String.raw`<table><tr><th>Actie</th><th>Sterk punt</th><th>Risico</th></tr><tr><td>P</td><td>snel</td><td>blijvende fout, doorschot</td></tr><tr><td>I</td><td>fout naar nul</td><td>trager, slingeren</td></tr><tr><td>D</td><td>demping, anticiperen</td><td>ruis, grote pieken</td></tr></table>` }
    ],
    questions: [
      { id: 'u10.l5.q1', type: 'tiles', prompt: 'Bouw de PID in parallelle vorm.', answer: ['$K_p$', '$+$', '$\\frac{K_i}{s}$', '$+$', '$K_ds$'], distractors: ['$\\frac{K_d}{s}$', '$K_is$'], alt: [['$K_p$', '$+$', '$K_ds$', '$+$', '$\\frac{K_i}{s}$']], explain: 'Integreren: delen door $s$. Differentiëren: maal $s$.' },
      { id: 'u10.l5.q2', type: 'match', prompt: 'Koppel de omrekening.', pairs: [['$K_i$', '$K_p/T_i$'], ['$K_d$', '$K_pT_d$'], ['$T_i$', '$K_p/K_i$'], ['$T_d$', '$K_d/K_p$']], explain: 'Haal $K_p$ buiten haakjes en vergelijk de termen.' },
      { id: 'u10.l5.q3', type: 'mc', prompt: 'Hoeveel integratoren voegt een PID-regelaar aan de lus toe?', options: ['1', '0', '2', '3'], answer: 0, explain: 'De term $K_i/s$ geeft één pool in 0.' },
      { id: 'u10.l5.q4', type: 'tf', statement: 'Zet je $K_i=0$ en $K_d=0$, dan blijft een P-regelaar over.', answer: true, explain: 'Dan is $U/E=K_p$.' },
      { id: 'u10.l5.q5', type: 'tf', statement: 'In de vorm met $T_i$ zet je de I-actie uit door $T_i=0$ te kiezen.', answer: false, explain: 'Juist een zeer grote $T_i$ zet de I-actie uit; $T_i\\to0$ maakt haar extreem sterk.' }
    ],
    generators: [
      { id: 'u10.g.tokikd', title: 'Van Ti/Td naar Ki/Kd', weight: 3, gen: function (R) {
        var Kp = R.pick([2, 3, 4, 5, 6, 8, 10, 12]), Ti = R.pick([0.5, 1.25, 2, 2.5, 4, 5, 8]), Td = R.pick([0.1, 0.25, 0.4, 0.5, 0.8]), ki = R.bool();
        var v = ki ? Kp / Ti : Kp * Td;
        return { type: 'num', tol: { rel: 0.01 }, prompt: String.raw`PID met $K_p=${Kp}$, $T_i=${F.num(Ti)}$ s, $T_d=${F.num(Td)}$ s. Bereken $${ki ? 'K_i' : 'K_d'}$.`, answer: v, explain: ki ? String.raw`$K_i=\frac{K_p}{T_i}=\frac{${Kp}}{${F.num(Ti)}}=${F.num(v)}$.` : String.raw`$K_d=K_pT_d=${Kp}\cdot${F.num(Td)}=${F.num(v)}$.` };
      } },
      { id: 'u10.g.totitd', title: 'Van Ki/Kd naar Ti/Td', weight: 3, gen: function (R) {
        var Kp = R.pick([2, 4, 5, 6, 10, 20]), Ki = R.pick([0.5, 1, 2, 4, 5, 8]), Kd = R.pick([0.5, 1, 2, 3, 5]), ti = R.bool();
        var v = ti ? Kp / Ki : Kd / Kp;
        return { type: 'num', unit: 's', tol: { rel: 0.01 }, prompt: String.raw`Een regelaar is $G_c(s)=${Kp}+\frac{${F.num(Ki)}}{s}+${F.num(Kd)}s$. Bereken $${ti ? 'T_i' : 'T_d'}$.`, answer: v, explain: ti ? String.raw`$T_i=\frac{K_p}{K_i}=\frac{${Kp}}{${F.num(Ki)}}=${F.num(v)}$ s.` : String.raw`$T_d=\frac{K_d}{K_p}=\frac{${F.num(Kd)}}{${Kp}}=${F.num(v)}$ s.` };
      } },
      { id: 'u10.g.pidramp', title: 'Alle drie de aandelen', weight: 3, gen: function (R) {
        var Kp = R.pick([2, 4, 5]), Ti = R.pick([2, 4, 5, 10]), Td = R.pick([0.5, 1, 2]), a = R.pick([0.5, 1, 2]), t = R.int(2, 8);
        var up = Kp * a * t, ui = Kp / Ti * a * t * t / 2, ud = Kp * Td * a, u = up + ui + ud;
        return { type: 'num', tol: { rel: 0.01 }, prompt: String.raw`PID met $K_p=${Kp}$, $T_i=${Ti}$ s, $T_d=${F.num(Td)}$ s. Fout: $e(t)=${F.num(a)}t$ vanaf $t=0$. Bereken $u(${t})$.`, answer: u, explain: String.raw`P: $${F.num(up)}$. I: $\frac{${Kp}}{${Ti}}\cdot\frac{${F.num(a)}\cdot${t}^2}{2}=${F.num(ui)}$. D: $${Kp}\cdot${F.num(Td)}\cdot${F.num(a)}=${F.num(ud)}$. Som: $${F.num(u)}$.` };
      } },
      { id: 'u10.g.pidtf', title: 'PID als één breuk', weight: 2, gen: function (R) {
        var Kp = R.int(2, 12), Ki = R.int(1, 9), Kd = R.int(1, 6);
        if (Ki === Kd) Ki = Kd + 2;
        return mcOf(R, String.raw`$K_p=${Kp}$, $K_i=${Ki}$, $K_d=${Kd}$. Wat is $U(s)/E(s)$?`, '$' + M.tfStr([Kd, Kp, Ki], [1, 0]) + '$', ['$' + M.tfStr([Ki, Kp, Kd], [1, 0]) + '$', '$' + M.tfStr([Kp, Ki, Kd], [1, 0]) + '$', '$' + M.tfStr([Kd, Kp, Ki], [1, 0, 0]) + '$', '$' + M.tfStr([Kd, Kp + 1, Ki], [1, 0]) + '$'], String.raw`$${Kp}+\frac{${Ki}}{s}+${Kd}s=${M.tfStr([Kd, Kp, Ki], [1, 0])}$.`);
      } },
      { id: 'u10.g.pidzero', title: 'Nulpunten van de PID', weight: 1, gen: function (R) {
        var z1 = R.int(1, 5), z2 = z1 + R.int(1, 6), Kd = R.pick([0.5, 1, 2, 3]);
        var Kp = Kd * (z1 + z2), Ki = Kd * z1 * z2, big = R.bool();
        return { type: 'num', tol: { abs: 0.02, rel: 0 }, prompt: String.raw`$G_c(s)=${F.num(Kp)}+\frac{${F.num(Ki)}}{s}+${F.num(Kd)}s$ heeft twee reële nulpunten. Geef het nulpunt dat het ${big ? 'verst van' : 'dichtst bij'} de oorsprong ligt.`, answer: big ? -z2 : -z1, explain: String.raw`Teller: $${M.polyStr([Kd, Kp, Ki])}=${F.num(Kd)}(s+${z1})(s+${z2})$, dus nulpunten $−${z1}$ en $−${z2}$.` };
      } }
    ]
  };

  /* ================= les 6 ================= */
  var l6 = {
    id: 'u10.l6', title: 'Voorwaartse koppeling en niveauregeling', minutes: 14, exam: 2, size: 10,
    theory: [
      { title: 'Voorwaartse koppeling (feedforward)', html: String.raw`<p>Kun je een storing <b>meten</b> (bijv. de buitentemperatuur), dan kun je alvast bijsturen voordat de geregelde grootheid afwijkt. Dat heet voorwaartse koppeling.</p><p>Ze vervangt terugkoppeling niet: ze werkt alleen voor storingen die je meet en waarvan je het effect kent. Samen werken ze het best.</p>` },
      { title: 'Niveauregeling: de opzet', html: P.fig('tank', { qin: 'u + v', qout: 'w', h: 'h' }) + String.raw`<p>$u$ = regelbare instroom, $v$ = verstorende instroom, $w$ = constante uitstroom (pomp). Met tankoppervlak $A$:</p>$$A\,\frac{dh}{dt}=u+v−w$$<p>In evenwicht geldt $u+v=w$.</p>` },
      { title: 'P of PI?', html: String.raw`<p><b>P</b>: $u=w+K_p(h_{sp}−h)$. Bij een storing $v$ moet $u$ met $v$ afnemen, en dat kan alleen met een fout:</p>$$h−h_{sp}=\frac{v}{K_p}$$<p><b>PI</b>: de integrator blijft doorlopen tot de fout nul is; het I-aandeel wordt dan precies $−v$ en neemt de storing over.</p>` }
    ],
    questions: [
      { id: 'u10.l6.q1', type: 'mc', prompt: 'Wat is nodig voor voorwaartse koppeling?', options: ['Een meting van de storing', 'Een extra integrator in het proces', 'Geen enkele sensor', 'Een aan/uit-actuator'], answer: 0, explain: 'Je stuurt op de gemeten storing, vóór ze effect heeft.' },
      { id: 'u10.l6.q2', type: 'tf', statement: 'Met alleen voorwaartse koppeling worden ook niet-gemeten storingen gecorrigeerd.', answer: false, explain: 'Daarvoor heb je terugkoppeling nodig.' },
      { id: 'u10.l6.q3', type: 'mc', prompt: 'Niveauregeling met een stapvormige storing in de instroom. Welke regelaar brengt het niveau exact terug?', options: ['PI', 'P', 'PD', 'Aan/uit met brede hysterese'], answer: 0, explain: 'Alleen de I-actie kan de storing compenseren met fout nul.' },
      { id: 'u10.l6.q4', type: 'tf', statement: 'Bij PI-niveauregeling is na een storing $v$ de regelbare instroom uiteindelijk $w−v$.', answer: true, explain: 'Evenwicht eist $u+v=w$.' },
      { id: 'u10.l6.q5', type: 'order', prompt: 'Wat gebeurt er bij P-niveauregeling na een extra instroom?', items: ['Er komt meer water binnen dan eruit gaat', 'Het niveau stijgt boven de instelwaarde', 'De fout wordt negatief en de regelklep knijpt dicht', 'Nieuw evenwicht op een iets te hoog niveau'], explain: 'De afwijking is nodig om de klep verder dicht te houden.' }
    ],
    generators: [
      { id: 'u10.g.levelp', title: 'Niveau met P-regelaar', weight: 3, gen: function (R) {
        var w = R.pick([10, 15, 20, 30]), v = R.int(1, 6), Kp = R.pick([0.2, 0.25, 0.5, 1, 2]), sp = R.pick([40, 50, 80, 100]), askU = R.bool(0.3);
        var ans = askU ? w - v : sp + v / Kp;
        return { type: 'num', unit: askU ? 'l/min' : 'cm', tol: { rel: 0.002, abs: 0.01 }, prompt: String.raw`Tank: $u=${w}+${F.num(Kp)}\cdot(${sp}−h)$ in l/min ($h$ in cm), uitstroom ${w} l/min. Er komt een storing van +${v} l/min bij. ${askU ? 'Wat is de regelbare instroom $u$ in het nieuwe evenwicht?' : 'Op welk niveau komt de tank in het nieuwe evenwicht?'}`, answer: ans, explain: String.raw`Evenwicht: $u=${w}−${v}=${w - v}$ l/min. Dan $${F.num(Kp)}(${sp}−h)=−${v}$, dus $h=${F.num(sp + v / Kp)}$ cm.` };
      } },
      { id: 'u10.g.levelkp', title: 'Benodigde Kp voor het niveau', weight: 2, gen: function (R) {
        var v = R.int(2, 8), dh = R.pick([0.5, 1, 2, 4, 5]);
        return { type: 'num', unit: '(l/min)/cm', tol: { rel: 0.01 }, prompt: String.raw`Bij een P-niveauregeling mag een storing van ${v} l/min het niveau hoogstens ${F.num(dh)} cm blijvend verschuiven. Welke $K_p$ is minimaal nodig?`, answer: v / dh, explain: String.raw`$\Delta h=\frac{v}{K_p} \Rightarrow K_p=\frac{${v}}{${F.num(dh)}}=${F.num(v / dh)}$.` };
      } },
      { id: 'u10.g.levelpi', title: 'Wat doet het I-aandeel?', weight: 2, gen: function (R) {
        var w = R.pick([10, 20, 30]), v = R.int(1, 8) * R.sign(), what = R.pick(['i', 'u', 'e']);
        var ans = what === 'i' ? -v : what === 'u' ? w - v : 0;
        var txt = { i: 'de eindwaarde van het I-aandeel', u: 'de eindwaarde van $u$', e: 'de blijvende niveaufout' }[what];
        return { type: 'num', tol: { abs: 0.01, rel: 0 }, prompt: String.raw`PI-niveauregeling: $u=${w}+K_pe+\frac{K_p}{T_i}\int e\,dt$ (l/min), uitstroom ${w} l/min. Er treedt een storing $v=${F.num(v)}$ l/min op. Wat is ${txt}?`, answer: ans, explain: String.raw`Rust betekent $e=0$ en $u+v=${w}$. Het I-aandeel wordt $−v=${F.num(-v)}$, dus $u=${F.num(w - v)}$ l/min.` };
      } },
      { id: 'u10.g.leveltau', title: 'Tijdconstante van de niveaulus', weight: 2, gen: function (R) {
        var A = R.pick([0.5, 1, 2, 3, 4, 6]), Kp = R.pick([0.1, 0.2, 0.5, 1, 2]);
        return { type: 'num', unit: 'min', tol: { rel: 0.01 }, prompt: String.raw`$${F.num(A)}\,\dot{h}=u+v−w$ (m³ per minuut, $h$ in m) met P-regeling $u=w−${F.num(Kp)}\,h$ (rond het werkpunt). Wat is de tijdconstante van de gesloten lus?`, answer: A / Kp, explain: String.raw`$${F.num(A)}\dot{h}+${F.num(Kp)}h=v$, dus $\tau=\frac{${F.num(A)}}{${F.num(Kp)}}=${F.num(A / Kp)}$ min.` };
      } },
      { id: 'u10.g.ff', title: 'Voorwaarts compenseren', weight: 2, gen: function (R) {
        var k = R.pick([0.2, 0.25, 0.4, 0.5]), Ti = R.pick([19, 20, 21]), T1 = R.int(2, 10), T2 = T1 - R.int(3, 12);
        var dP = k * (T1 - T2);
        return { type: 'num', unit: 'kW', tol: { rel: 0.01 }, prompt: String.raw`Een kamer verliest $${F.num(k)}\cdot(T_{binnen}−T_{buiten})$ kW. Binnen is ${Ti} °C. Buiten zakt de temperatuur van ${F.num(T1)} naar ${F.num(T2)} °C. Hoeveel extra vermogen moet de voorwaartse koppeling direct bijschakelen?`, answer: dP, explain: String.raw`$\Delta P=${F.num(k)}\cdot(${F.num(T1)}−(${F.num(T2)}))=${F.num(dP)}$ kW.` };
      } },
      { id: 'u10.g.ffgain', title: 'Voorwaartse versterking', weight: 1, gen: function (R) {
        var Kv = R.pick([0.5, 1, 2, 3, 6]), Kp = R.pick([2, 4, 5, 8]);
        return { type: 'num', tol: { rel: 0.01 }, prompt: String.raw`Statisch geldt $y=${Kp}u+${F.num(Kv)}v$. Je meet $v$ en kiest $u=K_f\,v$ zodat $v$ geen invloed meer heeft. Bepaal $K_f$ (let op het teken).`, answer: -Kv / Kp, explain: String.raw`$${Kp}K_fv+${F.num(Kv)}v=0 \Rightarrow K_f=−\frac{${F.num(Kv)}}{${Kp}}=${F.num(-Kv / Kp)}$.` };
      } }
    ]
  };

  DS.registerUnit({
    id: 'u10', order: 10, title: 'Regelaars: aan/uit tot PID', subtitle: 'P, I en D en wat ze doen', color: '#E5398C',
    icon: '⚙', track: 'exam', examWeight: 3,
    lessons: [l1, l2, l3, l4, l5, l6]
  });
})();
