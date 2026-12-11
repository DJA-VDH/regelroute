/* Lessen vanaf nul: lineariseren. */
(function () {
  'use strict';
  var r = String.raw;
  var T = DS.teach = DS.teach || {};

  /* ============ u14.l1 wanneer lineair ============ */
  T['u14.l1'] = [
    { title: 'Wat is lineair?', oefen: 'u14.g.islinear', ook: 'u14.g.pickl u14.l1.q1 u14.l1.q2', html: r`
<p><b>Lineair</b> betekent: dubbel zoveel erin geeft dubbel zoveel eruit. De grafiek is een rechte lijn <b>door nul</b>.</p>
<table><tr><th>lineair</th><th>niet lineair</th></tr><tr><td>$y=3u$</td><td>$y=u^2$</td></tr><tr><td>$y=\frac{u}{6}$</td><td>$y=\sqrt{u}$</td></tr><tr><td>integreren of afgeleide nemen</td><td>$y=\sin u$</td></tr><tr><td></td><td>$y=3u+2$ (gaat niet door nul)</td></tr></table>
<p>Waarom het uitmaakt: lineaire systemen kun je met de methodes uit dit vak oplossen, niet-lineaire meestal niet.</p>` },
    { title: 'Test 1: optellen', oefen: 'u14.g.superpos', ook: 'u14.l1.q3', html: r`
<p><b>Superpositie</b>: twee ingangen tegelijk moet hetzelfde geven als ze los doen en optellen.</p>
<p><b>Voorbeeld</b> met $f(u)=3u^2$, ingangen 3 en 5:</p>
<ol><li>Samen: $f(8)=3\cdot64=192$</li><li>Los: $f(3)+f(5)=27+75=102$</li><li>Verschil: $192-102=90$. Niet gelijk, dus <b>niet lineair</b>.</li></ol>` },
    { title: 'Test 2: vermenigvuldigen', oefen: 'u14.g.homog', ook: 'u14.l1.q4', html: r`
<p><b>Homogeniteit</b>: maak je de ingang 4 keer zo groot, dan moet de uitgang ook 4 keer zo groot worden.</p>
<p><b>Voorbeeld:</b> $y=u^2$. Ingang 4 keer zo groot geeft $(4u)^2=16u^2$. Dus 16 keer in plaats van 4: niet lineair.</p>
<p>In de praktijk: een weerstand is lineair, een diode niet. Een veer is lineair tot je hem te ver uitrekt.</p>` }
  ];

  /* ============ u14.l2 Taylor ============ */
  T['u14.l2'] = [
    { title: 'Het idee: inzoomen', html: r`
<p>Zoom je heel ver in op een kromme lijn, dan lijkt hij <b>recht</b>. Net zoals de aarde plat lijkt als je erop staat.</p>
<p>Lineariseren is: de kromme vervangen door de rechte lijn die er op dat punt tegenaan ligt (de <b>raaklijn</b>). Dat klopt goed zolang je dicht bij dat punt blijft.</p>` },
    { title: 'De formule van de raaklijn', oefen: 'u14.g.taylorval', ook: 'u14.l2.q1 u14.l2.q3', html: r`
<p>Rond het punt $x=a$:</p>
<p>$$f(x)\approx f(a)+f'(a)\cdot(x-a)$$</p>
<p>In woorden: <b>de waarde daar, plus de helling keer hoe ver je ervandaan bent.</b></p>
<p><b>Voorbeeld:</b> benader $e^{0{,}05}$ rond $a=0$.</p>
<ol><li>Waarde daar: $e^0=1$</li><li>Helling daar: de afgeleide van $e^x$ is $e^x$, dus ook 1</li><li>$1+1\cdot0{,}05=1{,}05$</li></ol>
<p>De echte waarde is 1,051. Bijna goed.</p>` },
    { title: 'De helling bepalen', oefen: 'u14.g.taylorslope', html: r`
<p>De helling van de rechte lijn is gewoon de afgeleide, ingevuld op het punt.</p>
<p><b>Voorbeeld:</b> $f(x)=4e^{x}$ rond $x=1$.</p>
<ol><li>Afgeleide: $f'(x)=4e^{x}$</li><li>Invullen: $4e^{1}=10{,}9$</li></ol>` },
    { title: 'De hele raaklijn opschrijven', oefen: 'u14.g.taylorform', ook: 'u14.l2.q2', html: r`
<p><b>Voorbeeld:</b> $f(x)=2x^2$ rond $x=3$.</p>
<ol><li>Waarde: $f(3)=2\cdot9=18$</li><li>Afgeleide: $f'(x)=4x$, dus $f'(3)=12$</li><li>Raaklijn: $18+12(x-3)$</li></ol>
<p>Een bekende die je moet weten: rond 0 is $\sin x\approx x$.</p>` },
    { title: 'Nauwkeuriger: een term erbij', oefen: 'u14.g.taylor2', ook: 'u14.l2.q4', html: r`
<p>Wil je het preciezer, dan voeg je de tweede afgeleide toe:</p>
<p>$$f(a)+f'(a)\,d+\frac{f''(a)}{2}\,d^2\qquad\text{met }d=x-a$$</p>
<p><b>Voorbeeld:</b> $e^{1{,}2}$ rond $a=1$. Hier is $d=0{,}2$ en alle afgeleiden zijn $e=2{,}718$.</p>
<p>$2{,}718+2{,}718\cdot0{,}2+\frac{2{,}718}{2}\cdot0{,}04=3{,}316$</p>` },
    { title: 'Twee variabelen: partiële afgeleide', oefen: 'u14.g.partial', ook: 'u14.l2.q5', html: r`
<p>Soms hangt iets van twee dingen af, $x$ en $y$. De afgeleide naar $y$ (geschreven $\frac{∂f}{∂y}$) is: <b>doe alsof x een gewoon getal is.</b></p>
<p><b>Voorbeeld:</b> $f=x^2+6xy^2-3y^3$. Wat is $\frac{∂f}{∂y}$ in $x=3$, $y=1$?</p>
<ol><li>$x^2$ heeft geen $y$, dus wordt 0</li><li>$6xy^2$ wordt $12xy$</li><li>$-3y^3$ wordt $-9y^2$</li><li>Invullen: $12\cdot3\cdot1-9=27$</li></ol>
<p>Wordt de afgeleide naar $x$ gevraagd, dan andersom: <b>y is dan het gewone getal.</b> Hier: $\frac{∂f}{∂x}=2x+6y^2$.</p>` },
    { title: 'Raaklijn met twee variabelen', oefen: 'u14.g.plane', html: r`
<p>Zelfde idee, nu met twee hellingen:</p>
<p>$$f\approx f(a,b)+\frac{∂f}{∂x}(x-a)+\frac{∂f}{∂y}(y-b)$$</p>
<p><b>Voorbeeld:</b> $f=x^2+2y^2$ rond $(2,4)$, gevraagd bij $x=2{,}2$ en $y=3{,}8$.</p>
<ol><li>Waarde: $4+32=36$</li><li>Hellingen: $2x=4$ en $4y=16$</li><li>$36+4\cdot0{,}2+16\cdot(-0{,}2)=33{,}6$</li></ol>` }
  ];

  /* ============ u14.l3 evenwichtspunt ============ */
  T['u14.l3'] = [
    { title: 'Wat is een evenwichtspunt?', oefen: 'u14.l3.q1', ook: 'u14.l3.q4', html: r`
<p>Een <b>evenwichtspunt</b> is een toestand waarin <b>niets meer verandert</b>. Daar ga je lineariseren.</p>
<p>Niets verandert betekent: alle afgeleiden zijn 0.</p>
<p><b>Dus:</b> zet $\dot{x}=0$ en los op. De waarden schrijf je als $x_e$ en $u_e$.</p>` },
    { title: 'x in evenwicht uitrekenen', oefen: 'u14.g.eqroot', html: r`
<p><b>Voorbeeld:</b> $\dot{x}=-2x^2+4\sqrt{u}$ met $u_e=4$.</p>
<ol><li>Links 0 maken: $0=-2x_e^2+4\sqrt{4}$</li><li>$0=-2x_e^2+8$</li><li>$x_e^2=4$, dus $x_e=2$ (de positieve)</li></ol>` },
    { title: 'Welke ingang heb je nodig?', oefen: 'u14.g.equ', html: r`
<p>Andersom: je weet waar je wilt blijven en zoekt de ingang.</p>
<p><b>Voorbeeld:</b> $\dot{x}=-4x^3+2u$, je wilt $x_e=3$.</p>
<ol><li>$0=-4\cdot27+2u_e$</li><li>$2u_e=108$, dus $u_e=54$</li></ol>` },
    { title: 'Voorbeeld: een watertank', oefen: 'u14.g.eqtank', ook: 'u14.g.eqlogistic u14.l3.q3', html: r`
<p>Het water staat stil als er evenveel in als uit loopt.</p>
<p><b>Voorbeeld:</b> $3\dot{h}=q-2\sqrt{h}$ met instroom $q_e=10$.</p>
<ol><li>$0=10-2\sqrt{h_e}$</li><li>$\sqrt{h_e}=5$</li><li>$h_e=25$</li></ol>
<p>Soms zijn er twee evenwichten: $\dot{x}=x(6-3x)$ is 0 bij $x=0$ én bij $x=2$.</p>` },
    { title: 'Voorbeeld: een slinger met een motor', oefen: 'u14.g.eqtorque', ook: 'u14.l3.q2', html: r`
<p>Een motor houdt de slinger schuin. Hij staat stil als het motorkoppel $T$ even groot is als het koppel van de zwaartekracht, $mgL\sin\theta$.</p>
<p>$$\sin\theta_e=\frac{T}{mgL}$$</p>
<p><b>Voorbeeld:</b> $m=0{,}5$, $L=0{,}5$, $T=0{,}25$.</p>
<ol><li>$mgL=0{,}5\cdot9{,}81\cdot0{,}5=2{,}45$</li><li>$\sin\theta_e=0{,}25/2{,}45=0{,}102$</li><li>Rekenmachine op graden, $\sin^{-1}$: $5{,}85$ graden</li></ol>
<p><b>Stabiel of niet:</b> hangt de slinger omlaag, dan komt hij na een duwtje terug (stabiel). Rechtop valt hij om (instabiel).</p>` }
  ];

  /* ============ u14.l4 een DV lineariseren ============ */
  T['u14.l4'] = [
    { title: 'Het recept', oefen: 'u14.l4.q1', ook: 'u14.l4.q2 u14.l4.q3 u14.l4.q4 u14.l4.q5', html: r`
<p>Nu zet je alles bij elkaar. Altijd dezelfde stappen:</p>
<ol><li>Zoek het <b>evenwichtspunt</b></li><li>Kijk alleen naar kleine afwijkingen: $\Delta x$ en $\Delta u$</li><li>Neem de afgeleide van de rechterkant naar $x$ en naar $u$</li><li>Vul het evenwichtspunt in</li><li>Schrijf op</li></ol>
<p>$$\Delta\dot{x}=\frac{∂f}{∂x}\,\Delta x+\frac{∂f}{∂u}\,\Delta u$$</p>
<p>$\Delta x$ betekent: hoe ver $x$ van het evenwicht af zit.</p>` },
    { title: 'Een heel voorbeeld', oefen: 'u14.g.linpick', ook: 'u14.g.linsteps', html: r`
<p>$\dot{x}=-x^2+\sqrt{u}$ met $u_e=16$.</p>
<ol><li><b>Evenwicht:</b> $0=-x_e^2+4$, dus $x_e=2$</li><li><b>Naar x:</b> afgeleide van $-x^2$ is $-2x$. Met $x=2$: $-4$</li><li><b>Naar u:</b> afgeleide van $\sqrt{u}$ is $\frac{1}{2\sqrt{u}}$. Met $u=16$: $0{,}125$</li><li><b>Opschrijven:</b> $\Delta\dot{x}=-4\Delta x+0{,}125\Delta u$</li></ol>
<p>Vaak zet men de $\Delta x$ links: $\Delta\dot{x}+4\Delta x=0{,}125\Delta u$.</p>` },
    { title: 'Alleen B bepalen', oefen: 'u14.g.lincube', html: r`
<p>In de vorm $\Delta\dot{x}+B\Delta x=C\Delta u$ is $B$ de afgeleide naar $x$ <b>met omgekeerd teken</b>.</p>
<p><b>Voorbeeld:</b> $\dot{x}=-4x^4+4u$ rond $x_e=3$.</p>
<ol><li>Afgeleide naar $x$: $-16x^3$</li><li>Invullen: $-16\cdot27=-432$</li><li>Teken omdraaien: $B=432$</li><li>Afgeleide naar $u$: $C=4$</li></ol>` },
    { title: 'De watertank', oefen: 'u14.g.lintank', html: r`
<p>Handig: de afgeleide van $\sqrt{h}$ is $\frac{1}{2\sqrt{h}}$.</p>
<p><b>Voorbeeld:</b> $\dot{h}=\frac{1}{2}(q-6\sqrt{h})$ rond $h_e=9$.</p>
<ol><li>Haakjes weg: $\dot{h}=0{,}5q-3\sqrt{h}$</li><li>Naar $h$: $-\frac{3}{2\sqrt{9}}=-0{,}5$, dus $B=0{,}5$</li><li>Naar $q$: $C=0{,}5$</li></ol>` },
    { title: 'Wat heb je er nu aan?', oefen: 'u14.g.lintauk', html: r`
<p>Het resultaat is een gewone eerste-orde vergelijking, die ken je uit hoofdstuk 3. Je kunt $\tau$ en $K$ aflezen:</p>
<p><b>Voorbeeld:</b> $\Delta\dot{x}+5\Delta x=1{,}25\Delta u$</p>
<ol><li>Delen door 5: $0{,}2\Delta\dot{x}+\Delta x=0{,}25\Delta u$</li><li>$\tau=0{,}2$ s en $K=0{,}25$</li></ol>
<p><b>De beperking</b> (staat in je leerdoelen): het model klopt alleen dicht bij het evenwichtspunt. Bij grote afwijkingen niet meer, en bij een ander werkpunt krijg je andere getallen.</p>` }
  ];

  /* ============ u14.l5 slinger ============ */
  T['u14.l5'] = [
    { title: 'De slinger', oefen: 'u14.l5.q1', html: r`
<p>Een gewicht aan een touw van lengte $L$, hoek $\theta$. De vergelijking:</p>
<p>$$\ddot{\theta}+\frac{g}{L}\sin\theta=0$$</p>
<p>Door die $\sin\theta$ is hij <b>niet lineair</b>. Maar voor kleine hoeken (in radialen) geldt $\sin\theta\approx\theta$:</p>
<p>$$\ddot{\theta}+\frac{g}{L}\theta=0$$</p>
<p>En dat kun je wel oplossen.</p>` },
    { title: 'Hoe snel slingert hij?', oefen: 'u14.g.wn', ook: 'u14.g.period u14.l5.q5', html: r`
<p>$$\omega_n=\sqrt{\frac{g}{L}}\qquad\text{periode }T=2\pi\sqrt{\frac{L}{g}}$$</p>
<p>met $g=9{,}81$. De massa doet niet mee.</p>
<p><b>Voorbeeld:</b> $L=1$ m. Dan $\omega_n=\sqrt{9{,}81}=3{,}13$ rad/s en $T=2{,}01$ s.</p>` },
    { title: 'Hoe lang moet hij zijn?', oefen: 'u14.g.length', html: r`
<p>De periode-formule omgedraaid:</p>
<p>$$L=g\left(\frac{T}{2\pi}\right)^2$$</p>
<p><b>Voorbeeld:</b> je wilt $T=2$ s.</p>
<ol><li>$\frac{2}{2\pi}=0{,}318$</li><li>In het kwadraat: $0{,}101$</li><li>Keer 9,81: $0{,}99$ m</li></ol>` },
    { title: 'Hoe goed is de benadering?', oefen: 'u14.g.smallerr', ook: 'u14.g.pendplot u14.l5.q3 u14.l5.q4', html: r`
<p>Tot ongeveer 20 graden gaat $\sin\theta\approx\theta$ prima. Daarboven niet meer.</p>
<p><b>Voorbeeld:</b> hoe fout is het bij 60 graden?</p>
<ol><li>In radialen: $60\cdot\frac{\pi}{180}=1{,}047$</li><li>$\sin(60)=0{,}866$</li><li>Verschil: $1{,}047-0{,}866=0{,}181$</li><li>Als percentage: $0{,}181/0{,}866=20{,}9$ %</li></ol>
<p>In een grafiek: bij grote hoeken slingert de echte (niet-lineaire) slinger <b>langzamer</b> dan het lineaire model voorspelt.</p>` },
    { title: 'Rechtop', oefen: 'u14.g.upright', ook: 'u14.l5.q2', html: r`
<p>Staat de slinger rechtop, dan verandert het teken:</p>
<p>$$\Delta\ddot{\theta}-\frac{g}{L}\Delta\theta=0$$</p>
<p>De wortels zijn $\pm\sqrt{g/L}$. Er is een <b>positieve</b> wortel, dus hij loopt weg: instabiel.</p>
<p><b>Voorbeeld:</b> $L=1{,}28$: de positieve wortel is $\sqrt{9{,}81/1{,}28}=2{,}77$.</p>` },
    { title: 'Met demping', oefen: 'u14.g.pendzeta', html: r`
<p>Met wrijving komt er een term met $\dot{\theta}$ bij:</p>
<p>$$\ddot{\theta}+c\,\dot{\theta}+\frac{g}{L}\theta=0$$</p>
<p>$$\omega_n=\sqrt{\frac{g}{L}}\qquad\zeta=\frac{c}{2\omega_n}$$</p>
<p><b>Voorbeeld:</b> $c=0{,}6$ en $L=2$.</p>
<ol><li>$\omega_n=\sqrt{9{,}81/2}=2{,}21$</li><li>$\zeta=\frac{0{,}6}{2\cdot2{,}21}=0{,}135$</li></ol>` }
  ];
})();
