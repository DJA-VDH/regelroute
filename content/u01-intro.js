(function () {
  'use strict';
  var F = DS.F, P = DS.P, Q = DS.Q;

  function pickMc(R, prompt, right, pool, explain) {
    var wrong = R.sample(pool.filter(function (x) { return x !== right; }), 3);
    var options = R.shuffle([right].concat(wrong));
    return { type: 'mc', prompt: prompt, options: options, answer: options.indexOf(right), explain: explain };
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* ---------- scenario's met alle onderdelen van een regelkring ---------- */
  var SYS = [
    { name: 'de verwarming van een woonkamer', proces: 'de woonkamer', sensor: 'de temperatuurvoeler in de kamer', actuator: 'de cv-ketel met gasklep', regelaar: 'de elektronica van de kamerthermostaat', sp: 'de ingestelde 20 °C', pv: 'de kamertemperatuur', storing: 'een raam dat wordt opengezet' },
    { name: 'de cruise control van een auto', proces: 'de auto', sensor: 'de snelheidsmeting aan de wielen', actuator: 'de elektrisch bediende gasklep', regelaar: 'het regelprogramma in de motorcomputer', sp: 'de gekozen kruissnelheid', pv: 'de rijsnelheid', storing: 'een steile helling' },
    { name: 'de niveauregeling van een watertank', proces: 'de watertank', sensor: 'de druksensor op de bodem', actuator: 'de regelklep in de toevoerleiding', regelaar: 'de PLC die de klepstand berekent', sp: 'het gewenste peil', pv: 'het waterniveau', storing: 'een wisselend waterverbruik' },
    { name: 'de temperatuurregeling van een bakkersoven', proces: 'de ovenruimte met het brood', sensor: 'het thermokoppel', actuator: 'het verwarmingselement', regelaar: 'de temperatuurregelaar op het bedieningspaneel', sp: 'de ingestelde baktemperatuur', pv: 'de oventemperatuur', storing: 'de ovendeur die opengaat' },
    { name: 'de hoogteregeling van een drone', proces: 'het toestel zelf (de massa in de lucht)', sensor: 'de barometer', actuator: 'de motoren met propellers', regelaar: 'de flightcontroller', sp: 'de gewenste vlieghoogte', pv: 'de werkelijke hoogte', storing: 'een windvlaag' },
    { name: 'de stuurautomaat van een schip', proces: 'het varende schip', sensor: 'het gyrokompas', actuator: 'de roermachine', regelaar: 'de stuurautomaat-computer', sp: 'de gewenste koers', pv: 'de koershoek', storing: 'zijstroming en golven' },
    { name: 'de toerenregeling van een DC-motor', proces: 'de motor met vliegwiel', sensor: 'de tachometer op de as', actuator: 'de vermogensversterker', regelaar: 'de microcontroller', sp: 'het gevraagde toerental', pv: 'het toerental', storing: 'een plotseling zwaardere belasting' },
    { name: 'een automatische insulinepomp', proces: 'het lichaam van de patiënt', sensor: 'de glucosesensor onder de huid', actuator: 'het pompje dat insuline toedient', regelaar: 'het doseeralgoritme', sp: 'de streefwaarde van de bloedsuiker', pv: 'de bloedsuikerspiegel', storing: 'een koolhydraatrijke maaltijd' },
    { name: 'een gewricht van een robotarm', proces: 'de arm met zijn massa', sensor: 'de hoek-encoder in het gewricht', actuator: 'de servomotor', regelaar: 'de servoregelaar', sp: 'de gevraagde armhoek', pv: 'de werkelijke armhoek', storing: 'het gewicht van een opgepakt voorwerp' },
    { name: 'de temperatuurregeling van een koelkast', proces: 'de koelruimte met inhoud', sensor: 'de temperatuurvoeler achterin', actuator: 'de compressor', regelaar: 'de thermostaatschakeling', sp: 'de gekozen koelstand van 4 °C', pv: 'de temperatuur in de koelkast', storing: 'warme soep die je erin zet' }
  ];
  var ROLE = [
    { key: 'sensor', q: 'de <b>sensor</b> (gever)', why: 'De sensor meet de geregelde grootheid en maakt er een (meestal elektrisch) signaal van.' },
    { key: 'actuator', q: 'de <b>actuator</b>', why: 'De actuator (het stuurorgaan) zet het stuursignaal van de regelaar om in een ingreep op het proces.' },
    { key: 'regelaar', q: 'de <b>regelaar</b>', why: 'De regelaar beslist op basis van de fout wat de actuator moet doen.' },
    { key: 'proces', q: 'het <b>proces</b> (regelobject)', why: 'Het proces is het ding waarvan je het gedrag wilt beïnvloeden.' },
    { key: 'sp', q: 'de <b>instelwaarde</b> (setpoint)', why: 'De instelwaarde is de waarde die je wílt hebben.' },
    { key: 'pv', q: 'de <b>geregelde grootheid</b>', why: 'De geregelde grootheid is de uitgang van het proces die je op de gewenste waarde wilt houden.' },
    { key: 'storing', q: 'een <b>storing</b> (disturbance)', why: 'Een storing werkt van buitenaf op het proces en duwt de uitgang weg van de gewenste waarde.' }
  ];

  var LOOPS = [
    ['Een broodrooster die na een ingestelde tijd het brood omhoog gooit.', false, 'De bruinheid van het brood wordt niet gemeten, alleen de tijd loopt.'],
    ['Een cv-installatie met een kamerthermostaat.', true, 'De kamertemperatuur wordt gemeten en met de instelwaarde vergeleken.'],
    ['Verkeerslichten met een vaste cyclus.', false, 'De lichten reageren niet op wat er werkelijk op de weg staat.'],
    ['De vlotter die de vulkraan van een toiletreservoir dichtzet.', true, 'De vlotter meet het peil en knijpt zelf de toevoer dicht: terugkoppeling.'],
    ['Een tuinsproeier die elke avond 15 minuten aanstaat via een tijdklok.', false, 'De bodemvochtigheid wordt niet gemeten.'],
    ['Een irrigatiesysteem dat water geeft tot de bodemvochtsensor de gewenste waarde meet.', true, 'De uitgang (bodemvocht) wordt gemeten en bepaalt de ingreep.'],
    ['Een wasprogramma dat vaste tijdstappen afwerkt: wassen, spoelen, centrifugeren.', false, 'Een vast stappenplan is een besturing; of de was schoon is wordt niet gemeten.'],
    ['De cruise control die de gemeten snelheid vergelijkt met de gekozen snelheid.', true, 'De snelheid wordt teruggekoppeld.'],
    ['Een magnetron die je op 600 W en 2 minuten zet.', false, 'De temperatuur van het eten wordt niet gemeten.'],
    ['Een strijkijzer waarvan een bimetaal de verwarming uit- en inschakelt.', true, 'Het bimetaal meet de zooltemperatuur en schakelt daarop.'],
    ['Een föhn die je met de hand op stand 2 zet.', false, 'Er wordt niets gemeten of bijgestuurd.'],
    ['Een drone die zelfstandig op 10 m hoogte blijft hangen.', true, 'De gemeten hoogte wordt voortdurend gebruikt om de motoren bij te sturen.'],
    ['Een straatlamp op een tijdschakelaar.', false, 'De lamp volgt alleen de klok.'],
    ['Een straatlamp die aangaat op een sensor die het daglicht meet (niet het eigen licht).', false, 'De sensor meet een invloed van buiten, niet het resultaat van de lamp zelf. Er is geen gesloten lus.'],
    ['Een camera die de belichting bijstelt tot de gemeten beeldhelderheid klopt.', true, 'Het resultaat (helderheid van het beeld) wordt gemeten en bijgestuurd.']
  ];

  var HIST = [
    [1769, 'Watt past een vliegkogelregulator toe op de stoommachine'],
    [1868, 'Maxwell beschrijft de regulator met een wiskundig model'],
    [1913, 'Ford voert de gemechaniseerde lopende band in'],
    [1927, 'Black bedenkt de tegengekoppelde versterker'],
    [1932, 'Nyquist publiceert een methode om stabiliteit te onderzoeken'],
    [1952, 'Numerieke besturing (NC) van gereedschapsmachines'],
    [1954, 'Devol ontwerpt de eerste industriële robot'],
    [1957, 'De Spoetnik wordt gelanceerd (begin ruimtevaart)'],
    [1970, 'Toestandsmodellen en optimale regeling komen op'],
    [1980, 'Robuuste regeltechniek wordt breed onderzocht'],
    [1995, 'GPS is volledig operationeel'],
    [1997, 'De Marsverkenner Sojourner rijdt zelfstandig rond']
  ];

  var l1 = {
    id: 'u01.l1', title: 'Regelen om je heen', minutes: 10, exam: 1, size: 10,
    theory: [
      { title: 'Wat doet de regeltechniek?', html: String.raw`<p><b>Regeltechniek</b> (control engineering) zorgt dat een grootheid vanzelf de waarde krijgt en houdt die jij wilt, ook als er iets tegenwerkt. Denk aan temperatuur, snelheid, positie, niveau, druk of concentratie.</p><ul><li>Je <b>meet</b> wat er gebeurt.</li><li>Je <b>vergelijkt</b> dat met wat je wilt.</li><li>Je <b>stuurt bij</b>.</li></ul><p>"Kun jij dat even regelen?" of een wasmachine die vaste stappen afwerkt is dus nog geen regeltechniek: er wordt niets teruggemeten.</p>` },
      { title: 'Waar kom je het tegen?', html: String.raw`<ul><li><b>Procesindustrie</b>: warmtewisselaars, reactoren, destillatie, niveau en stroming.</li><li><b>Voertuigen</b>: ABS, tractiecontrole, injectie, motortemperatuur, airco, automatische piloot.</li><li><b>Consument en medisch</b>: oven, drone, insulinepomp.</li><li><b>Je eigen lichaam</b>: temperatuur, bloeddruk, hormonen.</li></ul>` },
      { title: 'Meten is niet altijd hetzelfde als regelen', html: String.raw`<p>De <b>gemeten</b> grootheid hoeft niet dezelfde te zijn als de grootheid die je eigenlijk wilt beheersen. Een ABS meet wielsnelheden om slip te voorkomen; een positiemeting kun je gebruiken om snelheid te bepalen.</p><p>Heeft een systeem één ingang en één uitgang, dan heet het <b>SISO</b>. Een automatische piloot regelt meerdere grootheden tegelijk (<b>MIMO</b>). In dit vak kijk je vooral naar SISO.</p>` }
    ],
    questions: [
      { id: 'u01.l1.q1', type: 'mc', prompt: 'Wat is het hoofddoel van een regelsysteem?', options: ['Een grootheid op de gewenste waarde brengen en houden', 'Zo veel mogelijk energie verbruiken', 'Een vast stappenplan in de tijd uitvoeren', 'Meetwaarden alleen opslaan'], answer: 0, explain: 'Regelen = de uitgang op de gewenste waarde krijgen en houden, ook bij storingen.' },
      { id: 'u01.l1.q2', type: 'tf', statement: 'Een wasprogramma dat altijd dezelfde tijdstappen doorloopt, zonder iets te meten, is een regelsysteem met terugkoppeling.', answer: false, explain: 'Zonder meting van het resultaat is er geen terugkoppeling; het is een (volgorde)besturing.' },
      { id: 'u01.l1.q3', type: 'match', prompt: 'Koppel het systeem aan de geregelde grootheid.', pairs: [['Cruise control', 'snelheid'], ['Kamerthermostaat', 'temperatuur'], ['Vlotterkraan', 'vloeistofniveau'], ['Stuurautomaat van een schip', 'koershoek']], explain: 'De geregelde grootheid is wat je op de gewenste waarde wilt houden.' },
      { id: 'u01.l1.q4', type: 'mc', prompt: 'Een automatische piloot is lastiger dan een kamerthermostaat vooral omdat…', options: ['er meerdere grootheden tegelijk geregeld moeten worden die elkaar beïnvloeden', 'er geen sensoren nodig zijn', 'vliegtuigen geen storingen ondervinden', 'er maar één ingang en één uitgang is'], answer: 0, explain: 'Hoogte, koers en snelheid hangen samen: een systeem met meerdere in- en uitgangen (MIMO).' },
      { id: 'u01.l1.q5', type: 'tf', statement: 'De gemeten grootheid is altijd precies de grootheid die je uiteindelijk wilt beïnvloeden.', answer: false, explain: 'Soms meet je iets verwants, bijvoorbeeld wielsnelheid om slip te beperken.' },
      { id: 'u01.l1.q6', type: 'multi', prompt: 'Welke voorbeelden zijn regelsystemen met terugkoppeling?', options: ['Koelkast met thermostaat', 'Lichaamstemperatuur van de mens', 'Eierwekker', 'ABS van een auto'], answer: [0, 1, 3], explain: 'Een eierwekker telt alleen tijd; de andere drie meten iets en sturen daarop bij.' },
      { id: 'u01.l1.q7', type: 'flash', front: 'Wat betekent SISO?', back: 'Single Input, Single Output: een systeem met één ingang en één uitgang.', explain: 'Het tegenovergestelde is MIMO: meerdere in- en uitgangen.' }
    ],
    generators: [
      { id: 'u01.g.isloop', title: 'Regeltechniek of niet?', weight: 2, variety: 12, gen: function (R) {
        var s = R.pick(LOOPS);
        return { type: 'tf', statement: 'Dit is een regeling met terugkoppeling: <i>' + s[0] + '</i>', answer: s[1], explain: s[2] };
      } },
      { id: 'u01.g.pv', title: 'Wat wordt geregeld?', weight: 2, variety: 8, gen: function (R) {
        var s = R.pick(SYS);
        var q = pickMc(R, 'Wat is de geregelde grootheid bij ' + s.name + '?', s.pv, SYS.map(function (x) { return x.pv; }), cap(s.pv) + ' is wat op de gewenste waarde moet blijven.');
        return q;
      } },
      { id: 'u01.g.siso', title: 'SISO of MIMO?', weight: 1, variety: 6, gen: function (R) {
        var list = [
          ['Een kamerthermostaat die één temperatuur regelt met één ketel', true],
          ['Een toerenregeling met één motorspanning en één toerental', true],
          ['Een niveauregeling met één klep en één peil', true],
          ['Een automatische piloot die hoogte, koers en snelheid samen regelt', false],
          ['Een destillatiekolom waarin je twee concentraties met twee kleppen regelt', false],
          ['Een drone die met vier motoren stand en hoogte tegelijk regelt', false],
          ['Een koelkast met één sensor en één compressor', true],
          ['Een klimaatkast die temperatuur én vochtigheid met meerdere actuatoren regelt', false]
        ];
        var s = R.pick(list);
        return { type: 'mc', fixedOrder: true, prompt: s[0] + '. Is dit SISO of MIMO?', options: ['SISO (één in, één uit)', 'MIMO (meerdere in, meerdere uit)'], answer: s[1] ? 0 : 1, explain: s[1] ? 'Eén stuursignaal en één geregelde grootheid.' : 'Meerdere grootheden en stuursignalen tegelijk.' };
      } }
    ]
  };

  var l2 = {
    id: 'u01.l2', title: 'Open en gesloten lus', minutes: 12, exam: 1, size: 10,
    theory: [
      { title: 'Open lus', html: String.raw`<p>Bij <b>open lus</b> (open loop, sturing) gaat het signaal één kant op: instelling → regelaar → actuator → proces. De uitgang wordt <b>niet</b> gemeten. Een storing of een verkeerde aanname over het proces wordt dus nooit gecorrigeerd.</p>` },
      { title: 'Gesloten lus', html: P.fig('loop', { c: 'G_r', g: 'G', h: 'H', r: 'r', y: 'y', e: 'e', z: 'z' }) + String.raw`<p>Bij <b>gesloten lus</b> (closed loop) meet een sensor de uitgang $y$ en koppelt die terug als $z$. De <b>comparator</b> bepaalt de <b>fout</b> (error) $e = r - z$ en de regelaar reageert daarop. Omdat $z$ wordt <i>afgetrokken</i>, heet dit <b>tegenkoppeling</b> (negative feedback).</p>` },
      { title: 'Waarom feedback een slecht model vergeeft', html: String.raw`<p>Stel de auto gedraagt zich als $y = G u$. In open lus kies je de regelaar als de inverse van je <i>model</i>: $K = 1/G_{model}$. Klopt het model niet, dan klopt de snelheid ook niet.</p><p>Met terugkoppeling en $u = K(r-y)$ volgt</p>$$y = \frac{GK}{1+GK}\,r$$<p>Maak je $K$ groot, dan ligt deze verhouding dicht bij 1, bijna ongeacht de precieze waarde van $G$.</p>` }
    ],
    questions: [
      { id: 'u01.l2.q1', type: 'mc', figure: P.fig('loop', { c: 'G_r', g: 'G', h: 'H', r: 'r', y: 'y', e: '?', z: 'z' }), prompt: 'Welk signaal hoort op de plaats van het vraagteken?', options: ['De fout (error)', 'De storing', 'De instelwaarde', 'Het meetsignaal'], answer: 0, explain: 'Direct na de comparator staat de fout $e = r - z$.' },
      { id: 'u01.l2.q2', type: 'tf', statement: 'Een open-lusbesturing kan een onverwachte storing corrigeren.', answer: false, explain: 'Zonder meting weet de besturing niet dat de uitgang afwijkt.' },
      { id: 'u01.l2.q3', type: 'order', prompt: 'Zet de stappen van één ronde door de gesloten lus in volgorde.', items: ['De sensor meet de uitgang', 'De comparator vergelijkt de meting met de instelwaarde', 'De regelaar berekent een stuursignaal uit de fout', 'De actuator grijpt in op het proces'], explain: 'Meten → vergelijken → beslissen → ingrijpen, en dan weer opnieuw.' },
      { id: 'u01.l2.q4', type: 'mc', prompt: 'Hoe heet het onderdeel dat instelwaarde en meetwaarde van elkaar aftrekt?', options: ['Comparator', 'Actuator', 'Sensor', 'Proces'], answer: 0, explain: 'De comparator (vergelijker) levert de fout $e$.' },
      { id: 'u01.l2.q5', type: 'tf', statement: String.raw`Met eindige $G$ en $K$ (beide positief) is $\frac{GK}{1+GK}$ nooit precies 1.`, answer: true, explain: 'De teller is altijd 1 kleiner dan de noemer. Met een grote $K$ kom je er wel heel dicht bij.' },
      { id: 'u01.l2.q6', type: 'fill', text: 'Bij tegenkoppeling wordt het meetsignaal {0} de instelwaarde. Het verschil heet de {1}.', blanks: [{ options: ['afgetrokken van', 'opgeteld bij', 'vermenigvuldigd met'], answer: 0 }, { options: ['fout', 'storing', 'versterking'], answer: 0 }], explain: String.raw`$e = r - z$.` }
    ],
    generators: [
      { id: 'u01.g.openclosed', title: 'Open of gesloten lus?', weight: 3, variety: 12, gen: function (R) {
        var s = R.pick(LOOPS);
        return { type: 'mc', fixedOrder: true, prompt: s[0] + ' Open of gesloten lus?', options: ['Open lus', 'Gesloten lus'], answer: s[1] ? 1 : 0, explain: s[2] };
      } },
      { id: 'u01.g.openmodel', title: 'Open lus met verkeerd model', weight: 2, gen: function (R) {
        var model = R.int(30, 60), real = model;
        for (var i = 0; i < 20 && real === model; i++) real = R.int(25, 70);
        var r = R.pick([50, 60, 80, 100]);
        var y = r * real / model;
        return { type: 'num', unit: 'km/u', prompt: String.raw`Open lus: je model zegt dat elke cm gaspedaal ${model} km/u oplevert, dus je geeft precies genoeg gas voor ${r} km/u. In werkelijkheid levert elke cm ${real} km/u. Welke snelheid haal je?`, answer: y, explain: String.raw`Pedaal: $u=\frac{${r}}{${model}}$ cm. Werkelijk: $y=${real}\cdot\frac{${r}}{${model}}=${F.num(y)}$ km/u. De modelfout komt volledig in de uitgang terecht.` };
      } },
      { id: 'u01.g.closedgain', title: 'Gesloten lus met versterking', weight: 2, gen: function (R) {
        var G = R.pick([2, 4, 5, 8, 10, 20, 40, 50]), K = R.pick([0.5, 1, 2, 5, 10]), r = R.pick([10, 50, 60, 100]);
        var y = r * G * K / (1 + G * K);
        return { type: 'num', prompt: String.raw`Gesloten lus met $y=Gu$ en $u=K(r-y)$. Gegeven $G=${F.num(G)}$, $K=${F.num(K)}$ en $r=${r}$. Bereken $y$.`, answer: y, tol: { rel: 0.01 }, explain: String.raw`$y=\frac{GK}{1+GK}r=\frac{${F.num(G * K)}}{${F.num(1 + G * K)}}\cdot${r}=${F.num(y)}$. De fout is $r-y=${F.num(r - y)}$.` };
      } },
      { id: 'u01.g.robust', title: 'Gevoeligheid voor procesverandering', weight: 1, gen: function (R) {
        var G = R.pick([5, 10, 20]), K = R.pick([2, 5, 10]), p = R.pick([10, 20, 30, 40]);
        var g2 = G * (1 - p / 100);
        var a = G * K / (1 + G * K), b = g2 * K / (1 + g2 * K);
        var change = (a - b) / a * 100;
        return { type: 'num', unit: '%', tol: { rel: 0.05 }, prompt: String.raw`In een gesloten lus is $y=\frac{GK}{1+GK}r$ met $G=${G}$ en $K=${K}$. Door slijtage daalt $G$ met ${p}%. Met hoeveel procent daalt $y$?`, answer: change, explain: String.raw`Oud: $\frac{${G * K}}{${1 + G * K}}=${F.num(a, 4)}$. Nieuw: $\frac{${F.num(g2 * K)}}{${F.num(1 + g2 * K)}}=${F.num(b, 4)}$. Daling: ${F.num(change)}% (in open lus zou dat ${p}% zijn).` };
      } }
    ]
  };

  var l3 = {
    id: 'u01.l3', title: 'Onderdelen van de regelkring', minutes: 12, exam: 1, size: 10,
    theory: [
      { title: 'De vaste rolverdeling', html: P.fig('loop', { c: 'regelaar', g: 'proces', h: 'sensor', r: 'r', y: 'y', e: 'e', z: 'z', d: 'v' }) + String.raw`<ul><li><b>Instelwaarde</b> (setpoint) $r$: wat je wilt.</li><li><b>Comparator</b>: $e = r - z$.</li><li><b>Regelaar</b> (controller): berekent het stuursignaal (aan/uit of traploos).</li><li><b>Actuator</b> (stuurorgaan): klep, motor, verwarmingselement.</li><li><b>Proces</b> (regelobject, plant): wat je beïnvloedt.</li><li><b>Sensor</b> (gever): zet de fysische grootheid om in een (elektrisch) meetsignaal $z$.</li><li><b>Storing</b> $v$ (disturbance): ongewenste invloed van buiten.</li></ul>` },
      { title: 'Voorbeeld: verwarming', html: String.raw`<p>Instelwaarde 20 °C → de comparator vergelijkt met de voeler → de regelaar schakelt de ketel (actuator) → de kamer (proces) warmt op → de voeler meet opnieuw. Een open raam is de storing.</p>` }
    ],
    questions: [
      { id: 'u01.l3.q1', type: 'fill', text: 'De {0} meet de uitgang, de {1} bepaalt het verschil met de instelwaarde, de {2} berekent het stuursignaal en de {3} voert de ingreep uit.', blanks: [{ options: ['sensor', 'actuator', 'regelaar', 'comparator'], answer: 0 }, { options: ['sensor', 'actuator', 'regelaar', 'comparator'], answer: 3 }, { options: ['sensor', 'actuator', 'regelaar', 'comparator'], answer: 2 }, { options: ['sensor', 'actuator', 'regelaar', 'comparator'], answer: 1 }], explain: 'Sensor → comparator → regelaar → actuator → proces.' },
      { id: 'u01.l3.q2', type: 'match', prompt: 'Koppel het begrip aan de Engelse term.', pairs: [['instelwaarde', 'setpoint'], ['storing', 'disturbance'], ['terugkoppeling', 'feedback'], ['regelobject', 'plant'], ['gever', 'sensor']], explain: 'Het tentamen is tweetalig, dus ken beide termen.' },
      { id: 'u01.l3.q3', type: 'mc', prompt: 'Wat doet een temperatuursensor in een regelkring?', options: ['Een fysische grootheid omzetten in een elektrisch signaal', 'De fout uitrekenen', 'Het proces verwarmen', 'De instelwaarde kiezen'], answer: 0, explain: 'De sensor vertaalt temperatuur naar spanning, weerstand of een digitale waarde.' },
      { id: 'u01.l3.q4', type: 'tf', statement: 'De actuator en de sensor zijn in het blokschema hetzelfde blok.', answer: false, explain: 'De actuator zit in de voorwaartse tak (hij grijpt in), de sensor in de terugkoppeltak (hij meet).' },
      { id: 'u01.l3.q5', type: 'mc', figure: P.fig('loop', { c: 'regelaar', g: 'proces', h: '?', r: 'r', y: 'y' }), prompt: 'Welk onderdeel hoort in de terugkoppeltak met het vraagteken?', options: ['Sensor', 'Actuator', 'Regelaar', 'Storing'], answer: 0, explain: 'De terugkoppeltak bevat de meting van de uitgang.' }
    ],
    generators: [
      { id: 'u01.g.part', title: 'Welk onderdeel is wat?', weight: 3, variety: 40, gen: function (R) {
        var s = R.pick(SYS), role = R.pick(ROLE);
        var right = s[role.key];
        var others = ROLE.filter(function (x) { return x.key !== role.key; }).map(function (x) { return s[x.key]; });
        var q = pickMc(R, 'Bij ' + s.name + ': wat is hier ' + role.q + '?', right, others, role.why + ' Hier is dat ' + right + '.');
        return q;
      } },
      { id: 'u01.g.roleof', title: 'Welke rol heeft dit onderdeel?', weight: 2, variety: 40, gen: function (R) {
        var s = R.pick(SYS), role = R.pick(ROLE);
        var names = { sensor: 'Sensor (gever)', actuator: 'Actuator', regelaar: 'Regelaar', proces: 'Proces', sp: 'Instelwaarde', pv: 'Geregelde grootheid', storing: 'Storing' };
        return pickMc(R, 'Bij ' + s.name + ': welke rol heeft <i>' + s[role.key] + '</i>?', names[role.key], ROLE.map(function (x) { return names[x.key]; }), role.why);
      } },
      { id: 'u01.g.error', title: 'Bereken de fout', weight: 1, gen: function (R) {
        var r = R.int(18, 90), z = r;
        for (var i = 0; i < 20 && z === r; i++) z = r + R.int(-12, 12);
        return { type: 'num', prompt: String.raw`De instelwaarde is $r=${r}$ en de sensor meet $z=${z}$. Hoe groot is de fout $e$ (let op het teken)?`, answer: r - z, tol: { abs: 0.001, rel: 0 }, explain: String.raw`$e=r-z=${r}-${z}=${F.num(r - z)}$.` };
      } }
    ]
  };

  var ADV = [
    ['Een toerenregeling houdt het toerental vast als de belasting toeneemt.', 'Storingen onderdrukken'],
    ['Een kamer blijft op temperatuur terwijl het buiten kouder wordt.', 'Storingen onderdrukken'],
    ['Een niveauregeling vangt een wisselend waterverbruik op.', 'Storingen onderdrukken'],
    ['De haak van een loopkraan volgt nauwkeurig de beweging van de joystick.', 'Instelwaarde volgen'],
    ['Een satellietschotel draait mee met een bewegende satelliet.', 'Instelwaarde volgen'],
    ['Het roer volgt de stand van het stuurwiel met servokracht.', 'Instelwaarde volgen'],
    ['Tegenkoppeling maakt een audioversterker sneller en minder vervormend.', 'Dynamisch gedrag verbeteren'],
    ['Actieve ruisonderdrukking in een koptelefoon verbetert de geluidsweergave.', 'Dynamisch gedrag verbeteren'],
    ['Een Segway blijft rechtop terwijl hij van zichzelf zou omvallen.', 'Een instabiel proces stabiliseren'],
    ['Een kernreactor wordt met regelstaven binnen veilige grenzen gehouden.', 'Een instabiel proces stabiliseren']
  ];

  var l4 = {
    id: 'u01.l4', title: 'Voor- en nadelen van terugkoppeling', minutes: 10, exam: 1, size: 10,
    theory: [
      { title: 'Voordelen', html: String.raw`<ul><li><b>Storingen onderdrukken</b> (disturbance rejection).</li><li><b>Instelwaarden volgen</b>: een <b>volgsysteem</b> of servosysteem (tracking).</li><li><b>Dynamisch gedrag verbeteren</b>: sneller, minder vervorming.</li><li><b>Stabiliseren</b> van een van zichzelf instabiel proces (fiets, Segway).</li></ul>` },
      { title: 'Nadelen', html: String.raw`<ul><li>Meer onderdelen, dus <b>complexer</b> en duurder.</li><li>Kans op <b>instabiliteit</b>: door vertraging kan tegenkoppeling in meekoppeling veranderen.</li><li>Je bent <b>afhankelijk van de sensor</b>: een foute meting wordt trouw "weggeregeld".</li></ul><p>Terugkoppeling is geen kunstmatige intelligentie: de regelaar volgt alleen zijn vaste rekenregel.</p>` },
      { title: 'Twee soorten opdrachten', html: String.raw`<p>Een regeling heeft meestal twee doelen: <b>reageren op een nieuwe instelwaarde</b> (volgen) en <b>storingen compenseren</b>. Wat het beste is voor het ene, is vaak niet het beste voor het andere.</p>` }
    ],
    questions: [
      { id: 'u01.l4.q1', type: 'multi', prompt: 'Welke zijn voordelen van terugkoppeling?', options: ['Minder gevoelig voor storingen', 'Minder onderdelen nodig', 'Een instabiel proces kan stabiel worden', 'Nooit meer kans op trillen'], answer: [0, 2], explain: 'Feedback vraagt juist extra onderdelen en kan zelf oscillatie veroorzaken.' },
      { id: 'u01.l4.q2', type: 'tf', statement: 'Een teruggekoppeld systeem kan instabiel worden terwijl het proces zelf stabiel is.', answer: true, explain: 'Veel versterking plus vertraging maakt van tegenkoppeling effectief meekoppeling.' },
      { id: 'u01.l4.q3', type: 'tf', statement: 'Als de sensor 2 °C te laag meet, merkt een gesloten-lusregeling dat zelf en corrigeert ze die fout.', answer: false, explain: 'De regelaar vertrouwt de sensor volledig; de werkelijke temperatuur komt dan te hoog uit.' },
      { id: 'u01.l4.q4', type: 'multi', prompt: 'Welke zijn nadelen van terugkoppeling?', options: ['Complexer systeem', 'Risico op instabiliteit', 'Afhankelijk van goede sensoren', 'Kan geen instelwaarde volgen'], answer: [0, 1, 2], explain: 'Volgen van de instelwaarde is juist een voordeel.' },
      { id: 'u01.l4.q5', type: 'mc', prompt: 'Wat is een servosysteem (volgsysteem)?', options: ['Een regeling die een veranderende instelwaarde moet volgen', 'Een open-lusbesturing met tijdklok', 'Een regeling zonder sensor', 'Een systeem dat alleen storingen veroorzaakt'], answer: 0, explain: 'Bij tracking ligt de nadruk op het volgen van de setpointverandering.' }
    ],
    generators: [
      { id: 'u01.g.advantage', title: 'Welk voordeel zie je?', weight: 2, variety: 8, gen: function (R) {
        var s = R.pick(ADV);
        return pickMc(R, s[0] + ' Welk voordeel van terugkoppeling is dit vooral?', s[1], ['Storingen onderdrukken', 'Instelwaarde volgen', 'Dynamisch gedrag verbeteren', 'Een instabiel proces stabiliseren'], 'Hier draait het om: ' + s[1].toLowerCase() + '.');
      } },
      { id: 'u01.g.servo', title: 'Volgen of storing?', weight: 2, variety: 8, gen: function (R) {
        var s = R.pick(SYS), isSp = R.bool();
        var what = isSp ? 'je verandert ' + s.sp.replace(/^de ingestelde.*$/, 'de ingestelde temperatuur') : 'er treedt iets op: ' + s.storing;
        return { type: 'mc', fixedOrder: true, prompt: 'Bij ' + s.name + ' ' + what + '. Wat moet de regeling nu vooral doen?', options: ['Een nieuwe instelwaarde volgen', 'Een storing compenseren'], answer: isSp ? 0 : 1, explain: isSp ? 'De gewenste waarde verandert: volggedrag (tracking).' : 'De instelwaarde blijft gelijk, maar iets van buiten verstoort de uitgang.' };
      } },
      { id: 'u01.g.sensorfault', title: 'Een sensor met afwijking', weight: 2, gen: function (R) {
        var r = R.pick([18, 20, 21, 40, 60, 180]), off = R.int(1, 6) * R.sign();
        return { type: 'num', unit: '°C', tol: { abs: 0.05, rel: 0 }, prompt: String.raw`Een regeling met I-actie maakt de <i>gemeten</i> temperatuur precies gelijk aan de instelwaarde van ${r} °C. De sensor geeft echter ${F.num(Math.abs(off))} °C te ${off > 0 ? 'veel' : 'weinig'} aan. Wat is de werkelijke temperatuur?`, answer: r - off, explain: String.raw`Gemeten = werkelijk ${off > 0 ? '+' : '−'} ${F.num(Math.abs(off))} = ${r}, dus werkelijk = ${F.num(r - off)} °C. De regeling is nooit beter dan haar sensor.` };
      } }
    ]
  };

  var DESIGN = ['Regeldoelen vaststellen', 'Bepalen welke grootheden geregeld worden', 'Specificaties opstellen', 'Opbouw van het systeem kiezen (sensor, actuator)', 'Model maken van proces, actuator en sensor', 'Regelaar kiezen met instelbare parameters', 'Parameters optimaliseren en het gedrag analyseren'];

  var l5 = {
    id: 'u01.l5', title: 'Geschiedenis en toepassingen', minutes: 9, exam: 0, size: 8,
    theory: [
      { title: 'Van vlotter tot robot', html: String.raw`<p>Al oude waterklokken hielden met een vlotter een constant peil vast. De bekende doorbraak is de <b>regulator van Watt</b> (1769): twee draaiende kogels gaan bij een hoger toerental verder uit elkaar en knijpen de stoomklep dicht. Sensor, regelaar en actuator in één mechaniek.</p><p>Daarna: Maxwell (1868, wiskundige beschrijving), Black (1927, tegengekoppelde versterker), <b>Bode</b> en <b>Nyquist</b> (frequentiedomein en stabiliteit), industriële robots (jaren 1950–60), toestandsmodellen en robuuste regeling, en nu autonome voertuigen.</p>` },
      { title: 'Het ontwerpproces', html: '<ol>' + DESIGN.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol><p>Voldoet het resultaat niet aan de specificaties, dan ga je <b>terug</b> (andere opbouw, ander model of andere regelaar). Ontwerpen is dus iteratief.</p>' }
    ],
    questions: [
      { id: 'u01.l5.q1', type: 'flash', front: 'Wat doet de vliegkogelregulator van Watt?', back: 'Draait de machine te snel, dan zwaaien de kogels naar buiten en wordt de stoomklep verder dichtgedraaid.', explain: 'Een klassiek voorbeeld van mechanische tegenkoppeling.' },
      { id: 'u01.l5.q2', type: 'mc', prompt: 'Wie is vooral bekend van het stabiliteitscriterium in het frequentiedomein?', options: ['Nyquist', 'Ford', 'Watt', 'Devol'], answer: 0, explain: 'Het Nyquistcriterium komt later in dit vak terug.' },
      { id: 'u01.l5.q3', type: 'mc', prompt: 'Waar was de tegengekoppelde versterker van Black voor bedoeld?', options: ['Elektronische versterking nauwkeurig en stabiel maken', 'Stoommachines sneller maken', 'Robots programmeren', 'Satellieten lanceren'], answer: 0, explain: 'Tegenkoppeling maakt de versterking veel minder afhankelijk van onnauwkeurige onderdelen.' },
      { id: 'u01.l5.q4', type: 'order', prompt: 'Zet de eerste stappen van het ontwerpproces in volgorde.', items: DESIGN.slice(0, 5), explain: 'Eerst weten wat je wilt, dan pas modelleren en een regelaar ontwerpen.' },
      { id: 'u01.l5.q5', type: 'tf', statement: 'Haalt het ontwerp de specificaties niet, dan doorloop je een deel van het ontwerpproces opnieuw.', answer: true, explain: 'Regeltechnisch ontwerpen is iteratief.' }
    ],
    generators: [
      { id: 'u01.g.histmatch', title: 'Jaartallen koppelen', weight: 1, gen: function (R) {
        var items = R.sample(HIST, 4);
        return { type: 'match', prompt: 'Koppel de gebeurtenis aan het jaartal.', pairs: items.map(function (x) { return [x[1], String(x[0])]; }), explain: items.slice().sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[0] + ': ' + x[1]; }).join('<br>') };
      } },
      { id: 'u01.g.historder', title: 'Chronologie', weight: 1, gen: function (R) {
        var items = R.sample(HIST, 4).sort(function (a, b) { return a[0] - b[0]; });
        return { type: 'order', prompt: 'Zet in chronologische volgorde (oudste eerst).', items: items.map(function (x) { return x[1]; }), explain: items.map(function (x) { return x[0] + ': ' + x[1]; }).join('<br>') };
      } },
      { id: 'u01.g.design', title: 'Ontwerpstappen', weight: 1, gen: function (R) {
        var i = R.int(0, DESIGN.length - 2);
        return pickMc(R, 'Welke ontwerpstap volgt direct op <i>' + DESIGN[i] + '</i>?', DESIGN[i + 1], DESIGN.filter(function (x) { return x !== DESIGN[i]; }), 'Volgorde: ' + DESIGN.join(' → ') + '.');
      } }
    ]
  };

  DS.registerUnit({
    id: 'u01', order: 1, title: 'Wat is regeltechniek?', subtitle: 'Meten, vergelijken, bijsturen', color: '#58CC02',
    icon: '⟲', track: 'exam', examWeight: 1,
    lessons: [l1, l2, l3, l4, l5]
  });
})();
