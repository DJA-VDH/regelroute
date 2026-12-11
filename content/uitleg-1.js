/* Stappenplannen bij de knop "Hoe pak ik dit aan?", per soort opgave (hoofdstuk 2 en 3). */
(function () {
  'use strict';
  var r = String.raw;
  var G = DS.guides = DS.guides || {};
  /* guide(ids, titel, formule, stappen, voorbeeld) */
  function guide(ids, title, formula, steps, example) {
    var html = '<section class="card theory guide"><h3>' + title + '</h3>' +
      (formula ? '<div class="guide-formula">' + formula + '</div>' : '') +
      '<ol>' + steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' +
      (example ? '<p class="guide-ex"><b>Voorbeeld:</b> ' + example + '</p>' : '') + '</section>';
    ids.split(' ').forEach(function (id) { G[id] = html; });
  }

  /* ---------- u02.l1 wiskundig model ---------- */
  guide('u02.g.terms', 'De begrippen', '', [
    '<b>Model</b>: een vereenvoudigde versie van iets echts. <b>Wiskundig model</b>: hetzelfde, maar dan met vergelijkingen.',
    '<b>Differentiaalvergelijking</b> (DV): vergelijking waar een afgeleide in staat.',
    '<b>Beginvoorwaarde</b>: de waarde aan de start. DV + beginvoorwaarde = <b>beginwaardeprobleem</b>.',
    '<b>Particuliere oplossing</b>: die ene kromme die bij jouw startwaarde hoort.',
    '<b>Richtingsveld</b>: plaatje met pijltjes die de helling tonen.',
    '<b>Parameter</b>: een vaste eigenschap, zoals massa of weerstand.'
  ]);
  guide('u02.g.growthrate', 'Hoe snel groeit het?', r`$$\frac{dP}{dt}=k\cdot P$$`, [
    r`$\frac{dP}{dt}$ <i>is</i> de groeisnelheid. Je hoeft niets op te lossen.`,
    r`Lees het getal $k$ af uit de vergelijking.`,
    r`Vermenigvuldig $k$ met de waarde van $P$ die gegeven is.`
  ], r`$\frac{dP}{dt}=0{,}2P$ en $P=50$. Dan is de snelheid $0{,}2\cdot50=10$ per uur.`);
  guide('u02.g.particular', 'Welke functie lost de DV op?', r`$$\frac{dP}{dt}=kP\quad\Rightarrow\quad P(t)=P(0)\cdot e^{kt}$$`, [
    r`Lees $k$ af: het getal vóór $P$, <b>met het minteken</b> als dat er staat.`,
    r`Lees de startwaarde $P(0)$ af.`,
    r`Vul in: startwaarde vóór de e, $k$ in de macht.`
  ], r`$\frac{dP}{dt}=-2P$ met $P(0)=7$. Dan $k=-2$, dus $P(t)=7e^{-2t}$.`);
  guide('u02.g.popvalue', 'Een waarde uitrekenen', r`$$P(t)=P_0\,e^{kt}$$`, [
    r`Vul de gevraagde tijd in op de plek van $t$.`,
    r`Reken eerst de macht uit ($k\cdot t$).`,
    r`Neem $e$ tot die macht (knop $e^x$) en vermenigvuldig met $P_0$.`
  ], r`$P(t)=20e^{0{,}1t}$, gevraagd $P(5)$: $20\cdot e^{0{,}5}=20\cdot1{,}649=33{,}0$.`);

  /* ---------- u02.l2 afgeleide ---------- */
  guide('u02.g.dpoly', 'Afgeleide van machten van t', r`$$at^n\ \to\ n\cdot a\,t^{n-1}$$`, [
    'Neem elke term apart: macht naar voren, macht één lager.',
    r`$bt$ wordt $b$. Een los getal wordt 0.`,
    r`Vul <b>daarna pas</b> de waarde van $t$ in.`
  ], r`$y=3t^2+4t+1$ geeft $\dot{y}=6t+4$. Dus $\dot{y}(2)=16$.`);
  guide('u02.g.dexp', 'Afgeleide van een e-macht', r`$$Ae^{kt}\ \to\ k\cdot Ae^{kt}$$`, [
    'De e-macht blijft hetzelfde.',
    r`Zet het getal uit de macht ($k$) ervoor.`,
    r`Vul daarna $t$ in.`
  ], r`$v=5e^{-2t}$ geeft $\frac{dv}{dt}=-10e^{-2t}$. Op $t=1$: $-10e^{-2}=-1{,}35$.`);
  guide('u02.g.accel', 'Van positie naar versnelling', r`$$\text{positie }x\ \to\ \text{snelheid }\dot{x}\ \to\ \text{versnelling }\ddot{x}$$`, [
    r`Neem de afgeleide: dat is de snelheid $\dot{x}$.`,
    r`Neem nog een keer de afgeleide: dat is de versnelling $\ddot{x}$.`,
    r`Vul $t$ in.`
  ], r`$x=2t^3+3t^2$, dan $\dot{x}=6t^2+6t$ en $\ddot{x}=12t+6$. Op $t=2$: $30$ m/s².`);
  guide('u02.g.dsin', 'Grootste verandering van een sinus', r`$$u=A\sin(\omega t)\ \Rightarrow\ \frac{du}{dt}=A\omega\cos(\omega t)$$`, [
    'Neem de afgeleide: het getal binnen de sinus komt ervoor.',
    'Een cosinus is op zijn grootst 1.',
    r`De grootste waarde is dus $A\cdot\omega$.`
  ], r`$u=4\sin(10t)$: grootste waarde $4\cdot10=40$ V/s.`);
  guide('u02.g.slope', 'Helling aflezen', r`$$\text{helling}=\frac{\Delta y}{\Delta t}=\frac{y_{eind}-y_{begin}}{t_{eind}-t_{begin}}$$`, [
    r`Lees $y$ af op het begin van het stuk en op het eind.`,
    'Trek begin van eind af (dalen geeft een min).',
    'Deel door de tijd die ertussen zit.'
  ], r`Van 10 naar 4 in 2 seconden: $\frac{4-10}{2}=-3$.`);
  guide('u02.g.dsign', 'Wat doet de afgeleide?', r`$$\text{afgeleide}=\text{steilheid van de lijn}$$`, [
    'Gaat de lijn omhoog, dan is de afgeleide positief. Omlaag is negatief.',
    'Wordt de lijn vlakker, dan wordt de afgeleide in grootte kleiner. Steiler is groter.'
  ], 'Een lijn die stijgt en steeds vlakker wordt: positief en steeds kleiner.');

  /* ---------- u02.l5 classificeren ---------- */
  guide('u02.g.order u02.g.ics', 'Orde en beginvoorwaarden', r`$$\text{orde}=\text{hoogste afgeleide}=\text{aantal beginvoorwaarden}$$`, [
    r`Zoek de afgeleide met de meeste puntjes of streepjes: $\dot{y}$ is 1, $\ddot{y}$ is 2, $y'''$ is 3.`,
    r`Let niet op machten: $(\dot{y})^3$ is nog steeds 1e orde.`,
    'Voor beginvoorwaarden is het antwoord hetzelfde getal.'
  ], r`$\ddot{y}+(\dot{y})^3=0$ is 2e orde, dus 2 beginvoorwaarden.`);
  guide('u02.g.linear u02.g.class', 'Lineair, constant, homogeen', '', [
    r`<b>Lineair?</b> $y$ en zijn afgeleiden mogen alleen los voorkomen. Niet lineair: $y^2$, $\sqrt{y}$, $\sin(y)$, $y\cdot\dot{y}$. Wat met $t$ gebeurt maakt niet uit.`,
    r`<b>Constante coëfficiënten?</b> Staat er een $t$ <i>vóór</i> $y$ of een afgeleide (zoals $t\cdot y$), dan niet.`,
    r`<b>Homogeen?</b> Zet alles met $y$ links. Blijft rechts 0 over, dan homogeen. Staat er iets zonder $y$ (getal, $F$, $\sin t$), dan inhomogeen.`
  ], r`$\dot{y}+t\cdot y=0$: lineair, coëfficiënten niet constant, homogeen.`);

  /* ---------- u02.l6 blokschema ---------- */
  guide('u02.g.plant', 'Ingang en uitgang', '', [
    '<b>Ingang</b>: waar je aan kunt draaien (spanning, kracht, kraan, gaspedaal).',
    '<b>Uitgang</b>: wat daardoor verandert en wat je wilt weten (toerental, positie, temperatuur).'
  ], 'Gelijkstroommotor: ingang is de spanning, uitgang het toerental.');
  guide('u02.g.gains', 'Versterkingen in het blokschema', r`$$m\ddot{y}+b\dot{y}+ky=F\ \Rightarrow\ \ddot{y}=\frac{1}{m}F-\frac{b}{m}\dot{y}-\frac{k}{m}y$$`, [
    r`Zet alles behalve $m\ddot{y}$ naar rechts.`,
    r`Deel alles door $m$.`,
    r`Versterking bij $F$ is $\frac{1}{m}$, bij $\dot{y}$ is $\frac{b}{m}$, bij $y$ is $\frac{k}{m}$.`
  ], r`$4\ddot{y}+8\dot{y}+20y=F$ geeft $\ddot{y}=0{,}25F-2\dot{y}-5y$.`);
  guide('u02.g.summer', 'Het sommatiepunt uitrekenen', '', [
    'Neem de gegeven vergelijking.',
    r`Vul $F$, $\dot{y}$ en $y$ in. Zet negatieve getallen tussen haakjes.`,
    'Reken uit.'
  ], r`$\ddot{y}=F-2\dot{y}-3y$ met $F=10$, $\dot{y}=1$, $y=-2$: $10-2\cdot1-3\cdot(-2)=14$.`);
  guide('u02.g.error', 'De fout in de regelkring', r`$$e=r-y\quad(\text{gewenst}-\text{gemeten})$$`, [
    r`Trek de meting af van het setpoint. De uitkomst mag negatief zijn.`
  ], r`Setpoint 20 °C, meting 23 °C: $e=20-23=-3$ °C.`);

  /* ---------- u02.l3 mechanisch ---------- */
  guide('u02.g.msdde', 'De DV van massa-veer-demper', r`$$m\ddot{y}+b\dot{y}+ky=F$$`, [
    r`Massa $m$ (kg) hoort bij de versnelling $\ddot{y}$.`,
    r`Demper $b$ (N·s/m) hoort bij de snelheid $\dot{y}$.`,
    r`Veer $k$ (N/m) hoort bij de positie $y$.`,
    r`De kracht $F$ staat rechts.`
  ], r`$m=2$, $b=3$, $k=5$: $2\ddot{y}+3\dot{y}+5y=F$.`);
  guide('u02.g.msdacc', 'De versnelling uitrekenen', r`$$\ddot{y}=\frac{F-b\dot{y}-ky}{m}$$`, [
    r`Begin met $m\ddot{y}+b\dot{y}+ky=F$.`,
    r`Zet demper en veer naar rechts: $m\ddot{y}=F-b\dot{y}-ky$.`,
    r`Deel door $m$ en vul de getallen in.`
  ], r`$m=2$, $b=4$, $k=100$, $y=0{,}05$, $\dot{y}=0{,}5$, $F=20$: $\frac{20-2-5}{2}=6{,}5$ m/s².`);
  guide('u02.g.msdnorm', 'Delen door de massa', r`$$\ddot{y}+\frac{b}{m}\dot{y}+\frac{k}{m}y=\frac{F}{m}$$`, [
    r`Deel <b>elke</b> term door het getal voor $\ddot{y}$.`,
    r`$a_1$ is het getal voor $\dot{y}$, $a_0$ dat voor $y$.`
  ], r`$4\ddot{y}+12\dot{y}+20y=F$: $a_1=3$ en $a_0=5$.`);
  guide('u02.g.static', 'Hoe ver rekt de veer uit?', r`$$ky=mg\ \Rightarrow\ y=\frac{mg}{k}$$`, [
    'Stil betekent: snelheid en versnelling zijn 0.',
    r`Dan blijft over: veerkracht = zwaartekracht, met $g=9{,}81$.`,
    r`Reken $y$ uit in meters en doe $\times1000$ voor mm.`
  ], r`1 kg aan een veer van 200 N/m: $y=\frac{9{,}81}{200}=0{,}049$ m $=49$ mm.`);
  guide('u02.g.damperforce', 'Veerkracht en demperkracht', r`$$F_{veer}=k\cdot y\qquad F_{demper}=b\cdot\dot{y}$$`, [
    r`Veer: stijfheid keer indrukking. Zet cm eerst om naar meters.`,
    r`Demper: $b$ keer de snelheid.`
  ], r`$k=200$ N/m, 5 cm ingedrukt: $200\cdot0{,}05=10$ N.`);
  guide('u02.g.rotacc', 'Hoekversnelling', r`$$J\dot{\omega}+b\omega=T\ \Rightarrow\ \dot{\omega}=\frac{T-b\omega}{J}$$`, [
    r`Zelfde als bij een massa: $J$ speelt massa, koppel $T$ speelt kracht.`,
    r`Trek de demping $b\omega$ van het koppel af.`,
    r`Deel door $J$.`
  ], r`$J=0{,}1$, $b=0{,}02$, $T=1$, $\omega=5$: $\frac{1-0{,}1}{0{,}1}=9$ rad/s².`);

  /* ---------- u02.l4 elektrisch ---------- */
  guide('u02.g.taurc', 'Tijdconstante RC', r`$$\tau=R\cdot C$$`, [
    r`Zet om: kΩ is $\times10^3$, µF is $\times10^{-6}$.`,
    r`Vermenigvuldig. Je krijgt seconden; $\times1000$ geeft ms.`
  ], r`$R=2$ kΩ, $C=10$ µF: $2000\cdot0{,}00001=0{,}02$ s $=20$ ms.`);
  guide('u02.g.taurl', 'Tijdconstante RL', r`$$\tau=\frac{L}{R}$$`, [
    r`Zet mH om naar H ($\times10^{-3}$).`,
    r`Deel door $R$. Je krijgt seconden; $\times1000000$ geeft µs.`
  ], r`$L=10$ mH, $R=50$ Ω: $\frac{0{,}01}{50}=0{,}0002$ s $=200$ µs.`);
  guide('u02.g.dvc0', 'Hoe snel stijgt de condensatorspanning?', r`$$RC\frac{dv_C}{dt}+v_C=v_s\ \Rightarrow\ \frac{dv_C}{dt}=\frac{v_s-v_C}{RC}$$`, [
    r`Reken $RC$ uit in seconden.`,
    r`Trek de spanning die er al op staat af van de bronspanning.`,
    r`Deel door $RC$.`
  ], r`$v_s=10$ V, $v_C=2$ V, $R=1$ kΩ, $C=100$ µF ($RC=0{,}1$): $\frac{10-2}{0{,}1}=80$ V/s.`);
  guide('u02.g.capcurrent', 'Condensator en spoel', r`$$i=C\frac{dv}{dt}\qquad v=L\frac{di}{dt}$$`, [
    'Condensator: gevraagd is de stroom = C keer hoe snel de spanning verandert.',
    'Spoel: gevraagd is de spanning = L keer hoe snel de stroom verandert.',
    r`Let op µF ($10^{-6}$) en mH ($10^{-3}$).`
  ], r`10 µF en 200 V/s: $10^{-5}\cdot200=0{,}002$ A $=2$ mA.`);
  guide('u02.g.rlcde', 'DV van een serie-RLC', r`$$L\ddot{q}+R\dot{q}+\frac{1}{C}q=v_s$$`, [
    r`$L$ hoort bij $\ddot{q}$, $R$ bij $\dot{q}$.`,
    r`Bij $q$ hoort $\frac{1}{C}$, dus <b>niet</b> $C$ zelf. Reken eerst 1 gedeeld door $C$ uit.`
  ], r`$L=2$, $R=10$, $C=0{,}01$: $2\ddot{q}+10\dot{q}+100q=v_s$.`);
  guide('u02.g.kcl', 'Stroomwet bij parallel R, L en C', r`$$i=\frac{v}{R}+C\frac{dv}{dt}+i_L\ \Rightarrow\ i_L=i-\frac{v}{R}-C\frac{dv}{dt}$$`, [
    r`Weerstandstroom: $\frac{v}{R}$.`,
    r`Condensatorstroom: $C\cdot\frac{dv}{dt}$ (µF omzetten).`,
    'Trek beide van de bronstroom af. De rest gaat door de spoel.'
  ], r`$i=0{,}5$ A, $v=10$, $R=50$, $C=100$ µF, $\frac{dv}{dt}=500$: $0{,}5-0{,}2-0{,}05=0{,}25$ A.`);

  /* ---------- u03.l1 integreren en scheiden ---------- */
  guide('u03.g.directpoly', 'Rechts staat alleen t: integreren', r`$$\int at^n\,dt=\frac{a}{n+1}t^{n+1}+C$$`, [
    'Integreer: macht één hoger en delen door die nieuwe macht.',
    r`Zet er $+C$ achter.`,
    r`Vul $t=0$ in om $C$ te vinden, daarna de gevraagde $t$.`
  ], r`$\frac{dy}{dt}=6t^2$, $y(0)=4$: $y=2t^3+C$ met $C=4$. Dus $y(2)=20$.`);
  guide('u03.g.directexp', 'Een e-macht integreren', r`$$\int a e^{kt}\,dt=\frac{a}{k}e^{kt}+C$$`, [
    r`Deel door het getal uit de macht en zet $+C$ erachter.`,
    r`Vul $t=0$ in ($e^0=1$) om $C$ te vinden.`,
    r`Vul de gevraagde $t$ in.`
  ], r`$\frac{dx}{dt}=6e^{2t}$, $x(0)=1$: $x=3e^{2t}+C$, $3+C=1$ dus $C=-2$. $x(1)=3e^2-2=20{,}2$.`);
  guide('u03.g.growth', 'Rechts staat een getal keer y', r`$$\frac{dy}{dt}=ky\ \Rightarrow\ y=y(0)\,e^{kt}$$`, [
    r`Lees $k$ en $y(0)$ af.`,
    r`Vul in en neem de gevraagde $t$.`
  ], r`$\frac{dy}{dt}=0{,}5y$, $y(0)=4$: $y(2)=4e^{1}=10{,}9$.`);
  guide('u03.g.sepxy', 'Variabelen scheiden', r`$$\frac{dy}{dx}=x\,y\ \Rightarrow\ \int\frac{dy}{y}=\int x\,dx$$`, [
    r`Zet alles met $y$ links, alles met $x$ rechts.`,
    r`Integreer: $\ln y=\frac{1}{2}x^2+C$.`,
    r`Neem de e-macht: $y=y(0)\,e^{x^2/2}$. Staat er een getal $a$ voor, dan $y=y(0)\,e^{ax^2/2}$.`,
    r`Vul $x$ in.`
  ], r`$y(0)=3$: $y(2)=3e^{2}=22{,}2$.`);
  guide('u03.g.sepgeneral', 'Scheiden als er y² staat', r`$$\int y^{-2}\,dy=-\frac{1}{y}$$`, [
    r`Zet $y^2$ links onder de streep: $\frac{dy}{y^2}=\ldots dx$.`,
    r`Integreer: links $-\frac{1}{y}$, rechts de integraal van de $x$-kant, plus $C$.`,
    r`Maak $y$ vrij: omkeren en minteken ervoor.`
  ], r`$\frac{dy}{dx}=2xy^2$: $-\frac{1}{y}=x^2+C$, dus $y=-\frac{1}{x^2+C}$.`);
  guide('u03.g.constc', 'De constante C bepalen', '', [
    r`Vul $t=0$ in de oplossing in. Weet dat $e^0=1$.`,
    r`Stel dat gelijk aan de gegeven $y(0)$.`,
    r`Los $C$ op.`
  ], r`$y=3e^{2t}+C$ en $y(0)=8$: $3+C=8$, dus $C=5$.`);

  /* ---------- u03.l2 integrerende factor ---------- */
  guide('u03.g.ifconst', 'Integrerende factor', r`$$\dot{y}+p\,y=q\ \Rightarrow\ \mu=e^{\int p\,dt}$$`, [
    r`Zorg dat er alleen $\dot{y}$ staat: deel alles door het getal voor $\dot{y}$.`,
    r`$p$ is nu het getal voor $y$.`,
    r`Is $p$ een getal, dan is $\mu=e^{pt}$.`
  ], r`$2\dot{y}+6y=4$ wordt $\dot{y}+3y=2$, dus $\mu=e^{3t}$.`);
  guide('u03.g.ifpower', 'Integrerende factor met n/t', r`$$p=\frac{n}{t}\ \Rightarrow\ \mu=t^n$$`, [
    r`$p$ is wat voor $y$ staat, hier $\frac{n}{t}$.`,
    r`Integreer: $n\ln t$.`,
    r`$e^{n\ln t}=t^n$.`
  ], r`$\dot{y}+\frac{2}{t}y=t$ geeft $\mu=t^2$.`);
  guide('u03.g.pvalue', 'In de vorm y\' + p y = q zetten', r`$$\dot{y}+p\,y=q$$`, [
    r`Haal de term met $y$ naar links. <b>Het teken draait om.</b>`,
    r`Deel alles door het getal voor $\dot{y}$.`,
    r`$p$ is het getal voor $y$, met zijn teken.`
  ], r`$2\dot{y}=6y+4$ wordt $\dot{y}-3y=2$, dus $p=-3$.`);
  guide('u03.g.linconst u03.g.lingeneral', 'Oplossen met een getal rechts', r`$$\dot{y}+ay=b\ \Rightarrow\ y=\frac{b}{a}+Ce^{-at}$$`, [
    r`De eindwaarde is $\frac{b}{a}$ (wat overblijft als $\dot{y}=0$).`,
    r`Daarbij komt $Ce^{-at}$, die uitsterft.`,
    r`Is $y(0)$ gegeven: $C=y(0)-\frac{b}{a}$.`
  ], r`$\dot{y}+2y=6$, $y(0)=1$: $y=3-2e^{-2t}$, dus $y(1)=2{,}73$.`);
  guide('u03.g.linexp', 'Oplossen met een e-macht rechts', r`$$\dot{y}+ay=b\,e^{kt}\ \Rightarrow\ y=\frac{b}{a+k}e^{kt}+Ce^{-at}$$`, [
    r`Lees $a$, $b$ en $k$ af (let op de mintekens).`,
    r`Eerste deel: $\frac{b}{a+k}e^{kt}$.`,
    r`Vul $t=0$ in en gebruik $y(0)$ om $C$ te vinden.`,
    r`Vul de gevraagde $t$ in.`
  ], r`$\dot{y}+2y=3e^{-t}$, $y(0)=0$: $y=3e^{-t}+Ce^{-2t}$ met $C=-3$.`);

  /* ---------- u03.l3 tau en K ---------- */
  guide('u03.g.stdtau u03.g.stdk', 'τ en K aflezen', r`$$\tau\dot{y}+y=Ku$$`, [
    r`Zorg dat er precies $1\cdot y$ staat: deel alles door het getal voor $y$.`,
    r`Het getal voor $\dot{y}$ is nu $\tau$.`,
    r`Het getal voor $u$ is nu $K$.`
  ], r`$4\dot{y}+2y=10u$ wordt $2\dot{y}+y=5u$. Dus $\tau=2$ s en $K=5$.`);
  guide('u03.g.stepval', 'Staprespons vanaf nul', r`$$y(t)=KU\left(1-e^{-t/\tau}\right)$$`, [
    r`Haal $\tau$ en $K$ uit de vergelijking (eerst delen door het getal voor $y$).`,
    r`Eindwaarde is $K\cdot U$, met $U$ de grootte van de stap.`,
    r`Vul $t$ in.`
  ], r`$\tau=2$, $K=3$, stap 4: $y(2)=12(1-e^{-1})=7{,}59$.`);
  guide('u03.g.stepic', 'Van beginwaarde naar eindwaarde', r`$$y(t)=y_{eind}+(y_0-y_{eind})\,e^{-t/\tau}$$`, [
    'Zoek de beginwaarde, de eindwaarde en τ.',
    r`Vul in. Het stuk tussen haakjes is meestal negatief als je omhoog gaat.`
  ], r`Van 10 naar 30 met $\tau=2$, na 2 s: $30-20e^{-1}=22{,}6$.`);
  guide('u03.g.timetop', 'Hoe lang duurt het?', r`$$t=-\tau\ln(1-\text{deel})$$`, [
    'Schrijf het percentage als deel: 90 % is 0,9.',
    r`Reken $1-\text{deel}$ uit, neem $\ln$ en vermenigvuldig met $-\tau$.`
  ], r`$\tau=3$ s, 90 %: $t=-3\ln(0{,}1)=6{,}91$ s.`);
  guide('u03.g.slope0', 'Helling aan de start', r`$$\tau\dot{y}+y=Ku\ \text{ met } y=0$$`, [
    r`Aan de start is $y=0$, dus die term valt weg.`,
    r`Vul $u$ in en los $\dot{y}$ op.`
  ], r`$5\dot{y}+y=2u$ met $u=10$: $5\dot{y}=20$, dus $\dot{y}(0)=4$.`);
  guide('u03.g.readplot', 'τ aflezen uit de grafiek', r`$$\text{na }t=\tau\text{ is }63\%\text{ bereikt}$$`, [
    'Lees de eindwaarde af (waar de lijn vlak wordt).',
    'Neem 63 % daarvan.',
    'Kijk op welk tijdstip de lijn die hoogte raakt. Dat is τ.'
  ], 'Eindwaarde 10: zoek waar de lijn op 6,3 zit.');

  /* ---------- u03.l4 ingangen ---------- */
  guide('u03.g.whichinput u03.g.pickresponse', 'Herken de grafiek', '', [
    '<b>Stap</b>: uitgang kruipt omhoog en blijft op een vaste waarde.',
    '<b>Impuls</b> (korte tik): uitgang springt omhoog en zakt terug naar nul.',
    '<b>Helling</b> (ramp): uitgang blijft stijgen, iets achter de ingang.',
    '<b>Sinus</b>: uitgang gaat golven.'
  ]);
  guide('u03.g.ramp', 'Rechts staat een helling bt', r`$$\dot{y}+ay=bt,\quad y_p=Ct+D$$`, [
    r`Vul $y_p$ in: $\dot{y_p}=C$, dus $C+a(Ct+D)=bt$.`,
    r`De stukken met $t$ moeten kloppen: $aC=b$, dus $C=\frac{b}{a}$.`,
    r`De losse getallen moeten 0 zijn: $C+aD=0$, dus $D=-\frac{C}{a}$.`
  ], r`$\dot{y}+2y=8t$: $C=4$ en $D=-2$.`);
  guide('u03.g.expforce', 'Rechts staat een e-macht', r`$$\dot{y}+ay=b\,e^{kt},\quad C=\frac{b}{a+k}$$`, [
    r`Probeer $y_p=Ce^{kt}$.`,
    r`Invullen geeft $(k+a)C=b$.`,
    r`Deel: $C=\frac{b}{a+k}$.`
  ], r`$\dot{y}+3y=8e^{-t}$: $C=\frac{8}{3-1}=4$.`);
  guide('u03.g.sinecoef', 'Rechts staat een sinus', r`$$\dot{y}+ay=b\sin t,\quad y_p=C\cos t+D\sin t$$`, [
    r`Afgeleide: $\dot{y_p}=-C\sin t+D\cos t$.`,
    r`Invullen en cosinussen verzamelen: $D+aC=0$.`,
    r`Sinussen verzamelen: $-C+aD=b$.`,
    r`Los deze twee op: $D=-aC$ invullen in de tweede.`
  ], r`$\dot{y}+2y=5\sin t$: $D=-2C$ en $-C-4C=5$. Dus $C=-1$, $D=2$.`);
  guide('u03.g.sineamp', 'Amplitude van de uitgang', r`$$\text{amplitude}=\frac{K\cdot A}{\sqrt{1+(\omega\tau)^2}}$$`, [
    r`Haal $\tau$ en $K$ uit de vergelijking.`,
    r`Uit $u=A\sin(\omega t)$ haal je $A$ en $\omega$.`,
    'Vul in.'
  ], r`$\tau=0{,}5$, $K=2$, $u=3\sin(2t)$: $\frac{6}{\sqrt{2}}=4{,}24$.`);
  guide('u03.g.delayed', 'Twee tikken na elkaar', r`$$\dot{x}+x=\delta(t-t_1)\ \Rightarrow\ x=e^{-(t-t_1)}\ \text{vanaf }t_1$$`, [
    'Elke impuls geeft een eigen e-macht die begint op zijn eigen tijdstip.',
    'Tel de bijdragen op van de impulsen die al geweest zijn.'
  ], r`Impulsen op $t=0$ en $t=2$: $x(3)=e^{-3}+e^{-1}=0{,}418$.`);

  /* ---------- u03.l5 afkoelen ---------- */
  guide('u03.g.coolval', 'Temperatuur na een tijd', r`$$y(t)=A+(y_0-A)\,e^{-kt}$$`, [
    r`$A$ is de kamertemperatuur, $y_0$ de begintemperatuur.`,
    r`Vul $k$ en $t$ in.`
  ], r`Van 80 °C in een kamer van 20 °C, $k=0{,}1$, na 10 min: $20+60e^{-1}=42{,}1$ °C.`);
  guide('u03.g.cooltime', 'Wanneer is het zo ver afgekoeld?', r`$$t=\frac{1}{k}\ln\frac{y_0-A}{y-A}$$`, [
    'Reken het verschil met de kamer uit aan het begin en aan het eind.',
    r`Deel begin door eind, neem $\ln$, deel door $k$.`
  ], r`Van 80 naar 50 °C, kamer 20, $k=0{,}1$: $10\ln\frac{60}{30}=6{,}93$ min.`);
  guide('u03.g.coolk', 'k uit twee metingen', r`$$k=\frac{1}{t}\ln\frac{y_0-A}{y-A}$$`, [
    'Reken het verschil met de kamer uit voor beide metingen.',
    r`Deel begin door eind, neem $\ln$, deel door de tijd.`
  ], r`In 5 min van 80 naar 50 °C, kamer 20: $\frac{1}{5}\ln2=0{,}139$.`);
  guide('u03.g.coolrate', 'Hoe snel koelt het nu?', r`$$\dot{y}=k(A-y)$$`, [
    r`Vul de temperatuur van nu in voor $y$. Niets oplossen.`,
    'Een min betekent dat het afkoelt.'
  ], r`$\dot{y}=0{,}1(20-60)=-4$.`);
  guide('u03.g.coolosc', 'Schommelende kamertemperatuur', r`$$\text{amplitude}=\frac{B\,k}{\sqrt{k^2+1}}$$`, [
    r`In $\dot{y}=k(M+B\sin t-y)$ is $B$ de schommeling van de kamer.`,
    r`Vul $B$ en $k$ in.`
  ], r`$B=5$, $k=2$: $\frac{10}{\sqrt{5}}=4{,}47$ °C.`);
  guide('u03.g.coolplot', 'k herkennen in een grafiek', '', [
    r`Grote $k$: de lijn duikt snel naar de kamertemperatuur.`,
    r`Kleine $k$: de lijn daalt langzaam en blijft het langst hoog.`
  ]);
})();
