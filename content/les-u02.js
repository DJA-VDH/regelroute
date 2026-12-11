/* Echte lessen vanaf nul: per bladzijde één idee, een uitgewerkt voorbeeld en daarna één oefenvraag. */
(function () {
  'use strict';
  var r = String.raw, P = DS.P;
  var T = DS.teach = DS.teach || {};

  /* ============ u02.l1 wat is een wiskundig model ============ */
  T['u02.l1'] = [
    { title: 'Waar gaat dit over?', oefen: 'u02.l1.q1', html: r`
<p>Stel, je wilt weten wat een motor gaat doen als je er spanning op zet. Je kunt hem bouwen en kijken. Je kunt het ook <b>uitrekenen</b>.</p>
<p>Daarvoor maak je een <b>model</b>: een vereenvoudigde versie van het echte ding. Een <b>wiskundig model</b> beschrijft dat ding met formules.</p>
<p><b>Voorbeeld dat je al kent</b>, de wet van Ohm:</p>
<p>$$v=i\cdot R$$</p>
<p>Stuur je 2 A door een weerstand van 5 Ω, dan voorspelt het model: $v=2\cdot5=10$ V. Je hoeft niets te meten.</p>` },
    { title: 'Iets dat verandert', html: r`
<p>Veel dingen veranderen in de tijd. Neem een bak met bacteriën. Het aantal noemen we $P$.</p>
<p>Naast <i>hoeveel</i> er zijn, wil je weten <i>hoe snel</i> dat verandert. Dat schrijf je zo:</p>
<p>$$\frac{dP}{dt}$$</p>
<p>Lees dit als: <b>"hoe snel P verandert"</b>.</p>
<p>Vergelijk het met je auto:</p>
<ul><li>de kilometerteller zegt <i>hoeveel</i> je hebt gereden</li><li>de snelheidsmeter zegt <i>hoe snel</i> dat getal verandert</li></ul>
<p>Is $\frac{dP}{dt}=10$ per uur, dan komen er op dat moment 10 bacteriën per uur bij. Is het negatief, dan gaan er bacteriën af.</p>` },
    { title: 'De differentiaalvergelijking', oefen: 'u02.g.growthrate', html: r`
<p>Meer bacteriën krijgen ook meer kinderen. Dus: <b>hoe meer er zijn, hoe sneller het groeit.</b> In een formule:</p>
<p>$$\frac{dP}{dt}=0{,}2\cdot P$$</p>
<p>Links: hoe snel het groeit. Rechts: 0,2 keer hoeveel er nu zijn.</p>
<p>Zo'n vergelijking waar een <i>verandering</i> in staat, heet een <b>differentiaalvergelijking</b>. Kort: <b>DV</b>.</p>
<p><b>Voorbeeld.</b> Er zijn nu 50 bacteriën. Hoe snel groeit het?</p>
<ol><li>Schrijf de formule op: $\frac{dP}{dt}=0{,}2\cdot P$</li><li>Vul 50 in voor $P$: $0{,}2\cdot50$</li><li>Antwoord: <b>10 per uur</b></li></ol>
<p>Bij 100 bacteriën is het al 20 per uur.</p>` },
    { title: 'De DV oplossen', ook: 'u02.l1.q3 u02.l1.q4', oefen: 'u02.g.particular', html: r`
<p>De DV zegt hoe snel het gaat. Maar je wilt weten: <b>hoeveel zijn er na een tijdje?</b> Je zoekt dus een formule voor $P(t)$. Dat heet de DV <b>oplossen</b>.</p>
<p>Bij dit soort DV is de oplossing altijd een <b>e-macht</b>. Dit is de regel om te onthouden:</p>
<p>$$\frac{dP}{dt}=k\cdot P\quad\Rightarrow\quad P(t)=P(0)\cdot e^{kt}$$</p>
<ul><li>$k$ is het getal vóór de $P$</li><li>$P(0)$ is hoeveel je had aan het begin (op tijd 0)</li><li>$e$ is een vast getal, ongeveer 2,718</li></ul>
<p><b>Voorbeeld:</b> $\frac{dP}{dt}=-2P$ en aan het begin is $P(0)=7$.</p>
<ol><li>Getal vóór de $P$: $k=-2$ (het minteken hoort erbij)</li><li>Beginwaarde: $P(0)=7$</li><li>Invullen: <b>$P(t)=7e^{-2t}$</b></li></ol>
<p>Dus: <b>beginwaarde ervoor, k in de macht.</b></p>` },
    { title: 'Waarom juist een e-macht?', html: r`
<p>De e-macht heeft een speciale eigenschap: <b>haar verandering lijkt precies op zichzelf.</b></p>
<p>$$\text{de afgeleide van } e^{kt} \text{ is } k\cdot e^{kt}$$</p>
<p>En dat is precies wat de DV vraagt: de verandering moet $k$ keer de waarde zelf zijn.</p>
<p><b>Controle van het voorbeeld</b> $P=7e^{-2t}$:</p>
<ol><li>Verandering: $\frac{dP}{dt}=-2\cdot7e^{-2t}$</li><li>Maar $7e^{-2t}$ is gewoon $P$, dus $\frac{dP}{dt}=-2P$ ✓</li><li>Begin: $e^0=1$, dus $P(0)=7$ ✓</li></ol>
<p>$k$ positief: het groeit. $k$ negatief: het sterft langzaam uit.</p>` },
    { title: 'Een waarde uitrekenen', oefen: 'u02.g.popvalue', html: r`
<p>Heb je de formule, dan kun je elk moment uitrekenen.</p>
<p><b>Voorbeeld:</b> $P(t)=20e^{0{,}1t}$. Hoeveel zijn er na 5 uur?</p>
<ol><li>Vul 5 in voor $t$: $P(5)=20\cdot e^{0{,}1\cdot5}$</li><li>Reken eerst de macht uit: $0{,}1\cdot5=0{,}5$</li><li>Op je rekenmachine: $e^{0{,}5}=1{,}649$ (knop $e^x$)</li><li>Keer 20: <b>$33{,}0$</b></li></ol>` },
    { title: 'De woorden die je moet kennen', ook: 'u02.l1.q6', oefen: 'u02.g.terms', html: r`
<p>Allemaal met hetzelfde bacterievoorbeeld:</p>
<ul>
<li><b>Differentiaalvergelijking</b>: vergelijking met een verandering erin. Bijvoorbeeld $\frac{dP}{dt}=0{,}2P$.</li>
<li><b>Parameter</b>: een vaste eigenschap. Hier de 0,2.</li>
<li><b>Beginvoorwaarde</b>: de waarde aan de start, bijvoorbeeld $P(0)=50$.</li>
<li><b>Beginwaardeprobleem</b>: de DV <i>en</i> de beginvoorwaarde samen.</li>
<li><b>Particuliere oplossing</b>: de ene lijn die bij jouw start hoort, $P=50e^{0{,}2t}$.</li>
<li><b>Richtingsveld</b>: een tekening vol pijltjes die laten zien welke kant de lijn op gaat.</li>
</ul>` },
    { title: 'Zo maak je een model', ook: 'u02.l1.q5', oefen: 'u02.l1.q2', html: r`
<p>Altijd in deze volgorde:</p>
<ol><li><b>Wat</b> is het systeem en uit welke onderdelen bestaat het?</li><li>Wat <b>neem je aan</b>? (bijvoorbeeld: geen wrijving)</li><li><b>Stel</b> de differentiaalvergelijking op.</li><li><b>Los</b> hem op.</li><li><b>Controleer</b>: klopt dit met de werkelijkheid?</li><li>Zo niet: <b>pas aan</b> en begin opnieuw.</li></ol>
<p>Ezelsbruggetje: kijken, aannemen, opstellen, oplossen, controleren, aanpassen.</p>
<p>Bij het opstellen gebruik je natuurwetten:</p>
<table><tr><th>wet</th><th>gaat over</th></tr><tr><td>Ohm</td><td>spanning en stroom bij een weerstand</td></tr><tr><td>Hooke</td><td>veerkracht hangt af van de uitrekking</td></tr><tr><td>Newton (2e)</td><td>kracht = massa × versnelling</td></tr><tr><td>Kirchhoff, stroom</td><td>stromen in een knooppunt</td></tr><tr><td>Kirchhoff, spanning</td><td>spanningen in een rondje</td></tr></table>` }
  ];

  /* ============ u02.l2 afgeleide ============ */
  T['u02.l2'] = [
    { title: 'Wat is een afgeleide?', ook: 'u02.l2.q3 u02.l2.q4', oefen: 'u02.l2.q1', html: r`
<p>De <b>afgeleide</b> is: hoe snel iets verandert.</p>
<p>Je ziet hem op drie manieren geschreven. Het betekent allemaal hetzelfde:</p>
<p>$$\frac{dy}{dt}\qquad y'\qquad \dot{y}$$</p>
<p>Staan er <b>twee</b> puntjes, $\ddot{y}$, dan heb je het twee keer gedaan: de verandering van de verandering.</p>
<p>Bij iets dat beweegt:</p>
<ul><li>$x$ = waar het is (positie)</li><li>$\dot{x}$ = hoe hard het gaat (snelheid)</li><li>$\ddot{x}$ = hoe hard de snelheid toeneemt (versnelling)</li></ul>` },
    { title: 'In een grafiek: de helling', ook: 'u02.g.dsign', oefen: 'u02.g.slope', html: r`
<p>In een grafiek is de afgeleide hoe <b>steil</b> de lijn loopt.</p>
<p>$$\text{helling}=\frac{\text{hoeveel omhoog}}{\text{hoeveel opzij}}$$</p>
<p><b>Voorbeeld:</b> op $t=2$ staat de lijn op 10, op $t=4$ op 4.</p>
<ol><li>Verschil in hoogte: eind min begin $=4-10=-6$</li><li>Verschil in tijd: $4-2=2$</li><li>Delen: $\frac{-6}{2}=-3$</li></ol>
<p>Negatief, want de lijn gaat omlaag.</p>
<p>Gaat de lijn omhoog, dan is de afgeleide positief. Loopt hij vlak, dan is hij 0.</p>` },
    { title: 'Regel 1: machten', ook: 'u02.l2.q2 u02.l2.q5', oefen: 'u02.g.dpoly', html: r`
<p>Voor $t^2$, $t^3$ enzovoort: <b>macht naar voren, en de macht één lager.</b></p>
<table><tr><th>functie</th><th>afgeleide</th></tr><tr><td>$t^3$</td><td>$3t^2$</td></tr><tr><td>$5t^2$</td><td>$10t$</td></tr><tr><td>$4t$</td><td>$4$</td></tr><tr><td>$7$ (los getal)</td><td>$0$</td></tr></table>
<p><b>Voorbeeld:</b> $y=3t^2+4t+1$. Wat is $\dot{y}$ op $t=2$?</p>
<ol><li>Term voor term: $3t^2$ wordt $6t$, $4t$ wordt $4$, $1$ wordt $0$</li><li>Dus $\dot{y}=6t+4$</li><li>Nu pas $t=2$ invullen: $6\cdot2+4=16$</li></ol>` },
    { title: 'Twee keer: versnelling', oefen: 'u02.g.accel', html: r`
<p>Voor de versnelling doe je de regel gewoon <b>twee keer</b> achter elkaar.</p>
<p><b>Voorbeeld:</b> de positie is $x=2t^3+3t^2$. Wat is de versnelling op $t=2$?</p>
<ol><li>Eerste keer (snelheid): $\dot{x}=6t^2+6t$</li><li>Tweede keer (versnelling): $\ddot{x}=12t+6$</li><li>Invullen: $12\cdot2+6=30$ m/s²</li></ol>` },
    { title: 'Regel 2: e-machten', oefen: 'u02.g.dexp', html: r`
<p>Bij een e-macht blijft de e-macht staan. Je zet alleen <b>het getal uit de macht ervoor</b>.</p>
<p>$$Ae^{kt}\ \to\ k\cdot Ae^{kt}$$</p>
<p><b>Voorbeeld:</b> $v=5e^{-2t}$. Wat is de afgeleide op $t=1$?</p>
<ol><li>Het getal in de macht is $-2$</li><li>Ervoor zetten: $-2\cdot5e^{-2t}=-10e^{-2t}$</li><li>$t=1$ invullen: $-10\cdot e^{-2}=-1{,}35$</li></ol>` },
    { title: 'Regel 3: sinus', oefen: 'u02.g.dsin', html: r`
<p>Een sinus wordt een cosinus, en het getal binnenin komt ervoor.</p>
<p>$$A\sin(\omega t)\ \to\ A\omega\cos(\omega t)$$</p>
<p>Een cosinus wordt <b>min</b> een sinus: $\cos(3t)\ \to\ -3\sin(3t)$.</p>
<p><b>Voorbeeld:</b> $u=4\sin(10t)$ volt. Hoe snel verandert de spanning op zijn hardst?</p>
<ol><li>Afgeleide: $4\cdot10\cos(10t)=40\cos(10t)$</li><li>Een cosinus is nooit groter dan 1</li><li>Dus op zijn hardst: <b>40 V/s</b></li></ol>` }
  ];

  /* ============ u02.l5 classificeren ============ */
  T['u02.l5'] = [
    { title: 'Waarom DV\'s indelen?', ook: 'u02.l5.q3', oefen: 'u02.g.order', html: r`
<p>Er zijn verschillende soorten DV's, en elke soort los je anders op. Daarom kijk je eerst wat voor DV je hebt.</p>
<p>Vraag 1 is de <b>orde</b>: wat is de <b>hoogste afgeleide</b> die erin staat?</p>
<ul><li>$\dot{y}+3y=0$ → 1e orde (één puntje)</li><li>$\ddot{y}+2\dot{y}+y=0$ → 2e orde (twee puntjes)</li><li>$y'''+y=0$ → 3e orde (drie streepjes)</li></ul>
<p>Pas op: in $\ddot{y}+(\dot{y})^3=0$ is de orde <b>2</b>. De macht 3 telt niet mee.</p>` },
    { title: 'Beginvoorwaarden', ook: 'u02.l5.q4', oefen: 'u02.g.ics', html: r`
<p>Om precies één oplossing te krijgen moet je weten hoe het begint.</p>
<p><b>Je hebt evenveel beginvoorwaarden nodig als de orde.</b></p>
<ul><li>1e orde: alleen $y(0)$</li><li>2e orde: $y(0)$ en $\dot{y}(0)$, dus waar het begint <i>en</i> hoe snel het dan gaat</li></ul>
<p>Denk aan een bal gooien: je moet weten waar je staat en hoe hard je gooit.</p>` },
    { title: 'Lineair of niet?', ook: 'u02.l5.q1', oefen: 'u02.g.linear', html: r`
<p>Een DV is <b>lineair</b> als $y$ en zijn afgeleiden alleen "gewoon" voorkomen.</p>
<table><tr><th>wel lineair</th><th>niet lineair</th></tr><tr><td>$3y$</td><td>$y^2$</td></tr><tr><td>$5\dot{y}$</td><td>$\sqrt{y}$</td></tr><tr><td>$t^2\cdot y$</td><td>$\sin(y)$</td></tr><tr><td>$\sin(t)$</td><td>$y\cdot\dot{y}$</td></tr></table>
<p>Kijk dus alleen naar wat er met <b>y</b> gebeurt. Wat er met $t$ gebeurt maakt niet uit.</p>` },
    { title: 'Constant en homogeen', ook: 'u02.l5.q2', oefen: 'u02.g.class', html: r`
<p><b>Constante coëfficiënten</b>: de getallen vóór $y$ en $\dot{y}$ zijn vaste getallen.</p>
<ul><li>$\dot{y}+3y=0$ → constant</li><li>$\dot{y}+t\cdot y=0$ → niet constant, want vóór $y$ staat $t$</li></ul>
<p><b>Homogeen</b>: er duwt niets van buiten. Zet alles met $y$ links; staat rechts dan <b>0</b>, dan is hij homogeen.</p>
<ul><li>$\dot{y}+3y=0$ → homogeen</li><li>$\dot{y}+3y=5$ → inhomogeen (die 5 is iets van buiten)</li></ul>` }
  ];

  /* ============ u02.l6 blokschema, ingang en uitgang ============ */
  T['u02.l6'] = [
    { title: 'Ingang en uitgang', oefen: 'u02.g.plant', html: r`
<p>Elk systeem heeft iets wat je erin stopt en iets wat eruit komt. Dit is een leerdoel van je tentamen.</p>
<ul><li><b>Ingang</b>: waar jij aan kunt draaien</li><li><b>Uitgang</b>: wat daardoor verandert en wat je wilt weten</li></ul>
<table><tr><th>systeem</th><th>ingang</th><th>uitgang</th></tr><tr><td>motor</td><td>spanning</td><td>toerental</td></tr><tr><td>verwarming</td><td>vermogen</td><td>temperatuur</td></tr><tr><td>kraan en bak</td><td>hoeveel water erin loopt</td><td>waterhoogte</td></tr></table>
<p>Het systeem zelf heet het <b>proces</b>.</p>` },
    { title: 'De regelkring', ook: 'u02.l6.q3 u02.l6.q4', oefen: 'u02.g.error', html: P.fig('loop', { r: 'setpoint', y: 'uitgang', c: 'regelaar', g: 'proces', h: 'sensor', d: '' }) + r`
<p>Denk aan een thermostaat. Je wilt 20 °C: dat is het <b>setpoint</b>. Een sensor meet wat het nu is.</p>
<p>Het verschil heet de <b>fout</b>:</p>
<p>$$e=\text{gewenst}-\text{gemeten}$$</p>
<p><b>Voorbeeld:</b> je wilt 20 °C, het is 17 °C. De fout is $20-17=3$ °C. De regelaar gaat verwarmen. Is het 23 °C, dan is de fout $-3$.</p>` },
    { title: 'Een DV als schema tekenen', ook: 'u02.l6.q1 u02.l6.q2', oefen: 'u02.g.summer', html: r`
<p>Een blokschema is een tekening van de DV. De truc: <b>zet de hoogste afgeleide alleen aan de linkerkant.</b></p>
<p>$$\ddot{y}=F-2\dot{y}-3y$$</p>
<p>Tekenen doe je zo:</p>
<ol><li>zet de hoogste afgeleide alleen</li><li>teken een sommatiepunt dat die maakt</li><li>zet integratoren erachter tot je $y$ hebt</li><li>voer de signalen via blokjes terug naar het sommatiepunt</li></ol>
<p>In de tekening telt een <b>sommatiepunt</b> (een rondje) de stukken rechts op en trekt ze af. Eruit komt $\ddot{y}$.</p>` + P.fig('series', { blocks: [r`\int`, r`\int`], r: 'ÿ', y: 'y' }) + r`
<p>Een <b>integrator</b> (∫) doet het omgekeerde van de afgeleide: van $\ddot{y}$ naar $\dot{y}$, en dan naar $y$.</p>
<p><b>Voorbeeld:</b> met $F=10$, $\dot{y}=1$, $y=-2$ komt eruit: $10-2\cdot1-3\cdot(-2)=14$.</p>` },
    { title: 'De getallen in het schema', oefen: 'u02.g.gains', html: r`
<p>Meestal staat er een getal vóór $\ddot{y}$. Dan deel je alles daardoor.</p>
<p><b>Voorbeeld:</b> $4\ddot{y}+8\dot{y}+20y=F$</p>
<ol><li>Alleen de $\ddot{y}$-term links houden: $4\ddot{y}=F-8\dot{y}-20y$</li><li>Alles delen door 4: $\ddot{y}=0{,}25F-2\dot{y}-5y$</li></ol>
<p>De getallen 0,25, 2 en 5 zijn de <b>versterkingen</b> in de blokjes van je tekening.</p>` }
  ];

  /* ============ u02.l3 mechanisch ============ */
  T['u02.l3'] = [
    { title: 'Een gewicht aan een veer', html: P.fig('msd', {}) + r`
<p>Dit is het belangrijkste voorbeeld van het vak: een blok (<b>massa</b>) aan een <b>veer</b>, met een <b>demper</b> (zoals in de vering van een auto).</p>
<p>Je trekt eraan met een kracht $F$. De vraag: <b>hoe beweegt het blok?</b></p>
<p>$y$ is hoe ver het blok verschoven is. Dan is $\dot{y}$ de snelheid en $\ddot{y}$ de versnelling.</p>` },
    { title: 'De veer en de demper', ook: 'u02.l3.q3 u02.l3.q4 u02.l3.q6', oefen: 'u02.g.damperforce', html: r`
<p><b>Veer</b>: hoe verder je hem uitrekt, hoe harder hij terugtrekt.</p>
<p>$$F_{veer}=k\cdot y$$</p>
<p><b>Demper</b>: hoe sneller je beweegt, hoe harder hij tegenwerkt. Denk aan je hand door water bewegen.</p>
<p>$$F_{demper}=b\cdot\dot{y}$$</p>
<p>$k$ zegt hoe stijf de veer is (eenheid N/m), $b$ hoe stroperig de demper (eenheid N·s/m). De demper werkt altijd <b>tegen de beweging in</b>.</p>
<p><b>Voorbeeld:</b> veer met $k=200$ N/m, 5 cm ingedrukt. Eerst cm naar meter: 0,05 m. Dan $200\cdot0{,}05=10$ N.</p>` },
    { title: 'Newton: alles optellen', ook: 'u02.l3.q1', oefen: 'u02.g.msdde', html: r`
<p>Newton zegt: <b>alle krachten samen = massa keer versnelling.</b></p>
<p>Op het blok werken:</p>
<ul><li>jouw kracht $F$ (vooruit, dus plus)</li><li>de veer $ky$ (trekt terug, dus min)</li><li>de demper $b\dot{y}$ (werkt tegen, dus min)</li></ul>
<p>$$m\ddot{y}=F-ky-b\dot{y}$$</p>
<p>Zet alles met $y$ naar links, en je hebt de DV die je <b>uit je hoofd moet kennen</b>:</p>
<p>$$m\ddot{y}+b\dot{y}+ky=F$$</p>
<p>Massa bij twee puntjes, demper bij één puntje, veer bij geen puntje.</p>
<p><b>Voorbeeld:</b> $m=2$, $b=3$, $k=5$ geeft $2\ddot{y}+3\dot{y}+5y=F$.</p>` },
    { title: 'De versnelling uitrekenen', ook: 'u02.g.msdnorm', oefen: 'u02.g.msdacc', html: r`
<p>Weet je op een moment alles behalve de versnelling, dan reken je die uit:</p>
<p>$$\ddot{y}=\frac{F-b\dot{y}-ky}{m}$$</p>
<p><b>Voorbeeld:</b> $m=2$, $b=4$, $k=100$. Nu is $y=0{,}05$, $\dot{y}=0{,}5$ en $F=20$.</p>
<ol><li>Demper: $4\cdot0{,}5=2$</li><li>Veer: $100\cdot0{,}05=5$</li><li>Wat overblijft van de kracht: $20-2-5=13$</li><li>Delen door de massa: $13/2=6{,}5$ m/s²</li></ol>
<p>Soms vragen ze de vorm met een kale $\ddot{y}$. Deel dan alles door $m$: $2\ddot{y}+4\dot{y}+100y=F$ wordt $\ddot{y}+2\dot{y}+50y=\frac{F}{2}$.</p>` },
    { title: 'Als het stilhangt', ook: 'u02.l3.q5', oefen: 'u02.g.static', html: r`
<p>Hangt het gewicht stil, dan is de snelheid 0 en de versnelling 0. Twee termen vallen weg:</p>
<p>$$ky=F$$</p>
<p>Hangt het aan een veer, dan is de kracht de zwaartekracht, $F=m\cdot9{,}81$.</p>
<p><b>Voorbeeld:</b> 1 kg aan een veer van 200 N/m.</p>
<ol><li>Zwaartekracht: $1\cdot9{,}81=9{,}81$ N</li><li>Uitrekking: $9{,}81/200=0{,}049$ m</li><li>Dat is 49 mm</li></ol>` },
    { title: 'Draaien in plaats van schuiven', ook: 'u02.l3.q2', oefen: 'u02.g.rotacc', html: r`
<p>Voor iets dat draait (zoals een motoras) is het precies hetzelfde, met andere letters:</p>
<table><tr><th>schuiven</th><th>draaien</th></tr><tr><td>massa $m$</td><td>traagheid $J$</td></tr><tr><td>kracht $F$</td><td>koppel $T$</td></tr><tr><td>snelheid</td><td>hoeksnelheid $\omega$</td></tr></table>
<p>$$J\dot{\omega}=T-b\omega$$</p>
<p>Met een torsieveer erbij, en $\theta$ voor de hoek:</p>
<p>$$J\ddot{\theta}+b\dot{\theta}+k\theta=T$$</p>
<p><b>Voorbeeld:</b> $J=0{,}1$, $b=0{,}02$, $T=1$, $\omega=5$.</p>
<ol><li>Demping: $0{,}02\cdot5=0{,}1$</li><li>Over: $1-0{,}1=0{,}9$</li><li>Delen door $J$: $0{,}9/0{,}1=9$ rad/s²</li></ol>` }
  ];

  /* ============ u02.l4 elektrisch ============ */
  T['u02.l4'] = [
    { title: 'Drie onderdelen', ook: 'u02.l4.q1 u02.l4.q6', oefen: 'u02.g.capcurrent', html: r`
<p>Elektrische schakelingen bouw je met drie onderdelen. Elk heeft zijn eigen formule:</p>
<table><tr><th>onderdeel</th><th>formule</th><th>in gewone taal</th></tr><tr><td>weerstand</td><td>$v=Ri$</td><td>spanning hangt af van de stroom</td></tr><tr><td>spoel</td><td>$v=L\frac{di}{dt}$</td><td>spanning hangt af van hoe snel de <i>stroom</i> verandert</td></tr><tr><td>condensator</td><td>$i=C\frac{dv}{dt}$</td><td>stroom hangt af van hoe snel de <i>spanning</i> verandert</td></tr></table>
<p><b>Voorbeeld:</b> op een condensator van 10 µF stijgt de spanning met 200 V per seconde.</p>
<ol><li>µF omzetten: $10\cdot10^{-6}$ F</li><li>$i=10\cdot10^{-6}\cdot200=0{,}002$ A</li><li>Dat is 2 mA</li></ol>
<p>De spanning op een condensator kan niet in één klap verspringen: daarvoor zou de stroom oneindig groot moeten zijn.</p>` },
    { title: 'De twee wetten van Kirchhoff', oefen: 'u02.l4.q4', html: r`
<p><b>Spanningswet</b>: ga je een rondje door de schakeling, dan is de spanning van de bron gelijk aan alle spanningen over de onderdelen samen. (Er gaat geen energie verloren.)</p>
<p><b>Stroomwet</b>: wat een knooppunt in gaat, komt er ook weer uit. (Er gaat geen lading verloren.)</p>` },
    { title: 'RC-kring: zo maak je de DV', ook: 'u02.l4.q2 u02.l4.q3', oefen: 'u02.g.dvc0', html: P.fig('rc-lp', { r: 'R', c: 'C', vin: 'v_s', vout: 'v_C' }) + r`
<p>Een bron $v_s$, een weerstand en een condensator achter elkaar. We willen de spanning op de condensator, $v_C$.</p>
<ol><li>Spanningswet: $v_s=v_R+v_C$</li><li>Weerstand: $v_R=Ri$</li><li>Dezelfde stroom gaat in de condensator: $i=C\frac{dv_C}{dt}$</li><li>Alles invullen:</li></ol>
<p>$$RC\frac{dv_C}{dt}+v_C=v_s$$</p>
<p>Met een spoel in plaats van de condensator vind je op dezelfde manier $L\frac{di}{dt}+Ri=v_s$.</p>
<p><b>Voorbeeld:</b> hoe snel stijgt $v_C$ als $v_s=10$, $v_C=2$, $R=1$ kΩ en $C=100$ µF?</p>
<ol><li>$RC=1000\cdot0{,}0001=0{,}1$</li><li>$\frac{dv_C}{dt}=\frac{v_s-v_C}{RC}=\frac{10-2}{0{,}1}=80$ V/s</li></ol>` },
    { title: 'De tijdconstante', ook: 'u02.g.taurl', oefen: 'u02.g.taurc', html: r`
<p>De <b>tijdconstante</b> $\tau$ (spreek uit: tau) zegt hoe snel een schakeling reageert. Grote $\tau$ is traag.</p>
<p>$$\tau=R\cdot C\qquad\text{of bij een spoel}\qquad\tau=\frac{L}{R}$$</p>
<p><b>Voorbeeld:</b> $R=2$ kΩ en $C=10$ µF.</p>
<ol><li>Omzetten: 2000 Ω en 0,00001 F</li><li>Keer elkaar: 0,02 s</li><li>Dat is <b>20 ms</b></li></ol>
<p>Onthoud: k is duizend keer, m is duizend keer kleiner, µ is een miljoen keer kleiner.</p>` },
    { title: 'Spoel, weerstand en condensator samen', ook: 'u02.l4.q5', oefen: 'u02.g.rlcde', html: r`
<p>Zet je alle drie achter elkaar, dan krijg je met de lading $q$:</p>
<p>$$L\ddot{q}+R\dot{q}+\frac{1}{C}q=v_s$$</p>
<p>Zie je het? Het is dezelfde vorm als het blok aan de veer:</p>
<table><tr><th>blok aan veer</th><th>schakeling</th></tr><tr><td>massa $m$</td><td>spoel $L$</td></tr><tr><td>demper $b$</td><td>weerstand $R$</td></tr><tr><td>veer $k$</td><td>$\frac{1}{C}$</td></tr></table>
<p><b>Voorbeeld:</b> $L=2$, $R=10$, $C=0{,}01$. Dan $\frac{1}{C}=100$, dus $2\ddot{q}+10\dot{q}+100q=v_s$.</p>` },
    { title: 'Alles naast elkaar (parallel)', oefen: 'u02.g.kcl', html: r`
<p>Staan weerstand, spoel en condensator <b>naast elkaar</b>, dan verdeelt de stroom van de bron zich over de drie. Dat is de stroomwet:</p>
<p>$$i=i_R+i_C+i_L$$</p>
<p><b>Voorbeeld:</b> de bron geeft 0,5 A. Verder: $v=10$ V, $R=50$ Ω, $C=100$ µF en de spanning stijgt met 500 V/s. Hoeveel gaat door de spoel?</p>
<ol><li>Door de weerstand: $10/50=0{,}2$ A</li><li>Door de condensator: $0{,}0001\cdot500=0{,}05$ A</li><li>De rest gaat door de spoel: $0{,}5-0{,}2-0{,}05=0{,}25$ A</li></ol>` }
  ];
})();
