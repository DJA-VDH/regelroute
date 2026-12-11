/* Lessen vanaf nul: systeemrespons. */
(function () {
  'use strict';
  var r = String.raw;
  var T = DS.teach = DS.teach || {};

  T['u06.l1'] = [
    { title: 'Statisch of dynamisch', oefen: 'u06.g.statdyn', ook: 'u06.l1.q1 u06.l1.q2', html: r`
<ul><li><b>statisch</b>: waar komt het <b>uiteindelijk</b> uit, als alles tot rust is</li><li><b>dynamisch</b>: <b>hoe</b> het daar komt, in de tijd</li></ul>
<p>"Bij half gas rijdt de auto 80" is statisch. "Hij doet er 10 seconden over" is dynamisch.</p>` },
    { title: 'Statische versterking', oefen: 'u06.g.staticgain', html: r`
<p>Hoeveel verandert de uitgang als de ingang 1 omhoog gaat?</p>
<p>$$K=\frac{\text{verschil uitgang}}{\text{verschil ingang}}$$</p>
<p><b>Voorbeeld:</b> motor draait 300 toeren bij 3 V en 700 bij 7 V.</p>
<p>$K=\frac{700-300}{7-3}=100$ toeren per volt.</p>` },
    { title: 'Een oven is net een elektrisch circuit', oefen: 'u06.l1.q3', ook: 'u06.l1.q4 u06.l1.q7', html: r`
<table><tr><th>warmte</th><th>elektriciteit</th></tr><tr><td>temperatuur</td><td>spanning</td></tr><tr><td>warmtestroom (watt)</td><td>stroom</td></tr><tr><td>isolatie: thermische weerstand $R_{th}$ (K/W)</td><td>weerstand</td></tr><tr><td>warmtecapaciteit $C_w$ (J/K)</td><td>condensator</td></tr></table>
<p>Een oven met isolatie en massa gedraagt zich precies als een weerstand met een condensator (RC-filter).</p>` },
    { title: 'Hoe warm wordt hij?', oefen: 'u06.g.ovenT', html: r`
<p>In rust lekt er evenveel warmte weg als erin gaat.</p>
<p>$$T=T_{omgeving}+P\cdot R_{th}$$</p>
<p><b>Voorbeeld:</b> 500 W, $R_{th}=0{,}2$, kamer 20 graden: $20+500\cdot0{,}2=120$ graden.</p>` },
    { title: 'Andersom: de isolatie', oefen: 'u06.g.rth', html: r`
<p>$$R_{th}=\frac{T-T_{omgeving}}{P}$$</p>
<p><b>Voorbeeld:</b> met 1000 W blijft hij op 150 graden, kamer 20: $\frac{130}{1000}=0{,}13$ K/W.</p>` },
    { title: 'Warmtecapaciteit', oefen: 'u06.g.heatrate', ook: 'u06.l1.q5', html: r`
<p>Hoeveel energie kost 1 graad warmer?</p>
<p>$$C_w=m\cdot c$$</p>
<p>massa keer soortelijke warmte.</p>
<p><b>Voorbeeld:</b> 2 kg met $c=500$: $C_w=1000$ J/K.</p>
<p>Stook je met 800 W en lekt er niets, dan stijgt de temperatuur met $\frac{800}{1000}=0{,}8$ graden per seconde.</p>` },
    { title: 'Terwijl er warmte weglekt', oefen: 'u06.g.dtdt', html: r`
<p>$$\frac{dT}{dt}=\frac{P-\text{lek}}{C_w}\qquad\text{lek}=\frac{T-T_{omgeving}}{R_{th}}$$</p>
<p><b>Voorbeeld:</b> $P=1000$ W, $R_{th}=0{,}2$, $C_w=5000$, kamer 20, oven nu 100 graden.</p>
<ol><li>lek: $\frac{80}{0{,}2}=400$ W</li><li>$\frac{1000-400}{5000}=0{,}12$ graden per seconde</li></ol>` },
    { title: 'Hoe snel: de tijdconstante', oefen: 'u06.g.tauth', html: r`
<p>$$\tau=R_{th}\cdot C_w\quad\text{(in seconden)}$$</p>
<p><b>Voorbeeld:</b> $R_{th}=0{,}2$ en $C_w=3000$: $\tau=600$ s. Delen door 60: 10 minuten.</p>` },
    { title: 'Temperatuur na een tijdje', oefen: 'u06.g.ovenTt', ook: 'u06.l1.q6', html: r`
<p>$$T(t)=T_{omg}+PR\left(1-e^{-t/\tau}\right)$$</p>
<p><b>Voorbeeld:</b> $P=1000$, $R=0{,}2$, $\tau=10$ min, kamer 20. Na 10 min?</p>
<ol><li>totale stijging: $1000\cdot0{,}2=200$</li><li>deel dat al bereikt is: $1-e^{-1}=0{,}632$</li><li>$20+200\cdot0{,}632=146$ graden</li></ol>
<p>Moet de verwarmingsspiraal eerst zelf opwarmen, dan heb je twee van die vertragingen achter elkaar: tweede orde.</p>` },
    { title: 'Een tank die volloopt', oefen: 'u06.g.level', html: r`
<p>$\frac{dh}{dt}=a(H-h)$ betekent: hoe dichter bij hoogte $H$, hoe langzamer. De oplossing vanaf leeg:</p>
<p>$$h(t)=H\left(1-e^{-at}\right)$$</p>
<p><b>Voorbeeld:</b> $\frac{dh}{dt}=0{,}5(20-h)$, na 2 s: $20(1-e^{-1})=12{,}6$ cm.</p>` }
  ];

  T['u06.l2'] = [
    { title: 'Eerste orde', oefen: 'u06.l2.q6', html: r`
<p>Veel dingen komen eerst snel op gang en dan steeds langzamer bij hun eindwaarde: een kop koffie die afkoelt, een condensator die oplaadt, een thermometer.</p>
<p>Dat heet een <b>eerste-orde systeem</b>:</p>
<p>$$G(s)=\frac{K}{\tau s+1}$$</p>
<ul><li>$K$: hoe hoog hij uiteindelijk komt (versterking)</li><li>$\tau$: hoe lang hij erover doet (tijdconstante)</li></ul>` },
    { title: 'τ en K aflezen', oefen: 'u06.g.tauK', ook: 'u06.l2.q8', html: r`
<p>Zorg dat er <b>alleen een $1$</b> voor de $y$ staat.</p>
<p><b>Voorbeeld:</b> $12\dot y+4y=8u$</p>
<ol><li>alles delen door 4: $3\dot y+y=2u$</li><li>voor $\dot y$ staat $\tau=3$</li><li>voor $u$ staat $K=2$</li></ol>
<p>Zelfde bij een breuk: $\frac{12}{2s+4}$, boven en onder door 4: $\frac{3}{0{,}5s+1}$.</p>` },
    { title: 'Na een stap', oefen: 'u06.g.yt', ook: 'u06.l2.q7', html: r`
<p>Zet je de ingang in één keer op $A$:</p>
<p>$$y(t)=K\cdot A\left(1-e^{-t/\tau}\right)$$</p>
<p><b>Voorbeeld:</b> $G=\frac{6}{2s+1}$, stap van 3, op $t=4$.</p>
<ol><li>eindwaarde: $6\cdot3=18$</li><li>$1-e^{-4/2}=0{,}865$</li><li>$18\cdot0{,}865=15{,}6$</li></ol>` },
    { title: 'Drie getallen om te onthouden', oefen: 'u06.l2.q1', ook: 'u06.l2.q2 u06.l2.q3 u06.l2.q4', html: r`
<table><tr><th>na</th><th>heeft hij</th></tr><tr><td>$1\tau$</td><td>63% van de eindwaarde</td></tr><tr><td>$3\tau$</td><td>95%</td></tr></table>
<p>En: trek je in het begin een rechte lijn met dezelfde helling, dan raakt die de eindwaarde precies op $t=\tau$.</p>
<p>Kleine $\tau$ = snel.</p>` },
    { title: 'Wanneer is hij er?', oefen: 'u06.g.tpct', html: r`
<p>Draai de formule om. Voor 95%:</p>
<p>$$t=-\tau\cdot\ln(1-0{,}95)=-\tau\ln(0{,}05)$$</p>
<p><b>Voorbeeld:</b> $\tau=5$: $t=-5\cdot\ln 0{,}05=15{,}0$ s.</p>` },
    { title: 'Stijgtijd', oefen: 'u06.g.rise', html: r`
<p>De <b>stijgtijd</b> is de tijd van 10% naar 90%. Bij eerste orde:</p>
<p>$$t_r=\tau\cdot\ln 9$$</p>
<p><b>Voorbeeld:</b> $\tau=2$: $2\cdot2{,}197=4{,}39$ s.</p>` },
    { title: 'Aflezen: τ', oefen: 'u06.g.readtau', html: r`
<ol><li>kijk waar de lijn vlak wordt: dat is de eindwaarde</li><li>neem 63% daarvan</li><li>ga op die hoogte naar de lijn en dan recht omlaag</li><li>op de tijdas staat $\tau$</li></ol>
<p><b>Voorbeeld:</b> eindwaarde 10. Zoek waar de lijn op 6,3 zit.</p>` },
    { title: 'Aflezen: K', oefen: 'u06.g.readK', html: r`
<p>$$K=\frac{\text{eindwaarde van de uitgang}}{\text{grootte van de stap}}$$</p>
<p><b>Voorbeeld:</b> de ingang springt naar 4, de uitgang wordt 10: $K=2{,}5$.</p>` },
    { title: 'Van plaatje naar formule', oefen: 'u06.g.plottau', html: r`
<p>Kijk naar twee dingen:</p>
<ol><li>de <b>eindwaarde</b> moet $K$ zijn (bij een stap van 1)</li><li>op $t=\tau$ moet hij op 63% daarvan zijn</li></ol>
<p><b>Voorbeeld:</b> $\frac{4}{2s+1}$: vlak op 4, en op $t=2$ ongeveer op 2,5.</p>` },
    { title: 'Een hele opgave', ook: 'u06.g.steps1', html: r`
<p><b>Voorbeeld:</b> $10\dot y+5y=15u$, de ingang springt naar 4.</p>
<ol><li>delen door 5: $2\dot y+y=3u$, dus $G=\frac{3}{2s+1}$</li><li>eindwaarde: $3\cdot4=12$</li><li>op $t=2$: $12(1-e^{-1})=7{,}59$</li></ol>` },
    { title: 'Drie soorten ingang', oefen: 'u06.g.whichinput', ook: 'u06.l2.q5', html: r`
<table><tr><th>ingang</th><th>wat de uitgang doet</th></tr><tr><td><b>stap</b> (aan en blijft aan)</td><td>begint op 0, vlakt af naar een waarde</td></tr><tr><td><b>impuls</b> (korte tik)</td><td>springt omhoog, zakt terug naar 0</td></tr><tr><td><b>helling</b> (steeds meer)</td><td>komt traag op gang, loopt dan schuin mee omhoog</td></tr></table>` },
    { title: 'Na een tik', oefen: 'u06.g.impulse0', html: r`
<p>$$y(t)=\frac{K}{\tau}e^{-t/\tau}$$</p>
<p>Direct na de tik, op $t=0$, is dat gewoon $\frac{K}{\tau}$.</p>
<p><b>Voorbeeld:</b> $\frac{6}{2s+1}$: $y(0)=\frac62=3$.</p>` },
    { title: 'Meelopen met een helling', oefen: 'u06.g.ramp', html: r`
<p>Ingang $u=At$. De uitgang loopt altijd een stukje achter:</p>
<p>$$y(t)=A\left(t-\tau+\tau e^{-t/\tau}\right)\quad(K=1)$$</p>
<p>Op den duur is het verschil precies $A\cdot\tau$.</p>
<p><b>Voorbeeld:</b> $A=3$, $\tau=2$: verschil 6. Op $t=4$: $3(4-2+2e^{-2})=6{,}81$.</p>` },
    { title: 'Weerstand en condensator', oefen: 'u06.g.rc', html: r`
<p>Bij een RC-kring is $\tau=R\cdot C$ en $K=1$.</p>
<p><b>Voorbeeld:</b> 1 kΩ en 2 µF: $\tau=1000\cdot0{,}000002=0{,}002$ s = 2 ms.</p>
<p>Stap van 5 V, na 4 ms: $5(1-e^{-2})=4{,}32$ V.</p>` }
  ];

  T['u06.l3'] = [
    { title: 'Tweede orde: het kan slingeren', oefen: 'u06.l3.q2', ook: 'u06.l3.q6', html: r`
<p>Een gewicht aan een veer schiet eerst door en slingert uit. Dat is <b>tweede orde</b>:</p>
<p>$$G(s)=\frac{K\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2}$$</p>
<ul><li>$\omega_n$: hoe snel hij zou slingeren zonder rem</li><li>$\zeta$ (zèta): hoe sterk de rem is (demping)</li><li>$K$: waar hij uiteindelijk uitkomt</li></ul>` },
    { title: 'ωn aflezen', oefen: 'u06.g.wn', html: r`
<p>Zorg dat voor $s^2$ een 1 staat. Dan is het <b>laatste getal</b> $\omega_n^2$.</p>
<p><b>Voorbeeld:</b> $\frac{18}{2s^2+4s+50}$</p>
<ol><li>noemer delen door 2: $s^2+2s+25$</li><li>$\omega_n=\sqrt{25}=5$</li></ol>` },
    { title: 'ζ aflezen', oefen: 'u06.g.zeta', ook: 'u06.l3.q3', html: r`
<p>Het <b>middelste getal</b> is $2\zeta\omega_n$. Dus:</p>
<p>$$\zeta=\frac{\text{middelste}}{2\,\omega_n}$$</p>
<p><b>Voorbeeld:</b> $s^2+2s+25$: $\zeta=\frac{2}{2\cdot5}=0{,}2$.</p>` },
    { title: 'K aflezen', oefen: 'u06.g.Kdc', html: r`
<p>$K$ is de breuk met $s=0$: het losse getal boven gedeeld door het losse getal onder.</p>
<p><b>Voorbeeld:</b> $\frac{20}{2s^2+9s+5}$: $K=\frac{20}{5}=4$.</p>` },
    { title: 'Vier soorten', oefen: 'u06.g.classify', ook: 'u06.l3.q1 u06.l3.q4 u06.l3.q5 u06.l3.q7', html: r`
<table><tr><th>ζ</th><th>naam</th><th>wat je ziet</th></tr><tr><td>0</td><td>ongedempt</td><td>slingert voor altijd</td></tr><tr><td>tussen 0 en 1</td><td>ondergedempt</td><td>schiet door, slingert uit</td></tr><tr><td>precies 1</td><td>kritisch gedempt</td><td>snelst zonder doorschieten</td></tr><tr><td>boven 1</td><td>overgedempt</td><td>kruipt langzaam, twee gewone polen</td></tr></table>` },
    { title: 'Herkennen in een plaatje', oefen: 'u06.g.plotclass', html: r`
<ul><li>slingert en de golven blijven even groot: <b>ongedempt</b></li><li>schiet door en wordt rustig: <b>ondergedempt</b></li><li>komt nergens boven de eindwaarde: <b>kritisch of overgedempt</b></li></ul>` },
    { title: 'Massa, veer en demper', oefen: 'u06.l3.q8', ook: 'u06.g.msd', html: r`
<p>$$\omega_n=\sqrt{\frac km}\qquad\zeta=\frac{b}{2\sqrt{km}}$$</p>
<p><b>Voorbeeld:</b> $m=2$, $b=4$, $k=50$.</p>
<ol><li>$\omega_n=\sqrt{25}=5$</li><li>$\zeta=\frac{4}{2\sqrt{100}}=0{,}2$</li><li>kleiner dan 1: ondergedempt</li></ol>
<p>Een zwaardere massa maakt $\omega_n$ én $\zeta$ kleiner: trager en meer slingeren.</p>` },
    { title: 'Een gewenste demping', oefen: 'u06.g.kForZ', html: r`
<p>Draai de formule om:</p>
<p>$$b=2\zeta\sqrt{km}\qquad k=\frac{1}{m}\left(\frac{b}{2\zeta}\right)^2$$</p>
<p><b>Voorbeeld:</b> $m=2$, $k=50$, gewenst $\zeta=0{,}5$: $b=2\cdot0{,}5\cdot10=10$.</p>` },
    { title: 'Een onbekende in de noemer', oefen: 'u06.g.zetaA', html: r`
<p><b>Voorbeeld:</b> $s^2+as+100$, gewenst $\zeta=0{,}6$.</p>
<ol><li>$\omega_n=\sqrt{100}=10$</li><li>$a=2\zeta\omega_n=2\cdot0{,}6\cdot10=12$</li></ol>` },
    { title: 'De formule zelf bouwen', oefen: 'u06.g.buildG', html: r`
<p><b>Voorbeeld:</b> $K=2$, $\zeta=0{,}5$, $\omega_n=4$.</p>
<ol><li>boven: $K\omega_n^2=2\cdot16=32$</li><li>midden: $2\zeta\omega_n=4$</li><li>achteraan: $\omega_n^2=16$</li></ol>
<p>$$\frac{32}{s^2+4s+16}$$</p>` },
    { title: 'Waar liggen de polen?', oefen: 'u06.g.poles', html: r`
<p>$$s=-\zeta\omega_n\pm j\,\omega_n\sqrt{1-\zeta^2}$$</p>
<p><b>Voorbeeld:</b> $\zeta=0{,}6$, $\omega_n=10$.</p>
<ol><li>links: $0{,}6\cdot10=6$</li><li>omhoog en omlaag: $10\sqrt{1-0{,}36}=8$</li><li>$s=-6\pm j8$</li></ol>` },
    { title: 'Reactie op een tik', oefen: 'u06.g.impresp', html: r`
<p><b>Voorbeeld:</b> $\frac{8}{s^2+4s+20}$, bereken $y(0{,}5)$.</p>
<ol><li>kwadraat afsplitsen: $(s+2)^2+4^2$</li><li>dus $y=\frac{8}{4}e^{-2t}\sin 4t$</li><li>$y(0{,}5)=2\cdot0{,}368\cdot\sin 2=0{,}669$ (radialen)</li></ol>` }
  ];

  T['u06.l4'] = [
    { title: 'Vier woorden', oefen: 'u06.l4.q1', html: r`
<ul><li><b>doorschot</b>: hoe ver hij boven de eindwaarde uitschiet</li><li><b>piektijd</b>: wanneer de eerste top is</li><li><b>stijgtijd</b>: van 10% naar 90%</li><li><b>insteltijd</b>: vanaf wanneer hij binnen 5% blijft</li></ul>` },
    { title: 'Doorschot meten', oefen: 'u06.g.Dmeas', ook: 'u06.l4.q5', html: r`
<p>$$D=\frac{\text{piek}-\text{eindwaarde}}{\text{eindwaarde}}\cdot100\%$$</p>
<p><b>Voorbeeld:</b> eindwaarde 50, piek 60: $\frac{10}{50}\cdot100=20\%$.</p>` },
    { title: 'Niet de instelwaarde', oefen: 'u06.g.staticerr', html: r`
<p>Soms komt hij niet uit waar je wilde. Twee verschillende dingen:</p>
<ul><li><b>statische fout</b> = instelwaarde − eindwaarde</li><li><b>doorschot</b>: reken je altijd ten opzichte van de <b>eindwaarde</b></li></ul>
<p><b>Voorbeeld:</b> instelwaarde 20, eindwaarde 16, piek 18. Fout: 4. Doorschot: $\frac{2}{16}=12{,}5\%$.</p>` },
    { title: 'Aflezen: doorschot', oefen: 'u06.g.readD', html: r`
<ol><li>lees de eindwaarde af (de stippellijn)</li><li>lees de hoogste top af</li><li>$\frac{\text{top}-\text{eind}}{\text{eind}}\cdot100$</li></ol>` },
    { title: 'Aflezen: piektijd', oefen: 'u06.g.readtp', html: r`
<p>Zoek de <b>eerste</b> top en ga recht omlaag naar de tijdas.</p>` },
    { title: 'Doorschot uit ζ', oefen: 'u06.g.Mp', ook: 'u06.l4.q2 u06.l4.q7', html: r`
<p>$$D=e^{-\pi\zeta/\sqrt{1-\zeta^2}}\cdot100\%$$</p>
<p><b>Voorbeeld:</b> $\zeta=0{,}5$: $e^{-1{,}81}=0{,}163$, dus 16,3%.</p>
<p>Alleen $\zeta$ doet ertoe. Meer demping = minder doorschot.</p>` },
    { title: 'Andersom: ζ uit doorschot', oefen: 'u06.g.zetaMp', ook: 'u06.l4.q4', html: r`
<p>$$\zeta=\frac{-\ln D}{\sqrt{\pi^2+(\ln D)^2}}$$</p>
<p>$D$ als gewoon getal: 20% is $0{,}2$.</p>
<p><b>Voorbeeld:</b> $\ln 0{,}2=-1{,}61$. $\zeta=\frac{1{,}61}{\sqrt{9{,}87+2{,}59}}=0{,}456$.</p>` },
    { title: 'Hoe snel slingert hij echt?', oefen: 'u06.g.wd', html: r`
<p>Door de demping slingert hij iets langzamer dan $\omega_n$:</p>
<p>$$\omega_d=\sqrt{\omega_n^2-(\zeta\omega_n)^2}$$</p>
<p><b>Voorbeeld:</b> $s^2+4s+20$. Hier is $\zeta\omega_n=\frac42=2$. $\omega_d=\sqrt{20-4}=4$.</p>` },
    { title: 'Piektijd', oefen: 'u06.g.tp', html: r`
<p>$$t_p=\frac{\pi}{\omega_d}\qquad\omega_d=\omega_n\sqrt{1-\zeta^2}$$</p>
<p><b>Voorbeeld:</b> $\zeta=0{,}6$, $\omega_n=5$: $\omega_d=4$, $t_p=\frac{\pi}{4}=0{,}785$ s.</p>` },
    { title: 'Insteltijd', oefen: 'u06.g.ts', ook: 'u06.l4.q6', html: r`
<p>$$t_s\approx\frac{3}{\zeta\omega_n}$$</p>
<p>$\zeta\omega_n$ is de <b>helft van het middelste getal</b>.</p>
<p><b>Voorbeeld:</b> $s^2+6s+40$: helft van 6 is 3, dus $t_s=1$ s.</p>` },
    { title: 'Alles achter elkaar', ook: 'u06.g.chars', html: r`
<p><b>Voorbeeld:</b> $\frac{25}{s^2+6s+25}$</p>
<ol><li>$\omega_n=5$, $\zeta=\frac{6}{10}=0{,}6$</li><li>doorschot: 9,5%</li><li>$\omega_d=5\cdot0{,}8=4$, dus $t_p=0{,}785$ s</li><li>$t_s=\frac33=1$ s</li></ol>` },
    { title: 'Wat verandert wat', oefen: 'u06.l4.q3', ook: 'u06.g.pickZ', html: r`
<ul><li>$\zeta$ bepaalt de <b>vorm</b>: hoeveel hij doorschiet</li><li>$\omega_n$ bepaalt de <b>snelheid</b>: twee keer zo groot is alles twee keer zo snel, met hetzelfde doorschot</li></ul>
<p>Bij plaatjes: veel golven = kleine $\zeta$. Net geen doorschot en snel = $\zeta=1$. Traag kruipen = grote $\zeta$.</p>` }
  ];

  T['u06.l5'] = [
    { title: 'Dode tijd', oefen: 'u06.g.transport', ook: 'u06.l5.q1', html: r`
<p><b>Dode tijd</b>: eerst gebeurt er een tijdje helemaal niets. Zoals warm water dat nog door de leiding moet.</p>
<p>$$\text{dode tijd}=\frac{\text{afstand}}{\text{snelheid}}$$</p>
<p><b>Voorbeeld:</b> 20 m leiding, 0,5 m/s: 40 s.</p>
<p>In een formule zie je het als $e^{-sL}$, met $L$ de dode tijd.</p>` },
    { title: 'Rekenen met dode tijd', oefen: 'u06.g.deadval', html: r`
<p>Trek de dode tijd van $t$ af, en reken dan gewoon.</p>
<p><b>Voorbeeld:</b> $e^{-2s}\frac{4}{3s+1}$, stap van 1, op $t=5$.</p>
<ol><li>er is $5-2=3$ s echt iets gebeurd</li><li>$4(1-e^{-3/3})=2{,}53$</li></ol>` },
    { title: 'τ aflezen met dode tijd', oefen: 'u06.g.readL', html: r`
<ol><li>kijk tot wanneer de lijn nog vlak op 0 ligt: dat is de dode tijd</li><li>zoek waar hij op 63% van de eindwaarde is</li><li>$\tau$ = dat tijdstip <b>min</b> de dode tijd</li></ol>` },
    { title: 'Integrerend gedrag', oefen: 'u06.g.integlevel', ook: 'u06.l5.q2', html: r`
<p>Een tank <b>zonder afvoer</b> met een kraan erop: het water blijft stijgen zolang de kraan open staat. Dat heet integrerend.</p>
<p>$$h=h_0+\frac{q\cdot t}{A}$$</p>
<p><b>Voorbeeld:</b> bodem 2 m², begint op 0,5 m, 4 liter per seconde, 100 s.</p>
<ol><li>erbij: $400$ liter $=0{,}4$ m³</li><li>stijging: $\frac{0{,}4}{2}=0{,}2$ m</li><li>niveau: 0,7 m</li></ol>` },
    { title: 'Herkennen aan de formule', oefen: 'u06.g.fromG', ook: 'u06.l5.q3', html: r`
<table><tr><th>je ziet</th><th>gedrag</th></tr><tr><td>$\frac{4}{9s+1}$</td><td>eerste orde (gewoon traag)</td></tr><tr><td>$e^{-5s}$ ervoor</td><td>met dode tijd</td></tr><tr><td>losse $s$ onder: $\frac{4}{s(7s+1)}$</td><td>integrerend</td></tr><tr><td>min onder: $\frac{9}{8s-1}$</td><td>instabiel</td></tr><tr><td>min boven: $\frac{1-3s}{\ldots}$</td><td>omgekeerde respons: eerst de verkeerde kant op</td></tr><tr><td>$s^2$ met kleine middelterm</td><td>ondergedempt</td></tr></table>
<p>Omgekeerde respons: natte takken op een vuur. Eerst wordt het minder warm, later warmer.</p>` },
    { title: 'Herkennen aan het plaatje', oefen: 'u06.g.namePlot', ook: 'u06.g.pickPlot', html: r`
<ul><li>vlakt netjes af: <b>eerste orde</b></li><li>eerst niets, dan afvlakken: <b>dode tijd</b></li><li>blijft recht omhoog gaan: <b>integrerend</b></li><li>gaat eerst naar beneden: <b>omgekeerde respons</b></li><li>schiet door en slingert: <b>ondergedempt</b></li><li>loopt steeds harder weg: <b>instabiel</b></li></ul>` },
    { title: 'Stabiel', oefen: 'u06.g.bibo', ook: 'u06.l5.q4', html: r`
<p><b>Stabiel</b>: duw je er een beetje tegen, dan gaat hij niet oneindig weg.</p>
<p>Test: zijn <b>alle polen negatief</b>?</p>
<ul><li>$s^2+8s+12=(s+2)(s+6)$: polen −2 en −6: stabiel</li><li>$s^2+5s=s(s+5)$: een pool op 0: niet</li></ul>` },
    { title: 'Wat je afweegt', oefen: 'u06.l5.q6', ook: 'u06.l5.q5 u06.l5.q7', html: r`
<p>Harder sturen geeft sneller en beter regelen, maar ook meer slijtage en energie, en soms instabiliteit. Snel en stabiel gaan niet vanzelf samen.</p>
<p>Voordeel van terugkoppeling: je merkt weinig als het apparaat zelf een beetje verandert.</p>` }
  ];

  T['u06.l6'] = [
    { title: 'Resonantie', oefen: 'u06.g.exists', ook: 'u06.l6.q2 u06.l6.q4 u06.l6.q6', html: r`
<p>Duw je een schommel precies op het goede moment, dan gaat hij steeds hoger. Dat is <b>resonantie</b>.</p>
<p>Het gebeurt alleen bij weinig demping:</p>
<p>$$\zeta\lt0{,}707$$</p>
<p><b>Voorbeeld:</b> $s^2+1{,}2s+36$: $\zeta=\frac{1{,}2}{12}=0{,}1$. Ja, er is een piek.</p>` },
    { title: 'Bij welke frequentie?', oefen: 'u06.g.wr', ook: 'u06.l6.q1 u06.l6.q3', html: r`
<p>$$\omega_r=\omega_n\sqrt{1-2\zeta^2}$$</p>
<p><b>Voorbeeld:</b> $\omega_n=10$, $\zeta=0{,}2$: $10\sqrt{0{,}92}=9{,}59$.</p>
<p>Volgorde van laag naar hoog: resonantie $\omega_r$, dan $\omega_d$, dan $\omega_n$.</p>` },
    { title: 'In hertz', oefen: 'u06.g.frHz', ook: 'u06.l6.q5', html: r`
<p>Van rad/s naar Hz: <b>delen door $2\pi$</b>.</p>
<p><b>Voorbeeld:</b> $s^2+4s+400$</p>
<ol><li>$\omega_n=20$, $\zeta=\frac{4}{40}=0{,}1$</li><li>$\omega_r=20\sqrt{0{,}98}=19{,}8$ rad/s</li><li>$\frac{19{,}8}{6{,}28}=3{,}15$ Hz</li></ol>` },
    { title: 'De tentamenvraag', ook: 'u06.g.exam', html: r`
<p><b>Voorbeeld:</b> $\frac{1}{s^2+as+400}$, gewenst $\zeta=0{,}25$.</p>
<ol><li>$\omega_n=\sqrt{400}=20$</li><li>$a=2\zeta\omega_n=10$</li><li>$\omega_r=20\sqrt{1-2\cdot0{,}0625}=18{,}7$ rad/s</li><li>in Hz: $\frac{18{,}7}{2\pi}=2{,}98$</li></ol>` },
    { title: 'Hoe hoog is de piek?', oefen: 'u06.g.peak', html: r`
<p>$$M_r=\frac{K}{2\zeta\sqrt{1-\zeta^2}}$$</p>
<p><b>Voorbeeld:</b> $K=2$, $\zeta=0{,}1$: $\frac{2}{0{,}2\cdot0{,}995}=10{,}0$.</p>
<p>Tien keer zo groot dus.</p>` },
    { title: 'Uitgang bij een sinus', oefen: 'u06.g.amp', html: r`
<p>Bij $\frac{b}{s^2+as+c}$ en ingang $A\sin\omega t$ is de amplitude van de uitgang:</p>
<p>$$A\cdot\frac{b}{\sqrt{(c-\omega^2)^2+(a\,\omega)^2}}$$</p>
<p><b>Voorbeeld:</b> $\frac{25}{s^2+2s+25}$ met $3\sin 5t$.</p>
<ol><li>$c-\omega^2=25-25=0$</li><li>$a\omega=2\cdot5=10$</li><li>$3\cdot\frac{25}{10}=7{,}5$</li></ol>` },
    { title: 'ζ uit de meting', oefen: 'u06.g.zFromWr', html: r`
<p>$$\zeta=\sqrt{\frac{1-(\omega_r/\omega_n)^2}{2}}$$</p>
<p><b>Voorbeeld:</b> $\omega_n=10$, piek op 6.</p>
<ol><li>$\left(\frac{6}{10}\right)^2=0{,}36$</li><li>$\sqrt{\frac{0{,}64}{2}}=0{,}566$</li></ol>` },
    { title: 'Welke kromme?', oefen: 'u06.g.pickCurve', html: r`
<ul><li>hoge, smalle piek: kleine $\zeta$</li><li>lage, brede piek: grotere $\zeta$</li><li>geen piek: $\zeta$ van 0,707 of meer</li></ul>
<p>De piek zit ongeveer bij $\omega_n$.</p>` }
  ];
})();
