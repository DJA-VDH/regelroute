/* Lessen vanaf nul: frequentiegedrag en Bode. */
(function () {
  'use strict';
  var r = String.raw;
  var T = DS.teach = DS.teach || {};

  T['u12.l1'] = [
    { title: 'Sinus erin, sinus eruit', oefen: 'u12.l1.q6', ook: 'u12.l1.q1 u12.l1.q5', html: r`
<p>Zet je een golf (sinus) op een systeem, dan komt er na even wachten weer een golf uit:</p>
<ul><li>met <b>dezelfde frequentie</b></li><li>maar groter of kleiner (<b>versterking</b> $\abs{G}$)</li><li>en een beetje later (<b>fase</b> $\angle G$)</li></ul>
<p>$\omega$ is de frequentie in rad/s, $f$ in hertz. Het gaat om wat overblijft ná het opstarten.</p>` },
    { title: 'Hoe vind je die twee?', oefen: 'u12.l1.q2', ook: 'u12.l1.q3 u12.l1.q4', html: r`
<p>Vervang in $G(s)$ de $s$ door $j\omega$.</p>
<p>$$y(t)=A\cdot\abs{G}\cdot\sin(\omega t+\angle G)$$</p>
<p>Bij blokken achter elkaar: de versterkingen <b>vermenigvuldigen</b>, de hoeken <b>optellen</b>.</p>` },
    { title: 'Versterking van eerste orde', oefen: 'u12.g.amp1', html: r`
<p>$$\abs{G}=\frac{K}{\sqrt{1+(\omega\tau)^2}}$$</p>
<p><b>Voorbeeld:</b> $\frac{6}{2s+1}$ met $u=5\sin 2t$.</p>
<ol><li>$\omega\tau=2\cdot2=4$</li><li>$\abs{G}=\frac{6}{\sqrt{17}}=1{,}46$</li><li>uitgang: $5\cdot1{,}46=7{,}28$</li></ol>` },
    { title: 'Hoe ver loopt hij achter?', oefen: 'u12.g.phase1', html: r`
<p>$$\angle G=-\arctan(\omega\tau)$$</p>
<p><b>Voorbeeld:</b> $\frac{5}{0{,}5s+1}$ bij $\omega=2$: $-\arctan(1)=-45$ graden.</p>
<p>De min betekent: de uitgang komt later.</p>` },
    { title: 'Alles in één antwoord', oefen: 'u12.g.sineout', html: r`
<p><b>Voorbeeld:</b> $\frac{4}{s+1}$ met $u=2\sin(1t)$.</p>
<ol><li>$\abs{G}=\frac{4}{\sqrt{2}}=2{,}83$</li><li>hoogte: $2\cdot2{,}83=5{,}66$</li><li>fase: $-\arctan(1)=-45$</li><li>$y=5{,}66\sin(t-45^\circ)$</li></ol>` },
    { title: 'Meer blokken: versterking', oefen: 'u12.g.ampint', html: r`
<p>Reken elk stuk onder apart uit en vermenigvuldig ze.</p>
<ul><li>een losse $s$: lengte $\omega$</li><li>$(\tau s+1)$: lengte $\sqrt{1+(\omega\tau)^2}$</li></ul>
<p><b>Voorbeeld:</b> $\frac{12}{s(s+1)}$ bij $\omega=3$: $\frac{12}{3\cdot\sqrt{10}}=1{,}26$.</p>` },
    { title: 'Meer blokken: fase', oefen: 'u12.g.phaseint', html: r`
<p>Elk stuk onder trekt zijn eigen hoek eraf. Een losse $s$ is altijd precies −90.</p>
<p><b>Voorbeeld:</b> $\frac{3}{(0{,}5s+1)(s+1)}$ bij $\omega=2$:</p>
<ol><li>$\omega\tau$ is 1 en 2</li><li>$-\arctan(1)=-45$</li><li>$-\arctan(2)=-63{,}4$</li><li>samen: $-108{,}4$ graden</li></ol>
<p>Bij $\frac{4}{s(0{,}5s+1)}$ bij $\omega=2$: $-90-45=-135$.</p>` },
    { title: 'Aflezen uit een plaatje', oefen: 'u12.g.readsine', html: r`
<p><b>Frequentie</b> uit de periode $T$ (tijd tussen twee toppen):</p>
<p>$$\omega=\frac{2\pi}{T}$$</p>
<p><b>Fase</b> uit het tijdverschil $\Delta t$ tussen de top van ingang en uitgang:</p>
<p>$$\varphi=-360\cdot\frac{\Delta t}{T}$$</p>
<p><b>Voorbeeld:</b> $T=4$ s, uitgang 0,5 s later: $-360\cdot\frac{0{,}5}{4}=-45$ graden.</p>` }
  ];

  T['u12.l2'] = [
    { title: 'Decibel', oefen: 'u12.g.todb', ook: 'u12.l2.q2', html: r`
<p>Versterkingen schrijf je vaak in <b>decibel</b>:</p>
<p>$$\text{dB}=20\log(\text{versterking})$$</p>
<p><b>Voorbeeld:</b> 50 keer: $20\log 50=34$ dB.</p>
<p>0 dB betekent niet "niets", maar <b>precies 1 keer</b>.</p>` },
    { title: 'Vier om te onthouden', oefen: 'u12.l2.q1', ook: 'u12.l2.q5', html: r`
<table><tr><th>keer</th><th>dB</th></tr><tr><td>10</td><td>+20</td></tr><tr><td>2</td><td>+6</td></tr><tr><td>1</td><td>0</td></tr><tr><td>0,707</td><td>−3</td></tr><tr><td>0,1</td><td>−20</td></tr></table>` },
    { title: 'Terug van dB', oefen: 'u12.g.fromdb', html: r`
<p>$$\text{versterking}=10^{\text{dB}/20}$$</p>
<p><b>Voorbeeld:</b> 26 dB: $10^{1{,}3}=20$ keer.</p>` },
    { title: 'Een spanning uitrekenen', oefen: 'u12.g.dbout', html: r`
<p>Eerst terug naar "keer", dan vermenigvuldigen.</p>
<p><b>Voorbeeld:</b> 20 dB en 3 V erin: $3\cdot10=30$ V.</p>` },
    { title: 'Blokken achter elkaar', oefen: 'u12.g.dbseries', ook: 'u12.l2.q4', html: r`
<p>Het handige van dB: je mag ze <b>optellen</b>.</p>
<p>12 dB en daarna −5 dB is samen 7 dB.</p>
<p>Krijg je gewone getallen, vermenigvuldig die eerst: $2\cdot5=10$, dat is 20 dB.</p>` },
    { title: 'Decades en hellingen', oefen: 'u12.g.slopedrop', ook: 'u12.l2.q3', html: r`
<p>Een <b>decade</b> is 10 keer zo hoge frequentie. Van 1 naar 10, of van 10 naar 100.</p>
<p>Een helling van −20 dB/decade: bij elke decade zakt de lijn 20.</p>
<p><b>Voorbeeld:</b> −40 per decade, bij 5 rad/s is het 10 dB. Bij 500 (twee decades verder): $10-80=-70$ dB.</p>` }
  ];

  T['u12.l3'] = [
    { title: 'Het Bodediagram', oefen: 'u12.g.wk', ook: 'u12.l3.q5', html: r`
<p>Een <b>Bodediagram</b> laat voor elke frequentie zien hoeveel er doorkomt (in dB) en hoeveel het achterloopt.</p>
<p>Bij eerste orde: eerst een vlakke lijn, dan een knik naar beneden. De knik zit bij de <b>kantelfrequentie</b>:</p>
<p>$$\omega_k=\frac1\tau$$</p>
<p><b>Voorbeeld:</b> $\frac{9}{0{,}2s+1}$: $\omega_k=5$ rad/s.</p>` },
    { title: 'Wat gebeurt er bij de knik', oefen: 'u12.l3.q2', ook: 'u12.l3.q1 u12.l3.q3 u12.l3.q4', html: r`
<table><tr><th></th><th>ver links</th><th>op de knik</th><th>ver rechts</th></tr><tr><td>versterking</td><td>vlak</td><td>3 dB lager</td><td>−20 dB per decade</td></tr><tr><td>fase</td><td>0</td><td>−45</td><td>−90</td></tr></table>
<p>Maak je $K$ groter, dan schuift alleen de bovenste lijn omhoog.</p>` },
    { title: 'Eerst de juiste vorm', oefen: 'u12.g.wk2', html: r`
<p>Staat er geen 1 achteraan, deel dan eerst.</p>
<p><b>Voorbeeld:</b> $\frac{30}{s+10}$</p>
<ol><li>delen door 10: $\frac{3}{s/10+1}$</li><li>knik bij $\omega_k=10$</li><li>vlakke lijn op $20\log 3=9{,}5$ dB</li></ol>` },
    { title: 'Op de schuine lijn', oefen: 'u12.g.asym1', html: r`
<p>Voorbij de knik:</p>
<p>$$\text{dB}=20\log K-20\log\frac{\omega}{\omega_k}$$</p>
<p><b>Voorbeeld:</b> $\frac{10}{s+1}$ bij $\omega=100$: $20-20\log 100=20-40=-20$ dB.</p>` },
    { title: 'Filters', oefen: 'u12.g.rcfc', html: r`
<p>$$\text{RC: }\omega_k=\frac{1}{RC}$$</p>
<p>$$\text{RL: }\omega_k=\frac{R}{L}$$</p>
<p>In hertz: delen door $2\pi$.</p>
<p><b>Voorbeeld:</b> 1 kΩ en 1 µF: $\omega_k=1000$ rad/s, dat is 159 Hz.</p>` },
    { title: 'Aflezen', oefen: 'u12.g.bodepick1', ook: 'u12.g.pick1', html: r`
<ol><li>hoogte van de vlakke lijn → $K$ (20 dB is 10, 0 dB is 1, −20 dB is 0,1)</li><li>waar de fase −45 is → $\omega_k$</li><li>$\tau=\frac{1}{\omega_k}$</li></ol>
<p>Zakt de lijn met 20 per decade, dan is het eerste orde. Met 40: tweede orde. Gaat hij omhoog: er zit een $(1+s\tau)$ boven. Geen vlak stuk maar meteen schuin: er staat een losse $s$ onder.</p>` }
  ];

  T['u12.l4'] = [
    { title: 'Bouwstenen', oefen: 'u12.l4.q1', ook: 'u12.l4.q5', html: r`
<table><tr><th>stuk</th><th>helling erbij</th><th>fase uiteindelijk</th></tr><tr><td>getal $K$</td><td>0</td><td>0</td></tr><tr><td>$\frac1s$ (integrator)</td><td>−20, overal</td><td>−90, overal</td></tr><tr><td>$\frac{1}{1+s\tau}$</td><td>−20 vanaf de knik</td><td>−90</td></tr><tr><td>$1+s\tau$ (boven)</td><td>+20 vanaf de knik</td><td>+90</td></tr></table>
<p>$\frac1s$ gaat bij $\omega=1$ door 0 dB.</p>` },
    { title: 'Helling aan het begin en eind', oefen: 'u12.g.slopes', html: r`
<ul><li><b>heel links</b>: alleen de losse $s$-en tellen. Elk −20</li><li><b>heel rechts</b>: −20 × (aantal onder − aantal boven)</li><li><b>fase heel rechts</b>: −90 × (aantal onder − aantal boven)</li></ul>
<p><b>Voorbeeld:</b> $\frac{3(1+s)}{s^2(1+2s)(1+4s)}$: onder 4, boven 1.</p>
<p>Links −40, rechts −60, fase rechts −270.</p>` },
    { title: 'De knikken vinden', oefen: 'u12.g.corners', html: r`
<p>Bij $(s+a)$ zit een knik op $a$. Bij $(1+s\tau)$ op $\frac1\tau$.</p>
<p><b>Voorbeeld:</b> $\frac{200}{(s+4)(s+10)}$: knikken bij 4 en bij 10.</p>` },
    { title: 'De hoogte op een punt', oefen: 'u12.g.asymval', ook: 'u12.l4.q4', html: r`
<p>Loop de lijn van links naar rechts af.</p>
<p><b>Voorbeeld:</b> $\frac{100}{(1+10s)(1+s)}$, hoogte bij $\omega=10$?</p>
<ol><li>begin: $20\log100=40$ dB, vlak</li><li>knik bij 0,1: daarna −20 per decade. Bij 1 zit je op 20</li><li>knik bij 1: daarna −40 per decade. Bij 10 zit je op −20</li></ol>` },
    { title: 'Exact uitrekenen', oefen: 'u12.g.product', html: r`
<p>Per stuk in dB, en dan optellen (boven) of aftrekken (onder).</p>
<p><b>Voorbeeld:</b> $\frac{10}{(s+1)(0{,}5s+1)}$ bij $\omega=2$.</p>
<ol><li>boven: $20\log10=20$</li><li>eerste stuk: $20\log\sqrt5=7$</li><li>tweede stuk: $20\log\sqrt2=3$</li><li>samen: $20-7-3=10$ dB</li></ol>` },
    { title: 'Dode tijd', oefen: 'u12.g.delayph', ook: 'u12.l4.q2', html: r`
<p>$e^{-sL}$ verandert de versterking <b>niet</b>, alleen de fase:</p>
<p>$$\varphi=-\omega L\cdot\frac{180}{\pi}$$</p>
<p><b>Voorbeeld:</b> $L=1$, $\omega=2$: $-2$ rad $=-115$ graden. Hoe hoger de frequentie, hoe meer.</p>
<p>Staat er ook een $\frac{1}{s+1}$ bij, tel dan $-\arctan\omega$ erbij op.</p>` },
    { title: 'Welke past?', oefen: 'u12.g.bodepick2', ook: 'u12.l4.q3', html: r`
<ul><li>lijn gaat <b>omhoog</b> bij een knik en de fase wordt positief: er zit iets boven (nulpunt)</li><li>lijn gaat <b>omlaag</b> en fase negatief: iets onder (pool)</li></ul>
<p>Een min in de teller, zoals $1-s$, geeft extra faseachterstand: zo'n systeem heet <b>niet minimumfase</b>.</p>` }
  ];

  T['u12.l5'] = [
    { title: 'Tweede orde in Bode', oefen: 'u12.l5.q5', ook: 'u12.l5.q3', html: r`
<ul><li>vlak aan het begin</li><li>rond $\omega_n$ soms een bult</li><li>daarna −40 dB per decade</li><li>fase van 0 naar −180, en bij $\omega_n$ precies −90</li></ul>` },
    { title: 'Waar zit de bult?', oefen: 'u12.g.wr', ook: 'u12.l5.q1 u12.l5.q4', html: r`
<p>Alleen als $\zeta\lt0{,}707$:</p>
<p>$$\omega_r=\omega_n\sqrt{1-2\zeta^2}$$</p>
<p><b>Voorbeeld:</b> $\frac{100}{s^2+4s+100}$</p>
<ol><li>$\omega_n=10$, $\zeta=\frac{4}{20}=0{,}2$</li><li>$\omega_r=10\sqrt{0{,}92}=9{,}59$</li></ol>` },
    { title: 'Hoe hoog?', oefen: 'u12.g.peak', ook: 'u12.l5.q2', html: r`
<p>$$\abs{G}_{max}=\frac{K}{2\zeta\sqrt{1-\zeta^2}}$$</p>
<p><b>Voorbeeld:</b> $K=1$, $\zeta=0{,}2$: $\frac{1}{0{,}4\cdot0{,}98}=2{,}55$.</p>
<p>Meer demping: de bult wordt lager en schuift naar links.</p>` },
    { title: 'Precies op ωn', oefen: 'u12.g.atwn', html: r`
<p>Daar valt het stuk met $s^2$ weg tegen het losse getal.</p>
<p><b>Voorbeeld:</b> $\frac{18}{s^2+3s+9}$ bij $\omega=3$: onder blijft $3\cdot3=9$ over. $\abs{G}=\frac{18}{9}=2$.</p>` },
    { title: 'Demping meten', oefen: 'u12.g.zfrompeak', html: r`
<p>Op $\omega_n$ geldt $\abs{G}=\frac{K}{2\zeta}$. Dus:</p>
<p>$$\zeta=\frac{K}{2\cdot\abs{G(\omega_n)}}$$</p>
<p><b>Voorbeeld:</b> laag: 3 keer. Op $\omega_n$: 5 keer. $\zeta=\frac{3}{10}=0{,}3$.</p>` },
    { title: 'Het juiste plaatje', oefen: 'u12.g.zetapick', html: r`
<p>Kleine $\zeta$: hoge scherpe punt. Rond 0,7 of groter: geen bult. $\zeta=2$: zakt al ver vóór $\omega_n$ weg.</p>` },
    { title: 'Een wielophanging', oefen: 'u12.g.susp', html: r`
<p>Gewoon massa en veer:</p>
<p>$$\omega_n=\sqrt{\frac km}$$</p>
<p><b>Voorbeeld:</b> $m=250$ kg, $k=25000$: $\sqrt{100}=10$ rad/s.</p>` }
  ];

  T['u12.l6'] = [
    { title: 'Bode meten', oefen: 'u12.l6.q1', ook: 'u12.l6.q5', html: r`
<p>Met een functiegenerator (maakt golven) en een oscilloscoop (laat ze zien):</p>
<ol><li>zet een sinus op de ingang</li><li>wacht even</li><li>meet hoe hoog de uitgang is en hoeveel later</li><li>reken om naar dB en graden</li><li>herhaal voor andere frequenties</li></ol>` },
    { title: 'Uit een meting', oefen: 'u12.g.measure', html: r`
<p><b>Fase</b> uit het tijdverschil:</p>
<ol><li>periode: $T=\frac{1}{f}$</li><li>$\varphi=-360\cdot\frac{\Delta t}{T}$</li></ol>
<p><b>Voorbeeld:</b> 50 Hz, 2 ms later. $T=20$ ms. $-360\cdot\frac{2}{20}=-36$ graden.</p>
<p><b>Versterking</b> in dB uit de twee hoogtes:</p>
<p>$$\text{dB}=20\log\frac{\text{uit}}{\text{in}}$$</p>
<p><b>Voorbeeld:</b> 2 V erin, 6 V eruit: $20\log3=9{,}5$ dB.</p>` },
    { title: 'Nyquist', oefen: 'u12.g.start', ook: 'u12.l6.q2', html: r`
<p>Een <b>Nyquistdiagram</b> tekent $G(j\omega)$ als punt: reëel deel naar rechts, imaginair deel omhoog. Als $\omega$ toeneemt, beschrijft het punt een kromme.</p>
<p>Hij <b>begint</b> bij $\omega=0$, dus vul $s=0$ in.</p>
<p><b>Voorbeeld:</b> $\frac{24}{(s+2)(s+4)}$ begint op $\frac{24}{8}=3$.</p>` },
    { title: 'Een punt uitrekenen', oefen: 'u12.g.reim', html: r`
<p><b>Voorbeeld:</b> $\frac{10}{s+1}$ bij $\omega=2$.</p>
<ol><li>$\frac{10}{1+j2}$</li><li>boven en onder keer $1-j2$: $\frac{10(1-j2)}{5}$</li><li>$=2-j4$</li></ol>
<p>Reëel deel 2, imaginair deel −4.</p>
<p>Staat er $0{,}5s+1$, dan heb je $1+j\,0{,}5\omega$. Verder gaat het hetzelfde.</p>` },
    { title: 'Orde herkennen', oefen: 'u12.g.nyqpick', ook: 'u12.l6.q3 u12.l6.q4', html: r`
<ul><li><b>eerste orde</b>: een halve cirkel onder de as (fase tot −90)</li><li><b>tweede orde</b>: gaat door twee vakken (tot −180)</li><li>met een integrator: komt van heel ver omlaag</li></ul>
<p>Het beginpunt vertelt je $K$. Een eerste-orde systeem komt nooit bij het punt −1.</p>` }
  ];
})();
