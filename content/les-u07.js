/* Lessen vanaf nul: fysische systemen (massa-veer-demper en elektrische kringen).
   oefen = de vraag na de bladzijde; ook = andere opgaven waarbij "Hoe pak ik dit aan?" deze bladzijde toont. */
(function () {
  'use strict';
  var r = String.raw, P = DS.P;
  var T = DS.teach = DS.teach || {};

  /* ============ u07.l1 massa-veer-demper ============ */
  T['u07.l1'] = [
    { title: 'Even ophalen', oefen: 'u07.l1.q3', ook: 'u07.l1.q1 u07.l1.q5 u07.l1.q8', html: P.fig('msd', {}) + r`
<p>Een blok aan een veer met een demper. Je hebt de DV al gezien:</p>
<p>$$m\ddot{y}+b\dot{y}+ky=F$$</p>
<table><tr><th>onderdeel</th><th>kracht</th><th>reageert op</th></tr><tr><td>massa $m$ (kg)</td><td>$m\ddot{y}$</td><td>versnelling</td></tr><tr><td>demper $b$ (N·s/m)</td><td>$b\dot{y}$</td><td>snelheid</td></tr><tr><td>veer $k$ (N/m)</td><td>$ky$</td><td>verplaatsing</td></tr></table>
<p>Alles is hier recht evenredig (lineair). Zou de rem werken als $c\,v^2$ (luchtweerstand), dan wordt de vergelijking <b>niet-lineair</b>.</p>
<p>In deze les kijk je wat het blok <b>doet</b>: waar komt het uit, en trilt het na?</p>` },
    { title: 'Waar komt het blok tot stilstand?', oefen: 'u07.g.msdforce', html: r`
<p>Je duwt met een constante kracht. Het blok beweegt even en staat dan stil.</p>
<p>Stil betekent: snelheid 0 en versnelling 0. In de DV blijft alleen de veer over:</p>
<p>$$ky=F\quad\Rightarrow\quad y=\frac{F}{k}$$</p>
<p><b>Voorbeeld:</b> $F=10$ N en $k=200$ N/m. Dan $y=\frac{10}{200}=0{,}05$ m.</p>
<p>De massa en de demper maken voor de eindstand niets uit. Laat je daar niet door afleiden.</p>` },
    { title: 'Trilt het na?', oefen: 'u07.g.msdzeta', ook: 'u07.l1.q4 u07.l1.q6', html: r`
<p>Twee getallen vertellen hoe het blok beweegt.</p>
<p><b>1. Eigenfrequentie</b> $\omega_n$: hoe snel het zou trillen zonder demper.</p>
<p>$$\omega_n=\sqrt{\frac{k}{m}}$$</p>
<p><b>2. Relatieve demping</b> $\zeta$ (spreek uit: zèta): hoe sterk de trilling wordt afgeremd.</p>
<p>$$\zeta=\frac{b}{2\sqrt{mk}}$$</p>
<table><tr><th>zèta</th><th>wat je ziet</th></tr><tr><td>kleiner dan 1</td><td>het trilt na (ondergedempt)</td></tr><tr><td>precies 1</td><td>zo snel mogelijk stil, zonder trillen (kritisch)</td></tr><tr><td>groter dan 1</td><td>kruipt langzaam naar zijn plek (overgedempt)</td></tr></table>
<p><b>Voorbeeld:</b> $m=2$, $k=50$, $b=4$.</p>
<ol><li>$\omega_n=\sqrt{\frac{50}{2}}=\sqrt{25}=5$ rad/s</li><li>$\zeta=\frac{4}{2\sqrt{2\cdot50}}=\frac{4}{20}=0{,}2$</li><li>Kleiner dan 1, dus het trilt na</li></ol>` },
    { title: 'Welke demper moet je kiezen?', oefen: 'u07.g.msdcrit', html: r`
<p>Soms is het andersom: je weet welke $\zeta$ je wilt en zoekt de demper $b$. Draai de formule om:</p>
<p>$$b=2\zeta\sqrt{mk}$$</p>
<p><b>Voorbeeld:</b> $m=4$, $k=100$ en je wilt $\zeta=0{,}5$.</p>
<ol><li>$\sqrt{mk}=\sqrt{400}=20$</li><li>$b=2\cdot0{,}5\cdot20=20$ N·s/m</li></ol>` },
    { title: 'Twee veren', oefen: 'u07.g.msd2spring', html: r`
<p>Het blok zit nu tussen twee veren. Veer 1 zit aan een steun die je een stukje $x$ verschuift. Veer 2 zit vast aan de muur.</p>
<p>In rust trekken ze even hard:</p>
<p>$$k_1(x-y)=k_2\,y\quad\Rightarrow\quad y=\frac{k_1}{k_1+k_2}\,x$$</p>
<p><b>Voorbeeld:</b> $k_1=30$, $k_2=10$, je schuift 4 cm. Dan $y=\frac{30}{40}\cdot4=3$ cm.</p>
<p>De sterkste veer wint: het blok gaat voor driekwart mee.</p>` },
    { title: 'Extra: de overdracht, met de letter s', oefen: 'u07.g.msdtf', ook: 'u07.g.msdsteps u07.l1.q2 u07.l1.q7', html: r`
<p>Dit is een rekentruc (Laplace) die vooral bij regeltechniek hoort. In je leerdoelen voor modelleren staat hij niet genoemd, maar hij zit wel in sommige opgaven.</p>
<p><b>De truc:</b> elke punt wordt een $s$. Dus $\dot{y}$ wordt $sY$ en $\ddot{y}$ wordt $s^2Y$.</p>
<ol><li>DV: $m\ddot{y}+b\dot{y}+ky=F$</li><li>Met de truc: $ms^2Y+bsY+kY=F$</li><li>$Y$ buiten haakjes: $(ms^2+bs+k)Y=F$</li><li>Uitgang gedeeld door ingang:</li></ol>
<p>$$\frac{Y}{F}=\frac{1}{ms^2+bs+k}$$</p>
<p>Dat heet de <b>overdracht</b>. Beweegt niet de kracht maar het <b>steunpunt</b> $x$, dan komt er een $k$ bovenaan:</p>` + P.fig('msd-base', {}) + r`
<p>$$\frac{Y}{X}=\frac{k}{ms^2+bs+k}$$</p>
<p><b>Voorbeeld:</b> $m=2$, $b=3$, $k=5$, ingang is de kracht: $\frac{1}{2s^2+3s+5}$.</p>` },
    { title: 'Extra: een korte tik tegen het steunpunt', oefen: 'u07.g.msdimpulse', ook: 'u07.g.msdsteps', html: r`
<p>Geef je het steunpunt één korte tik, dan hangt de beweging af van de demping. Deel de noemer eerst door $m$.</p>
<p><b>Geval 1, het trilt</b> (zèta kleiner dan 1): het antwoord is een sinus die uitdooft.</p>
<p>Voorbeeld $m=1$, $b=2$, $k=10$:</p>
<ol><li>Noemer: $s^2+2s+10$</li><li>Schrijf als $(s+1)^2+3^2$ (de helft van 2 is 1, en $10-1=9=3^2$)</li><li>$y=\frac{10}{3}e^{-t}\sin(3t)$: getal boven gedeeld door 3, de 1 in de e-macht, de 3 in de sinus</li></ol>
<p><b>Geval 2, geen trilling</b>: twee e-machten van elkaar afgetrokken.</p>
<p>Voorbeeld $m=1$, $b=3$, $k=2$:</p>
<ol><li>Noemer: $s^2+3s+2=(s+1)(s+2)$</li><li>Getal ervoor: $\frac{2}{2-1}=2$</li><li>$y=2(e^{-t}-e^{-2t})$</li></ol>` }
  ];

  /* ============ u07.l2 elektrische systemen ============ */
  T['u07.l2'] = [
    { title: 'Hoe snel reageert een kring?', oefen: 'u07.g.taurc', ook: 'u07.g.taurl u07.l2.q7', html: P.fig('rc-lp', {}) + r`
<p>Zet je spanning op deze kring, dan moet de condensator eerst vollopen. Hoe snel dat gaat, zegt de <b>tijdconstante</b> $\tau$ (tau).</p>
<p>$$\text{met condensator: }\tau=RC$$</p>
<p>$$\text{met spoel: }\tau=\frac{L}{R}$$</p>
<p><b>Voorbeeld:</b> $R=10$ kΩ en $C=2$ µF.</p>
<p>Handig: kΩ keer µF geeft meteen milliseconden. $10\cdot2=20$ ms.</p>` },
    { title: 'Het opladen', oefen: 'u07.g.rcstep', ook: 'u07.g.filtersteps u07.l2.q6', html: r`
<p>De spanning op de condensator begint op 0 en kruipt naar de bronspanning $U$:</p>
<p>$$u(t)=U\left(1-e^{-t/\tau}\right)$$</p>
<p>Na één keer $\tau$ zit je op 63 %. Na vijf keer $\tau$ is hij vrijwel vol.</p>
<p><b>Voorbeeld:</b> $U=5$ V, $\tau=10$ ms. Wat is de spanning na 20 ms?</p>
<ol><li>$t/\tau=20/10=2$</li><li>$e^{-2}=0{,}135$</li><li>$5\cdot(1-0{,}135)=4{,}32$ V</li></ol>` },
    { title: 'De kantelfrequentie', oefen: 'u07.g.fcrc', ook: 'u07.g.filtersteps u07.l2.q2 u07.l2.q3', html: r`
<p>De kring hierboven is een <b>filter</b>. Langzame signalen komen erdoor, snelle niet: de condensator heeft geen tijd om vol te lopen. Zo'n filter heet een <b>laagdoorlaat</b>.</p>
<p>De grens heet de <b>kantelfrequentie</b> $f_c$:</p>
<p>$$f_c=\frac{1}{2\pi\tau}$$</p>
<p>Dus bij RC is dat $\frac{1}{2\pi RC}$, bij RL is dat $\frac{R}{2\pi L}$.</p>
<p><b>Voorbeeld:</b> $R=1$ kΩ, $C=1$ µF.</p>
<ol><li>$\tau=1000\cdot0{,}000001=0{,}001$ s</li><li>$f_c=\frac{1}{2\pi\cdot0{,}001}=159$ Hz</li></ol>
<p>Wissel je R en C om, dan komen juist de snelle signalen erdoor: een <b>hoogdoorlaat</b>.</p>` },
    { title: 'Welke weerstand heb je nodig?', oefen: 'u07.g.rfc', ook: 'u07.g.filtersteps', html: P.fig('rl-lp', {}) + r`
<p>Je weet welke $f_c$ je wilt en zoekt $R$. Draai de formule om:</p>
<p>$$\text{met spoel: }R=2\pi f_c L$$</p>
<p>$$\text{met condensator: }R=\frac{1}{2\pi f_c C}$$</p>
<p><b>Voorbeeld:</b> $L=10$ mH en $f_c=1000$ Hz.</p>
<ol><li>mH omzetten: $0{,}01$ H</li><li>$R=2\pi\cdot1000\cdot0{,}01=62{,}8$ Ω</li></ol>` },
    { title: 'Spoel en condensator samen', oefen: 'u07.g.rlcparam', ook: 'u07.l2.q5', html: P.fig('rlc-series', {}) + r`
<p>Met een spoel <i>en</i> een condensator kan de kring gaan trillen, net als het blok aan de veer. Dezelfde twee getallen:</p>
<p>$$\omega_n=\frac{1}{\sqrt{LC}}\qquad\zeta=\frac{R}{2}\sqrt{\frac{C}{L}}$$</p>
<p><b>Voorbeeld:</b> $R=100$ Ω, $L=10$ mH, $C=1$ µF.</p>
<ol><li>Omzetten: $L=0{,}01$ en $C=0{,}000001$</li><li>$\omega_n=\frac{1}{\sqrt{0{,}01\cdot0{,}000001}}=10000$ rad/s</li><li>$\zeta=50\cdot\sqrt{0{,}0001}=50\cdot0{,}01=0{,}5$</li></ol>` },
    { title: 'Extra: schema naar overdracht', oefen: 'u07.g.netfig', ook: 'u07.g.filtersteps u07.l2.q1 u07.l2.q4', html: r`
<p>Weer de truc met $s$ uit regeltechniek. Je doet alsof elk onderdeel een weerstand is:</p>
<table><tr><th>onderdeel</th><th>"weerstand"</th></tr><tr><td>weerstand</td><td>$R$</td></tr><tr><td>spoel</td><td>$sL$</td></tr><tr><td>condensator</td><td>$\frac{1}{sC}$</td></tr></table>
<p>Dan is het een spanningsdeler:</p>
<p>$$\frac{U_o}{U_i}=\frac{\text{waar je de uitgang meet}}{\text{alles in de lus samen}}$$</p>
<p>Daar komt dit uit. Leer ze herkennen:</p>
<table><tr><th>kring</th><th>overdracht</th></tr><tr><td>RC, uitgang over C</td><td>$\frac{1}{RCs+1}$</td></tr><tr><td>RL, uitgang over R</td><td>$\frac{R}{Ls+R}$</td></tr><tr><td>CR, uitgang over R</td><td>$\frac{RCs}{RCs+1}$</td></tr><tr><td>RLC, uitgang over C</td><td>$\frac{1}{LCs^2+RCs+1}$</td></tr></table>` },
    { title: 'Extra: twee weerstanden en een condensator', oefen: 'u07.g.leadlag', html: r`
<p>Bij dit netwerk is de overdracht gegeven:</p>
<p>$$G=\frac{1+sR_2C}{1+s(R_1+R_2)C}$$</p>
<p>Twee dingen worden gevraagd:</p>
<ul><li><b>Bij heel hoge frequentie</b> (heel grote $s$) tellen de enen niet meer mee: er blijft $\frac{R_2}{R_1+R_2}$ over.</li><li><b>Tijdconstante van de noemer</b> is wat bij de $s$ onderaan staat: $(R_1+R_2)C$.</li></ul>
<p><b>Voorbeeld:</b> $R_1=4$ kΩ, $R_2=6$ kΩ, $C=1$ µF. Hoge frequentie: $\frac{6}{10}=0{,}6$. Tijdconstante: $10\cdot1=10$ ms.</p>` }
  ];

  T['u07.l3'] = [
    { title: 'Warmte: net als elektriciteit', oefen: 'u07.l3.q2', ook: 'u07.l3.q1', html: r`
<table><tr><th>warmte</th><th>elektriciteit</th></tr><tr><td>temperatuurverschil</td><td>spanning</td></tr><tr><td>warmtestroom (watt)</td><td>stroom</td></tr><tr><td>thermische weerstand $R_{th}$ (K/W)</td><td>weerstand</td></tr><tr><td>warmtecapaciteit $C_w$ (J/K)</td><td>condensator</td></tr></table>
<p>$C_w$ zegt hoeveel joule het kost om iets 1 graad warmer te maken: $C_w=m\cdot c$.</p>` },
    { title: 'Hoe lang duurt opwarmen?', oefen: 'u07.g.heattime', ook: 'u07.l3.q5', html: r`
<p>Zonder warmtelek:</p>
<p>$$t=\frac{m\cdot c\cdot\Delta T}{P}$$</p>
<p>Boven staat de energie die nodig is, onder hoeveel je per seconde geeft.</p>
<p><b>Voorbeeld:</b> 2 kg water 50 graden warmer met 1000 W: $\frac{2\cdot4180\cdot50}{1000}=418$ s.</p>
<p>Dit werkt niet als er iets smelt of kookt: dan stijgt de temperatuur niet.</p>` },
    { title: 'Waar eindigt de temperatuur?', oefen: 'u07.g.thermend', ook: 'u07.l3.q6', html: r`
<p>Met warmtelek geldt: wat erin gaat, min wat weglekt, warmt het op.</p>
<p>$$C_w\dot T=P-\frac{T-T_o}{R_{th}}$$</p>
<p>Na lang wachten verandert er niets meer:</p>
<p>$$T_{eind}=T_o+P\cdot R_{th}$$</p>
<p><b>Voorbeeld:</b> 8 W, $R_{th}=2$, kamer 20: $20+16=36$ graden.</p>` },
    { title: 'Hoe snel: tijdconstante', oefen: 'u07.g.thermtau', html: r`
<p>$$\tau=R_{th}\cdot m\cdot c$$</p>
<p><b>Voorbeeld:</b> 2 kg water, $R_{th}=0{,}5$: $0{,}5\cdot2\cdot4180=4180$ s.</p>` },
    { title: 'Temperatuur onderweg', oefen: 'u07.g.thermtemp', html: r`
<p>$$T(t)=T_{begin}+(T_{eind}-T_{begin})\left(1-e^{-t/\tau}\right)$$</p>
<p><b>Voorbeeld:</b> van 20 naar 80 graden, $\tau=4$ min, na 4 min:</p>
<p>$20+60\cdot0{,}632=57{,}9$ graden.</p>` },
    { title: 'Doorstromend water', oefen: 'u07.g.tankheat', ook: 'u07.l3.q4', html: r`
<p><b>Hoeveel warmer</b> komt het water eruit?</p>
<p>$$\Delta T=\frac{P}{\dot m\cdot c}$$</p>
<p>$\dot m$ is kilo per seconde (1 liter water is 1 kg).</p>
<p><b>Voorbeeld:</b> 6 kW, 3 liter per minuut: $\dot m=\frac{3}{60}=0{,}05$. $\Delta T=\frac{6000}{0{,}05\cdot4180}=28{,}7$ graden.</p>
<p><b>Tijdconstante</b> = inhoud / doorstroming. 20 L met 5 L per minuut: 4 min = 240 s. Twee keer zo veel doorstroming halveert hem.</p>` },
    { title: 'Looptijd', oefen: 'u07.g.deadtime', ook: 'u07.l3.q3', html: r`
<p>Voor iets bij de sensor is, moet het eerst die afstand afleggen. In de formule: $e^{-sT_D}$.</p>
<p><b>Lopende band:</b> tijd = afstand / snelheid. 12 m met 3 m/s: 4 s.</p>
<p><b>Leiding:</b> tijd = inhoud / doorstroming.</p>
<ol><li>5 m lang, doorsnede 4 cm² $=0{,}0004$ m²</li><li>inhoud: $0{,}002$ m³ = 2 liter</li><li>bij 0,5 L/s: 4 s</li></ol>` }
  ];

  T['u07.l4'] = [
    { title: 'Water: ook net elektriciteit', oefen: 'u07.l4.q1', html: r`
<table><tr><th>water</th><th>elektriciteit</th></tr><tr><td>hoogteverschil</td><td>spanning</td></tr><tr><td>volumestroom (m³/s)</td><td>stroom</td></tr><tr><td>nauwe klep (weerstand)</td><td>weerstand</td></tr><tr><td>oppervlak van de tank</td><td>condensator</td></tr></table>` },
    { title: 'Een tank met vaste aan- en afvoer', oefen: 'u07.g.tankfill', ook: 'u07.l4.q2', html: r`
<p>Wat erin gaat min wat eruit gaat, verdeeld over de bodem:</p>
<p>$$h=h_0+\frac{(q_{in}-q_{uit})\cdot t}{A}$$</p>
<p><b>Voorbeeld:</b> bodem 4 m², begint op 2 m, erin 0,10, eruit 0,06, na 100 s:</p>
<p>$2+\frac{0{,}04\cdot100}{4}=3$ m.</p>
<p>Het blijft stijgen zolang er meer in gaat: een <b>integrator</b>.</p>` },
    { title: 'Waar stopt het niveau?', oefen: 'u07.g.tanklevel', html: r`
<p>Loopt er meer uit naarmate het water hoger staat, dan komt er een evenwicht: <b>in = uit</b>.</p>
<p><b>Voorbeeld:</b> $q_{uit}=0{,}02\,h$ en erin gaat 0,05: $0{,}02h=0{,}05$, dus $h=2{,}5$ m.</p>` },
    { title: 'De formule van de tank', oefen: 'u07.g.tanktf', ook: 'u07.l4.q3', html: r`
<p><b>Voorbeeld:</b> bodem 4 m², $q_{uit}=0{,}5\,h$.</p>
<ol><li>balans: $4\dot h=q_{in}-0{,}5h$</li><li>$h$ naar links: $4\dot h+0{,}5h=q_{in}$</li><li>delen door 0,5: $8\dot h+h=2q_{in}$</li><li>dus $\frac{H}{Q_{in}}=\frac{2}{1+8s}$</li></ol>
<p>Met letters: $q_{uit}=h/R$ geeft $\frac{R}{1+ARs}$.</p>` },
    { title: 'Tijdconstante van de tank', oefen: 'u07.g.tanktau', html: r`
<p>$$\tau=A\cdot R$$</p>
<p><b>Voorbeeld:</b> 2 m² en $R=100$: $\tau=200$ s.</p>` },
    { title: 'Na een stap', oefen: 'u07.g.tankstep', html: r`
<p>Bij $\frac{K}{1+\tau s}$ en de toevoer $\Delta q$ omhoog:</p>
<p>$$\Delta h=K\cdot\Delta q\left(1-e^{-t/\tau}\right)$$</p>
<p><b>Voorbeeld:</b> $\frac{10}{1+40s}$, $\Delta q=0{,}03$, na 40 s: $0{,}3\cdot0{,}632=0{,}190$ m.</p>` },
    { title: 'Twee tanks aan elkaar', oefen: 'u07.g.vessels', ook: 'u07.l4.q4', html: r`
<p>Twee vaten die met een buisje verbonden zijn, vertragen allebei: <b>tweede orde</b>.</p>
<p>In rust stroomt overal evenveel. Het niveau in vat 2 hangt dan alleen van zijn uitlaat af:</p>
<p>$$h_2=q\cdot R_2$$</p>
<p><b>Voorbeeld:</b> $q=0{,}004$ en $R_2=300$: $h_2=1{,}2$ m.</p>` },
    { title: 'Niet recht evenredig', oefen: 'u07.l4.q6', ook: 'u07.l4.q5', html: r`
<p>Uit een gat stroomt het water met $\sqrt h$: vier keer zo hoog is maar twee keer zo snel. Dat is geen rechte lijn, daarom <b>lineariseer</b> je (je neemt een rechte lijn vlak bij het werkpunt).</p>
<p>Ook bij een liggende ronde tank is het volume niet recht evenredig met de hoogte.</p>` }
  ];

  T['u07.l5'] = [
    { title: 'Een model uit een meting', oefen: 'u07.l5.q7', html: r`
<p>Je kunt een model op drie manieren krijgen:</p>
<ul><li>uitrekenen met natuurwetten</li><li><b>meten</b>: de ingang ineens veranderen (staprespons) en kijken wat er gebeurt</li><li>meten met sinussen van verschillende frequentie (frequentie-analyse, geeft een Bodediagram)</li></ul>` },
    { title: 'Herken de vorm', oefen: 'u07.g.idplot', ook: 'u07.l5.q1 u07.l5.q3 u07.l5.q5', html: r`
<table><tr><th>je ziet</th><th>model</th></tr><tr><td>meteen omhoog, vlakt af</td><td>$\frac{K}{1+Ts}$</td></tr><tr><td>eerst niets, dan afvlakken</td><td>$\frac{Ke^{-Ls}}{1+Ts}$</td></tr><tr><td>rechte lijn omhoog</td><td>$\frac Ks$</td></tr><tr><td>vlakke start, dan rechte lijn</td><td>$\frac{K}{s(1+Ts)}$</td></tr><tr><td>S-vorm</td><td>$\frac{K}{(1+T_1s)(1+T_2s)}$</td></tr><tr><td>schiet door en slingert</td><td>complexe polen</td></tr></table>
<p>Let op: $e^{-3s}$ is 3 s dode tijd, geen tijdconstante. Doorschot kan nooit met twee gewone (reële) polen.</p>` },
    { title: 'K aflezen', oefen: 'u07.g.readk', ook: 'u07.l5.q6', html: r`
<p>$$K=\frac{\text{hoeveel de uitgang verandert}}{\text{hoeveel de ingang sprong}}$$</p>
<p><b>Voorbeeld:</b> ingang van 0 naar 4 V, uitgang van 0 naar 10: $K=2{,}5$.</p>` },
    { title: 'T aflezen', oefen: 'u07.g.readtau', html: r`
<ol><li>dode tijd $L$: zo lang blijft de lijn nog vlak</li><li>zoek waar de uitgang 63% van de eindwaarde is</li><li>$T$ = dat tijdstip min $L$</li></ol>
<p><b>Voorbeeld:</b> niets tot 3 s, 63% op 8 s: $T=5$ s.</p>` },
    { title: 'K bij een rechte lijn', oefen: 'u07.g.intk', html: r`
<p>Bij $\frac Ks$ blijft hij stijgen. $K$ is de <b>helling</b>, gedeeld door de stap.</p>
<p><b>Voorbeeld:</b> stap van 1, na 5 s staat hij op 10: helling $\frac{10}{5}=2$, dus $K=2$.</p>` },
    { title: 'S-vorm: eerst Q', oefen: 'u07.g.qorder', ook: 'u07.l5.q4', html: r`
<p>Lees twee tijden af: wanneer hij op 1/3 is en wanneer op 2/3.</p>
<p>$$Q=\frac{t_{2/3}}{t_{1/3}}$$</p>
<table><tr><th>$Q$</th><th>kies</th></tr><tr><td>onder 1,9</td><td>een model van hogere orde</td></tr><tr><td>1,9 tot 2,7</td><td>twee tijdconstanten</td></tr><tr><td>rond 2,7 of meer</td><td>in feite één tijdconstante</td></tr></table>` },
    { title: 'S-vorm: het model afmaken', oefen: 'u07.l5.q2', ook: 'u07.g.twotc', html: r`
<p>Met $Q$ lees je uit een hulpgrafiek twee getallen: $a$ en $P$. Dan:</p>
<p>$$T=\frac{t_{2/3}}{P(1+a)}$$</p>
<p>De andere tijdconstante is $a\cdot T$.</p>
<p><b>Voorbeeld:</b> $t_{1/3}=3$, $t_{2/3}=6{,}9$, eindwaarde 2 bij een stap van 1.</p>
<ol><li>$Q=2{,}3$</li><li>aflezen: $a=0{,}15$, $P=1{,}1$</li><li>$T=\frac{6{,}9}{1{,}1\cdot1{,}15}=5{,}45$ en $aT=0{,}82$</li><li>$G=\frac{2}{(1+5{,}45s)(1+0{,}82s)}$</li></ol>` },
    { title: 'Met doorschot', ook: 'u07.g.overshoot', html: r`
<p>Meet: de eerste uitschieter $a$ boven de eindwaarde, de volgende $b$, en de tijd ertussen $T_0$. Dan:</p>
<p>$$\zeta=\frac{1}{\sqrt{(2\pi/\ln d)^2+1}}$$</p>
<p><b>Voorbeeld:</b> $a=1$, $b=0{,}5$, $T_0=4$ s.</p>
<ol><li>$d=\frac ba=0{,}5$</li><li>$(2\pi/\ln d)^2=82{,}2$</li><li>$\zeta=\frac{1}{\sqrt{82{,}2+1}}=0{,}110$</li><li>$\omega_n=\frac{2\pi}{T_0\sqrt{1-\zeta^2}}=\frac{6{,}28}{4\cdot0{,}994}=1{,}58$</li></ol>` }
  ];
})();
