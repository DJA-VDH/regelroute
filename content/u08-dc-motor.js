/* u08 — De DC-motor */
(function () {
  'use strict';
  var F = DS.F, P = DS.P, M = DS.M;
  var r = String.raw;
  var n = F.num;

  /* ---------- helpers ---------- */
  function ids(lesson, list) { list.forEach(function (q, i) { q.id = lesson + '.q' + (i + 1); }); return list; }
  function add(q, extra) { Object.keys(extra || {}).forEach(function (k) { q[k] = extra[k]; }); return q; }
  function sMc(prompt, options, answer, explain, extra) { return add({ type: 'mc', prompt: prompt, options: options, answer: answer, explain: explain }, extra); }
  function sTf(statement, answer, explain, extra) { return add({ type: 'tf', statement: statement, answer: answer, explain: explain }, extra); }
  function sMatch(prompt, pairs, explain) { return { type: 'match', prompt: prompt, pairs: pairs, explain: explain }; }
  function sFlash(front, back, explain) { return { type: 'flash', front: front, back: back, explain: explain }; }
  function mc(R, prompt, right, wrong, explain, extra) {
    var opts = [right];
    wrong.forEach(function (w) { if (opts.length < 4 && opts.indexOf(w) < 0) opts.push(w); });
    var o = R.shuffle(opts);
    return add({ type: 'mc', prompt: prompt, options: o, answer: o.indexOf(right), explain: explain }, extra);
  }
  function num(prompt, answer, unit, explain, extra) { return add({ type: 'num', prompt: prompt, answer: answer, unit: unit, explain: explain }, extra); }
  function m(x) { return '$' + x + '$'; }

  /* =====================================================================
     Les 1: werking
     ===================================================================== */
  var PARTS = [
    ['Welk onderdeel draait om zijn as en draagt de ankerwikkeling?', 'De rotor (anker)', 'Het anker is het draaiende deel: een cilinder van geïsoleerde blikpakketten met wikkelingen.'],
    ['Welk onderdeel staat stil en levert het magneetveld?', 'De stator (veld)', 'De stator draagt de veldwikkeling of permanente magneten.'],
    ['Welk onderdeel keert de stroomrichting in de rotorwikkeling steeds om?', 'De commutator', 'De koperen segmenten wisselen van borstel terwijl de rotor draait.'],
    ['Welk onderdeel brengt de stroom van de stilstaande aansluiting naar het draaiende deel?', 'De borstels', 'Borstels van koolstof/grafiet slepen over de commutator.'],
    ['Welk materiaal of onderdeel isoleert de koperen segmenten van elkaar?', 'Mica-isolatie', 'Tussen de commutatorsegmenten zit mica.'],
    ['Wat scheidt de draaiende rotor van de stilstaande veldpolen?', 'De luchtspleet', 'Tussen rotor en stator zit een smalle luchtspleet (air gap).']
  ];
  var l1 = {
    id: 'u08.l1', title: 'Hoe werkt een DC-motor?', minutes: 12, exam: 1,
    theory: [
      { title: 'Van elektrisch naar mechanisch', html: r`<p>Een gelijkstroommotor (DC motor) zet elektrische energie om in draaiende beweging. De basis is de <b>Lorentzkracht</b> (Lorentz force): een stroomvoerende draad in een magneetveld ondervindt een kracht</p>
$$F=BIl$$
<p>(veld loodrecht op de draad; bij $N$ draden keer $N$). De richting staat loodrecht op zowel het veld als de stroom. Aan twee kanten van een lus werken tegengestelde krachten: samen geven ze een <b>koppel</b> (torque).</p>` },
      { title: 'Inductie en tegen-EMK', html: r`<p>Volgens de <b>inductiewet van Faraday</b> ontstaat er een spanning als de magnetische flux door een winding verandert:</p>
$$e=-N\frac{d\Phi}{dt}$$
<p>Een draaiende motor is dus tegelijk een dynamo: hij wekt een spanning op die de aangelegde spanning tegenwerkt, de <b>tegen-EMK</b> (back-EMF). Hoe sneller hij draait, hoe groter die is.</p>` },
      { title: 'Onderdelen', html: r`<ul><li><b>Rotor / anker</b> (armature): draaiende cilinder van onderling geïsoleerde blikpakketten met de wikkeling.</li>
<li><b>Stator / veld</b> (field): stilstaand deel dat het magneetveld maakt; gescheiden van de rotor door een luchtspleet.</li>
<li><b>Borstels</b> (brushes): van koolstof en grafiet, voeren de stroom toe.</li>
<li><b>Commutator</b>: ring van koperen segmenten, gescheiden door mica, die meedraait.</li></ul>
<p>Borstels en commutator samen brengen het vermogen van het stilstaande circuit naar de draaiende rotor, en keren de stroom in een winding op het juiste moment om. Daardoor blijft het koppel dezelfde kant op wijzen.</p>` }
    ],
    questions: ids('u08.l1', [
      sMatch('Koppel elk onderdeel aan zijn functie.', [['Rotor', 'draait en draagt de ankerwikkeling'], ['Stator', 'staat stil en maakt het veld'], ['Commutator', 'keert de stroomrichting om'], ['Borstels', 'voeren stroom naar het draaiende deel']], 'Dit zijn de vier hoofdonderdelen.'),
      sFlash('Wat zegt de Lorentzkracht over een stroomdraad in een magneetveld?', r`Er werkt een kracht loodrecht op veld en stroom: $F=BIl$.`, 'Dit is de oorsprong van het motorkoppel.'),
      sFlash('Wat zegt de wet van Faraday?', r`Een veranderende flux wekt een spanning op: $e=-N\,d\Phi/dt$.`, 'In een draaiende motor geeft dit de tegen-EMK.'),
      sTf('De commutator zorgt dat het koppel ondanks het draaien dezelfde richting houdt.', true, 'Hij keert de stroom in de winding om zodra die de neutrale stand passeert.'),
      { type: 'order', prompt: 'Zet de keten van spanning tot beweging in volgorde.', items: ['Spanning op de klemmen', 'Stroom loopt via borstels en commutator in de rotor', 'Lorentzkracht op de draden in het veld', 'Koppel versnelt de rotor', 'Draaien wekt een tegen-EMK op'], explain: 'De tegen-EMK is het gevolg van de beweging en begrenst vervolgens de stroom.' },
      sTf('De rotor is het stilstaande deel van de motor.', false, 'De rotor draait; de stator staat stil.')
    ]),
    generators: [
      { id: 'u08.g.lorentz', title: 'Lorentzkracht berekenen', weight: 2, gen: function (R) {
        var B = R.pick([0.2, 0.3, 0.5, 0.8, 1]), I = R.pick([0.5, 1, 1.5, 2, 3]), l = R.pick([3, 4, 5, 8, 10]), N = R.pick([1, 20, 50, 100, 200]);
        var f = N * B * I * l / 100;
        return num(r`${N === 1 ? 'Een draad' : n(N) + ' draden'} van ${n(l)} cm in een veld van ${n(B)} T ${N === 1 ? 'voert' : 'voeren elk'} ${n(I)} A (loodrecht op het veld). Hoe groot is de ${N === 1 ? '' : 'totale '}kracht?`, f, 'N',
          r`$F=NBIl=${n(N)}\cdot${n(B)}\cdot${n(I)}\cdot${n(l / 100)}=${n(f)}$ N.`);
      } },
      { id: 'u08.g.faraday', title: 'Geïnduceerde spanning', weight: 1, gen: function (R) {
        var N = R.pick([10, 50, 100, 200, 500]), dphi = R.pick([1, 2, 4, 5, 8]), dt = R.pick([5, 10, 20, 40]);
        var e = N * dphi / dt;
        return num(r`De flux door een spoel van ${n(N)} windingen verandert gelijkmatig met ${n(dphi)} mWb in ${n(dt)} ms. Hoe groot is de geïnduceerde spanning (absolute waarde)?`, e, 'V',
          r`$|e|=N\frac{\Delta\Phi}{\Delta t}=${n(N)}\cdot\frac{${n(dphi)}}{${n(dt)}}=${n(e)}$ V.`);
      } },
      { id: 'u08.g.parts', title: 'Welk onderdeel?', weight: 2, variety: 5, gen: function (R) {
        var it = R.pick(PARTS);
        return mc(R, it[0], it[1], R.shuffle(PARTS.filter(function (x) { return x !== it; })).map(function (x) { return x[1]; }), it[2]);
      } }
    ]
  };

  /* =====================================================================
     Les 2: rotatie
     ===================================================================== */
  var l2 = {
    id: 'u08.l2', title: 'Koppel en massatraagheid', minutes: 15, exam: 2,
    theory: [
      { title: 'Newton voor rotatie', html: r`<p>Neem een puntmassa op afstand $r$ van de as. De tangentiële versnelling is $a=r\alpha$, dus $F=mr\alpha$. Het koppel is</p>
$$\tau=rF=mr^2\alpha$$
<p>Tel alle deeltjes van een star lichaam op:</p>
$$\tau=J\alpha,\qquad J=\sum m_ir_i^2$$
<p>$J$ is het <b>massatraagheidsmoment</b> (moment of inertia, kg·m²), $\alpha=\dot{\omega}$ de hoekversnelling in rad/s². $J$ speelt de rol van de massa, $\tau$ die van de kracht.</p>` },
      { title: 'Massieve schijf', html: r`<p>Voor een massieve schijf (bijvoorbeeld een vliegwiel) met massa $M$ en straal $R$ om zijn eigen as:</p>
$$J=\frac{1}{2}MR^2$$
<p>De straal telt kwadratisch: tweemaal zo groot geeft viermaal zoveel traagheid (bij gelijke massa). Traagheidsmomenten op dezelfde as mag je optellen: $J=J_{motor}+J_{vliegwiel}$.</p>
<p>Een vliegwiel maakt de motor trager in zijn reactie, maar ook gelijkmatiger.</p>` },
      { title: 'Tandwielkast', html: r`<p>Bij een overbrenging $n:1$ (motor draait $n$ keer sneller dan de uitgaande as), zonder verliezen:</p>
$$\omega_{uit}=\frac{\omega_m}{n},\qquad \tau_{uit}=n\,\tau_m$$
<p>Een last $J_L$ achter de kast voelt de motor als</p>
$$J_{gezien}=\frac{J_L}{n^2}$$` }
    ],
    questions: ids('u08.l2', [
      sMc('Wat is het traagheidsmoment van een massieve schijf?', [r`$\frac{1}{2}MR^2$`, r`$MR^2$`, r`$\frac{1}{2}MR$`, r`$2MR^2$`], 0, r`$J=\frac{1}{2}MR^2$. $MR^2$ geldt voor alle massa op de rand (ring).`),
      sMc('Welke rotatiegrootheid speelt de rol van de massa?', [r`$J$`, r`$\tau$`, r`$\omega$`, r`$\alpha$`], 0, r`$F=ma$ wordt $\tau=J\alpha$.`),
      sMc('Je maakt de straal van een schijf twee keer zo groot bij dezelfde massa. Wat doet J?', ['Vier keer zo groot', 'Twee keer zo groot', 'Blijft gelijk', 'Acht keer zo groot'], 0, r`$J\propto R^2$.`),
      sTf('Bij hetzelfde koppel versnelt een motor met een vliegwiel langzamer.', true, r`$\alpha=\tau/J$ en $J$ wordt groter.`),
      sFlash(r`Hoe volgt $\tau=J\alpha$ uit $F=ma$?`, r`Puntmassa: $a=r\alpha$, $\tau=rF=mr^2\alpha$; optellen over alle deeltjes geeft $J=\sum mr^2$.`, 'Deze afleiding moet je kunnen uitleggen.'),
      sTf('Een vertragende tandwielkast verhoogt de snelheid en verlaagt het koppel op de uitgaande as.', false, 'Andersom: minder snelheid, meer koppel.')
    ]),
    generators: [
      { id: 'u08.g.disc', title: 'J van een schijf', weight: 2, gen: function (R) {
        var Mm = R.pick([0.1, 0.2, 0.5, 0.8, 1, 2]), Rr = R.pick([3, 4, 5, 6, 8, 10]);
        var J = 0.5 * Mm * Math.pow(Rr / 100, 2);
        return num(r`Een massieve schijf van ${n(Mm)} kg heeft een straal van ${n(Rr)} cm. Bereken $J$ in kg·m².`, J, 'kg·m²',
          r`$J=\frac{1}{2}MR^2=\frac{1}{2}\cdot${n(Mm)}\cdot${n(Rr / 100)}^2=${n(J)}$ kg·m².`);
      } },
      { id: 'u08.g.alpha', title: 'Hoekversnelling', weight: 2, gen: function (R) {
        var Mm = R.pick([1, 2, 4, 5]), Rr = R.pick([0.1, 0.2, 0.25, 0.4, 0.5]), T = R.pick([2, 5, 8, 10, 15]);
        var J = 0.5 * Mm * Rr * Rr, a = T / J;
        return num(r`Op een massieve schijf ($M=${n(Mm)}$ kg, $R=${n(Rr)}$ m) werkt een constant koppel van ${n(T)} N·m. Bereken de hoekversnelling.`, a, 'rad/s²',
          r`$J=\frac{1}{2}MR^2=${n(J)}$ kg·m², $\alpha=\tau/J=\frac{${n(T)}}{${n(J)}}=${n(a)}$ rad/s².`);
      } },
      { id: 'u08.g.spinup', title: 'Aanlooptijd', weight: 1, gen: function (R) {
        var J = R.pick([0.002, 0.005, 0.01, 0.02, 0.05]), T = R.pick([0.05, 0.1, 0.2, 0.5]), rpm = R.pick([300, 600, 1200, 1500, 3000]);
        var w = rpm * 2 * Math.PI / 60, t = J * w / T;
        return num(r`Een rotor met $J=${n(J)}$ kg·m² krijgt een constant netto koppel van ${n(T)} N·m. Hoe lang duurt het vanuit stilstand tot ${n(rpm, 4)} toeren per minuut?`, t, 's',
          r`$\omega=${n(rpm, 4)}\cdot\frac{2\pi}{60}=${n(w)}$ rad/s en $t=\frac{J\omega}{\tau}=${n(t)}$ s.`);
      } },
      { id: 'u08.g.pointmass', title: 'Puntmassa’s', weight: 1, gen: function (R) {
        var m1 = R.pick([0.1, 0.2, 0.5, 1]), r1 = R.pick([0.1, 0.2, 0.3, 0.5]), k = R.pick([1, 2, 3, 4]);
        var J = k * m1 * r1 * r1;
        return num(r`${k === 1 ? 'Een puntmassa' : n(k) + ' gelijke puntmassa’s'} van ${n(m1)} kg ${k === 1 ? 'zit' : 'zitten'} op ${n(r1)} m van de as. Hoe groot is $J$?`, J, 'kg·m²',
          r`$J=\sum mr^2=${n(k)}\cdot${n(m1)}\cdot${n(r1)}^2=${n(J)}$ kg·m².`);
      } },
      { id: 'u08.g.gear', title: 'Rekenen met een tandwielkast', weight: 2, gen: function (R) {
        var gr = R.pick([2, 3, 4, 5, 10, 20]), kind = R.int(0, 2);
        if (kind === 0) {
          var w = R.pick([120, 200, 300, 600, 900]);
          return num(r`Een motor draait ${n(w)} rad/s achter een overbrenging ${n(gr)}:1. Hoe snel draait de uitgaande as?`, w / gr, 'rad/s', r`$\omega_{uit}=\omega_m/n=${n(w / gr)}$ rad/s.`);
        }
        if (kind === 1) {
          var T = R.pick([0.05, 0.1, 0.2, 0.5, 1.5]);
          return num(r`De motor levert ${n(T)} N·m aan een verliesvrije overbrenging ${n(gr)}:1. Welk koppel staat op de uitgaande as?`, T * gr, 'N·m', r`$\tau_{uit}=n\tau_m=${n(T * gr)}$ N·m.`);
        }
        var JL = R.pick([0.1, 0.2, 0.4, 0.8, 1]);
        return num(r`Een last met $J_L=${n(JL)}$ kg·m² zit achter een overbrenging ${n(gr)}:1. Welk traagheidsmoment voelt de motor daarvan?`, JL / (gr * gr), 'kg·m²', r`$J=J_L/n^2=\frac{${n(JL)}}{${n(gr)}^2}=${n(JL / (gr * gr))}$ kg·m².`);
      } }
    ]
  };

  /* =====================================================================
     Les 3: motorvergelijkingen
     ===================================================================== */
  var l3 = {
    id: 'u08.l3', title: 'De motorvergelijkingen', minutes: 18, exam: 2,
    theory: [
      { title: 'Elektrische kant', html: P.fig('dcmotor', { v: 'V', r: 'R', l: 'L', e: 'e', j: 'J, B' }) + r`<p>Het anker is een weerstand, een spoel en de tegen-EMK in serie (spanningswet van Kirchhoff):</p>
$$V(t)=L\frac{di}{dt}+Ri+K_e\omega$$
<ul><li>$Ri$: spanningsval over de wikkeling, hier ontstaan de $I^2R$-verliezen.</li>
<li>$L\,di/dt$: de stroom kan niet sprongsgewijs veranderen.</li>
<li>$K_e\omega$: de tegen-EMK, evenredig met de hoeksnelheid $\omega=\dot{\theta}$.</li></ul>` },
      { title: 'Mechanische kant', html: r`<p>Het motorkoppel is evenredig met de stroom, $\tau=K_ti$ (bij een constant veld). Dat koppel versnelt de rotor en overwint wrijving en belasting:</p>
$$K_ti=J\dot{\omega}+B\omega+T_L$$
<p>$B$ is de viskeuze wrijving (damping), $T_L$ het lastkoppel. In SI-eenheden zijn $K_t$ en $K_e$ even groot (N·m/A = V·s/rad); dan schrijf je vaak gewoon $K$.</p>` },
      { title: 'Gedrag begrijpen', html: r`<ul><li><b>As geblokkeerd</b>: $\omega=0$ en $\dot{\omega}=0$, dus $K_ti=T_L$ en er is geen tegen-EMK. De stroom wordt $V/R$: groot!</li>
<li><b>Spanning plots omhoog</b>: de snelheid is nog gelijk, dus het extra voltage staat over $R$ en $L$; de stroom stijgt geleidelijk door $L$.</li>
<li><b>Last plots groter</b>: de rotor remt eerst af, daardoor daalt de tegen-EMK, de stroom en dus het koppel stijgen tot er weer evenwicht is.</li>
<li><b>Net ingeschakeld</b>: $\omega=0$ maar $\dot{\omega}\ne0$; de traagheidsterm $J\dot{\omega}$ overheerst.</li></ul>` }
    ],
    questions: ids('u08.l3', [
      { type: 'tiles', prompt: r`Bouw de elektrische vergelijking: $V=\ldots$`, answer: [r`$L\frac{di}{dt}$`, '$+$', '$Ri$', '$+$', r`$K_e\omega$`], alt: [['$Ri$', '$+$', r`$L\frac{di}{dt}$`, '$+$', r`$K_e\omega$`], [r`$K_e\omega$`, '$+$', '$Ri$', '$+$', r`$L\frac{di}{dt}$`], [r`$K_e\omega$`, '$+$', r`$L\frac{di}{dt}$`, '$+$', '$Ri$'], ['$Ri$', '$+$', r`$K_e\omega$`, '$+$', r`$L\frac{di}{dt}$`], [r`$L\frac{di}{dt}$`, '$+$', r`$K_e\omega$`, '$+$', '$Ri$']], distractors: [r`$K_t i$`, r`$J\dot{\omega}$`, '$−$'], explain: 'Kirchhoff: de aangelegde spanning is de som van de spanningen over L, R en de tegen-EMK.' },
      { type: 'tiles', prompt: r`Bouw de mechanische vergelijking: $K_ti=\ldots$`, answer: [r`$J\dot{\omega}$`, '$+$', r`$B\omega$`, '$+$', '$T_L$'], alt: [[r`$B\omega$`, '$+$', r`$J\dot{\omega}$`, '$+$', '$T_L$'], ['$T_L$', '$+$', r`$J\dot{\omega}$`, '$+$', r`$B\omega$`], ['$T_L$', '$+$', r`$B\omega$`, '$+$', r`$J\dot{\omega}$`], [r`$J\dot{\omega}$`, '$+$', '$T_L$', '$+$', r`$B\omega$`], [r`$B\omega$`, '$+$', '$T_L$', '$+$', r`$J\dot{\omega}$`]], distractors: [r`$J\omega$`, '$Ri$', '$−$'], explain: 'Motorkoppel = versnellingskoppel + wrijvingskoppel + lastkoppel.' },
      sMc(r`Wat stelt de term $K_e\omega$ voor?`, ['De tegen-EMK van de draaiende motor', 'De wrijving in de lagers', 'De spanningsval over de spoel', 'Het lastkoppel'], 0, 'Een spanning evenredig met de snelheid die de aangelegde spanning tegenwerkt.'),
      sMc('De as wordt vastgehouden. Wat blijft er van de mechanische vergelijking over?', [r`$K_ti=T_L$`, r`$K_ti=B\omega$`, r`$K_ti=J\dot{\omega}$`, r`$K_ti=0$`], 0, r`$\omega=0$ en $\dot{\omega}=0$: wrijvings- en traagheidsterm verdwijnen.`),
      sMc('De motor draait constant en de spanning gaat plotseling omhoog. Wat doet de stroom direct daarna?', ['Hij stijgt geleidelijk, begrensd door L', 'Hij springt direct naar de nieuwe waarde', 'Hij daalt door de tegen-EMK', 'Hij blijft voor altijd gelijk'], 0, r`De snelheid (en dus de tegen-EMK) is nog gelijk; de spoel laat de stroom niet springen.`),
      sMc('Het lastkoppel neemt plotseling toe. Wat gebeurt er eerst?', ['De rotor vertraagt', 'De rotor versnelt', 'De weerstand R wordt groter', 'De tegen-EMK stijgt'], 0, 'Het koppelevenwicht is verstoord; pas als de stroom is opgelopen is er een nieuw evenwicht.'),
      sTf(r`In SI-eenheden hebben $K_t$ (N·m/A) en $K_e$ (V·s/rad) dezelfde getalwaarde.`, true, 'Dat volgt uit het behoud van vermogen: elektrisch vermogen e·i is mechanisch vermogen τ·ω.')
    ]),
    generators: [
      { id: 'u08.g.backemf', title: 'Tegen-EMK', weight: 2, gen: function (R) {
        var Ke = R.pick([0.01, 0.02, 0.03, 0.05, 0.08, 0.1]), rpm = R.pick([600, 900, 1200, 1500, 2400, 3000]);
        var w = rpm * 2 * Math.PI / 60, e = Ke * w;
        return num(r`Een motor met $K_e=${n(Ke)}$ V·s/rad draait ${n(rpm, 4)} toeren per minuut. Hoe groot is de tegen-EMK?`, e, 'V',
          r`$\omega=${n(rpm, 4)}\cdot\frac{2\pi}{60}=${n(w)}$ rad/s, $e=K_e\omega=${n(e)}$ V.`);
      } },
      { id: 'u08.g.stall', title: 'Geblokkeerde as', weight: 2, gen: function (R) {
        var V = R.pick([3, 5, 6, 9]), Rr = R.pick([1.5, 2, 3, 4, 5, 8]), Kt = R.pick([0.01, 0.02, 0.05, 0.1]);
        var askT = R.bool(), i = V / Rr;
        return num(r`Een motor ($R=${n(Rr)}$ Ω, $K_t=${n(Kt)}$ N·m/A) staat op ${n(V)} V en de as is geblokkeerd. ${askT ? 'Welk koppel levert hij (in rust)?' : 'Welke stroom loopt er (in rust)?'}`,
          askT ? Kt * i : i, askT ? 'N·m' : 'A', r`Geen draaiing, dus geen tegen-EMK: $i=V/R=${n(i)}$ A en $\tau=K_ti=${n(Kt * i)}$ N·m.`);
      } },
      { id: 'u08.g.current', title: 'Stroom bij draaiende motor', weight: 2, gen: function (R) {
        var V = R.pick([6, 7, 8, 9]), Rr = R.pick([1, 2, 3, 4, 5]), K = R.pick([0.01, 0.02, 0.03]), w = R.pick([50, 80, 100, 120, 150]);
        var e = K * w, i = (V - e) / Rr;
        return num(r`$V=${n(V)}$ V, $R=${n(Rr)}$ Ω, $K_e=${n(K)}$ V·s/rad. De motor draait constant ${n(w)} rad/s. Hoe groot is de stroom?`, i, 'A',
          r`Constant, dus $L\,di/dt=0$: $i=\frac{V-K_e\omega}{R}=\frac{${n(V)}-${n(e)}}{${n(Rr)}}=${n(i)}$ A.`);
      } },
      { id: 'u08.g.speedload', title: 'Snelheid onder belasting', weight: 2, gen: function (R) {
        var V = R.pick([6, 9, 12]), Rr = R.pick([1, 2, 4]), K = R.pick([0.05, 0.1]), B = R.pick([0.0005, 0.001, 0.002]), TL = R.pick([0.01, 0.02, 0.04]);
        var w = (K * V - Rr * TL) / (Rr * B + K * K);
        return num(r`$V=${n(V)}$ V, $R=${n(Rr)}$ Ω, $K_t=K_e=${n(K)}$, $B=${n(B)}$ N·m·s, lastkoppel ${n(TL)} N·m. Welke eindsnelheid bereikt de motor?`, w, 'rad/s',
          r`In rust: $Ki=B\omega+T_L$ en $V=Ri+K\omega$. Samen: $\omega=\frac{KV-RT_L}{RB+K^2}=${n(w)}$ rad/s.`);
      } },
      { id: 'u08.g.didt', title: 'Stroomstijging bij inschakelen', weight: 1, gen: function (R) {
        var V = R.pick([3, 5, 6, 9]), L = R.pick([0.5, 1, 2, 3, 5, 10]), Rr = R.pick([2, 3, 5]);
        var d = V / (L * 1e-3);
        return num(r`Op een stilstaande motor ($R=${n(Rr)}$ Ω, $L=${n(L)}$ mH) zet je op $t=0$ een spanning van ${n(V)} V. Hoe snel stijgt de stroom op $t=0$ (in A/s)?`, d, 'A/s',
          r`Op $t=0$ is $i=0$ en $\omega=0$: $\frac{di}{dt}=\frac{V}{L}=\frac{${n(V)}}{${n(L * 1e-3)}}=${n(d)}$ A/s.`);
      } }
    ]
  };

  /* =====================================================================
     Les 4: overdrachtsfunctie
     ===================================================================== */
  function motorPars(R) {
    return { R: R.pick([1, 2, 4, 5]), K: R.pick([0.02, 0.05, 0.1]), J: R.pick([0.001, 0.002, 0.005, 0.01]), B: R.pick([0.0002, 0.0005, 0.001, 0.002]) };
  }
  function motorText(p) { return r`$R=${n(p.R)}$ Ω, $K_t=K_e=${n(p.K)}$, $J=${n(p.J)}$ kg·m², $B=${n(p.B)}$ N·m·s`; }
  function motorKT(p) { var d = p.R * p.B + p.K * p.K; return { Km: p.K / d, tau: p.R * p.J / d }; }
  function first(K, T) { return m(r`\frac{${n(K)}}{1+${n(T)}s}`); }

  var l4 = {
    id: 'u08.l4', title: 'Overdracht van spanning naar snelheid', minutes: 20, exam: 2,
    theory: [
      { title: 'Naar het s-domein', html: r`<p>Laplace met beginwaarden nul en zonder last:</p>
$$(Ls+R)I=V-K_e\Omega$$
$$(Js+B)\Omega=K_tI$$
<p>Elimineer $I$:</p>
$$\frac{\Omega(s)}{V(s)}=\frac{K_t}{(Js+B)(Ls+R)+K_tK_e}$$
<p>Tweede orde: er is energie in de spoel én in de draaiende massa.</p>` },
      { title: 'Als blokschema', html: P.fig('loop', { r: 'V', c: r`\frac{K_t}{Ls+R}`, g: r`\frac{1}{Js+B}`, h: 'K_e', y: r`\Omega`, d: '−T_L' }) + r`<p>De tegen-EMK is een <b>ingebouwde negatieve terugkoppeling</b>: gaat de motor sneller, dan blijft er minder spanning over en daalt het koppel. Het lastkoppel $T_L$ grijpt als verstoring aan vóór het mechanische blok.</p>` },
      { title: 'Eerste-orde vereenvoudiging', html: r`<p>De elektrische tijdconstante $L/R$ is meestal veel kleiner dan de mechanische. Stel dan $L\approx0$:</p>
$$\frac{\Omega}{V}=\frac{K_m}{1+\tau_ms}$$
$$K_m=\frac{K_t}{RB+K_tK_e},\qquad \tau_m=\frac{RJ}{RB+K_tK_e}$$
<p>Wil je de <b>hoek</b> als uitgang, dan komt er een integrator bij:</p>
$$\frac{Θ}{V}=\frac{K_m}{s(1+\tau_ms)}$$` },
      { title: 'Parameters meten', html: r`<ul><li>$R$: as vasthouden, kleine spanning, $R=V/I$.</li>
<li>$L$: stroomverloop bij een stap met vaste as; $L=\tau_eR$.</li>
<li>$K_e$: bij constante snelheid, $K_e=\frac{V-Ri}{\omega}$ (of de open klemspanning als je de motor aandrijft). $K_t=K_e$.</li>
<li>$B$: onbelast constant draaien, $B=\frac{K_ti_0}{\omega_0}$ (droge wrijving verwaarloosd).</li>
<li>$J$: uit de gemeten mechanische tijdconstante, $J=\frac{\tau_m(RB+K_tK_e)}{R}$.</li></ul>` }
    ],
    questions: ids('u08.l4', [
      sMc(r`Wat is de volledige overdracht $\Omega(s)/V(s)$?`, [r`$\frac{K_t}{(Js+B)(Ls+R)+K_tK_e}$`, r`$\frac{K_t}{(Js+B)(Ls+R)}$`, r`$\frac{K_e}{Js^2+Bs+K_t}$`, r`$\frac{K_t}{(Js+B)(Ls+R)-K_tK_e}$`], 0, 'De tegen-EMK zorgt voor de term +KtKe in de noemer.'),
      sTf(r`Verwaarloos je $L$, dan wordt de overdracht van spanning naar snelheid van de eerste orde.`, true, 'Alleen de mechanische traagheid blijft over als energieopslag.'),
      sMc('Welke overdracht heeft de motor van spanning naar hoek (positie)?', [r`$\frac{K_m}{s(1+\tau_ms)}$`, r`$\frac{K_m}{1+\tau_ms}$`, r`$\frac{K_ms}{1+\tau_ms}$`, r`$\frac{K_m}{1+\tau_ms^2}$`], 0, r`$\theta$ is de integraal van $\omega$.`),
      sMatch('Welke meting levert welke parameter?', [[r`$R$`, 'spanning en stroom bij geblokkeerde as'], [r`$K_e$`, 'spanning, stroom en snelheid bij constant draaien'], [r`$J$`, 'de mechanische tijdconstante uit de aanloop'], [r`$L$`, 'de stijgtijd van de stroom bij vaste as']], 'Zo bepaal je in het practicum het motormodel.'),
      sMc('Wat is in het blokschema van de motor de interne terugkoppeling?', ['De tegen-EMK, met een minteken', 'Het lastkoppel, met een plusteken', 'De wrijving, met een plusteken', 'Er is geen terugkoppeling'], 0, r`$K_e\Omega$ wordt van $V$ afgetrokken.`, { figure: P.fig('loop', { r: 'V', c: r`\frac{K_t}{Ls+R}`, g: r`\frac{1}{Js+B}`, h: 'K_e', y: r`\Omega` }) }),
      sTf('Door de tegen-EMK is een DC-motor aan een vaste spanning vanzelf enigszins toerentalstabiel.', true, 'Daalt de snelheid, dan daalt de tegen-EMK en komt er meer stroom en koppel.')
    ]),
    generators: [
      { id: 'u08.g.km', title: 'Statische versterking van de motor', weight: 2, gen: function (R) {
        var p = motorPars(R), k = motorKT(p);
        return num(r`${motorText(p)}, $L\approx0$. Bereken de statische versterking $K_m$ van $\Omega/V$.`, k.Km, 'rad/s per V',
          r`$K_m=\frac{K_t}{RB+K_tK_e}=\frac{${n(p.K)}}{${n(p.R)}\cdot${n(p.B)}+${n(p.K)}^2}=${n(k.Km)}$.`);
      } },
      { id: 'u08.g.taum', title: 'Mechanische tijdconstante', weight: 2, gen: function (R) {
        var p = motorPars(R), k = motorKT(p);
        return num(r`${motorText(p)}, $L\approx0$. Bereken de tijdconstante $\tau_m$.`, k.tau, 's',
          r`$\tau_m=\frac{RJ}{RB+K_tK_e}=\frac{${n(p.R)}\cdot${n(p.J)}}{${n(p.R * p.B + p.K * p.K)}}=${n(k.tau)}$ s.`);
      } },
      { id: 'u08.g.motorsteps', title: 'Van parameters naar respons', weight: 3, gen: function (R) {
        var p = motorPars(R), k = motorKT(p), V = R.pick([3, 5, 6, 9]);
        var wEnd = k.Km * V, w1 = wEnd * (1 - Math.exp(-1));
        return {
          type: 'steps',
          intro: P.fig('dcmotor', {}) + r`<p>${motorText(p)}, $L\approx0$.</p>`,
          parts: [
            mc(R, r`<b>a)</b> Welke overdracht $\Omega/V$ hoort bij deze motor?`, first(k.Km, k.tau), [first(k.tau, k.Km), first(p.K, k.tau), first(k.Km, p.J / p.B), m(r`\frac{${n(k.Km)}}{s(1+${n(k.tau)}s)}`)], r`$K_m$ in de teller, $\tau_m$ voor $s$.`),
            num(r`<b>b)</b> Je zet een stap van ${n(V)} V op de motor. Wat is de eindsnelheid?`, wEnd, 'rad/s', r`$\omega_\infty=K_mV$.`),
            num(r`<b>c)</b> Welke snelheid heeft de motor op $t=\tau_m$?`, w1, 'rad/s', '63 % van de eindwaarde.')
          ],
          explain: r`$K_m=\frac{${n(p.K)}}{${n(p.R * p.B + p.K * p.K)}}=${n(k.Km)}$, $\tau_m=${n(k.tau)}$ s. Eindsnelheid $${n(k.Km)}\cdot${n(V)}=${n(wEnd)}$ rad/s en op $t=\tau_m$: ${n(w1)} rad/s.`
        };
      } },
      { id: 'u08.g.speedstep', title: 'Snelheid na een spanningsstap', weight: 1, gen: function (R) {
        var K = R.pick([10, 15, 20, 40, 50]), T = R.pick([0.1, 0.2, 0.4, 0.5, 0.8]), V = R.pick([3, 5, 6, 9]), mult = R.pick([0.5, 1.5, 2, 3]);
        var t = mult * T, w = K * V * (1 - Math.exp(-mult));
        return num(r`$\frac{\Omega}{V}=\frac{${n(K)}}{1+${n(T)}s}$. Vanuit stilstand komt er ${n(V)} V op de motor. Wat is $\omega$ na ${n(t)} s?`, w, 'rad/s',
          r`$\omega=KV(1-e^{-t/\tau})=${n(K * V)}(1-e^{-${n(mult)}})=${n(w)}$ rad/s.`);
      } },
      { id: 'u08.g.paramR', title: 'R en L bepalen', weight: 1, gen: function (R) {
        var Rr = R.pick([1.5, 2, 2.4, 3, 4.5, 6]), I = R.pick([0.2, 0.4, 0.5, 0.8, 1]), te = R.pick([0.2, 0.4, 0.5, 1, 2]);
        var V = Number((Rr * I).toFixed(2));
        if (R.bool()) {
          return num(r`De as is geblokkeerd. Bij ${n(V)} V loopt er constant ${n(I)} A. Hoe groot is de ankerweerstand?`, V / I, 'Ω', r`Geen tegen-EMK en $di/dt=0$: $R=V/I=${n(V / I)}$ Ω.`);
        }
        return num(r`Met geblokkeerde as ($R=${n(Rr)}$ Ω) stijgt de stroom na een spanningsstap met een tijdconstante van ${n(te)} ms. Hoe groot is $L$ in mH?`, te * Rr, 'mH', r`$\tau_e=L/R$, dus $L=\tau_eR=${n(te)}\cdot${n(Rr)}=${n(te * Rr)}$ mH.`);
      } },
      { id: 'u08.g.paramKe', title: 'Ke bepalen', weight: 2, gen: function (R) {
        var V = R.pick([5, 6, 7.5, 9]), Rr = R.pick([2, 3, 4]), i = R.pick([0.05, 0.1, 0.15, 0.2, 0.3]), w = R.pick([100, 150, 200, 250, 300]);
        var Ke = (V - Rr * i) / w;
        return num(r`Bij constant draaien meet je: $V=${n(V)}$ V, $i=${n(i)}$ A, $\omega=${n(w)}$ rad/s en $R=${n(Rr)}$ Ω. Bepaal $K_e$.`, Ke, 'V·s/rad',
          r`$K_e=\frac{V-Ri}{\omega}=\frac{${n(V)}-${n(Rr * i)}}{${n(w)}}=${n(Ke)}$ V·s/rad.`);
      } },
      { id: 'u08.g.paramBJ', title: 'B en J bepalen', weight: 1, gen: function (R) {
        var K = R.pick([0.02, 0.03, 0.05, 0.1]), i0 = R.pick([0.05, 0.08, 0.1, 0.2]), w0 = R.pick([100, 200, 250, 400]);
        var B = K * i0 / w0;
        if (R.bool()) {
          return num(r`Onbelast draait de motor constant ${n(w0)} rad/s bij ${n(i0)} A; $K_t=${n(K)}$ N·m/A. Schat de viskeuze wrijving $B$.`, B, 'N·m·s',
            r`Geen versnelling en geen last: $K_ti_0=B\omega_0$, dus $B=\frac{${n(K)}\cdot${n(i0)}}{${n(w0)}}=${n(B)}$ N·m·s.`);
        }
        var Rr = R.pick([2, 3, 4, 5]), tm = R.pick([0.1, 0.2, 0.3, 0.5]);
        var J = tm * (Rr * B + K * K) / Rr;
        return num(r`Je meet $\tau_m=${n(tm)}$ s. Verder: $R=${n(Rr)}$ Ω, $K_t=K_e=${n(K)}$, $B=${n(B)}$ N·m·s. Bereken $J$.`, J, 'kg·m²',
          r`$J=\frac{\tau_m(RB+K^2)}{R}=\frac{${n(tm)}\cdot${n(Rr * B + K * K)}}{${n(Rr)}}=${n(J)}$ kg·m².`);
      } }
    ]
  };

  /* =====================================================================
     Les 5: tachometer en opstelling
     ===================================================================== */
  var PINS = [['Motorvoeding', 'pinnen 1 en 2'], ['Massa van de tachometer', 'pin 3'], ['+5 V voor de tachometer', 'pin 4'], ['Pulsuitgangen van de tachometer', 'pinnen 5 en 6']];
  var l5 = {
    id: 'u08.l5', title: 'Toerental meten met de tachometer', minutes: 12, exam: 1,
    theory: [
      { title: 'De practicumopstelling', html: r`<table><tr><th>Pin</th><th>Functie</th></tr>
<tr><td>1 en 2</td><td>motorvoeding (wit en zwart), maximaal 9 V</td></tr>
<tr><td>3</td><td>massa (GND) van de tachometer</td></tr>
<tr><td>4</td><td>+5 V voeding van de tachometer</td></tr>
<tr><td>5 en 6</td><td>pulsuitgangen, 180 pulsen per omwenteling</td></tr></table>
<p>Zet nooit meer dan 9 V op de motor.</p>` },
      { title: 'Van pulsen naar toerental', html: r`<p>Meet je de pulsfrequentie $f$ (Hz), dan:</p>
$$\text{omw/s}=\frac{f}{180},\qquad \text{rpm}=\frac{60f}{180}=\frac{f}{3}$$
$$\omega=\frac{2\pi f}{180}\ \text{rad/s}$$
<p>Meet je de periodetijd $T_p$ van de pulsen, dan is $f=1/T_p$.</p>` },
      { title: 'Pulsen tellen', html: r`<p>Een microcontroller telt vaak $N$ pulsen in een meetvenster $\Delta t$:</p>
$$\text{rpm}=\frac{N}{180\,\Delta t}\cdot60$$
<p>Eén puls verschil is de resolutie: $\frac{60}{180\,\Delta t}$ rpm. Een langer venster meet nauwkeuriger, maar trager: dat is extra vertraging in je regellus.</p>` }
    ],
    questions: ids('u08.l5', [
      sMc('Wat is de maximale voedingsspanning van de practicummotor?', ['9 V', '5 V', '12 V', '24 V'], 0, 'De motorpinnen mogen maximaal 9 V krijgen; 5 V is voor de tachometer.'),
      sMatch('Koppel de aansluiting aan de pinnen.', PINS, 'Controleer dit voordat je de voeding aanzet.'),
      sTf('De tachometer werkt zonder eigen voedingsspanning.', false, 'Hij heeft +5 V op pin 4 en massa op pin 3 nodig.'),
      sMc('Hoeveel pulsen geeft de tachometer per omwenteling?', ['180', '60', '360', '100'], 0, '180 pulsen per omwenteling.'),
      sTf('Een langer meetvenster bij het tellen van pulsen geeft een fijnere resolutie maar een tragere meting.', true, r`Resolutie $=\frac{60}{180\Delta t}$ rpm.`),
      sMc('Je meet 900 Hz. Wat is het toerental?', ['300 rpm', '900 rpm', '2700 rpm', '5 rpm'], 0, r`rpm $=f/3=300$.`)
    ]),
    generators: [
      { id: 'u08.g.rpm', title: 'Frequentie naar rpm', weight: 3, gen: function (R) {
        var f = R.int(2, 100) * 90;
        return num(r`De tachometer (180 pulsen/omw) geeft ${n(f, 4)} Hz. Wat is het toerental in omwentelingen per minuut?`, f / 3, 'rpm', r`rpm $=\frac{60f}{180}=\frac{${n(f, 4)}}{3}=${n(f / 3, 4)}$.`, { tol: { rel: 0.01 } });
      } },
      { id: 'u08.g.freq', title: 'rpm naar frequentie', weight: 2, gen: function (R) {
        var rpm = R.int(3, 60) * 50;
        return num(r`De motor draait ${n(rpm, 4)} rpm. Welke pulsfrequentie verwacht je (180 pulsen/omw)?`, rpm * 3, 'Hz', r`$f=\frac{${n(rpm, 4)}}{60}\cdot180=${n(rpm * 3, 4)}$ Hz.`, { tol: { rel: 0.01 } });
      } },
      { id: 'u08.g.omega', title: 'Periodetijd naar rad/s', weight: 2, gen: function (R) {
        var Tp = R.pick([0.2, 0.25, 0.4, 0.5, 0.8, 1, 1.25, 2, 2.5, 4]);
        var f = 1000 / Tp, w = 2 * Math.PI * f / 180;
        return num(r`Op de oscilloscoop is de periodetijd van de tachopulsen ${n(Tp)} ms. Bereken $\omega$ in rad/s.`, w, 'rad/s', r`$f=1/T_p=${n(f, 4)}$ Hz, $\omega=\frac{2\pi f}{180}=${n(w)}$ rad/s.`);
      } },
      { id: 'u08.g.count', title: 'Pulsen tellen', weight: 2, gen: function (R) {
        var dt = R.pick([10, 20, 50, 100, 200]), N = R.int(5, 90) * 3;
        var rpm = N / (180 * dt / 1000) * 60;
        return num(r`Een microcontroller telt ${n(N)} tachopulsen in ${n(dt)} ms. Welk toerental (rpm) is dat?`, rpm, 'rpm', r`$\frac{${n(N)}}{180\cdot${n(dt / 1000)}}\cdot60=${n(rpm, 4)}$ rpm.`, { tol: { rel: 0.01 } });
      } },
      { id: 'u08.g.resolution', title: 'Meetresolutie', weight: 1, gen: function (R) {
        var dt = R.pick([5, 10, 20, 25, 40, 50, 100, 200, 500]);
        var res = 60 / (180 * dt / 1000);
        return num(r`Je telt tachopulsen in een venster van ${n(dt)} ms. Hoeveel rpm is één puls verschil?`, res, 'rpm', r`$\frac{60}{180\cdot${n(dt / 1000)}}=${n(res)}$ rpm.`);
      } }
    ]
  };

  DS.registerUnit({
    id: 'u08', order: 8, title: 'De DC-motor', subtitle: 'Van Lorentzkracht tot overdrachtsfunctie',
    color: '#A5631B', icon: 'M', track: 'exam', examWeight: 2, independent: false,
    lessons: [l1, l2, l3, l4, l5]
  });
})();
