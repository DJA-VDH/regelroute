/* u17 — Practica en project (zijpad) */
(function () {
  'use strict';
  var F = DS.F, P = DS.P;

  function n(x) { return F.num(Math.abs(x) < 1e-12 ? 0 : x, 4); }
  function si(x, u) { return F.si(x, u, 4); }
  function numq(prompt, answer, explain, unit, tol) {
    var q = { type: 'num', prompt: prompt, answer: answer, tol: tol || { rel: 0.02 }, explain: explain };
    if (unit) q.unit = unit;
    return q;
  }
  /* multiple choice from a fixed table of [situation, optionIndex, reason] */
  function fromTable(R, intro, options, table) {
    var row = R.pick(table);
    return { type: 'mc', fixedOrder: true, prompt: intro + ' <b>' + row[0] + '</b>', options: options.slice(), answer: row[1], explain: row[2] };
  }

  /* ---------- 1. overview ---------- */
  var l1 = {
    id: 'u17.l1', title: 'De vijf practica', minutes: 6, exam: 0,
    theory: [
      { title: 'Welke practica?', html: '<ol><li>LTspice: installatie en PID-simulatie</li><li>DC-motor: parameters meten</li><li>Analoge PID: je printplaat doormeten</li><li>Mechanica (tips &amp; tricks): je opstelling en versterker testen</li><li>PID-tuning: alles samen afstellen</li></ol><p>Er is daarvoor ook een introductiebijeenkomst.</p>' },
      { title: 'Voldoende halen', html: '<p>Elk practicum heeft een <b>pre-assessment</b> (vooraf, als voorbereiding), de practicumsessie zelf en een <b>post-assessment</b>.</p><ul><li>Aanwezig zijn én actief meedoen (de docent vinkt je af)</li><li>Post-assessment: minstens <b>80 %</b>; je mag zo vaak als je wilt opnieuw</li><li>Alle practica moeten een pass zijn; afronden vóór 2027</li></ul><p>Gemist? Doe het practicum in eigen tijd, documenteer wat je deed en laat dat zien op de inhaalsessie in <b>week 4</b>. Kun je niet komen, neem dan contact op met je docent.</p>' }
    ],
    questions: [
      { id: 'u17.l1.q1', type: 'mc', prompt: 'Welke score heb je minimaal nodig voor een post-assessment?', options: ['80 %', '55 %', '70 %', '100 %'], answer: 0, explain: 'Een pass is 80 % of hoger.' },
      { id: 'u17.l1.q2', type: 'tf', statement: 'Een onvoldoende post-assessment mag je opnieuw maken.', answer: true, explain: 'Zo vaak als nodig, tot je een pass hebt.' },
      { id: 'u17.l1.q3', type: 'tf', statement: 'Als je gemiddeld over alle practica voldoende scoort, mag je er één missen.', answer: false, explain: 'Elk practicum moet afzonderlijk een pass zijn.' },
      { id: 'u17.l1.q4', type: 'mc', prompt: 'Wanneer maak je de pre-assessment?', options: ['Vóór het practicum begint', 'Tijdens de pauze van het practicum', 'Na de post-assessment', 'Alleen bij een herkansing'], answer: 0, explain: 'De pre-assessment is je voorbereiding.' },
      { id: 'u17.l1.q5', type: 'order', prompt: 'Zet de practica in de geplande volgorde.', items: ['LTspice installeren en PID simuleren', 'DC-motorpracticum', 'Analoge PID doormeten', 'Mechanica controleren', 'PID-tuning van het geheel'], explain: 'Eerst simuleren en componenten leren kennen, dan bouwen, dan afstellen.' },
      { id: 'u17.l1.q6', type: 'multi', prompt: 'Je hebt een practicum gemist. Wat moet je doen?', options: ['Het in eigen tijd uitvoeren', 'Documenteren wat je hebt gedaan', 'Het laten zien op de inhaalsessie in week 4', 'Alleen de post-assessment van een klasgenoot kopiëren'], answer: [0, 1, 2], explain: 'Zelf doen, vastleggen en tonen op de inhaalsessie.' }
    ],
    generators: [
      { id: 'u17.g.passcheck', title: 'Pass of niet?', weight: 1, gen: function (R) {
        var total = R.pick([10, 15, 20, 25]), good = R.int(Math.floor(total * 0.6), total);
        var attended = R.bool(0.75), pct = good / total * 100, pass = attended && pct >= 80 - 1e-9;
        return { type: 'tf', statement: 'Je was ' + (attended ? 'aanwezig en actief' : '<b>niet</b> aanwezig (en hebt niets ingehaald)') + ' en haalde ' + good + ' van de ' + total + ' punten op de post-assessment. Is dit practicum nu een pass?', answer: pass,
          explain: 'Score: ' + n(pct) + ' %. ' + (pass ? 'Aanwezig en minstens 80 %: pass.' : (attended ? 'Onder de 80 %: opnieuw proberen.' : 'Zonder deelname geen pass.')) };
      } },
      { id: 'u17.g.minscore', title: 'Hoeveel goed nodig?', weight: 1, gen: function (R) {
        var total = R.int(8, 40), need = Math.ceil(total * 0.8 - 1e-9);
        return numq('Een post-assessment heeft ' + total + ' vragen van elk 1 punt. Hoeveel moet je er minimaal goed hebben voor een pass?', need,
          '80 % van ' + total + ' = ' + n(total * 0.8) + ', naar boven afgerond: ' + need + '.', '', { rel: 0, abs: 0.4 });
      } }
    ]
  };

  /* ---------- 2. LTspice ---------- */
  var l2 = {
    id: 'u17.l2', title: 'Simuleren met LTspice', minutes: 12, exam: 1,
    theory: [
      { title: 'Werken met LTspice', html: '<p>LTspice is een gratis schakelingsimulator (Windows en macOS). Je tekent een schema, kiest een analyse en bekijkt spanningen als in een oscilloscoop.</p><ul><li>Altijd een <b>ground</b> plaatsen en de opamps van voeding voorzien (bijv. ±12 of ±15 V)</li><li><code>SINE(offset amplitude frequentie)</code> als signaalbron</li><li><code>.tran 0 500m</code>: tijdsimulatie van 500 ms</li><li>Let op: <code>m</code> of <code>M</code> is milli; mega schrijf je als <code>Meg</code></li></ul><p>Voorbereiding: installeren, updaten, theorie lezen en de simulatiebestanden downloaden.</p>' },
      { title: 'P, I en D als schakeling', html: String.raw`<p>Met een inverterende opamp:</p>$$G_P=-\frac{R_f}{R_{in}}$$$$u_I=-\frac{1}{RC}\int u_{in}\,dt$$$$u_D=-RC\,\frac{du_{in}}{dt}$$<p>Voor een sinus met frequentie $f$ ($\omega=2\pi f$): versterking van de integrator $\frac{1}{\omega RC}$, van de differentiator $\omega RC$. Fase (inclusief inversie): P 180°, I $+90°$, D $-90°$.</p>` },
      { title: 'Praktische verfijningen', html: '<ul><li>Een <b>ideale integrator</b> loopt weg door de kleinste offset. Een grote weerstand parallel aan C (<b>bleeder</b>) begrenst de DC-versterking.</li><li>Een <b>ideale differentiator</b> versterkt ruis en kan oscilleren. Een filter (weerstand in serie met de ingangs-C en/of condensator over de terugkoppeling) maakt er een laagdoorlaat bij.</li><li>Met de optelschakelingen meng je P, I en D als op een mengpaneel.</li></ul>' }
    ],
    questions: [
      { id: 'u17.l2.q1', type: 'mc', prompt: 'Je typt in LTspice <code>1M</code> als weerstandswaarde. Wat krijg je?', options: ['1 mΩ (milli)', '1 MΩ (mega)', '1 Ω', 'Een foutmelding'], answer: 0, explain: 'LTspice is niet hoofdlettergevoelig: M = milli. Gebruik 1Meg voor 1 MΩ.' },
      { id: 'u17.l2.q2', type: 'mc', prompt: 'Waarvoor dient de weerstand parallel aan de condensator van een integrator?', options: ['Hij begrenst de DC-versterking, zodat de uitgang niet wegloopt', 'Hij maakt de integrator tot differentiator', 'Hij levert stroom aan de motor', 'Hij vervangt de voeding van de opamp'], answer: 0, explain: 'Zonder bleeder integreert de schakeling elke offset tot de uitgang vastloopt.' },
      { id: 'u17.l2.q3', type: 'mc', prompt: 'Waarom zet je een laagdoorlaatfilter bij de D-actie?', options: ['De differentiator versterkt hoogfrequente ruis sterk', 'De D-actie is te traag', 'Anders is er geen setpoint', 'Om de P-versterking te verdubbelen'], answer: 0, explain: 'De versterking ωRC stijgt met de frequentie.' },
      { id: 'u17.l2.q4', type: 'match', prompt: 'Koppel de LTspice-invoer aan de betekenis.', pairs: [['<code>SINE(0 5 10)</code>', 'sinus met amplitude 5 V, 10 Hz, zonder offset'], ['<code>.tran 0 2s</code>', 'tijdsimulatie van 2 seconden'], ['<code>200n</code>', '200 nanofarad of -henry'], ['<code>100k</code>', 'honderdduizend']], explain: 'SINE(offset amplitude frequentie); .tran start de tijdanalyse; n = 10⁻⁹, k = 10³.' },
      { id: 'u17.l2.q5', type: 'tf', statement: 'Een LTspice-schema heeft minstens één ground-knoop nodig.', answer: true, explain: 'Alle spanningen worden ten opzichte van ground berekend.' },
      { id: 'u17.l2.q6', type: 'multi', prompt: 'Wat doe je als voorbereiding op het LTspice-practicum?', options: ['LTspice installeren en updaten', 'De theorie over PID en simuleren bestuderen', 'De simulatiebestanden downloaden en bekijken', 'Alvast de motor inbouwen in je opstelling'], answer: [0, 1, 2], explain: 'Het LTspice-practicum gaat over simulatie, niet over de mechanica.' },
      { id: 'u17.l2.q7', type: 'fill', text: 'Bij een inverterende integrator loopt de uitgang {0} voor op de ingangssinus; bij een inverterende differentiator loopt hij {1} achter.', blanks: [{ options: ['90°', '180°', '0°'], answer: 0 }, { options: ['90°', '180°', '45°'], answer: 0 }], explain: '−1/(jωRC) = +j/(ωRC): +90°. −jωRC: −90°.' },
      { id: 'u17.l2.q8', type: 'num', prompt: 'Een differentiator heeft $C=200$ nF aan de ingang en $R=100$ kΩ in de terugkoppeling. In serie met C staat $R_s=1$ kΩ. Wat is de maximale versterking bij hoge frequenties (absolute waarde)?', answer: 100, explain: 'Bij hoge frequenties is C bijna een kortsluiting, dus |H| = R / R_s = 100 kΩ / 1 kΩ = 100. De serieweerstand begrenst zo de ruisversterking.' },
      { id: 'u17.l2.q9', type: 'num', unit: 'Hz', prompt: 'Achter de D-trap zit een laagdoorlaatfilter met $R=10$ kΩ en $C=220$ nF. Wat is de kantelfrequentie?', answer: 72.3, explain: 'f = 1 / (2πRC) = 1 / (2π · 10·10³ · 220·10⁻⁹) ≈ 72,3 Hz.' }
    ],
    generators: [
      { id: 'u17.g.intamp', title: 'Amplitude uit de integrator', weight: 3, gen: function (R) {
        var Rv = R.pick([10e3, 22e3, 47e3, 100e3]), C = R.pick([0.1e-6, 0.22e-6, 0.47e-6, 1e-6]), f = R.pick([5, 10, 20, 50, 100]), A = R.pick([0.5, 1, 2, 5]);
        var out = A / (2 * Math.PI * f * Rv * C);
        return numq(String.raw`Ideale integrator met $R=${si(Rv, 'Ω')}$ en $C=${si(C, 'F')}$. Ingang: sinus van ${n(f)} Hz met amplitude ${n(A)} V. Bereken de uitgangsamplitude (voeding even niet meegerekend).`, out,
          String.raw`$U_o=\frac{U_i}{2\pi f RC}=\frac{${n(A)}}{2\pi\cdot${n(f)}\cdot${n(Rv * C)}}=${n(out)}$ V.`, 'V');
      } },
      { id: 'u17.g.diffamp', title: 'Amplitude uit de differentiator', weight: 3, gen: function (R) {
        var Rv = R.pick([10e3, 47e3, 100e3]), C = R.pick([47e-9, 100e-9, 200e-9, 470e-9]), f = R.pick([5, 10, 20, 50]), A = R.pick([0.5, 1, 2, 5]);
        var out = A * 2 * Math.PI * f * Rv * C;
        return numq(String.raw`Ideale differentiator met $R=${si(Rv, 'Ω')}$ en $C=${si(C, 'F')}$. Ingang: sinus van ${n(f)} Hz met amplitude ${n(A)} V. Bereken de uitgangsamplitude.`, out,
          String.raw`$U_o=2\pi f RC\cdot U_i=2\pi\cdot${n(f)}\cdot${n(Rv * C)}\cdot${n(A)}=${n(out)}$ V.`, 'V');
      } },
      { id: 'u17.g.unityf', title: 'RC bij de werkfrequentie', weight: 2, gen: function (R) {
        var f = R.pick([2, 5, 10, 20, 50, 100]), C = R.pick([0.1e-6, 0.22e-6, 0.47e-6, 1e-6, 2.2e-6]);
        var Rv = 1 / (2 * Math.PI * f * C);
        return numq(String.raw`Je wilt dat de I- en D-trap bij de werkfrequentie van ${f} Hz precies versterking 1 hebben. Welke $R$ hoort bij $C=${si(C, 'F')}$? (antwoord in Ω; k mag)`, Rv,
          String.raw`$\omega RC=1\Rightarrow R=\frac{1}{2\pi f C}=${si(Rv, 'Ω')}$.`, 'Ω');
      } },
      { id: 'u17.g.bleeder', title: 'DC-versterking met bleeder', weight: 1, gen: function (R) {
        var Rin = R.pick([10e3, 22e3, 47e3, 100e3]), Rb = R.pick([100e3, 220e3, 470e3, 1e6]), V = R.pick([0.01, 0.05, 0.1, 0.2]);
        var out = V * Rb / Rin;
        return numq(String.raw`Integrator met ingangsweerstand $${si(Rin, 'Ω')}$ en bleeder $${si(Rb, 'Ω')}$ over de condensator. Hoe groot (absolute waarde) wordt de uitgang uiteindelijk bij een DC-offset van $${si(V, 'V')}$?`, out,
          String.raw`Bij DC is de condensator open: versterking $R_b/R_{in}=${n(Rb / Rin)}$, dus $|u_o|=${n(out)}$ V.`, 'V');
      } },
      { id: 'u17.g.tran', title: 'Simulatietijd kiezen', weight: 1, gen: function (R) {
        var f = R.pick([2, 5, 10, 20, 50, 100, 200]), k = R.int(3, 10);
        var T = k / f * 1000;
        return numq(String.raw`Je bron is <code>SINE(0 5 ${f})</code> en je wilt precies ${k} perioden zien. Hoeveel <b>milliseconde</b> moet <code>.tran</code> lopen?`, T,
          String.raw`Periode $=1/${f}$ s $=${n(1000 / f)}$ ms; ${k} perioden $=${n(T)}$ ms.`, 'ms', { rel: 0.005 });
      } },
      { id: 'u17.g.wave', title: 'Herken P, I of D', weight: 2, gen: function (R) {
        var k = R.int(0, 2), A = R.pick([1, 2]), f = R.pick([1, 2, 5]), x = [], inp = [], out = [];
        var g = R.pick([1.5, 2]);
        for (var i = 0; i <= 120; i++) {
          var t = 2 / f * i / 120, w = 2 * Math.PI * f * t;
          x.push(t);
          inp.push(A * Math.sin(w));
          out.push(g * A * [-Math.sin(w), Math.cos(w), -Math.cos(w)][k]);
        }
        return { type: 'mc', fixedOrder: true,
          figure: P.line({ series: [{ x: x, y: inp, label: 'in' }, { x: x, y: out, label: 'uit', dash: true }], xlabel: 't (s)', ylabel: 'u (V)' }),
          prompt: 'Welke inverterende trap geeft deze uitgang (stippellijn)?', options: ['P (inverterende versterker)', 'I (integrator)', 'D (differentiator)'], answer: k,
          explain: ['De uitgang is precies in tegenfase (180°): een P-trap.', 'De uitgang loopt 90° vóór op de ingang: een inverterende integrator.', 'De uitgang loopt 90° achter op de ingang: een inverterende differentiator.'][k] };
      } }
    ]
  };

  /* ---------- 3. analogue PID ---------- */
  var l3 = {
    id: 'u17.l3', title: 'Analoge PID met opamps', minutes: 15, exam: 1,
    theory: [
      { title: 'De blokken op de print', html: '<ol><li><b>Comparator</b> (verschilversterker): fout = verschil tussen setpoint en sensorsignaal</li><li><b>P</b>: versterkt de fout</li><li><b>I</b>: integreert de fout</li><li><b>D</b>: differentieert de fout</li><li><b>Sommator</b>: telt P, I en D op tot de stuurspanning</li></ol><p>De setpoint komt van een potmeter en moet in hetzelfde bereik liggen als de sensor (bijv. 0 – 5 V).</p>' },
      { title: 'Formules', html: String.raw`<ul><li>Inverterend: $\abs{K_p}=\frac{R_2}{R_1}$</li><li>Niet-inverterend: $K_p=1+\frac{R_2}{R_1}$</li><li>Integrator: $T_i=RC$ (versterking $K_i=\frac{1}{RC}$)</li><li>Differentiator: $T_d=RC$ ($K_d=RC$)</li><li>Inverterende sommator: $u_o=-R_f\left(\frac{u_1}{R_1}+\frac{u_2}{R_2}+\frac{u_3}{R_3}\right)$</li></ul>` },
      { title: 'Bouwtips', html: '<ul><li>Opamps zoals de TL081 op +12 V en −12 V</li><li>10 nF ontkoppeling bij de voeding van elke opamp tegen oscilleren</li><li>Weerstanden aan de ingang van de comparator: 1 % of beter</li><li>Offset naar nul kalibreren</li><li>Meerdere trappen inverteren: houd je tekens in de gaten</li></ul>' },
      { title: 'Doormeten', html: '<p>Laat vóór het inschakelen de voedingsaansluitingen controleren. Sluit +12 V, −12 V en +5 V aan, zet de setpoint op +2,5 V en bied als sensorsignaal een sinus van 0 tot 5 V aan (amplitude 2,5 V met 2,5 V offset). Meet met de scoop de fout en de P-, I- en D-uitgangen, stel de offset van de sommator af en let op <b>oscillatie</b> en <b>clipping</b> (de uitgang kan niet voorbij de voedingsspanning).</p>' }
    ],
    questions: [
      { id: 'u17.l3.q1', type: 'order', prompt: 'Volg het signaal door een analoge PID-regelkring.', items: ['Setpoint en sensorsignaal komen binnen', 'De comparator maakt het foutsignaal', 'P-, I- en D-trappen bewerken de fout', 'De sommator telt ze op', 'Een eindversterker stuurt de motor'], explain: 'Vergelijken, bewerken, optellen, versterken.' },
      { id: 'u17.l3.q2', type: 'mc', prompt: 'Wat is clipping?', options: ['De uitgang wordt afgekapt omdat hij niet voorbij (bijna) de voedingsspanning kan', 'Het filteren van ruis', 'Het op nul zetten van de offset', 'Het omkeren van de fase'], answer: 0, explain: 'De sinus krijgt platte toppen.' },
      { id: 'u17.l3.q3', type: 'mc', prompt: 'Waarvoor dienen de 10 nF-condensatoren bij de opamps?', options: ['Ontkoppeling van de voeding, om oscillatie te voorkomen', 'Om de I-actie te maken', 'Om het setpoint op te slaan', 'Om de motor te beschermen'], answer: 0, explain: 'Een vaste goede gewoonte bij opampschakelingen.' },
      { id: 'u17.l3.q4', type: 'mc', prompt: 'Je sensor geeft 0 – 5 V. Welk bereik moet je setpoint-potmeter geven?', options: ['0 – 5 V', '−12 – +12 V', '0 – 24 V', '0 – 0,5 V'], answer: 0, explain: 'Setpoint en meetwaarde moeten vergelijkbaar zijn.' },
      { id: 'u17.l3.q5', type: 'match', prompt: 'Koppel de trap aan zijn wiskundige bewerking.', pairs: [['Comparator', 'verschil van twee signalen'], ['I-trap', 'integreren over de tijd'], ['D-trap', 'afgeleide naar de tijd'], ['Sommator', 'optellen van signalen']], explain: 'Elke opampschakeling voert één bewerking uit.' },
      { id: 'u17.l3.q6', type: 'tf', statement: 'Vóór het inschakelen laat je eerst de voedingsaansluitingen controleren.', answer: true, explain: 'Een verkeerd aangesloten voeding kan de opamps direct vernielen.' },
      { id: 'u17.l3.q7', type: 'mc', prompt: 'Je biedt een sinus aan van 0 tot 5 V. Wat stel je in op de functiegenerator?', options: ['Amplitude 2,5 V (5 Vpp) met 2,5 V DC-offset', 'Amplitude 5 V zonder offset', 'Amplitude 2,5 V zonder offset', 'Alleen 5 V DC'], answer: 0, explain: 'Midden op 2,5 V, uitslag ±2,5 V.' },
      { id: 'u17.l3.q8', type: 'mc', prompt: 'Waarom volgt na een inverterende sommator vaak een inverterende trap met versterking 1 (twee gelijke weerstanden)?', options: ['Om het minteken van de sommator op te heffen', 'Om de som te differentiëren', 'Om het vermogen voor de motor te leveren', 'Om de voedingsspanning te verhogen'], answer: 0, explain: 'De sommator geeft −(u₁+u₂+u₃); een tweede inversie maakt het weer positief.' },
      { id: 'u17.l3.q9', type: 'mc', prompt: 'Waarom plaats je de opamps op de PID-print in IC-voetjes?', options: ['Dan kun je een defecte opamp eenvoudig vervangen', 'Dat verhoogt de versterking', 'Dan is geen voeding nodig', 'Dat vervangt de ontkoppelcondensatoren'], answer: 0, explain: 'Niet solderen aan het IC zelf: bij een defect wissel je alleen de chip.' },
      { id: 'u17.l3.q10', type: 'mc', prompt: 'Waarvoor dienen de twee diodes (1N400x) op de PID-print?', options: ['Bescherming tegen een verkeerd aangesloten voeding', 'Het maken van de I-actie', 'Het gelijkrichten van het sensorsignaal', 'Het instellen van het setpoint'], answer: 0, explain: 'Let bij het monteren goed op de polariteit van de diodes.' },
      { id: 'u17.l3.q11', type: 'match', prompt: 'Koppel de led op de PID-print aan de voedingsspanning.', pairs: [['Rode led', '−12 V'], ['Groene led', '+12 V'], ['Oranje led', '+5 V']], explain: 'Bij ±12 V hoort een voorschakelweerstand van 1 kΩ, bij +5 V een van 330 Ω.' }
    ],
    generators: [
      { id: 'u17.g.kp', title: 'P-versterking uit weerstanden', weight: 3, gen: function (R) {
        var R1 = R.pick([1e3, 2.2e3, 4.7e3, 10e3, 22e3]), R2 = R.pick([10e3, 22e3, 47e3, 100e3]), inv = R.bool();
        var k = inv ? R2 / R1 : 1 + R2 / R1;
        return numq(String.raw`${inv ? 'Inverterende' : 'Niet-inverterende'} opampversterker met $R_1=${si(R1, 'Ω')}$ (ingang) en $R_2=${si(R2, 'Ω')}$ (terugkoppeling). Hoe groot is $\abs{K_p}$?`, k,
          inv ? String.raw`$\abs{K_p}=R_2/R_1=${n(k)}$.` : String.raw`$K_p=1+R_2/R_1=${n(k)}$.`);
      } },
      { id: 'u17.g.titd', title: 'Ti en Td uit R en C', weight: 3, gen: function (R) {
        var Rv = R.pick([10e3, 47e3, 100e3, 220e3, 470e3, 1e6]), C = R.pick([0.1e-6, 0.47e-6, 1e-6, 4.7e-6, 10e-6]), isI = R.bool();
        var T = Rv * C;
        return numq(String.raw`De ${isI ? 'integrator' : 'differentiator'} heeft $R=${si(Rv, 'Ω')}$ en $C=${si(C, 'F')}$. Bereken $${isI ? 'T_i' : 'T_d'}$.`, T,
          String.raw`$${isI ? 'T_i' : 'T_d'}=RC=${n(T)}$ s.`, 's');
      } },
      { id: 'u17.g.chooser', title: 'Weerstand bij gewenste Ti', weight: 2, gen: function (R) {
        var T = R.pick([0.05, 0.1, 0.2, 0.5, 1, 2, 5]), C = R.pick([0.47e-6, 1e-6, 4.7e-6, 10e-6]), isI = R.bool();
        var Rv = T / C;
        return numq(String.raw`Je wilt $${isI ? 'T_i' : 'T_d'}=${n(T)}$ s met $C=${si(C, 'F')}$. Welke weerstand heb je nodig? (Ω; k of M mag)`, Rv,
          String.raw`$R=T/C=${si(Rv, 'Ω')}$.`, 'Ω');
      } },
      { id: 'u17.g.intramp', title: 'Integrator met constante ingang', weight: 2, gen: function (R) {
        var Rv = R.pick([100e3, 220e3, 470e3, 1e6]), C = R.pick([1e-6, 2.2e-6, 10e-6]), V = R.pick([0.1, 0.2, 0.5, 1, -0.5, -1]), t = R.pick([0.1, 0.2, 0.5, 1, 2]);
        var out = -V * t / (Rv * C);
        if (Math.abs(out) > 10) { t = t / 10; out = out / 10; }
        if (Math.abs(out) > 10) { t = t / 10; out = out / 10; }
        return numq(String.raw`Inverterende integrator, $R=${si(Rv, 'Ω')}$, $C=${si(C, 'F')}$, condensator leeg. Vanaf $t=0$ staat er constant $${n(V)}$ V op de ingang. Wat is de uitgang op $t=${n(t)}$ s? (let op het teken)`, out,
          String.raw`$u_o=-\frac{1}{RC}\int u_{in}\,dt=-\frac{${n(V)}\cdot${n(t)}}{${n(Rv * C)}}=${n(out)}$ V.`, 'V', { rel: 0.02, abs: 0.001 });
      } },
      { id: 'u17.g.summer', title: 'Uitgang van de sommator', weight: 2, gen: function (R) {
        var u = [R.int(-30, 30) / 10, R.int(-20, 20) / 10, R.int(-10, 10) / 10];
        var gain = R.pick([1, 1, 2]);
        var out = -gain * (u[0] + u[1] + u[2]);
        return numq(String.raw`Inverterende sommator met drie gelijke ingangsweerstanden $R$ en $R_f=${gain === 1 ? '' : gain}R$. De uitgangen zijn $u_P=${n(u[0])}$ V, $u_I=${n(u[1])}$ V en $u_D=${n(u[2])}$ V. Bereken $u_o$.`, out,
          String.raw`$u_o=-\frac{R_f}{R}(u_P+u_I+u_D)=-${gain}\cdot(${n(u[0] + u[1] + u[2])})=${n(out)}$ V.`, 'V', { rel: 0.01, abs: 0.02 });
      } },
      { id: 'u17.g.clip', title: 'Gaat hij clippen?', weight: 1, gen: function (R) {
        var A = R.pick([0.5, 1, 1.5, 2, 2.5]), clip = R.bool();
        var k = clip ? Math.ceil(15 / A) + R.int(0, 4) : Math.max(1, Math.floor(8 / A) - R.int(0, 2));
        return { type: 'tf', statement: String.raw`Een P-trap op ±12 V versterkt ${k}× en krijgt een sinus met amplitude ${n(A)} V (zonder offset). De uitgang zal clippen.`, answer: clip,
          explain: String.raw`Ideale uitgangsamplitude: $${k}\cdot${n(A)}=${n(k * A)}$ V. ${clip ? 'Dat is meer dan de voeding van 12 V toelaat: clipping.' : 'Dat past ruim binnen de voedingsspanning.'}` };
      } },
      { id: 'u17.g.error', title: 'Foutsignaal', weight: 1, gen: function (R) {
        var sp = R.int(10, 40) / 10, y = R.int(0, 50) / 10;
        var e = sp - y;
        return numq(String.raw`Setpoint $${n(sp)}$ V, sensor $${n(y)}$ V. De comparator geeft $e=\text{setpoint}-\text{meting}$. Hoe groot is $e$?`, e,
          String.raw`$e=${n(sp)}-${n(y)}=${n(e)}$ V.`, 'V', { rel: 0.01, abs: 0.02 });
      } }
    ]
  };

  /* ---------- 4. DC motor practical ---------- */
  var l4 = {
    id: 'u17.l4', title: 'Het DC-motorpracticum', minutes: 14, exam: 1,
    theory: [
      { title: 'Doel', html: '<p>Je meet de parameters voor een wiskundig motormodel: ankerweerstand $R_a$ en -inductantie $L_a$, tegen-EMK-constante $K_e$, koppelconstante $K_t$, wrijving $b$ en traagheidsmoment $J$. Je bekijkt stationair én dynamisch gedrag (opstarten) en de invloed van een vliegwiel en tandwielkast. Aanwezigheid is verplicht; beoordeling is pass/fail. Werk in je projectgroep en toon aan het eind je resultaten.</p>' },
      { title: 'Aansluitingen', html: '<ul><li>Pin 1 en 2: motorvoeding (wit en zwart), <b>maximaal 9 V</b></li><li>Pin 3: ground van de tachometer</li><li>Pin 4: +5 V voor de tachometer</li><li>Pin 5/6: tachometeruitgang, <b>180 pulsen per omwenteling</b></li></ul>' },
      { title: 'Rekenregels', html: String.raw`<ul><li>$n=\frac{f}{180}\cdot60$ (toeren/min), $\omega=2\pi\frac{f}{180}$ (rad/s)</li><li>Geblokkeerde as (stilstand): $R_a\approx V/I$</li><li>Stroomopbouw bij geblokkeerde as: $\tau_e=L_a/R_a$</li><li>Draaiend, stationair: $V=I R_a+K_e\omega$</li><li>In SI-eenheden geldt $K_t=K_e$; koppel $T=K_t I$</li><li>Onbelast stationair: $K_t I_0=b\,\omega$</li></ul>` },
      { title: 'Vliegwiel en tandwielkast', html: String.raw`<p>Een <b>vliegwiel</b> vergroot $J$: de motor komt trager op toeren, de eindsnelheid blijft (bij gelijke wrijving) gelijk. Een <b>tandwielkast</b> met reductie $i$ geeft aan de uitgang $\omega/i$ en (ideaal) koppel $i\cdot T$. Een traagheid $J_L$ aan de uitgang voelt de motor als $J_L/i^2$.</p>` }
    ],
    questions: [
      { id: 'u17.l4.q1', type: 'mc', prompt: 'Wat is de maximale voedingsspanning van de motor in de opstelling?', options: ['9 V', '5 V', '12 V', '24 V'], answer: 0, explain: 'Pin 1 en 2: maximaal 9 V.' },
      { id: 'u17.l4.q2', type: 'match', prompt: 'Koppel de pinnen aan hun functie.', pairs: [['Pin 1 en 2', 'motorvoeding'], ['Pin 3', 'ground tachometer'], ['Pin 4', '+5 V tachometer'], ['Pin 5/6', 'pulsuitgang']], explain: 'Verwissel de voeding van motor en tachometer niet.' },
      { id: 'u17.l4.q3', type: 'mc', prompt: 'Waarom kun je $R_a$ goed bepalen met een geblokkeerde as?', options: ['Dan is $\\omega=0$ en dus de tegen-EMK nul', 'Dan is de inductantie oneindig', 'Dan stroomt er geen stroom', 'Dan is de wrijving negatief'], answer: 0, explain: 'V = I·R_a + K_e·ω, met ω = 0 blijft V = I·R_a over (na het inschakelverschijnsel).' },
      { id: 'u17.l4.q4', type: 'mc', prompt: 'Wat doet een vliegwiel met de opstartrespons?', options: ['De motor komt trager op toeren', 'De motor komt sneller op toeren', 'De ankerweerstand halveert', 'De tachometer geeft meer pulsen per omwenteling'], answer: 0, explain: 'Groter J betekent een grotere mechanische tijdconstante.' },
      { id: 'u17.l4.q5', type: 'mc', prompt: 'Welk meetinstrument gebruik je om het opstarten van stroom en toerental vast te leggen?', options: ['Oscilloscoop', 'Rolmaat', 'Alleen een multimeter op DC', 'Weegschaal'], answer: 0, explain: 'Het gaat om snelle signalen in de tijd.' },
      { id: 'u17.l4.q6', type: 'tf', statement: 'Bij een tandwielreductie daalt de uitgaande snelheid en stijgt het beschikbare koppel.', answer: true, explain: 'Ideaal blijft het vermogen T·ω gelijk.' }
    ],
    generators: [
      { id: 'u17.g.rpm', title: 'Toerental uit pulsen', weight: 3, gen: function (R) {
        var f = R.int(4, 60) * 180, rad = R.bool();
        if (R.bool()) f = R.int(10, 120) * 90;
        var rps = f / 180, ans = rad ? 2 * Math.PI * rps : rps * 60;
        return numq(String.raw`De tachometer (180 pulsen per omwenteling) geeft ${n(f)} Hz. Wat is de ${rad ? 'hoeksnelheid in rad/s' : 'snelheid in toeren per minuut'}?`, ans,
          rad ? String.raw`$\omega=2\pi\cdot\frac{${n(f)}}{180}=${n(ans)}$ rad/s.` : String.raw`$n=\frac{${n(f)}}{180}\cdot60=${n(ans)}$ rpm.`, rad ? 'rad/s' : 'rpm');
      } },
      { id: 'u17.g.pulsefreq', title: 'Pulsfrequentie voorspellen', weight: 1, gen: function (R) {
        var rpm = R.int(3, 60) * 50, f = rpm / 60 * 180;
        return numq(String.raw`De motor draait ${rpm} toeren per minuut. Welke pulsfrequentie verwacht je op de scoop (180 ppr)?`, f,
          String.raw`$f=\frac{${rpm}}{60}\cdot180=${n(f)}$ Hz.`, 'Hz', { rel: 0.01 });
      } },
      { id: 'u17.g.motorparams', title: 'Parameters uit metingen', weight: 3, gen: function (R) {
        var Ra = R.int(20, 80) / 10, Vlock = R.pick([1, 1.5, 2]), Il = Vlock / Ra;
        var V = R.pick([5, 6, 7, 8, 9]), I0 = R.int(5, 20) / 100, w = R.int(150, 600);
        var Ke = (V - I0 * Ra) / w, b = Ke * I0 / w;
        return { type: 'steps', intro: String.raw`<p>Meting 1 (as geblokkeerd): $V=${n(Vlock)}$ V, $I=${F.num(Il, 4)}$ A.<br>Meting 2 (onbelast draaiend): $V=${V}$ V, $I_0=${n(I0)}$ A, $\omega=${w}$ rad/s.</p>`,
          parts: [
            { type: 'num', prompt: 'Bereken $R_a$ (Ω).', answer: Ra, unit: 'Ω', tol: { rel: 0.02 } },
            { type: 'num', prompt: 'Bereken $K_e$ (V·s/rad).', answer: Ke, tol: { rel: 0.02 } },
            { type: 'num', prompt: 'Bereken het wrijvingskoppel $K_t I_0$ (Nm).', answer: Ke * I0, tol: { rel: 0.03 } },
            { type: 'num', prompt: 'Bereken $b$ (Nm·s/rad), aangenomen dat de wrijving visceus is.', answer: b, tol: { rel: 0.03 } }
          ],
          explain: String.raw`$R_a=V/I=${n(Ra)}$ Ω. $K_e=\frac{V-I_0R_a}{\omega}=${n(Ke)}$. Met $K_t=K_e$: $T_w=${n(Ke * I0)}$ Nm en $b=T_w/\omega=${n(b)}$.` };
      } },
      { id: 'u17.g.la', title: 'Inductantie uit de stroomopbouw', weight: 2, gen: function (R) {
        var Ra = R.int(2, 12), tau = R.pick([0.2, 0.4, 0.5, 0.8, 1, 1.5, 2]);
        var L = Ra * tau * 1e-3;
        return numq(String.raw`Bij geblokkeerde as en een spanningsstap bereikt de stroom 63 % van zijn eindwaarde na ${n(tau)} ms. $R_a=${Ra}$ Ω. Bereken $L_a$ in <b>mH</b>.`, Ra * tau,
          String.raw`$\tau_e=L_a/R_a$, dus $L_a=\tau_e R_a=${n(tau)}\text{ ms}\cdot${Ra}=${n(L * 1000)}$ mH.`, 'mH');
      } },
      { id: 'u17.g.inertia', title: 'J uit de mechanische tijdconstante', weight: 1, gen: function (R) {
        var Ra = R.int(3, 8), K = R.pick([0.01, 0.015, 0.02, 0.03]), tm = R.pick([0.05, 0.08, 0.1, 0.15, 0.2]);
        var J = tm * K * K / Ra;
        return numq(String.raw`Verwaarloos $L_a$ en wrijving: dan is $\tau_m=\frac{J R_a}{K_t K_e}$. Gemeten: $\tau_m=${n(tm)}$ s, $R_a=${Ra}$ Ω, $K_t=K_e=${n(K)}$. Bereken $J$ (kg·m²).`, J,
          String.raw`$J=\frac{\tau_m K_tK_e}{R_a}=\frac{${n(tm)}\cdot${n(K)}^2}{${Ra}}=${F.num(J, 3)}$ kg·m².`, '');
      } },
      { id: 'u17.g.gear', title: 'Tandwielkast', weight: 2, gen: function (R) {
        var i = R.pick([4, 10, 20, 30, 50, 75]), kind = R.int(0, 2);
        if (kind === 0) {
          var rpm = R.int(20, 90) * 100;
          return numq(String.raw`Motor draait ${rpm} rpm, reductie $i=${i}$. Toerental van de uitgaande as?`, rpm / i, String.raw`$${rpm}/${i}=${n(rpm / i)}$ rpm.`, 'rpm');
        }
        if (kind === 1) {
          var T = R.int(2, 30) / 100;
          return numq(String.raw`Motorkoppel ${n(T)} Nm, ideale reductie $i=${i}$. Koppel aan de uitgang?`, T * i, String.raw`$i\cdot T=${i}\cdot${n(T)}=${n(T * i)}$ Nm.`, 'Nm');
        }
        var JL = R.pick([0.002, 0.005, 0.01, 0.02]);
        return numq(String.raw`Aan de uitgaande as hangt $J_L=${n(JL)}$ kg·m², reductie $i=${i}$. Welke traagheid “voelt” de motor (kg·m²)?`, JL / (i * i),
          String.raw`$J_L/i^2=${n(JL)}/${i * i}=${F.num(JL / (i * i), 3)}$ kg·m².`, '');
      } }
    ]
  };

  /* ---------- 5. mechanics, sensors, amplifier ---------- */
  var SETUPS = ['Ball and beam', 'Ventilator op een stok', 'Segway'];
  var l5 = {
    id: 'u17.l5', title: 'Mechanica, sensoren en versterker', minutes: 16, exam: 1,
    theory: [
      { title: 'Drie opstellingen', html: '<ul><li><b>Ball and beam</b>: balk op een draaipunt, borstelmotor met tandwielkast (± 85 rpm onbelast); sensor meet de positie van de bal.</li><li><b>Fan on a stick</b>: DC-motor of dronemotor (BLDC met ESC, analoog aangestuurd) tilt een arm. Hoeksensor: potmeter of encoder op het draaipunt.</li><li><b>Segway</b>: houdt zichzelf verticaal; setpoint is precies rechtop. Dit is een <b>instabiel</b> evenwicht; kantelsensor, regelaar analoog.</li></ul><p>Voor alle drie: motor kiezen, versterker bouwen, sensor kiezen. De PID-print krijg je als bouwpakket; R en C bereken of simuleer je.</p>' },
      { title: 'Goede mechanica', html: '<ul><li>Soepel, stevig en <b>zonder speling</b> (speling geeft een dode zone)</li><li>Weinig wrijving</li><li>Streef bij ball and beam naar een mechanisch stabiel evenwicht, met duidelijke relatie tussen balkhoek en balversnelling</li><li>Armlengte bepaalt het hoekbereik; de motor moet het hele bereik kunnen halen, in beide richtingen</li><li>Test met de hand: DPDT-schakelaar met middenstand “uit”</li><li>Fan on a stick: test op een labvoeding of de motor de arm kan tillen; géén contragewicht dat de arm uit zichzelf in evenwicht houdt</li></ul>' },
      { title: 'Sensoren', html: String.raw`<ul><li><b>Time-of-Flight</b>: infraroodlicht, $d=\frac{c\cdot t}{2}$; digitaal (bv. I²C), dus via een ESP32 + DAC naar analoog</li><li><b>Sharp IR</b>: triangulatie, ± 4–80 cm, analoge uitgang ± 0,4–3,0 V, <b>niet-lineair</b></li><li><b>Weerstandsrail</b>: weerstandsdraad + geleider, de stalen bal is de loper (potmeter). Richt op ± 10 mA bij 5 V. Geleider van rvs, niet aluminium (oxidelaag isoleert)</li><li><b>Ultrasoon</b> (geluid), of <b>krachtsensoren</b> onder de balk</li></ul><p>Pas op voor vertraging en PWM bij digitale sensoren: filter met een laagdoorlaat en controleer op de scoop.</p>` },
      { title: 'Waarom een versterker?', html: String.raw`<p>Een opamp levert maar enkele tientallen mA (± 20–40 mA): veel te weinig voor een motor, en overbelasten sloopt hem.</p><ul><li><b>Twee draairichtingen</b> (ball and beam, Segway): push-pull trap klasse B/AB met NPN + PNP (bv. 2N3055 + MJE2955) en symmetrische voeding. Neem de opamp-terugkoppeling ná de transistoren om de dode zone van ± 0,7 V weg te regelen.</li><li><b>Eén richting</b> (ventilator): emittervolger op 12 V, motor tussen emitter en GND, met vrijloopdiode. $h_{FE}$ is laag (± 20–70): zo nodig een stuurtransistor (Darlington).</li><li>Geen condensatoren in het signaalpad (het is een DC-signaal). Een motordriver met polariteitsschakelaar is niet geschikt.</li></ul>` }
    ],
    questions: [
      { id: 'u17.l5.q1', type: 'mc', prompt: 'Welke opstelling heeft een van nature instabiel evenwicht als setpoint?', options: ['Segway', 'Een thermostaat', 'Een watertank met overloop', 'Een RC-filter'], answer: 0, explain: 'Rechtop staan is een omgekeerde slinger: zonder regeling valt hij om.' },
      { id: 'u17.l5.q2', type: 'mc', prompt: 'Wat is het gevolg van speling bij het draaipunt?', options: ['Een dode zone, waardoor de regelaar moeilijk af te stellen is', 'Meer koppel', 'Een lineairdere sensor', 'Een snellere motor'], answer: 0, explain: 'De motor beweegt even zonder dat de balk meebeweegt.' },
      { id: 'u17.l5.q3', type: 'mc', prompt: 'Waarom neem je rvs en geen aluminium als geleidende rail?', options: ['Aluminium heeft een isolerende oxidelaag', 'Aluminium is magnetisch', 'Rvs heeft geen enkele weerstand', 'Aluminium is te zwaar'], answer: 0, explain: 'De bal moet goed elektrisch contact maken.' },
      { id: 'u17.l5.q4', type: 'multi', prompt: 'Wat geldt voor de eindtrap van de ventilator-op-een-stok?', options: ['Emittervolger is voldoende', 'Enkele voeding van 12 V', 'Vrijloopdiode over de motor', 'Grote koppelcondensator in serie met de motor'], answer: [0, 1, 2], explain: 'De motor draait één kant op; een condensator zou het DC-signaal blokkeren.' },
      { id: 'u17.l5.q5', type: 'mc', prompt: 'Hoe verwijder je de ±0,7 V dode zone van een klasse-B trap?', options: ['Opamp-terugkoppeling nemen vanaf de uitgang ná de transistoren', 'Een condensator in het signaalpad zetten', 'De voeding verlagen', 'De motor omdraaien'], answer: 0, explain: 'De opamp stuurt dan zelf zoveel extra dat de basis-emitterspanning wordt gecompenseerd.' },
      { id: 'u17.l5.q6', type: 'match', prompt: 'Koppel de sensor aan een eigenschap.', pairs: [['Time-of-Flight', 'meet de looptijd van licht, digitale uitgang'], ['Sharp IR', 'triangulatie, niet-lineaire analoge spanning'], ['Weerstandsrail', 'de bal werkt als loper van een potmeter'], ['Encoder', 'digitale hoekmeting op een as']], explain: 'Digitale uitgangen moet je voor de analoge PID omzetten naar een spanning.' },
      { id: 'u17.l5.q7', type: 'tf', statement: 'Bij fan on a stick helpt een contragewicht dat de arm vanzelf in evenwicht houdt.', answer: false, explain: 'Dan is er weinig te regelen en werkt de motor in een ongunstig gebied; niet doen.' }
    ],
    generators: [
      { id: 'u17.g.tof', title: 'Time-of-Flight', weight: 2, gen: function (R) {
        var d = R.int(5, 80) / 100, c = 3e8, tns = 2 * d / c * 1e9;
        if (R.bool()) {
          return numq(String.raw`Een ToF-sensor meet een heen-en-terugtijd van $${F.num(tns, 4)}$ ns. Hoe ver is de bal (in <b>cm</b>)? $c=3\cdot10^8$ m/s.`, d * 100,
            String.raw`$d=\frac{ct}{2}=${n(d * 100)}$ cm.`, 'cm');
        }
        return numq(String.raw`De bal ligt ${n(d * 100)} cm van de ToF-sensor. Hoe lang doet het licht over heen en terug (in <b>ns</b>)?`, tns,
          String.raw`$t=\frac{2d}{c}=${F.num(tns, 3)}$ ns.`, 'ns');
      } },
      { id: 'u17.g.ultra', title: 'Ultrasoon afstand', weight: 1, gen: function (R) {
        var ms = R.int(5, 60) / 20, d = 343 * ms / 1000 / 2 * 100;
        return numq(String.raw`Een ultrasone sensor meet een echotijd van ${n(ms)} ms. Geluidssnelheid 343 m/s. Afstand in <b>cm</b>?`, d,
          String.raw`$d=\frac{343\cdot${n(ms)}\cdot10^{-3}}{2}$ m $=${n(d)}$ cm.`, 'cm');
      } },
      { id: 'u17.g.rail', title: 'Weerstandsrail', weight: 2, gen: function (R) {
        var Vs = R.pick([3.3, 5, 9]), L = R.pick([30, 40, 50, 60]);
        if (R.bool()) {
          var x = R.int(2, L - 2), V = Vs * x / L;
          return numq(String.raw`De rail van ${L} cm werkt als lineaire potmeter op ${n(Vs)} V. Je meet op de loper (bal) $${F.num(V, 4)}$ V. Op hoeveel cm vanaf het ground-einde ligt de bal?`, x,
            String.raw`$x=\frac{U}{U_s}L=${n(x)}$ cm.`, 'cm', { rel: 0.01, abs: 0.1 });
        }
        var I = R.pick([5, 8, 10, 15, 20]);
        return numq(String.raw`Welke railweerstand hoort bij ${I} mA door de weerstandsdraad op ${n(Vs)} V?`, Vs / (I / 1000),
          String.raw`$R=U/I=${n(Vs)}/${n(I / 1000)}=${n(Vs / I * 1000)}$ Ω.`, 'Ω');
      } },
      { id: 'u17.g.potangle', title: 'Hoek uit de potmeter', weight: 1, gen: function (R) {
        var range = R.pick([270, 300]), V = R.int(5, 45) / 10;
        var ang = V / 5 * range;
        return numq(String.raw`Een potmeter met een slag van ${range}° staat op 5 V. De loper geeft ${n(V)} V. Welke hoek (vanaf de nulstand)?`, ang,
          String.raw`$\theta=\frac{${n(V)}}{5}\cdot${range}=${n(ang)}°$.`, '°');
      } },
      { id: 'u17.g.dac', title: 'DAC van de ESP32', weight: 1, gen: function (R) {
        var code = R.int(20, 250), V = code / 255 * 3.3;
        return numq(String.raw`De 8-bit DAC van een ESP32 (0 – 3,3 V, code 0 – 255) krijgt code ${code}. Welke spanning verwacht je?`, V,
          String.raw`$U=\frac{${code}}{255}\cdot3,3=${n(V)}$ V.`, 'V');
      } },
      { id: 'u17.g.basecurrent', title: 'Kan de opamp dit aansturen?', weight: 2, gen: function (R) {
        var Im = R.pick([0.3, 0.5, 0.8, 1, 1.5, 2, 3]), hfe = R.pick([20, 30, 40, 50, 70]);
        var Ib = Im / hfe * 1000;
        return numq(String.raw`De motor trekt ${n(Im)} A door de emitter; de transistor heeft $h_{FE}=${hfe}$. Hoeveel <b>mA</b> basisstroom is ongeveer nodig? (neem $I_c\approx$ motorstroom)`, Ib,
          String.raw`$I_b\approx\frac{${n(Im)}}{${hfe}}=${n(Ib)}$ mA. ${Ib > 20 ? 'Dat is aan of over de grens van een opamp: gebruik een stuurtransistor (Darlington).' : 'Dat kan een gewone opamp nog net leveren.'}`, 'mA', { rel: 0.03 });
      } },
      { id: 'u17.g.deadzone', title: 'Dode zone van de eindtrap', weight: 1, gen: function (R) {
        var v = R.pick([-5, -3, -2, -1.2, -0.5, -0.3, 0.2, 0.4, 0.6, 1, 1.5, 2.5, 4, 6]);
        var out = Math.abs(v) <= 0.7 ? 0 : (v > 0 ? v - 0.7 : v + 0.7);
        return numq(String.raw`Klasse-B push-pull <i>zonder</i> terugkoppeling over de transistoren ($U_{BE}=0,7$ V). De ingang is $${n(v)}$ V. Wat is ongeveer de uitgang?`, out,
          Math.abs(v) <= 0.7 ? 'De ingang ligt binnen de dode zone: geen van beide transistoren geleidt, uitgang 0 V.' : String.raw`$|u_o|=|u_i|-0,7$, met hetzelfde teken: $${n(out)}$ V.`, 'V', { rel: 0.02, abs: 0.05 });
      } },
      { id: 'u17.g.setupfit', title: 'Bij welke opstelling?', weight: 1, variety: 8, gen: function (R) {
        return fromTable(R, 'Bij welke opstelling hoort dit het beste?', SETUPS, [
          ['Een sensor die de afstand tot een rollende bal meet', 0, 'De bal en balk: positie van de bal.'],
          ['Handtest met een DPDT-schakelaar met middenstand om de balk te kantelen', 0, 'Zo draai je de motor van de balk met de hand beide kanten op.'],
          ['Motor met tandwielkast van ongeveer 85 rpm die kleine hoeken van een balk maakt', 0, 'Dat is de motorkeuze voor ball and beam.'],
          ['Emittervolger omdat de motor maar één kant op hoeft', 1, 'Alleen de ventilator draait in één richting.'],
          ['Een dronemotor met ESC die een arm omhoog blaast', 1, 'Fan on a stick.'],
          ['Controleren op een labvoeding of de propeller de arm kan tillen', 1, 'Vermogenstest van de ventilatoropstelling.'],
          ['Setpoint is precies verticaal, instabiel evenwicht', 2, 'De Segway moet zichzelf rechtop houden.'],
          ['Een kantelsensor met microcontroller als digitaal-analoogomzetter, op een rijdend platform', 2, 'Segway.']
        ]);
      } },
      { id: 'u17.g.ampchoice', title: 'Welke eindtrap?', weight: 1, variety: 3, gen: function (R) {
        var k = R.int(0, 2);
        return { type: 'mc', fixedOrder: true, prompt: 'Welke versterker kies je voor: <b>' + SETUPS[k] + '</b>?', options: ['Push-pull (klasse B/AB) met symmetrische voeding', 'Emittervolger met enkele voeding', 'Alleen de opamp van de sommator'], answer: k === 1 ? 1 : 0,
          explain: k === 1 ? 'Eén draairichting: een emittervolger volstaat.' : 'De motor moet in beide richtingen draaien: push-pull. Een opamp alleen kan de stroom nooit leveren.' };
      } }
    ]
  };

  /* ---------- 6. project ---------- */
  var DOCS = ['Testplan', 'Testprotocol', 'Evaluatiehoofdstuk van het verslag'];
  var DELIV = ['Tussentijdse oplevering', 'Testplan', 'Eindoplevering', 'Reflectie'];
  var l6 = {
    id: 'u17.l6', title: 'Projectopleveringen', minutes: 14, exam: 0,
    theory: [
      { title: 'Tussentijdse oplevering (12 januari 2027)', html: '<p>Het <b>mechanische</b> systeem moet klaar en werkend zijn (elektronica nog niet). Jullie geven en krijgen feedback van andere groepen en coaches. Voldoende als: goed ontworpen, voltooid, iedereen aanwezig en actief feedback uitgewisseld. Herkansing in week 3/4 tijdens coaching, met gedocumenteerde feedback van minstens twee groepen en wat je daarmee doet.</p>' },
      { title: 'Testplan (20 januari NL, 22 januari EN)', html: '<p>Een testplan beschrijft <b>wat</b> je gaat testen om aan te tonen dat het product aan de eisen (programma van eisen) voldoet: welke normen, welke tests (functionaliteit, nauwkeurigheid, robuustheid …), welk materiaal en of dat beschikbaar is, welke fasen, welke data, steekproefgrootte, aannames, risico’s en hoe je betrouwbaar en reproduceerbaar meet.</p><p>Een <b>testprotocol</b> beschrijft stap voor stap hoe je één test uitvoert. Onderdelen test je tegen de technische specificaties, het geheel tegen de klanteisen. <b>Resultaten</b> horen niet in het protocol maar in de evaluatie.</p><p>Het testplan telt voor <b>10 %</b> van het projectcijfer; iedereen moet aanwezig zijn.</p>' },
      { title: 'Eindoplevering', html: '<p>Eén persoon levert alle documentatie in vóór <b>maandag 1 februari 2027, 9:00</b>. In week 5 demonstreer je met de hele groep het afgewerkte, werkende product; docenten stellen vragen en vullen de rubric direct in. Onvoldoende (of een hoger cijfer willen, expliciet melden): herkansing; het hoogste cijfer telt.</p>' },
      { title: 'Reflectie', html: '<p>Individueel, ongeveer een halve pagina, kritisch over je eigen bijdrage; inleveren <b>24 uur vóór</b> je laatste coachingsessie. Is hij onvoldoende of te laat: F. Anders wordt in de groep (met coach) bepaald wie boven of onder het gemiddelde zit; het <b>gemiddelde</b> van alle reflectiecijfers is gelijk aan het cijfer van de eindoplevering.</p>' }
    ],
    questions: [
      { id: 'u17.l6.q1', type: 'mc', prompt: 'Wat moet bij de tussentijdse oplevering in elk geval werken?', options: ['Het mechanische systeem', 'De complete elektronica', 'De afgestelde PID-regelaar', 'Alleen de simulatie'], answer: 0, explain: 'De elektrische onderdelen hoeven dan nog niet aanwezig te zijn.' },
      { id: 'u17.l6.q2', type: 'order', prompt: 'Zet de projectmomenten in chronologische volgorde.', items: ['Tussentijdse oplevering', 'Testplan delen', 'Documentatie eindoplevering inleveren', 'Demonstratie van het eindproduct'], explain: '12 januari, 20/22 januari, 1 februari 9:00, daarna de demonstratie in week 5.' },
      { id: 'u17.l6.q3', type: 'tf', statement: 'De meetresultaten schrijf je in het testprotocol.', answer: false, explain: 'Het protocol beschrijft de uitvoering; resultaten komen in het evaluatiehoofdstuk.' },
      { id: 'u17.l6.q4', type: 'multi', prompt: 'Wat zet je in een testplan?', options: ['Welke tests je uitvoert en waarom', 'Benodigd materiaal (hard- en software)', 'Hoe je zorgt voor reproduceerbare metingen', 'De cijfers van je groepsgenoten'], answer: [0, 1, 2], explain: 'Ook fasen, data, aannames en mogelijke problemen horen erbij.' },
      { id: 'u17.l6.q5', type: 'mc', prompt: 'Welk deel van het projectcijfer is het testplan waard?', options: ['10 %', '25 %', '50 %', '0 %, het is alleen formatief'], answer: 0, explain: '10 %, mits je aanwezig bent en meedoet.' },
      { id: 'u17.l6.q6', type: 'tf', statement: 'Na de herkansing van de eindoplevering telt altijd het laatste cijfer, ook als het lager is.', answer: false, explain: 'Het hoogste cijfer telt.' },
      { id: 'u17.l6.q7', type: 'mc', prompt: 'Wanneer lever je de persoonlijke reflectie in?', options: ['24 uur vóór je laatste coachingsessie', 'Tijdens de demonstratie', 'Een week na het tentamen', 'Samen met de tussentijdse oplevering'], answer: 0, explain: 'En neem hem mee naar de sessie.' }
    ],
    generators: [
      { id: 'u17.g.reflect', title: 'Reflectiecijfers verdelen', weight: 2, gen: function (R) {
        var G = R.int(62, 78) / 10, names = R.shuffle(['Sam', 'Noor', 'Alex', 'Robin']);
        var d = [R.int(-10, 10) / 10, R.int(-10, 10) / 10, R.int(-5, 5) / 10];
        var g = [G + d[0], G + d[1], G + d[2]];
        var last = 4 * G - g[0] - g[1] - g[2];
        return numq('De groep (4 personen) haalt een ' + F.fix(G, 1) + ' voor de eindoplevering. ' + names[0] + ' krijgt een ' + F.fix(g[0], 1) + ', ' + names[1] + ' een ' + F.fix(g[1], 1) + ' en ' + names[2] + ' een ' + F.fix(g[2], 1) + '. Welk reflectiecijfer krijgt ' + names[3] + '?', last,
          'Het gemiddelde moet ' + F.fix(G, 1) + ' blijven, dus de som is 4 × ' + F.fix(G, 1) + ' = ' + F.fix(4 * G, 1) + '. Rest: ' + F.fix(last, 1) + '.', '', { rel: 0, abs: 0.05 });
      } },
      { id: 'u17.g.testdoc', title: 'Plan, protocol of evaluatie?', weight: 2, variety: 8, gen: function (R) {
        return fromTable(R, 'Waar hoort dit thuis?', DOCS, [
          ['Een overzicht van welke soorten tests je gaat doen', 0, 'De grote lijn staat in het testplan.'],
          ['Welk materiaal je nodig hebt en of het beschikbaar is', 0, 'Dat is planning: testplan.'],
          ['Welke normen en eisen je als uitgangspunt neemt', 0, 'Testplan.'],
          ['Stap 3: zet de setpoint op 2,5 V en wacht 10 s', 1, 'Stapsgewijze uitvoering: protocol.'],
          ['Scenario: tik de bal 5 cm uit evenwicht en start de scoopmeting', 1, 'Concreet testscenario: protocol.'],
          ['Gemeten insteltijd was 3,2 s', 2, 'Een resultaat hoort in de evaluatie.'],
          ['De conclusie dat eis 4 niet gehaald is', 2, 'Beoordeling van resultaten: evaluatie.'],
          ['Een tabel met de gemeten doorschotwaarden van vijf proeven', 2, 'Meetresultaten: evaluatie.']
        ]);
      } },
      { id: 'u17.g.reqtest', title: 'Voldoet aan de eis?', weight: 2, gen: function (R) {
        var maxOS = R.pick([10, 15, 20, 25]), sp = R.pick([10, 20, 25, 40]);
        var os = R.pick([maxOS - 8, maxOS - 4, maxOS - 2, maxOS + 2, maxOS + 5, maxOS + 10]);
        var peak = sp * (1 + os / 100);
        return { type: 'tf', statement: 'Eis: doorschot maximaal ' + maxOS + ' %. Bij een sprong van 0 naar ' + sp + ' cm (eindwaarde ' + sp + ' cm) komt de bal maximaal tot ' + F.num(peak, 4) + ' cm. Is aan de eis voldaan?', answer: os <= maxOS,
          explain: 'Doorschot = (' + F.num(peak, 4) + ' − ' + sp + ') / ' + sp + ' = ' + F.num(os, 3) + ' %.' };
      } },
      { id: 'u17.g.repeat', title: 'Herhaalde metingen', weight: 1, gen: function (R) {
        var base = R.int(15, 60) / 10, v = [0, 1, 2, 3].map(function () { return Math.round((base + R.int(-4, 4) / 10) * 10) / 10; });
        var mean = (v[0] + v[1] + v[2] + v[3]) / 4;
        return numq('Voor reproduceerbaarheid meet je de insteltijd vier keer: ' + v.map(function (x) { return F.fix(x, 1); }).join(' s; ') + ' s. Wat is het gemiddelde?', mean,
          'Som gedeeld door 4: ' + F.num(mean, 4) + ' s.', 's', { rel: 0.005, abs: 0.006 });
      } },
      { id: 'u17.g.deliv', title: 'Welke oplevering?', weight: 1, variety: 8, gen: function (R) {
        return fromTable(R, 'Bij welke oplevering hoort dit?', DELIV, [
          ['Alleen de mechanica hoeft te werken', 0, 'Tussentijdse oplevering.'],
          ['Je geeft en ontvangt feedback van andere projectgroepen over de constructie', 0, 'Tussentijdse oplevering.'],
          ['Telt voor 10 % van het projectcijfer', 1, 'Het testplan.'],
          ['Gebaseerd op een sjabloon met vragen als “welke data verzamel je?”', 1, 'Het testplan.'],
          ['Documentatie inleveren op maandag 1 februari vóór 9:00', 2, 'Eindoplevering.'],
          ['Demonstratie van het werkende eindproduct in week 5', 2, 'Eindoplevering.'],
          ['Ongeveer een halve pagina over je eigen bijdrage', 3, 'Persoonlijke reflectie.'],
          ['Individueel cijfer rond het groepsgemiddelde', 3, 'Reflectie.']
        ]);
      } }
    ]
  };

  /* ---------- 7. PID tuning practical ---------- */
  var ZN = { P: { k: 0.5 }, PI: { k: 0.45, ti: 1 / 1.2 }, PID: { k: 0.6, ti: 0.5, td: 0.125 } };
  var l7 = {
    id: 'u17.l7', title: 'PID afstellen aan je opstelling', minutes: 12, exam: 1,
    theory: [
      { title: 'Met de hand naar de rand', html: '<ol><li>Zorg dat mechanica, sensor en versterker goed werken</li><li>Zet I en D uit</li><li>Verhoog $K_p$ langzaam tot de uitgang blijvend, met gelijke amplitude, oscilleert: dat is $K_c$ (ook $K_0$)</li><li>Meet de oscillatieperiode $T_p$ ($T_0$)</li><li>Reken de startwaarden uit en verfijn daarna op gevoel</li></ol>' },
      { title: 'Ziegler–Nichols', html: String.raw`<table><tr><th>Regelaar</th><th>$K_p$</th><th>$T_i$</th><th>$T_d$</th></tr><tr><td>P</td><td>$0,5K_c$</td><td>–</td><td>–</td></tr><tr><td>PI</td><td>$0,45K_c$</td><td>$T_p/1,2$</td><td>–</td></tr><tr><td>PID</td><td>$0,6K_c$</td><td>$T_p/2$</td><td>$T_p/8$</td></tr></table><p>Parallelvorm: $K_i=K_p/T_i$ en $K_d=K_p\cdot T_d$. Let op: sommige hand-outs geven andere vuistformules voor $K_i$ en $K_d$; reken op de toets met de tabel uit de theorie.</p>` },
      { title: 'Bijstellen', html: '<ul><li>Meer P: sneller en kleinere blijvende fout, maar meer doorschot en kans op instabiliteit</li><li>Meer I (kleinere $T_i$): fout sneller weg, maar slingeriger</li><li>Meer D: extra demping, maar gevoeliger voor ruis</li></ul>' }
    ],
    questions: [
      { id: 'u17.l7.q1', type: 'order', prompt: 'Zet de afstelprocedure op volgorde.', items: ['I- en D-actie uitschakelen', '$K_p$ langzaam verhogen tot blijvende oscillatie', 'Periodetijd van de oscillatie meten', 'Startwaarden uit de tabel berekenen', 'Fijnafstellen en testen'], explain: 'Dit is de experimentele methode van Ziegler en Nichols.' },
      { id: 'u17.l7.q2', type: 'mc', prompt: 'Je regelaar heeft na een setpointsprong een blijvende fout. Welke actie voeg je toe?', options: ['I-actie', 'D-actie', 'Een grotere dode zone', 'Minder P'], answer: 0, explain: 'De integrator blijft bijsturen zolang er een fout is.' },
      { id: 'u17.l7.q3', type: 'mc', prompt: 'De respons slingert veel en je signaal is schoon (weinig ruis). Wat helpt meestal?', options: ['Meer D-actie', 'Meer I-actie', 'Veel meer P', 'Een kleinere voedingsspanning voor de opamps'], answer: 0, explain: 'D reageert op de veranderingssnelheid en dempt.' },
      { id: 'u17.l7.q4', type: 'tf', statement: 'Bij het zoeken naar $K_c$ staat de integrerende actie aan.', answer: false, explain: 'Alleen P: I en D uit.' },
      { id: 'u17.l7.q5', type: 'mc', prompt: 'Wanneer kun je deze methode niet gebruiken?', options: ['Als het systeem bij geen enkele $K_p$ aan de rand van instabiliteit te brengen is', 'Als je een oscilloscoop hebt', 'Als de motor op 9 V werkt', 'Als de setpoint 2,5 V is'], answer: 0, explain: 'Blijft de fasedraaiing overal minder dan 180°, dan is er geen K_c.' },
      { id: 'u17.l7.q6', type: 'match', prompt: 'Koppel de actie aan het hoofdeffect.', pairs: [['P', 'reageert op de huidige fout'], ['I', 'verwijdert de blijvende fout'], ['D', 'anticipeert op de verandering']], explain: 'Heden, verleden, toekomst.' }
    ],
    generators: [
      { id: 'u17.g.zn', title: 'Ziegler–Nichols berekenen', weight: 3, gen: function (R) {
        var Kc = R.int(4, 40) / 2, Tp = R.int(3, 40) / 10, kind = R.pick(['P', 'PI', 'PID']), row = ZN[kind];
        var Kp = row.k * Kc;
        var asks = [['K_p', Kp, '', String.raw`$K_p=${n(row.k)}\cdot${n(Kc)}=${n(Kp)}$.`]];
        if (row.ti) asks.push(['T_i', row.ti * Tp, 's', kind === 'PI' ? String.raw`$T_i=T_p/1,2=${n(row.ti * Tp)}$ s.` : String.raw`$T_i=T_p/2=${n(row.ti * Tp)}$ s.`]);
        if (row.td) asks.push(['T_d', row.td * Tp, 's', String.raw`$T_d=T_p/8=${n(row.td * Tp)}$ s.`]);
        var a = R.pick(asks);
        return numq(String.raw`Bij $K_c=${n(Kc)}$ oscilleert je opstelling blijvend met periode $T_p=${n(Tp)}$ s. Welke $${a[0]}$ kies je voor een <b>${kind}</b>-regelaar volgens Ziegler–Nichols?`, a[1], a[3], a[2]);
      } },
      { id: 'u17.g.kikd', title: 'Parallelvorm Ki en Kd', weight: 2, gen: function (R) {
        var Kc = R.int(4, 30), Tp = R.pick([0.4, 0.5, 0.8, 1, 1.5, 2, 2.5, 4]), isI = R.bool();
        var Kp = 0.6 * Kc, Ti = Tp / 2, Td = Tp / 8, v = isI ? Kp / Ti : Kp * Td;
        return numq(String.raw`PID volgens Ziegler–Nichols met $K_c=${Kc}$ en $T_p=${n(Tp)}$ s. Bereken $${isI ? 'K_i' : 'K_d'}$ (parallelvorm).`, v,
          String.raw`$K_p=${n(Kp)}$, $T_i=${n(Ti)}$, $T_d=${n(Td)}$. ${isI ? String.raw`$K_i=K_p/T_i=${n(v)}$` : String.raw`$K_d=K_pT_d=${n(v)}$`}.`);
      } },
      { id: 'u17.g.tune', title: 'Wat doet deze aanpassing?', weight: 2, variety: 6, gen: function (R) {
        return fromTable(R, 'Wat is het meest waarschijnlijke effect van:', ['Sneller, maar meer doorschot', 'Blijvende fout verdwijnt', 'Meer demping, minder doorschot', 'Meer ruis op het stuursignaal', 'Trager en met grotere blijvende fout'], [
          ['$K_p$ flink verhogen', 0, 'Hogere lusversterking: sneller, maar slingeriger.'],
          ['I-actie toevoegen aan een P-regelaar', 1, 'De integrator werkt de restfout weg.'],
          ['D-actie toevoegen bij een schoon, slingerend signaal', 2, 'D remt snelle veranderingen.'],
          ['D-actie groot maken bij een rommelig sensorsignaal', 3, 'Differentiëren versterkt hoogfrequente ruis.'],
          ['$K_p$ flink verlagen bij een P-regelaar', 4, 'Minder lusversterking: trager en grotere restfout.'],
          ['De D-trap zonder laagdoorlaatfilter gebruiken', 3, 'Het filter beperkt juist de ruisversterking.']
        ]);
      } }
    ]
  };

  DS.registerUnit({
    id: 'u17', order: 17, title: 'Practica en project (zijpad)', subtitle: 'LTspice, motor, PID-print, mechanica en opleveringen',
    color: '#8E6C3A', icon: '🔧', track: 'practical', examWeight: 1, independent: true,
    lessons: [l1, l2, l3, l4, l5, l6, l7]
  });
})();
