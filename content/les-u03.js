/* Lessen vanaf nul: eerste-orde differentiaalvergelijkingen oplossen. */
(function () {
  'use strict';
  var r = String.raw;
  var T = DS.teach = DS.teach || {};

  /* ============ u03.l1 integreren en scheiden ============ */
  T['u03.l1'] = [
    { title: 'Wat is integreren?', oefen: 'u03.l1.q5', html: r`
<p>Integreren is <b>de afgeleide terugdraaien</b>.</p>
<ul><li>De afgeleide van $t^2$ is $2t$.</li><li>Dus de integraal van $2t$ is $t^2$.</li></ul>
<p>Maar let op: $t^2+5$ heeft ook als afgeleide $2t$, want een los getal verdwijnt. Daarom zet je er altijd <b>+C</b> achter:</p>
<p>$$\int 2t\,dt=t^2+C$$</p>
<p>$C$ is een getal dat je nog niet kent. Het teken $\int$ betekent gewoon "integreer".</p>` },
    { title: 'Machten integreren', oefen: 'u03.g.directpoly', html: r`
<p>Regel: <b>macht één hoger, en delen door die nieuwe macht.</b></p>
<table><tr><th>je hebt</th><th>integraal</th></tr><tr><td>$t^2$</td><td>$\frac{t^3}{3}$</td></tr><tr><td>$6t^2$</td><td>$2t^3$</td></tr><tr><td>$4$</td><td>$4t$</td></tr></table>
<p><b>Voorbeeld:</b> $\frac{dy}{dt}=6t^2$ met $y(0)=4$. Wat is $y(2)$?</p>
<ol><li>Integreer: $y=2t^3+C$</li><li>Vul het begin in, $t=0$: $y(0)=0+C=4$, dus $C=4$</li><li>Dus $y=2t^3+4$</li><li>Nu $t=2$: $2\cdot8+4=20$</li></ol>` },
    { title: 'Zo vind je C', oefen: 'u03.g.constc', html: r`
<p>De beginwaarde is er om $C$ te vinden. Vul $t=0$ in en onthoud: <b>$e^0=1$</b>.</p>
<p><b>Voorbeeld:</b> $y=3e^{2t}+C$ en $y(0)=8$.</p>
<ol><li>$t=0$ invullen: $3\cdot1+C$</li><li>Dat moet 8 zijn: $3+C=8$</li><li>$C=5$</li></ol>` },
    { title: 'E-machten integreren', oefen: 'u03.g.directexp', html: r`
<p>Bij de afgeleide <i>vermenigvuldigde</i> je met het getal uit de macht. Terugdraaien is dus <b>delen</b>:</p>
<p>$$\int a\,e^{kt}\,dt=\frac{a}{k}e^{kt}+C$$</p>
<p><b>Voorbeeld:</b> $\frac{dx}{dt}=6e^{2t}$ met $x(0)=1$. Wat is $x(1)$?</p>
<ol><li>Delen door 2: $x=3e^{2t}+C$</li><li>Begin: $3+C=1$, dus $C=-2$</li><li>$x(1)=3e^{2}-2=20{,}2$</li></ol>` },
    { title: 'Als rechts y staat', oefen: 'u03.g.growth', html: r`
<p>Tot nu toe stond rechts alleen $t$. Staat er $y$, dan kun je niet zomaar integreren. Bij deze vorm ken je het antwoord al:</p>
<p>$$\frac{dy}{dt}=ky\quad\Rightarrow\quad y=y(0)\,e^{kt}$$</p>
<p><b>Voorbeeld:</b> $\frac{dy}{dt}=0{,}5y$ met $y(0)=4$. Wat is $y(2)$?</p>
<ol><li>$y=4e^{0{,}5t}$</li><li>$y(2)=4e^{1}=10{,}9$</li></ol>` },
    { title: 'Variabelen scheiden', oefen: 'u03.g.sepxy', ook: 'u03.l1.q1 u03.l1.q2 u03.l1.q3 u03.l1.q4', html: r`
<p>Staat er rechts iets met $x$ <b>keer</b> iets met $y$, dan zet je alle $y$ links en alle $x$ rechts.</p>
<p><b>Voorbeeld:</b> $\frac{dy}{dx}=x\cdot y$ met $y(0)=3$</p>
<ol><li><b>Scheiden:</b> deel door $y$ en doe keer $dx$: $\frac{dy}{y}=x\,dx$</li><li><b>Integreren</b> aan beide kanten: $\ln y=\frac{x^2}{2}+C$</li><li><b>y vrijmaken</b> met de e-macht: $y=A\,e^{x^2/2}$</li><li><b>Begin invullen:</b> $y(0)=A=3$</li></ol>
<p>$$y=3e^{x^2/2}$$</p>
<p>Onthoud: de integraal van $\frac{1}{y}$ is $\ln y$.</p>
<p>Scheiden lukt <b>niet</b> bij een plus, zoals $x+y$.</p>` },
    { title: 'Scheiden met y in het kwadraat', oefen: 'u03.g.sepgeneral', html: r`
<p>Dezelfde stappen. Je hebt alleen een andere integraal nodig:</p>
<p>$$\int\frac{1}{y^2}\,dy=-\frac{1}{y}$$</p>
<p><b>Voorbeeld:</b> $\frac{dy}{dx}=2x\,y^2$</p>
<ol><li>Scheiden: $\frac{dy}{y^2}=2x\,dx$</li><li>Integreren: $-\frac{1}{y}=x^2+C$</li><li>Omkeren en minteken ervoor: $y=-\frac{1}{x^2+C}$</li></ol>` }
  ];

  /* ============ u03.l2 integrerende factor ============ */
  T['u03.l2'] = [
    { title: 'Eerst netjes opschrijven', oefen: 'u03.g.pvalue', ook: 'u03.l2.q2', html: r`
<p>Soms lukt scheiden niet. Dan gebruik je een andere truc. Die begint met de DV in deze vorm zetten:</p>
<p>$$\dot{y}+p\,y=q$$</p>
<p>Dus: $\dot{y}$ alleen (geen getal ervoor), de $y$ ernaast, en de rest rechts.</p>
<p><b>Voorbeeld:</b> $2\dot{y}=6y+4$</p>
<ol><li>$y$-term naar links, teken draait om: $2\dot{y}-6y=4$</li><li>Alles delen door 2: $\dot{y}-3y=2$</li><li>Dus $p=-3$ en $q=2$</li></ol>` },
    { title: 'De hulpfactor', oefen: 'u03.g.ifconst', ook: 'u03.l2.q3', html: r`
<p>De truc is: alles vermenigvuldigen met een slim gekozen getal, de <b>integrerende factor</b> $\mu$ (mu).</p>
<p>$$\mu=e^{\int p\,dt}$$</p>
<p>Is $p$ gewoon een getal, dan is het makkelijk: $\mu=e^{pt}$.</p>
<p><b>Voorbeeld:</b> $2\dot{y}+6y=4$</p>
<ol><li>Eerst delen door 2: $\dot{y}+3y=2$</li><li>$p=3$</li><li>$\mu=e^{3t}$</li></ol>` },
    { title: 'Als p een breuk met t is', oefen: 'u03.g.ifpower', html: r`
<p>Is $p=\frac{n}{t}$, dan komt er iets heel eenvoudigs uit:</p>
<p>$$\mu=t^n$$</p>
<p><b>Voorbeeld:</b> $\dot{y}+\frac{2}{t}y=t$. Hier is $n=2$, dus $\mu=t^2$.</p>` },
    { title: 'En dan oplossen', oefen: 'u03.l2.q1', ook: 'u03.l2.q4 u03.l2.q5', html: r`
<p>Na vermenigvuldigen met $\mu$ is de linkerkant precies de afgeleide van $\mu\cdot y$ (de productregel, achterstevoren). Daarna kun je integreren.</p>
<p><b>Voorbeeld:</b> $\dot{y}+2y=6$, met $\mu=e^{2t}$</p>
<ol><li>Alles keer $\mu$: $e^{2t}\dot{y}+2e^{2t}y=6e^{2t}$</li><li>Links samenvoegen: $\left(e^{2t}y\right)'=6e^{2t}$</li><li>Integreren: $e^{2t}y=3e^{2t}+C$</li><li>Delen door $e^{2t}$: $y=3+Ce^{-2t}$</li></ol>
<p>Vergeet de $C$ niet.</p>` },
    { title: 'De snelle route', oefen: 'u03.g.lingeneral', html: r`
<p>Staat rechts gewoon een getal, dan hoef je dat niet elke keer te doen. Het antwoord is altijd:</p>
<p>$$\dot{y}+ay=b\quad\Rightarrow\quad y=\frac{b}{a}+Ce^{-at}$$</p>
<ul><li>$\frac{b}{a}$ is waar $y$ <b>uiteindelijk</b> naartoe gaat</li><li>$Ce^{-at}$ is het stuk dat uitsterft</li></ul>
<p><b>Voorbeeld:</b> $\dot{y}+5y=10$ geeft $y=2+Ce^{-5t}$.</p>` },
    { title: 'Met een beginwaarde', oefen: 'u03.g.linconst', html: r`
<p>Weet je $y(0)$, dan vind je $C$.</p>
<p><b>Voorbeeld:</b> $\dot{y}+2y=6$ met $y(0)=1$. Wat is $y(1)$?</p>
<ol><li>Algemeen: $y=3+Ce^{-2t}$</li><li>Begin: $3+C=1$, dus $C=-2$</li><li>$y=3-2e^{-2t}$</li><li>$y(1)=3-2e^{-2}=2{,}73$</li></ol>` },
    { title: 'Als rechts een e-macht staat', oefen: 'u03.g.linexp', html: r`
<p>Ook hier is er een vaste uitkomst:</p>
<p>$$\dot{y}+ay=b\,e^{kt}\quad\Rightarrow\quad y=\frac{b}{a+k}e^{kt}+Ce^{-at}$$</p>
<p><b>Voorbeeld:</b> $\dot{y}+2y=3e^{-t}$ met $y(0)=0$</p>
<ol><li>$a=2$, $b=3$, $k=-1$</li><li>Eerste stuk: $\frac{3}{2-1}e^{-t}=3e^{-t}$</li><li>Dus $y=3e^{-t}+Ce^{-2t}$</li><li>Begin: $3+C=0$, dus $C=-3$</li></ol>
<p>$$y=3e^{-t}-3e^{-2t}$$</p>` }
  ];

  /* ============ u03.l3 tau en K ============ */
  T['u03.l3'] = [
    { title: 'Twee getallen zeggen alles', oefen: 'u03.g.stdtau', ook: 'u03.l3.q2 u03.l3.q4', html: r`
<p>Heel veel systemen (een condensator die oplaadt, een motor die op gang komt) hebben deze vorm:</p>
<p>$$\tau\dot{y}+y=Ku$$</p>
<p>$u$ is de ingang, $y$ de uitgang.</p>
<ul><li>$\tau$ (tau) is de <b>tijdconstante</b>: hoe <i>snel</i> het gaat. Groot is traag.</li><li>$K$ is de <b>versterking</b>: hoe <i>ver</i> het gaat.</li></ul>
<p><b>Zo vind je ze:</b> zorg dat er precies $1\cdot y$ staat.</p>
<p><b>Voorbeeld:</b> $4\dot{y}+2y=10u$. Deel alles door 2: $2\dot{y}+y=5u$. Dus $\tau=2$ en $K=5$.</p>` },
    { title: 'Wat betekent K?', oefen: 'u03.g.stdk', ook: 'u03.l3.q3', html: r`
<p>Wacht je lang genoeg, dan verandert er niets meer: $\dot{y}=0$. Dan blijft over:</p>
<p>$$y=K\cdot u$$</p>
<p>Dus $K$ zegt hoeveel keer groter de uitgang uiteindelijk is dan de ingang. Hij zegt <b>niets</b> over de snelheid.</p>
<p><b>Voorbeeld:</b> $12\dot{y}+2y=71u$. Delen door 2: $K=\frac{71}{2}=35{,}5$.</p>` },
    { title: 'De ingang gaat aan', oefen: 'u03.g.stepval', html: r`
<p>Je zet de ingang in één keer van 0 naar $U$. Dat heet een <b>stap</b>. De uitgang kruipt dan naar zijn eindwaarde:</p>
<p>$$y(t)=KU\left(1-e^{-t/\tau}\right)$$</p>
<p><b>Voorbeeld:</b> $\tau=2$, $K=3$, stap van 4. Wat is $y(2)$?</p>
<ol><li>Eindwaarde: $K\cdot U=12$</li><li>$t/\tau=1$, en $1-e^{-1}=0{,}632$</li><li>$y(2)=12\cdot0{,}632=7{,}59$</li></ol>` },
    { title: 'De 63 %-regel', oefen: 'u03.l3.q1', html: r`
<p>Na een vast aantal tijdconstantes zit je altijd op hetzelfde percentage:</p>
<table><tr><th>tijd</th><th>bereikt</th></tr><tr><td>$1\tau$</td><td><b>63 %</b></td></tr><tr><td>$2\tau$</td><td>86 %</td></tr><tr><td>$3\tau$</td><td>95 %</td></tr><tr><td>$4\tau$</td><td>98 %</td></tr><tr><td>$5\tau$</td><td>99 %</td></tr></table>
<p>Die 63 % bij $1\tau$ moet je uit je hoofd weten.</p>` },
    { title: 'Tau aflezen uit een grafiek', oefen: 'u03.g.readplot', html: r`
<p>Gebruik de 63 %-regel andersom:</p>
<ol><li>Kijk waar de lijn uiteindelijk vlak wordt. Dat is de eindwaarde.</li><li>Reken 63 % daarvan uit.</li><li>Zoek op welk tijdstip de lijn die hoogte raakt.</li></ol>
<p>Dat tijdstip is $\tau$.</p>` },
    { title: 'Hoe steil begint hij?', oefen: 'u03.g.slope0', ook: 'u03.l3.q5', html: r`
<p>Aan het begin is $y$ nog 0. Dus valt die term weg uit de vergelijking.</p>
<p><b>Voorbeeld:</b> $5\dot{y}+y=2u$, met $u=10$.</p>
<ol><li>$y=0$, dus $5\dot{y}=20$</li><li>$\dot{y}=4$</li></ol>
<p>In het algemeen is de beginhelling $\frac{KU}{\tau}$.</p>` },
    { title: 'Als hij niet op nul begint', oefen: 'u03.g.stepic', html: r`
<p>Begint $y$ ergens anders, dan gebruik je:</p>
<p>$$y(t)=y_{eind}+(y_0-y_{eind})\,e^{-t/\tau}$$</p>
<p><b>Voorbeeld:</b> van 10 naar 30, $\tau=2$. Waar zit hij na 2 seconden?</p>
<ol><li>$y_0-y_{eind}=10-30=-20$</li><li>$30-20\cdot e^{-1}=30-7{,}36=22{,}6$</li></ol>` },
    { title: 'Hoe lang duurt het?', oefen: 'u03.g.timetop', html: r`
<p>Je weet het percentage en zoekt de tijd:</p>
<p>$$t=-\tau\ln(1-\text{deel})$$</p>
<p><b>Voorbeeld:</b> $\tau=3$ s. Wanneer is 90 % bereikt?</p>
<ol><li>90 % is 0,9, en $1-0{,}9=0{,}1$</li><li>$\ln(0{,}1)=-2{,}303$</li><li>$t=3\cdot2{,}303=6{,}91$ s</li></ol>` }
  ];

  /* ============ u03.l4 ingangen ============ */
  T['u03.l4'] = [
    { title: 'Vier soorten ingangen', oefen: 'u03.g.whichinput', ook: 'u03.g.pickresponse u03.l4.q1 u03.l4.q3', html: r`
<p>Je kunt een systeem op verschillende manieren aansturen. Elke manier geeft een eigen soort grafiek.</p>
<table><tr><th>ingang</th><th>wat je doet</th><th>wat eruit komt</th></tr><tr><td><b>stap</b></td><td>in één keer aanzetten</td><td>kruipt omhoog en blijft daar</td></tr><tr><td><b>impuls</b></td><td>één korte tik</td><td>springt op en zakt terug naar 0</td></tr><tr><td><b>helling</b></td><td>steeds verder opdraaien</td><td>blijft stijgen, loopt iets achter</td></tr><tr><td><b>sinus</b></td><td>heen en weer</td><td>gaat ook heen en weer</td></tr></table>` },
    { title: 'De oplossing raden', oefen: 'u03.g.expforce', html: r`
<p>Slimme manier: de uitgang lijkt op de ingang. Dus <b>gok</b> dezelfde vorm met een onbekend getal, vul in, en reken dat getal uit. Zo'n gok heet de <b>particuliere oplossing</b> $y_p$.</p>
<p><b>Voorbeeld:</b> $\dot{y}+3y=8e^{-t}$</p>
<ol><li>Gok: $y_p=Ce^{-t}$</li><li>Afgeleide: $-Ce^{-t}$</li><li>Invullen: $-Ce^{-t}+3Ce^{-t}=8e^{-t}$</li><li>Dus $2C=8$ en $C=4$</li></ol>` },
    { title: 'Ingang is een helling', oefen: 'u03.g.ramp', ook: 'u03.l4.q5', html: r`
<p>Rechts staat iets met $t$. Gok een rechte lijn: $y_p=Ct+D$.</p>
<p><b>Voorbeeld:</b> $\dot{y}+2y=8t$</p>
<ol><li>Afgeleide van de gok: $C$</li><li>Invullen: $C+2Ct+2D=8t$</li><li>Wat bij $t$ staat moet kloppen: $2C=8$, dus $C=4$</li><li>De losse getallen moeten 0 zijn: $C+2D=0$, dus $D=-2$</li></ol>` },
    { title: 'Ingang is een sinus', oefen: 'u03.g.sinecoef', html: r`
<p>Gok een cosinus <b>én</b> een sinus: $y_p=C\cos t+D\sin t$.</p>
<p><b>Voorbeeld:</b> $\dot{y}+2y=5\sin t$</p>
<ol><li>Afgeleide: $-C\sin t+D\cos t$</li><li>Alles met cosinus: $D+2C=0$</li><li>Alles met sinus: $-C+2D=5$</li><li>Uit stap 2: $D=-2C$. In stap 3: $-C-4C=5$, dus $C=-1$</li><li>$D=2$</li></ol>` },
    { title: 'Hoe groot wordt de golf?', oefen: 'u03.g.sineamp', html: r`
<p>Meestal wil je alleen weten hoe groot de uitslag van de uitgang is (de <b>amplitude</b>):</p>
<p>$$\text{amplitude}=\frac{K\cdot A}{\sqrt{1+(\omega\tau)^2}}$$</p>
<p>$A$ is de uitslag van de ingang, $\omega$ het getal in de sinus.</p>
<p><b>Voorbeeld:</b> $\tau=0{,}5$, $K=2$, ingang $3\sin(2t)$.</p>
<ol><li>Boven: $2\cdot3=6$</li><li>$\omega\tau=2\cdot0{,}5=1$, dus onder: $\sqrt{2}=1{,}414$</li><li>$6/1{,}414=4{,}24$</li></ol>` },
    { title: 'Tikken en vertraging', oefen: 'u03.g.delayed', ook: 'u03.l4.q2 u03.l4.q4', html: r`
<p>$\delta(t)$ is een korte tik op tijd 0. Bij $\dot{x}+x=\delta(t)$ is het antwoord $x=e^{-t}$.</p>
<p>$\delta(t-2)$ is dezelfde tik, maar <b>2 seconden later</b>. Dan is het antwoord ook 2 seconden later: $x=e^{-(t-2)}$.</p>
<p>Twee tikken? Gewoon <b>optellen</b>. Dat mag omdat het systeem lineair is (superpositie).</p>
<p><b>Voorbeeld:</b> tikken op 0 en 2. Op $t=3$: $e^{-3}+e^{-1}=0{,}418$.</p>` }
  ];

  /* ============ u03.l5 afkoelen ============ */
  T['u03.l5'] = [
    { title: 'Koffie die afkoelt', oefen: 'u03.g.coolrate', ook: 'u03.l5.q1', html: r`
<p>Hete koffie koelt snel af, lauwe koffie langzaam. <b>Hoe groter het verschil met de kamer, hoe sneller.</b></p>
<p>$$\dot{y}=k(A-y)$$</p>
<ul><li>$y$: temperatuur van de koffie</li><li>$A$: temperatuur van de kamer</li><li>$k$: hoe goed de warmte weg kan</li></ul>
<p><b>Voorbeeld:</b> koffie van 60 °C, kamer 20 °C, $k=0{,}1$.</p>
<p>$\dot{y}=0{,}1\cdot(20-60)=-4$ graden per minuut. De min betekent: het daalt.</p>` },
    { title: 'De temperatuur na een tijdje', oefen: 'u03.g.coolval', ook: 'u03.l5.q2 u03.l5.q5', html: r`
<p>De oplossing van die DV:</p>
<p>$$y(t)=A+(y_0-A)\,e^{-kt}$$</p>
<p>In woorden: kamertemperatuur, plus het beginverschil dat langzaam verdwijnt. Uiteindelijk wordt de koffie altijd kamertemperatuur, hoe heet hij ook begon.</p>
<p><b>Voorbeeld:</b> begin 80, kamer 20, $k=0{,}1$, na 10 minuten.</p>
<ol><li>Beginverschil: $80-20=60$</li><li>$e^{-0{,}1\cdot10}=e^{-1}=0{,}368$</li><li>$20+60\cdot0{,}368=42{,}1$ °C</li></ol>` },
    { title: 'Wat doet k?', oefen: 'u03.g.coolplot', ook: 'u03.l5.q3', html: r`
<ul><li><b>Grote k</b>: snel afgekoeld (dunne mok). De lijn duikt steil omlaag.</li><li><b>Kleine k</b>: blijft lang warm (thermoskan). De lijn daalt rustig.</li></ul>` },
    { title: 'Wanneer is hij drinkbaar?', oefen: 'u03.g.cooltime', html: r`
<p>Nu zoek je de tijd:</p>
<p>$$t=\frac{1}{k}\ln\frac{y_0-A}{y-A}$$</p>
<p>Boven staat het verschil aan het begin, onder het verschil aan het eind.</p>
<p><b>Voorbeeld:</b> van 80 naar 50 °C, kamer 20, $k=0{,}1$.</p>
<ol><li>Verschil begin 60, verschil eind 30</li><li>$\ln\frac{60}{30}=\ln 2=0{,}693$</li><li>$t=0{,}693/0{,}1=6{,}93$ minuten</li></ol>` },
    { title: 'k meten', oefen: 'u03.g.coolk', html: r`
<p>Zelfde formule, andersom:</p>
<p>$$k=\frac{1}{t}\ln\frac{y_0-A}{y-A}$$</p>
<p><b>Voorbeeld:</b> in 5 minuten van 80 naar 50 °C, kamer 20.</p>
<p>$k=\frac{\ln 2}{5}=0{,}139$ per minuut.</p>` },
    { title: 'Als de kamer ook schommelt', oefen: 'u03.g.coolosc', ook: 'u03.l5.q4', html: r`
<p>Gaat de kamertemperatuur op en neer (dag en nacht), dan gaat het voorwerp mee, maar <b>minder sterk en iets later</b>.</p>
<p>$$\text{amplitude}=\frac{B\cdot k}{\sqrt{k^2+1}}$$</p>
<p>$B$ is hoeveel de kamer schommelt.</p>
<p><b>Voorbeeld:</b> $B=5$, $k=2$: $\frac{10}{\sqrt{5}}=4{,}47$ °C.</p>` }
  ];
})();
