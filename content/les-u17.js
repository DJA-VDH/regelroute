/* Lessen vanaf nul: practica en project. */
(function () {
  'use strict';
  var r = String.raw;
  var T = DS.teach = DS.teach || {};

  T['u17.l1'] = [
    { title: 'Wanneer heb je een practicum gehaald?', oefen: 'u17.g.passcheck', ook: 'u17.l1.q1 u17.l1.q2 u17.l1.q3 u17.l1.q4', html: r`
<p>Je hebt twee dingen nodig:</p>
<ul><li>je was <b>aanwezig en actief</b></li><li>minstens <b>80%</b> op de toets achteraf (post-assessment)</li></ul>
<p>Te laag? Dan mag je die toets opnieuw doen. Je moet <b>elk</b> practicum halen, er mag er geen missen. De pre-assessment maak je vooraf.</p>` },
    { title: 'Hoeveel vragen goed?', oefen: 'u17.g.minscore', html: r`
<p>Neem 80% en rond <b>naar boven</b> af.</p>
<p><b>Voorbeeld:</b> 12 vragen. $0{,}8\cdot12=9{,}6$, dus minstens <b>10</b>.</p>` },
    { title: 'De vijf practica', oefen: 'u17.l1.q5', ook: 'u17.l1.q6', html: r`
<ol><li>LTspice: PID nabootsen op de computer</li><li>de DC-motor</li><li>de PID van elektronica doormeten</li><li>de mechanica controleren</li><li>alles samen afstellen</li></ol>
<p>Eentje gemist? Doe het zelf, schrijf op wat je deed en laat het zien op de inhaalsessie in week 4.</p>` }
  ];

  T['u17.l2'] = [
    { title: 'LTspice: de invoer', oefen: 'u17.l2.q4', ook: 'u17.l2.q1 u17.l2.q5 u17.l2.q6', html: r`
<p>LTspice bootst een schakeling na. Letters achter een getal:</p>
<table><tr><th>je typt</th><th>betekent</th></tr><tr><td>k</td><td>duizend</td></tr><tr><td>Meg</td><td>miljoen</td></tr><tr><td>M of m</td><td>een duizendste (let op!)</td></tr><tr><td>u, n</td><td>micro, nano</td></tr></table>
<ul><li><code>SINE(0 5 10)</code>: sinus, offset 0, hoogte 5 V, 10 Hz</li><li><code>.tran 0 2s</code>: reken 2 seconden door</li></ul>
<p>Er moet altijd een <b>ground</b> in het schema staan. Vooraf: LTspice installeren, theorie lezen en de bestanden bekijken.</p>` },
    { title: 'Hoe lang simuleren?', oefen: 'u17.g.tran', html: r`
<p>Eén periode duurt $\frac1f$.</p>
<p><b>Voorbeeld:</b> 50 Hz en je wilt 4 golven. Eén golf is 20 ms, dus <b>80 ms</b>.</p>` },
    { title: 'De integrator', oefen: 'u17.g.intamp', html: r`
<p>Een schakeling die optelt in de tijd. De hoogte van de sinus eruit:</p>
<p>$$U_o=\frac{U_i}{2\pi f RC}$$</p>
<p><b>Voorbeeld:</b> 1 V, 10 Hz, $R=10$ kΩ, $C=1$ µF.</p>
<ol><li>$RC=0{,}01$</li><li>$U_o=\frac{1}{2\pi\cdot10\cdot0{,}01}=1{,}59$ V</li></ol>` },
    { title: 'De differentiator', oefen: 'u17.g.diffamp', html: r`
<p>Die reageert op hoe snel iets verandert. Net andersom:</p>
<p>$$U_o=2\pi f RC\cdot U_i$$</p>
<p><b>Voorbeeld:</b> 2 V, 100 Hz, $R=10$ kΩ, $C=100$ nF.</p>
<ol><li>$RC=0{,}001$</li><li>$U_o=628\cdot0{,}001\cdot2=1{,}26$ V</li></ol>` },
    { title: 'Welke R voor versterking 1?', oefen: 'u17.g.unityf', html: r`
<p>$$R=\frac{1}{2\pi f C}$$</p>
<p><b>Voorbeeld:</b> 50 Hz en 1 µF: $R=\frac{1}{314\cdot10^{-6}}=3183$ Ω.</p>` },
    { title: 'De bleeder', oefen: 'u17.g.bleeder', ook: 'u17.l2.q2', html: r`
<p>Een integrator telt ook een kleine foutspanning eindeloos op. Daarom zet je een weerstand over de condensator (<b>bleeder</b>). Dan stopt het bij:</p>
<p>$$U_o=\frac{R_{bleeder}}{R_{in}}\cdot\text{offset}$$</p>
<p><b>Voorbeeld:</b> 10 kΩ in, 200 kΩ bleeder, 20 mV: $20\cdot20=400$ mV $=0{,}4$ V.</p>` },
    { title: 'Ruis bij de differentiator', oefen: 'u17.l2.q8', ook: 'u17.l2.q3', html: r`
<p>Hoe sneller het signaal, hoe meer de differentiator versterkt. Ruis wordt dus enorm. Een kleine weerstand $R_s$ vóór de condensator zet er een rem op:</p>
<p>$$\text{grootste versterking}=\frac{R}{R_s}$$</p>
<p><b>Voorbeeld:</b> $R=47$ kΩ, $R_s=2$ kΩ: 23,5 keer.</p>` },
    { title: 'Kantelfrequentie van het filter', oefen: 'u17.l2.q9', html: r`
<p>$$f=\frac{1}{2\pi RC}$$</p>
<p><b>Voorbeeld:</b> 4,7 kΩ en 100 nF.</p>
<ol><li>$RC=0{,}00047$</li><li>$f=\frac{1}{2\pi\cdot0{,}00047}=339$ Hz</li></ol>` },
    { title: 'Welke golf hoort bij welke trap?', oefen: 'u17.g.wave', ook: 'u17.l2.q7', html: r`
<p>Alle drie draaien het signaal om. Vergelijk de stippellijn met de ingang:</p>
<ul><li><b>P</b>: precies ondersteboven (top waar de ingang een dal heeft)</li><li><b>I</b>: een kwart golf <b>eerder</b> (90° voor)</li><li><b>D</b>: een kwart golf <b>later</b> (90° achter)</li></ul>` }
  ];

  T['u17.l3'] = [
    { title: 'PID van elektronica', oefen: 'u17.l3.q1', ook: 'u17.l3.q5', html: r`
<p>Elke taak heeft een eigen schakeling met een opamp:</p>
<ol><li>wens en meting komen binnen</li><li>de <b>comparator</b> trekt ze van elkaar af: de fout</li><li>de <b>P-, I- en D-trap</b> bewerken de fout</li><li>de <b>sommator</b> telt ze op</li><li>de eindversterker stuurt de motor</li></ol>` },
    { title: 'De fout', oefen: 'u17.g.error', ook: 'u17.l3.q4', html: r`
<p>$$e=\text{wens}-\text{meting}$$</p>
<p><b>Voorbeeld:</b> wens 3 V, meting 1,8 V: $e=1{,}2$ V. Is de meting hoger, dan is $e$ negatief.</p>
<p>Geeft je sensor 0 tot 5 V, dan moet je draaiknop voor de wens ook 0 tot 5 V geven.</p>` },
    { title: 'De P-trap', oefen: 'u17.g.kp', ook: 'u17.l3.q8', html: r`
<table><tr><th>soort</th><th>versterking</th></tr><tr><td>inverterend (draait om)</td><td>$\frac{R_2}{R_1}$</td></tr><tr><td>niet-inverterend</td><td>$1+\frac{R_2}{R_1}$</td></tr></table>
<p>$R_1$ is de weerstand bij de ingang, $R_2$ die in de terugkoppeling.</p>
<p><b>Voorbeeld:</b> 2 kΩ en 10 kΩ: 5 (omdraaiend) of 6.</p>
<p>Draait een trap het teken om en wil je dat niet, dan zet je er een omdraaier met versterking 1 achter.</p>` },
    { title: 'Ti en Td', oefen: 'u17.g.titd', html: r`
<p>Beide zijn gewoon weerstand keer condensator:</p>
<p>$$T=R\cdot C$$</p>
<p>Handig: kΩ keer µF geeft milliseconden.</p>
<p><b>Voorbeeld:</b> 100 kΩ en 2,2 µF: 220 ms $=0{,}22$ s.</p>` },
    { title: 'De weerstand kiezen', oefen: 'u17.g.chooser', html: r`
<p>$$R=\frac{T}{C}$$</p>
<p><b>Voorbeeld:</b> $T=0{,}2$ s met 4 µF: $R=\frac{0{,}2}{0{,}000004}=50\,000$ Ω.</p>` },
    { title: 'Integrator met vaste ingang', oefen: 'u17.g.intramp', html: r`
<p>De uitgang loopt rechtlijnig weg, de <b>andere kant</b> op:</p>
<p>$$u_o=-\frac{U_{in}\cdot t}{RC}$$</p>
<p><b>Voorbeeld:</b> $RC=4$ s, 2 V erin, na 6 s: $-\frac{12}{4}=-3$ V.</p>` },
    { title: 'De sommator', oefen: 'u17.g.summer', html: r`
<p>Alles optellen en het teken omdraaien (als alle weerstanden gelijk zijn).</p>
<p><b>Voorbeeld:</b> 3 V, −1 V en 0,5 V: som 2,5, uitgang <b>−2,5 V</b>.</p>` },
    { title: 'Clipping', oefen: 'u17.g.clip', ook: 'u17.l3.q2', html: r`
<p>Een opamp kan niet hoger dan zijn voeding. Wil hij dat toch, dan wordt de top eraf gehakt: <b>clipping</b>.</p>
<p>Reken: versterking keer hoogte van de ingang. Meer dan 12 V bij ±12 V? Dan clipt hij.</p>
<p><b>Voorbeeld:</b> 5 keer, ingang 3 V: 15 V, dus ja.</p>` },
    { title: 'Op de werkbank', oefen: 'u17.l3.q11', ook: 'u17.l3.q3 u17.l3.q6 u17.l3.q9 u17.l3.q10', html: r`
<table><tr><th>onderdeel</th><th>waarvoor</th></tr><tr><td>rode led</td><td>−12 V is er</td></tr><tr><td>groene led</td><td>+12 V is er</td></tr><tr><td>oranje led</td><td>+5 V is er</td></tr><tr><td>condensator 10 nF bij de opamp</td><td>rustige voeding, tegen vanzelf trillen</td></tr><tr><td>twee diodes</td><td>bescherming als je de voeding verkeerd aansluit</td></tr><tr><td>IC-voetjes</td><td>kapotte opamp zo vervangen</td></tr></table>
<p>Vóór het aanzetten laat je de voeding eerst controleren.</p>` },
    { title: 'De functiegenerator', oefen: 'u17.l3.q7', html: r`
<p>Een golf tussen twee waarden stel je in met de halve hoogte en het midden (offset).</p>
<p><b>Voorbeeld:</b> van 0 tot 8 V: amplitude 4 V, offset 4 V.</p>` }
  ];

  T['u17.l4'] = [
    { title: 'De motor aansluiten', oefen: 'u17.l4.q2', ook: 'u17.l4.q1 u17.l4.q5', html: r`
<p>De motor krijgt hoogstens <b>9 V</b>. Eraan zit een tachometer: die geeft pulsjes terwijl de as draait.</p>
<table><tr><th>pin</th><th>functie</th></tr><tr><td>1 en 2</td><td>voeding van de motor</td></tr><tr><td>3</td><td>ground van de tachometer</td></tr><tr><td>4</td><td>+5 V voor de tachometer</td></tr><tr><td>5 en 6</td><td>de pulsjes</td></tr></table>
<p>Het opstarten bekijk je op een oscilloscoop.</p>` },
    { title: 'Van pulsen naar toerental', oefen: 'u17.g.rpm', html: r`
<p>180 pulsen is één rondje.</p>
<ul><li>rondjes per seconde: $\frac{f}{180}$</li><li>per minuut: keer 60</li><li>in rad/s: keer $2\pi$</li></ul>
<p><b>Voorbeeld:</b> 900 Hz: 5 rondjes per seconde, 300 per minuut, 31,4 rad/s.</p>` },
    { title: 'En andersom', oefen: 'u17.g.pulsefreq', html: r`
<p>$$f=\frac{\text{toeren per minuut}}{60}\cdot180$$</p>
<p><b>Voorbeeld:</b> 600 toeren: $10\cdot180=1800$ Hz.</p>` },
    { title: 'De motor doormeten', ook: 'u17.g.motorparams u17.l4.q3', html: r`
<p><b>Stap 1, as vasthouden.</b> De motor draait niet, dus hij wekt zelf niets op. Dan is het gewoon een weerstand:</p>
<p>$$R_a=\frac VI$$</p>
<p><b>Stap 2, vrij draaien.</b></p>
<p>$$K_e=\frac{V-I_0R_a}{\omega}$$</p>
<p><b>Stap 3, wrijving:</b> $K_e\cdot I_0$</p>
<p><b>Voorbeeld:</b> vast: 2 V, 0,5 A. Vrij: 9 V, 0,2 A, 164 rad/s.</p>
<ol><li>$R_a=4$ Ω</li><li>$K_e=\frac{9-0{,}8}{164}=0{,}05$</li><li>wrijving: $0{,}05\cdot0{,}2=0{,}01$ Nm</li></ol>` },
    { title: 'De spoel', oefen: 'u17.g.la', html: r`
<p>Met de as vast loopt de stroom niet meteen op. De tijd tot 63% is $\tau$.</p>
<p>$$L_a=\tau\cdot R_a$$</p>
<p><b>Voorbeeld:</b> 0,5 ms en 4 Ω: 2 mH.</p>` },
    { title: 'De traagheid', oefen: 'u17.g.inertia', ook: 'u17.l4.q4', html: r`
<p>Hoe zwaarder het draaiende deel (bijvoorbeeld met een vliegwiel), hoe trager hij op gang komt.</p>
<p>$$J=\frac{\tau_m\cdot K_t\cdot K_e}{R_a}$$</p>
<p><b>Voorbeeld:</b> $\tau_m=0{,}4$, $R_a=4$, $K_t=K_e=0{,}05$: $J=\frac{0{,}4\cdot0{,}0025}{4}=0{,}00025$.</p>` },
    { title: 'Tandwielen', oefen: 'u17.g.gear', ook: 'u17.l4.q6', html: r`
<p>Een vertraging $i$ geeft:</p>
<ul><li>toerental <b>gedeeld</b> door $i$</li><li>kracht (koppel) <b>keer</b> $i$</li><li>de motor voelt de traagheid van de last <b>gedeeld door $i^2$</b></li></ul>
<p><b>Voorbeeld:</b> $i=10$: 3000 toeren wordt 300, 0,2 Nm wordt 2 Nm, een last van 0,004 voelt als 0,00004.</p>` }
  ];

  T['u17.l5'] = [
    { title: 'De drie opstellingen', oefen: 'u17.g.setupfit', ook: 'u17.l5.q1 u17.l5.q7', html: r`
<table><tr><th>opstelling</th><th>herken je aan</th></tr><tr><td><b>Segway</b></td><td>moet zichzelf rechtop houden (van nature instabiel), kantelsensor, rijdt</td></tr><tr><td><b>Bal op een balk</b> (ball and beam)</td><td>bal rolt, afstandssensor, motor met tandwielkast (±85 rpm) kantelt de balk, handtest met schakelaar</td></tr><tr><td><b>Ventilator op een stok</b></td><td>propeller (dronemotor met ESC) duwt een arm omhoog, draait maar één kant op</td></tr></table>
<p>Bij de ventilator geen contragewicht: de ventilator moet het werk doen.</p>` },
    { title: 'Welke versterker?', oefen: 'u17.g.ampchoice', ook: 'u17.l5.q4', html: r`
<ul><li>motor moet <b>twee kanten</b> op (Segway, balk): <b>push-pull</b>, met plus en min voeding</li><li>motor draait <b>één kant</b> op (ventilator): <b>emittervolger</b> met één voeding van 12 V</li></ul>
<p>Bij een motor hoort ook een <b>vrijloopdiode</b> eroverheen, tegen spanningspieken.</p>` },
    { title: 'De dode zone', oefen: 'u17.g.deadzone', ook: 'u17.l5.q5', html: r`
<p>Een transistor doet pas iets boven 0,7 V.</p>
<ul><li>ingang tussen −0,7 en 0,7: uitgang <b>0</b></li><li>daarbuiten: 0,7 dichter bij nul</li></ul>
<p><b>Voorbeeld:</b> 2 V wordt 1,3 V. −2 V wordt −1,3 V. 0,5 V wordt 0.</p>
<p>Oplossing: laat de opamp terugkoppelen vanaf ná de transistoren.</p>` },
    { title: 'Basisstroom', oefen: 'u17.g.basecurrent', html: r`
<p>$$I_b=\frac{\text{motorstroom}}{h_{FE}}$$</p>
<p><b>Voorbeeld:</b> 0,5 A en $h_{FE}=100$: 5 mA.</p>` },
    { title: 'Sensoren', oefen: 'u17.l5.q6', ook: 'u17.l5.q2 u17.l5.q3', html: r`
<ul><li><b>Time-of-Flight</b>: meet hoe lang licht onderweg is, digitaal</li><li><b>Sharp IR</b>: meet met een hoek, geeft een kromme spanning</li><li><b>weerstandsrail</b>: de bal is de loper van een potmeter (rvs rail, want aluminium geleidt slecht aan de buitenkant)</li><li><b>encoder</b>: meet de hoek van een as, digitaal</li></ul>
<p>Speling in het draaipunt geeft een dode zone: lastig af te stellen.</p>` },
    { title: 'Afstand met licht', oefen: 'u17.g.tof', html: r`
<p>Licht gaat heen <b>en terug</b>, 30 cm per nanoseconde.</p>
<p>$$d=\frac{c\cdot t}{2}$$</p>
<p><b>Voorbeeld:</b> 4 ns: $\frac{120}{2}=60$ cm. Andersom: 15 cm duurt 1 ns.</p>` },
    { title: 'Afstand met geluid', oefen: 'u17.g.ultra', html: r`
<p>Zelfde idee, met 343 m/s.</p>
<p><b>Voorbeeld:</b> 2 ms: $\frac{343\cdot0{,}002}{2}=0{,}343$ m $=34{,}3$ cm.</p>` },
    { title: 'De rail als potmeter', oefen: 'u17.g.rail', html: r`
<p><b>Waar ligt de bal?</b> Het deel van de spanning is het deel van de lengte.</p>
<p><b>Voorbeeld:</b> 40 cm op 5 V, je meet 2 V: $\frac25\cdot40=16$ cm.</p>
<p><b>Welke weerstand?</b> Gewoon $R=\frac UI$. Voorbeeld: 12 V en 10 mA: 1200 Ω.</p>` },
    { title: 'Hoek met een potmeter', oefen: 'u17.g.potangle', html: r`
<p><b>Voorbeeld:</b> bereik 300°, voeding 5 V, loper op 1 V: $\frac15\cdot300=60$°.</p>` },
    { title: 'Spanning uit een DAC', oefen: 'u17.g.dac', html: r`
<p>Een DAC maakt van een getal (0 tot 255) een spanning (0 tot 3,3 V).</p>
<p>$$U=\frac{\text{getal}}{255}\cdot3{,}3$$</p>
<p><b>Voorbeeld:</b> 100: $\frac{100}{255}\cdot3{,}3=1{,}29$ V.</p>` }
  ];

  T['u17.l6'] = [
    { title: 'De vier dingen die je inlevert', oefen: 'u17.g.deliv', ook: 'u17.l6.q1 u17.l6.q5 u17.l6.q7', html: r`
<table><tr><th>oplevering</th><th>herken je aan</th></tr><tr><td><b>tussentijds</b></td><td>alleen de mechanica hoeft te werken, feedback van andere groepen</td></tr><tr><td><b>testplan</b></td><td>10% van het cijfer, sjabloon met vragen</td></tr><tr><td><b>eindoplevering</b></td><td>documentatie 1 februari vóór 9:00, demonstratie in week 5</td></tr><tr><td><b>reflectie</b></td><td>halve pagina over jezelf, eigen cijfer, 24 uur vóór je laatste coaching</td></tr></table>` },
    { title: 'De volgorde', oefen: 'u17.l6.q2', ook: 'u17.l6.q6', html: r`
<ol><li>tussentijdse oplevering (12 januari)</li><li>testplan delen (20 of 22 januari)</li><li>documentatie inleveren (1 februari 9:00)</li><li>demonstratie (week 5)</li></ol>
<p>Herkans je, dan telt het <b>hoogste</b> cijfer.</p>` },
    { title: 'Plan, protocol of verslag?', oefen: 'u17.g.testdoc', ook: 'u17.l6.q3 u17.l6.q4', html: r`
<ul><li><b>testplan</b>: <i>wat</i> ga je testen en waarom, welk materiaal, welke eisen</li><li><b>testprotocol</b>: <i>hoe</i>, stap voor stap ("zet de knop op 2,5 V en wacht 10 s")</li><li><b>evaluatie in het verslag</b>: <i>wat kwam eruit</i>, metingen en conclusies</li></ul>` },
    { title: 'Is de eis gehaald?', oefen: 'u17.g.reqtest', html: r`
<p>$$\text{doorschot}=\frac{\text{hoogste}-\text{eindwaarde}}{\text{eindwaarde}}\cdot100\%$$</p>
<p><b>Voorbeeld:</b> eindwaarde 20, hoogste 26: 30%. Mocht het hoogstens 25% zijn, dan niet gehaald.</p>` },
    { title: 'Vaker meten', oefen: 'u17.g.repeat', html: r`
<p>Meet een paar keer en neem het gemiddelde.</p>
<p><b>Voorbeeld:</b> 2,0 en 2,4 en 2,2 en 2,6: samen 9,2, gedeeld door 4 is 2,3.</p>` },
    { title: 'Het reflectiecijfer', oefen: 'u17.g.reflect', html: r`
<p>De cijfers van de groepsleden zijn <b>gemiddeld</b> precies het groepscijfer.</p>
<p><b>Voorbeeld:</b> 4 mensen, groep een 7. Drie krijgen 8, 6 en 6,5.</p>
<ol><li>alles samen: $4\cdot7=28$</li><li>die drie samen: 20,5</li><li>de vierde: $28-20{,}5=7{,}5$</li></ol>` }
  ];

  T['u17.l7'] = [
    { title: 'Afstellen, stap voor stap', oefen: 'u17.l7.q1', ook: 'u17.l7.q4 u17.l7.q5', html: r`
<ol><li>zet I en D uit</li><li>draai $K_p$ langzaam omhoog tot het gelijkmatig blijft slingeren ($K_c$)</li><li>meet de tijd van één slingering ($T_p$)</li><li>reken startwaarden uit met de tabel</li><li>stel bij en test</li></ol>
<p>Gaat je systeem bij geen enkele $K_p$ slingeren, dan kan deze methode niet.</p>` },
    { title: 'De tabel', oefen: 'u17.g.zn', html: r`
<table><tr><th></th><th>$K_p$</th><th>$T_i$</th><th>$T_d$</th></tr><tr><td>P</td><td>$0{,}5K_c$</td><td>–</td><td>–</td></tr><tr><td>PI</td><td>$0{,}45K_c$</td><td>$0{,}85T_p$</td><td>–</td></tr><tr><td>PID</td><td>$0{,}6K_c$</td><td>$0{,}5T_p$</td><td>$0{,}125T_p$</td></tr></table>
<p><b>Voorbeeld:</b> $K_c=20$, PI: $K_p=9$.</p>` },
    { title: 'Ki en Kd', oefen: 'u17.g.kikd', html: r`
<p>Eerst de tabel (PID), dan:</p>
<p>$$K_i=\frac{K_p}{T_i}\qquad K_d=K_p\cdot T_d$$</p>
<p><b>Voorbeeld:</b> $K_c=10$, $T_p=4$: $K_p=6$, $T_i=2$, $T_d=0{,}5$. Dus $K_i=3$ en $K_d=3$.</p>` },
    { title: 'Welke knop doet wat?', oefen: 'u17.g.tune', ook: 'u17.l7.q2 u17.l7.q3 u17.l7.q6', html: r`
<table><tr><th>je doet</th><th>effect</th></tr><tr><td>$K_p$ omhoog</td><td>sneller, meer doorschot</td></tr><tr><td>$K_p$ omlaag</td><td>trager, grotere blijvende fout</td></tr><tr><td>I erbij</td><td>blijvende fout weg</td></tr><tr><td>D erbij (schoon signaal)</td><td>rustiger, minder doorschot</td></tr><tr><td>D groot met rommelig signaal, of zonder filter</td><td>veel ruis</td></tr></table>` }
  ];
})();
