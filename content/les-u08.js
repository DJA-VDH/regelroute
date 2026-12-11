/* Lessen vanaf nul: de gelijkstroommotor. */
(function () {
  'use strict';
  var r = String.raw, P = DS.P;
  var T = DS.teach = DS.teach || {};

  /* ============ u08.l1 hoe werkt hij ============ */
  T['u08.l1'] = [
    { title: 'Wat doet een motor?', oefen: 'u08.g.lorentz', ook: 'u08.l1.q2', html: r`
<p>Een gelijkstroommotor maakt van stroom een draaiende beweging.</p>
<p>De kern: <b>een draad met stroom, in de buurt van een magneet, krijgt een duw.</b> Die duw heet de Lorentzkracht.</p>
<p>$$F=B\cdot I\cdot l$$</p>
<ul><li>$B$: hoe sterk de magneet is (tesla)</li><li>$I$: de stroom (ampère)</li><li>$l$: de lengte van de draad (meter)</li></ul>
<p>Zijn het $N$ draden, dan keer $N$.</p>
<p><b>Voorbeeld:</b> $B=0{,}5$ T, $I=2$ A, draad van 10 cm.</p>
<ol><li>cm naar meter: $0{,}1$ m</li><li>$F=0{,}5\cdot2\cdot0{,}1=0{,}1$ N</li></ol>` },
    { title: 'De onderdelen', oefen: 'u08.g.parts', ook: 'u08.l1.q1 u08.l1.q4 u08.l1.q6', html: r`
<table><tr><th>onderdeel</th><th>wat het doet</th></tr>
<tr><td><b>Stator</b></td><td>de buitenkant, staat <b>stil</b> en is de magneet</td></tr>
<tr><td><b>Rotor</b> (anker)</td><td>de binnenkant, <b>draait</b> en heeft de draadwindingen</td></tr>
<tr><td><b>Borstels</b></td><td>koolblokjes die de stroom naar het draaiende deel brengen</td></tr>
<tr><td><b>Commutator</b></td><td>koperen ring die de stroom steeds omdraait, zodat de motor dezelfde kant op blijft draaien</td></tr>
<tr><td><b>Mica</b></td><td>isoleert de stukjes van de commutator van elkaar</td></tr>
<tr><td><b>Luchtspleet</b></td><td>het kleine gaatje tussen rotor en stator</td></tr></table>
<p>Ezelsbruggetje: <b>st</b>ator <b>st</b>aat, <b>rot</b>or <b>rot</b>eert.</p>` },
    { title: 'De tegenspanning', oefen: 'u08.g.faraday', ook: 'u08.l1.q3', html: r`
<p>Draait een motor, dan wekt hij zelf ook spanning op, zoals een fietsdynamo. Die spanning werkt <b>tegen</b> de spanning die jij erop zet. Ze heet de <b>tegen-EMK</b>.</p>
<p>Hoe dat komt (Faraday): verandert het magneetveld door een spoel, dan ontstaat er spanning.</p>
<p>$$e=N\cdot\frac{\Delta\Phi}{\Delta t}$$</p>
<p>$N$ is het aantal windingen, $\Phi$ is de flux (hoeveel magneetveld door de spoel gaat).</p>
<p><b>Voorbeeld:</b> 100 windingen, de flux verandert 2 mWb in 10 ms.</p>
<p>$e=100\cdot\frac{2}{10}=20$ V (de twee keer "milli" vallen tegen elkaar weg).</p>` },
    { title: 'Van spanning tot beweging', oefen: 'u08.l1.q5', html: r`
<p>Alles achter elkaar. Kun je dit navertellen, dan snap je de motor:</p>
<ol><li>Je zet <b>spanning</b> op de motor.</li><li>Er loopt <b>stroom</b> via de borstels en commutator in de rotor.</li><li>De magneet duwt tegen die draden (<b>Lorentzkracht</b>).</li><li>De rotor gaat <b>draaien</b>.</li><li>Door het draaien ontstaat <b>tegen-EMK</b>, die de stroom weer kleiner maakt.</li></ol>
<p>Daarom blijft een motor niet steeds sneller gaan: hij remt zichzelf af tot er evenwicht is.</p>` }
  ];

  /* ============ u08.l2 koppel en traagheid ============ */
  T['u08.l2'] = [
    { title: 'Newton, maar dan voor draaien', oefen: 'u08.l2.q2', ook: 'u08.l2.q4 u08.l2.q5', html: r`
<p>Je kent $F=m\cdot a$: kracht is massa keer versnelling. Voor draaien is het hetzelfde met andere namen:</p>
<p>$$\tau=J\cdot\alpha$$</p>
<table><tr><th>schuiven</th><th>draaien</th></tr><tr><td>kracht $F$</td><td><b>koppel</b> $\tau$: draaikracht (N·m)</td></tr><tr><td>massa $m$</td><td><b>traagheidsmoment</b> $J$: hoe moeilijk iets op gang komt (kg·m²)</td></tr><tr><td>versnelling $a$</td><td><b>hoekversnelling</b> $\alpha$ (rad/s²)</td></tr></table>
<p>Koppel voel je als je een deur openduwt: ver van het scharnier gaat het makkelijker.</p>` },
    { title: 'J van een schijf', oefen: 'u08.g.disc', ook: 'u08.l2.q1 u08.l2.q3', html: r`
<p>Voor een massieve schijf (zoals een vliegwiel):</p>
<p>$$J=\frac{1}{2}MR^2$$</p>
<p>$M$ is de massa, $R$ de straal in meters. De straal telt in het kwadraat: twee keer zo groot geeft vier keer zoveel $J$.</p>
<p><b>Voorbeeld:</b> 2 kg met een straal van 10 cm.</p>
<ol><li>$R=0{,}1$ m, dus $R^2=0{,}01$</li><li>$J=\frac{1}{2}\cdot2\cdot0{,}01=0{,}01$ kg·m²</li></ol>` },
    { title: 'J van losse gewichtjes', oefen: 'u08.g.pointmass', html: r`
<p>Zit een gewichtje op afstand $r$ van de as:</p>
<p>$$J=m\cdot r^2$$</p>
<p>Zijn er meer gewichtjes, dan tel je ze op.</p>
<p><b>Voorbeeld:</b> 3 gewichtjes van 0,5 kg op 0,2 m.</p>
<p>$J=3\cdot0{,}5\cdot0{,}2^2=3\cdot0{,}5\cdot0{,}04=0{,}06$ kg·m²</p>` },
    { title: 'Hoe snel komt het op gang?', oefen: 'u08.g.alpha', html: r`
<p>Draai $\tau=J\alpha$ om:</p>
<p>$$\alpha=\frac{\tau}{J}$$</p>
<p><b>Voorbeeld:</b> schijf van 2 kg, straal 0,1 m, koppel 2 N·m.</p>
<ol><li>Eerst $J=\frac{1}{2}\cdot2\cdot0{,}1^2=0{,}01$</li><li>Dan $\alpha=\frac{2}{0{,}01}=200$ rad/s²</li></ol>` },
    { title: 'Toeren en aanlooptijd', oefen: 'u08.g.spinup', html: r`
<p>Formules willen de snelheid in <b>rad/s</b>, niet in toeren per minuut. Omrekenen:</p>
<p>$$\omega=\text{toeren per minuut}\cdot\frac{2\pi}{60}$$</p>
<p>De tijd om vanuit stilstand op snelheid te komen:</p>
<p>$$t=\frac{J\cdot\omega}{\tau}$$</p>
<p><b>Voorbeeld:</b> $J=0{,}01$, koppel 0,1 N·m, naar 600 toeren.</p>
<ol><li>$\omega=600\cdot\frac{2\pi}{60}=62{,}8$ rad/s</li><li>$t=\frac{0{,}01\cdot62{,}8}{0{,}1}=6{,}28$ s</li></ol>` },
    { title: 'De tandwielkast', oefen: 'u08.g.gear', ook: 'u08.l2.q6', html: r`
<p>Een kast van $n:1$ ruilt snelheid in voor kracht, zoals een lage versnelling op je fiets.</p>
<table><tr><th>aan de uitgang</th><th>rekenen</th></tr><tr><td>snelheid</td><td><b>gedeeld door</b> $n$</td></tr><tr><td>koppel</td><td><b>keer</b> $n$</td></tr><tr><td>traagheid van de last, gevoeld door de motor</td><td>$J_L$ gedeeld door $n^2$</td></tr></table>
<p><b>Voorbeeld</b> met 5:1: motor draait 300 rad/s met 0,2 N·m. Uitgang: 60 rad/s en 1 N·m. Een last van $J_L=1$ voelt de motor als $\frac{1}{25}=0{,}04$.</p>` }
  ];

  /* ============ u08.l3 motorvergelijkingen ============ */
  T['u08.l3'] = [
    { title: 'Twee vergelijkingen, één motor', html: P.fig('dcmotor', { v: 'V', r: 'R', l: 'L', e: 'e', j: 'J, B' }) + r`
<p>Dit is waarschijnlijk het belangrijkste stuk: de DC-motor staat met naam in je leerdoelen.</p>
<p>Een motor heeft twee kanten, elk met een eigen vergelijking:</p>
<ul><li>de <b>elektrische</b> kant: spanning en stroom</li><li>de <b>mechanische</b> kant: koppel en draaien</li></ul>
<p>Ze hangen op twee manieren aan elkaar:</p>
<ol><li>Stroom maakt koppel: $\tau=K_t\cdot i$</li><li>Snelheid maakt tegenspanning: $e=K_e\cdot\omega$</li></ol>
<p>$K_t$ en $K_e$ zijn vaste getallen van de motor.</p>` },
    { title: 'De elektrische kant', oefen: 'u08.l3.q1', ook: 'u08.l3.q3 u08.l3.q5', html: r`
<p>Volg de spanningswet: jouw spanning $V$ wordt verdeeld over drie dingen.</p>
<table><tr><th>stuk</th><th>wat het is</th></tr><tr><td>$L\frac{di}{dt}$</td><td>de spoel (de draadwindingen)</td></tr><tr><td>$Ri$</td><td>de weerstand van de draad</td></tr><tr><td>$K_e\omega$</td><td>de tegen-EMK</td></tr></table>
<p>$$V=L\frac{di}{dt}+Ri+K_e\omega$$</p>
<p>Leer deze uit je hoofd.</p>` },
    { title: 'De mechanische kant', oefen: 'u08.l3.q2', ook: 'u08.l3.q4 u08.l3.q6 u08.l3.q7', html: r`
<p>Het koppel van de motor, $K_ti$, wordt ook over drie dingen verdeeld.</p>
<table><tr><th>stuk</th><th>wat het is</th></tr><tr><td>$J\dot{\omega}$</td><td>de rotor sneller laten draaien</td></tr><tr><td>$B\omega$</td><td>de wrijving overwinnen</td></tr><tr><td>$T_L$</td><td>de last aandrijven</td></tr></table>
<p>$$K_t\,i=J\dot{\omega}+B\omega+T_L$$</p>
<p>Ook deze uit je hoofd. Hierna ga je steeds hetzelfde doen: <b>kijk wat nul is, streep het weg, en reken de rest uit.</b></p>` },
    { title: 'De tegen-EMK uitrekenen', oefen: 'u08.g.backemf', html: r`
<p>$$e=K_e\cdot\omega$$</p>
<p>Let op: $\omega$ in rad/s.</p>
<p><b>Voorbeeld:</b> $K_e=0{,}05$ en 1200 toeren per minuut.</p>
<ol><li>$\omega=1200\cdot\frac{2\pi}{60}=125{,}7$ rad/s</li><li>$e=0{,}05\cdot125{,}7=6{,}28$ V</li></ol>` },
    { title: 'Als de motor gelijkmatig draait', oefen: 'u08.g.current', html: r`
<p>Gelijkmatig draaien betekent: de stroom verandert niet, dus $L\frac{di}{dt}=0$. Streep hem weg:</p>
<p>$$V=Ri+K_e\omega\quad\Rightarrow\quad i=\frac{V-K_e\omega}{R}$$</p>
<p><b>Voorbeeld:</b> $V=6$, $R=2$, $K_e=0{,}02$, $\omega=100$.</p>
<ol><li>Tegen-EMK: $0{,}02\cdot100=2$ V</li><li>Over voor de weerstand: $6-2=4$ V</li><li>$i=\frac{4}{2}=2$ A</li></ol>` },
    { title: 'Als je de as vasthoudt', oefen: 'u08.g.stall', html: r`
<p>De motor kan niet draaien, dus $\omega=0$ en er is <b>geen tegen-EMK</b>. Dan blijft alleen de weerstand over:</p>
<p>$$i=\frac{V}{R}\qquad\tau=K_t\,i$$</p>
<p><b>Voorbeeld:</b> 6 V, $R=2$ Ω, $K_t=0{,}05$.</p>
<ol><li>$i=\frac{6}{2}=3$ A</li><li>$\tau=0{,}05\cdot3=0{,}15$ N·m</li></ol>
<p>Dit is de grootste stroom die er kan lopen. Daarom wordt een vastgelopen motor heet.</p>` },
    { title: 'Op het moment van inschakelen', oefen: 'u08.g.didt', html: r`
<p>Precies bij het aanzetten loopt er nog geen stroom ($i=0$) en draait er nog niets ($\omega=0$). Twee stukken vallen weg:</p>
<p>$$V=L\frac{di}{dt}\quad\Rightarrow\quad\frac{di}{dt}=\frac{V}{L}$$</p>
<p><b>Voorbeeld:</b> 6 V en $L=2$ mH.</p>
<p>$\frac{di}{dt}=\frac{6}{0{,}002}=3000$ A/s</p>` },
    { title: 'De eindsnelheid met een last', oefen: 'u08.g.speedload', html: r`
<p>Na een tijdje is alles constant: de stroom en de snelheid veranderen niet meer. Van beide vergelijkingen blijft dit over:</p>
<ol><li>Elektrisch: $V=Ri+K\omega$</li><li>Mechanisch: $Ki=B\omega+T_L$</li></ol>
<p>Combineer je die twee, dan krijg je:</p>
<p>$$\omega=\frac{KV-R\,T_L}{RB+K^2}$$</p>
<p><b>Voorbeeld:</b> $V=12$, $R=2$, $K=0{,}1$, $B=0{,}001$, $T_L=0{,}02$.</p>
<ol><li>Boven: $0{,}1\cdot12-2\cdot0{,}02=1{,}2-0{,}04=1{,}16$</li><li>Onder: $2\cdot0{,}001+0{,}1^2=0{,}002+0{,}01=0{,}012$</li><li>$\omega=\frac{1{,}16}{0{,}012}=96{,}7$ rad/s</li></ol>` }
  ];

  /* ============ u08.l4 overdracht (verdieping) ============ */
  T['u08.l4'] = [
    { title: 'Extra: de letter s', oefen: 'u08.l4.q1', html: r`
<p>Deze les is verdieping. Laplace staat niet in de leerdoelen van je modelleertentamen.</p>
<p>De truc: schrijf overal waar je een afgeleide neemt een <b>s</b>. Dan wordt een differentiaalvergelijking gewoon rekenen met letters.</p>
<p>De twee motorvergelijkingen worden:</p>
<p>$$(Ls+R)\,I=V-K_e\Omega$$</p>
<p>$$(Js+B)\,\Omega=K_t I$$</p>
<p>Haal je de stroom $I$ ertussenuit, dan krijg je snelheid gedeeld door spanning, de <b>overdracht</b>:</p>
<p>$$\frac{\Omega}{V}=\frac{K_t}{(Js+B)(Ls+R)+K_tK_e}$$</p>` },
    { title: 'De motor remt zichzelf af', oefen: 'u08.l4.q5', ook: 'u08.l4.q6', html: r`
<p>Een draaiende motor wekt zelf een spanning op die <b>tegen</b> de voeding in werkt: de tegen-EMK, $K_e\omega$.</p>
<ul><li>Gaat hij harder draaien, dan blijft er minder spanning over</li><li>Dus minder stroom, dus minder duwkracht</li></ul>
<p>Daardoor houdt hij vanzelf een ongeveer vaste snelheid. In een blokschema is dit een terugkoppeling met een minteken.</p>` },
    { title: 'Simpeler: de spoel weglaten', oefen: 'u08.g.km', ook: 'u08.l4.q2', html: r`
<p>De spoel reageert zo snel dat je $L=0$ mag nemen. Dan blijft een gewoon eerste-orde systeem over:</p>
<p>$$\frac{\Omega}{V}=\frac{K_m}{1+\tau_m s}$$</p>
<p>$K_m$ zegt hoeveel rad/s je krijgt per volt:</p>
<p>$$K_m=\frac{K_t}{RB+K_tK_e}$$</p>
<p><b>Voorbeeld:</b> $R=2$, $K_t=K_e=0{,}1$, $B=0{,}001$.</p>
<ol><li>Onder: $2\cdot0{,}001+0{,}1\cdot0{,}1=0{,}012$</li><li>$K_m=0{,}1/0{,}012=8{,}33$</li></ol>` },
    { title: 'Hoe snel komt hij op gang?', oefen: 'u08.g.taum', html: r`
<p>De tijdconstante heeft dezelfde onderkant:</p>
<p>$$\tau_m=\frac{RJ}{RB+K_tK_e}$$</p>
<p><b>Voorbeeld:</b> $R=2$, $J=0{,}003$, onderkant $0{,}012$.</p>
<ol><li>Boven: $2\cdot0{,}003=0{,}006$</li><li>$\tau_m=0{,}006/0{,}012=0{,}5$ s</li></ol>` },
    { title: 'De snelheid na een tijdje', oefen: 'u08.g.speedstep', ook: 'u08.g.motorsteps', html: r`
<p>Zet je er een spanning $V$ op, dan komt de motor zo op gang:</p>
<p>$$\omega(t)=K_mV\left(1-e^{-t/\tau_m}\right)$$</p>
<p><b>Voorbeeld:</b> $K_m=8$, $\tau_m=0{,}5$ s, 6 V. Snelheid na 1 s?</p>
<ol><li>Eindsnelheid: $8\cdot6=48$ rad/s</li><li>$t/\tau_m=1/0{,}5=2$</li><li>$1-e^{-2}=0{,}865$</li><li>$48\cdot0{,}865=41{,}5$ rad/s</li></ol>` },
    { title: 'Van snelheid naar hoek', oefen: 'u08.l4.q3', html: r`
<p>De hoek is alle snelheid bij elkaar opgeteld, dus geïntegreerd. In s-taal is integreren <b>delen door s</b>:</p>
<p>$$\frac{Θ}{V}=\frac{K_m}{s\,(1+\tau_m s)}$$</p>` },
    { title: 'Meten: R en L', oefen: 'u08.g.paramR', html: r`
<p>Houd de as vast, zodat de motor niet draait.</p>
<ul><li><b>R:</b> zet er spanning op en meet de stroom: $R=\frac{V}{I}$</li><li><b>L:</b> meet hoe snel de stroom op gang komt (tijdconstante $\tau_e$): $L=\tau_e R$</li></ul>
<p><b>Voorbeeld:</b> $R=4$ Ω en $\tau_e=0{,}5$ ms. Dan $L=0{,}5\cdot4=2$ mH.</p>` },
    { title: 'Meten: de motorconstante', oefen: 'u08.g.paramKe', html: r`
<p>Laat de motor met vaste snelheid draaien. Wat er van de spanning overblijft na de weerstand, is de tegen-EMK:</p>
<p>$$K_e=\frac{V-Ri}{\omega}$$</p>
<p><b>Voorbeeld:</b> $V=12$, $R=2$, $i=0{,}5$, $\omega=110$.</p>
<ol><li>Boven: $12-2\cdot0{,}5=11$</li><li>$K_e=11/110=0{,}1$</li></ol>` },
    { title: 'Meten: wrijving en traagheid', oefen: 'u08.g.paramBJ', ook: 'u08.l4.q4', html: r`
<p>Draait hij constant en zonder last, dan gaat al het motorkoppel op aan wrijving:</p>
<p>$$B=\frac{K_t\,i}{\omega}$$</p>
<p><b>Voorbeeld:</b> $K_t=0{,}05$, $i=0{,}2$ A, $\omega=200$ rad/s. Dan $B=0{,}01/200=0{,}00005$.</p>
<p>De traagheid $J$ haal je daarna uit de gemeten tijdconstante:</p>
<p>$$J=\frac{\tau_m(RB+K_tK_e)}{R}$$</p>` }
  ];

  T['u08.l5'] = [
    { title: 'De opstelling', oefen: 'u08.l5.q2', ook: 'u08.l5.q1 u08.l5.q3', html: r`
<p>In het practicum heb je een motortje met een <b>tachometer</b>: die geeft pulsjes terwijl hij draait.</p>
<ul><li>motorspanning: hoogstens <b>9 V</b></li><li>pin 1 en 2: voeding van de motor</li><li>pin 3: massa van de tachometer</li><li>pin 4: +5 V voor de tachometer (die heeft eigen voeding nodig)</li><li>pin 5 en 6: de pulsen komen eruit</li></ul>` },
    { title: 'Van pulsen naar toeren', oefen: 'u08.g.rpm', ook: 'u08.l5.q4 u08.l5.q6', html: r`
<p>De tachometer geeft <b>180 pulsen per omwenteling</b>.</p>
<p>$$\text{toeren per minuut}=\frac{60\cdot f}{180}=\frac f3$$</p>
<p>$f$ is het aantal pulsen per seconde (Hz).</p>
<p><b>Voorbeeld:</b> 600 Hz: $\frac{600}{3}=200$ toeren per minuut.</p>` },
    { title: 'Andersom', oefen: 'u08.g.freq', html: r`
<p>$$f=\frac{\text{toeren per minuut}}{60}\cdot180$$</p>
<p><b>Voorbeeld:</b> 900 toeren: $15\cdot180=2700$ Hz.</p>` },
    { title: 'Hoeksnelheid van de oscilloscoop', oefen: 'u08.g.omega', html: r`
<p>Op de scoop meet je de tijd van één puls.</p>
<ol><li>frequentie: $f=\frac{1}{T_p}$</li><li>hoeksnelheid: $\omega=\frac{2\pi f}{180}$</li></ol>
<p><b>Voorbeeld:</b> $T_p=0{,}5$ ms: $f=2000$ Hz, $\omega=\frac{2\pi\cdot2000}{180}=69{,}8$ rad/s.</p>` },
    { title: 'Pulsen tellen', oefen: 'u08.g.count', html: r`
<p>$$\text{toeren per minuut}=\frac{\text{pulsen}}{180\cdot\text{tijd in s}}\cdot60$$</p>
<p><b>Voorbeeld:</b> 90 pulsen in 50 ms: $\frac{90}{180\cdot0{,}05}\cdot60=600$.</p>` },
    { title: 'Hoe precies is dat?', oefen: 'u08.g.resolution', ook: 'u08.l5.q5', html: r`
<p>Eén puls meer of minder is de kleinste stap die je kunt zien:</p>
<p>$$\frac{60}{180\cdot\text{tijd in s}}$$</p>
<p><b>Voorbeeld:</b> 100 ms tellen: $\frac{60}{18}=3{,}33$ toeren.</p>
<p>Langer tellen is preciezer, maar trager.</p>` }
  ];
})();
