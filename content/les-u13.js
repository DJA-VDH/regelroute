/* Lessen vanaf nul: marges en regelaars instellen. */
(function () {
  'use strict';
  var r = String.raw;
  var T = DS.teach = DS.teach || {};

  T['u13.l1'] = [
    { title: 'Wanneer loopt het uit de hand?', oefen: 'u13.l1.q2', ook: 'u13.l1.q3 u13.l1.q1', html: r`
<p>Een signaal gaat rond door de lus. Komt het na een rondje <b>omgekeerd</b> (fase −180) en <b>minstens even groot</b> terug, dan versterkt het zichzelf: instabiel.</p>
<p>Kijk dus naar het hele rondje, $G_k$ (regelaar × proces × sensor):</p>
<ol><li>zoek $\omega_\pi$: de frequentie waar de fase −180 is</li><li>stabiel als daar $\abs{G_k}\lt1$</li></ol>` },
    { title: 'Met een Bodeplot', oefen: 'u13.l1.q5', ook: 'u13.l1.q4', html: r`
<ol><li>bepaal het rondje $G_k$</li><li>teken de Bodeplot</li><li>zoek waar de fase −180 is</li><li>ligt de versterking daar onder 0 dB? Dan stabiel</li></ol>
<p>Eerste en tweede orde zonder dode tijd halen −180 nooit, dus die worden niet instabiel.</p>` },
    { title: 'Drie gelijke polen: zoek ωπ', oefen: 'u13.g.wpi3', html: r`
<p>Bij $\frac{K}{(s+a)^3}$ moet elk van de drie stukken −60 graden doen. Dat is bij:</p>
<p>$$\omega_\pi=a\sqrt3$$</p>
<p><b>Voorbeeld:</b> $(s+5)^3$: $\omega_\pi=5\cdot1{,}732=8{,}66$.</p>` },
    { title: 'Hoe groot is het rondje daar?', oefen: 'u13.g.mag3', html: r`
<p>$$\abs{G_k(\omega_\pi)}=\frac{K}{8a^3}$$</p>
<p><b>Voorbeeld:</b> $\frac{100}{(s+5)^3}$: $\frac{100}{8\cdot125}=0{,}1$.</p>` },
    { title: 'Stabiel: ja of nee', oefen: 'u13.g.stable3', html: r`
<p>Reken $\frac{K}{8a^3}$ uit.</p>
<ul><li>kleiner dan 1: stabiel</li><li>groter dan 1: instabiel</li></ul>
<p><b>Voorbeeld:</b> $\frac{100}{(s+2)^3}$: $\frac{100}{64}=1{,}56$, dus instabiel.</p>` },
    { title: 'De grootste versterking', oefen: 'u13.g.kcrit', html: r`
<p>Op de grens is het precies 1.</p>
<table><tr><th>vorm</th><th>$\omega_\pi$</th><th>grens voor $K$</th></tr><tr><td>$\frac{K}{(s+a)^3}$</td><td>$a\sqrt3$</td><td>$8a^3$</td></tr><tr><td>$\frac{K}{s(s+a)(s+b)}$</td><td>$\sqrt{ab}$</td><td>$ab(a+b)$</td></tr></table>
<p><b>Voorbeeld:</b> $\frac{K}{s(s+2)(s+3)}$: $K=6\cdot5=30$.</p>` },
    { title: 'Integrator met dode tijd', oefen: 'u13.g.delayint', html: r`
<p>Bij $\frac{K e^{-sL}}{s}$ geeft de integrator al −90. De dode tijd doet de rest:</p>
<p>$$\omega_\pi=\frac{\pi}{2L}\qquad\abs{G_k}=\frac{K}{\omega_\pi}$$</p>
<p><b>Voorbeeld:</b> $L=1$, $K=2$: $\omega_\pi=1{,}57$ en $\abs{G_k}=1{,}27$. Groter dan 1, dus instabiel.</p>` }
  ];

  T['u13.l2'] = [
    { title: 'Hoeveel ruimte heb je nog?', oefen: 'u13.l2.q1', ook: 'u13.l2.q2 u13.l2.q3', html: r`
<p><b>Marges</b> zeggen hoe ver je van instabiel af zit.</p>
<ul><li><b>amplitudemarge</b> $A_m$: hoeveel keer de versterking nog groter mag. Meet bij $\omega_\pi$ (fase −180)</li><li><b>fasemarge</b> $\varphi_m$: hoeveel graden er nog bij mogen. Meet bij $\omega_c$ (versterking 1, dus 0 dB)</li></ul>
<p>Kleine marge = veel slingeren. Negatieve marge = instabiel.</p>` },
    { title: 'Amplitudemarge', oefen: 'u13.g.am', html: r`
<p>$$A_m=\frac{1}{\abs{G_k(\omega_\pi)}}$$</p>
<p><b>Voorbeeld:</b> 0,2 geeft $A_m=5$.</p>
<p>Krijg je dB: $-12$ dB betekent $A_m=10^{12/20}=4$.</p>` },
    { title: 'Fasemarge', oefen: 'u13.g.pm', html: r`
<p>$$\varphi_m=180+\text{fase bij }\omega_c$$</p>
<p><b>Voorbeeld:</b> fase −130 geeft marge 50.</p>
<p>Krijg je een formule als $\frac{K}{s(1+2s)}$ met $\omega_c=2$: fase $=-90-\arctan(2\cdot2)=-166$, marge 14.</p>` },
    { title: 'Aflezen uit de Bodeplot', oefen: 'u13.g.readbode', html: r`
<p><b>Fasemarge:</b></p>
<ol><li>zoek waar de bovenste lijn door 0 dB gaat</li><li>ga recht omlaag naar de fase</li><li>tel 180 erbij</li></ol>
<p><b>Amplitudemarge:</b></p>
<ol><li>zoek waar de fase −180 is</li><li>ga recht omhoog en lees de dB af</li><li>is dat −20 dB, dan is $A_m=10$</li></ol>` },
    { title: 'Aflezen uit Nyquist', oefen: 'u13.g.nyqm', ook: 'u13.l2.q5', html: r`
<ul><li>snijdt de kromme de linkeras op $-0{,}25$, dan $A_m=\frac{1}{0{,}25}=4$</li><li>snijdt hij de cirkel met straal 1 bij hoek $-120$, dan $\varphi_m=180-120=60$</li></ul>
<p>Gaat de kromme <b>links</b> langs het punt −1, dan is het instabiel.</p>` },
    { title: 'Kp aanpassen', oefen: 'u13.g.gainfor', html: r`
<p>Het rondje groeit even hard als $K_p$.</p>
<p><b>Voorbeeld:</b> met $K_p=4$ is het rondje 0,2. Je wilt $A_m=2$.</p>
<ol><li>dan moet het rondje $\frac12=0{,}5$ zijn</li><li>dat is 2,5 keer zo groot</li><li>$K_p=4\cdot2{,}5=10$</li></ol>` },
    { title: 'Extra dode tijd', oefen: 'u13.g.dtm', html: r`
<p>$$L_m=\frac{\varphi_m\cdot\frac{\pi}{180}}{\omega_c}$$</p>
<p><b>Voorbeeld:</b> marge 45 graden bij $\omega_c=2$: $\frac{0{,}785}{2}=0{,}39$ s.</p>` },
    { title: 'Sneller maken', oefen: 'u13.l2.q6', ook: 'u13.l2.q4', html: r`
<p>Twee keer zo snel, maar verder hetzelfde: schuif de <b>hele Bodeplot een factor 2 naar rechts</b>.</p>
<p>Meer bandbreedte = sneller. Een hogere bult = minder marge.</p>` }
  ];

  T['u13.l3'] = [
    { title: 'Ziegler–Nichols: het proefje', oefen: 'u13.l3.q1', ook: 'u13.l3.q2', html: r`
<p>Een recept om een PID in te stellen zonder model:</p>
<ol><li>zet I en D uit ($T_I$ heel groot, $T_D=0$)</li><li>draai $K$ omhoog tot het gelijkmatig blijft slingeren</li><li>noteer die $K_0$ en de slingertijd $T_0$</li><li>gebruik de tabel</li><li>kijk of het goed gaat en stel bij</li></ol>` },
    { title: 'De tabel: K', oefen: 'u13.g.znk', ook: 'u13.l3.q5', html: r`
<table><tr><th></th><th>$K$</th><th>$T_I$</th><th>$T_D$</th></tr><tr><td>P</td><td>$0{,}5K_0$</td><td>–</td><td>–</td></tr><tr><td>PI</td><td>$0{,}45K_0$</td><td>$0{,}85T_0$</td><td>–</td></tr><tr><td>PID</td><td>$0{,}6K_0$</td><td>$0{,}5T_0$</td><td>$0{,}125T_0$</td></tr></table>
<p><b>Voorbeeld:</b> $K_0=10$, PI: $K=4{,}5$.</p>` },
    { title: 'De tabel: tijden', oefen: 'u13.g.znt', html: r`
<ul><li>PI: $T_I=0{,}85T_0$</li><li>PID: $T_I=0{,}5T_0$ en $T_D=0{,}125T_0$</li></ul>
<p><b>Voorbeeld:</b> $T_0=8$ s, PID: $T_I=4$ s en $T_D=1$ s.</p>` },
    { title: 'T0 aflezen', oefen: 'u13.g.znread', html: r`
<p>$T_0$ is de tijd <b>van top tot top</b>.</p>
<p>Vragen ze de frequentie: $f=\frac{1}{T_0}$.</p>
<p><b>Voorbeeld:</b> toppen op 2 s en 7 s: $T_0=5$ s, $f=0{,}2$ Hz.</p>` },
    { title: 'Alles samen', oefen: 'u13.g.znki', html: r`
<p>Voor de vorm met losse getallen: eerst de tabel, dan $K_i=\frac{K}{T_I}$ en $K_d=K\cdot T_D$.</p>
<p><b>Voorbeeld:</b> $K_0=10$, $T_0=8$.</p>
<ol><li>$K=6$, $T_I=4$, $T_D=1$</li><li>$K_i=1{,}5$ en $K_d=6$</li></ol>` },
    { title: 'Uit een plaatje', ook: 'u13.g.znfull', html: r`
<ol><li>$K_0$: de versterking waarbij het slingert (staat in de vraag)</li><li>$T_0$: van top tot top in het plaatje</li><li>vul de tabel in</li></ol>
<p><b>Voorbeeld:</b> $K_0=10$, toppen elke 4 s. PID: $K=6$, $T_I=2$, $T_D=0{,}5$.</p>` },
    { title: 'Nadelen', oefen: 'u13.l3.q4', ook: 'u13.l3.q3', html: r`
<ul><li>je moet het proces tot op het randje brengen</li><li>niet elk proces gaat slingeren (eerste orde zonder dode tijd nooit)</li><li>het geeft maar een ruwe instelling</li></ul>` }
  ];

  T['u13.l4'] = [
    { title: 'Zonder proefje', oefen: 'u13.l4.q2', ook: 'u13.l4.q1', html: r`
<p>Heb je het model of de Bodeplot, dan kun je $K_0$ en $T_0$ uitrekenen:</p>
<p>$$K_0=\frac{1}{\abs{G(\omega_\pi)}}\qquad T_0=\frac{2\pi}{\omega_\pi}$$</p>
<p>Daarna gewoon de tabel van Ziegler–Nichols.</p>` },
    { title: 'Uit de Bodeplot', oefen: 'u13.g.znbode', ook: 'u13.l4.q3', html: r`
<p><b>Voorbeeld:</b> bij $\omega_\pi=4$ is het −20 dB. PI gevraagd.</p>
<ol><li>$K_0=10^{20/20}=10$ (het min-teken valt weg)</li><li>$T_0=\frac{2\pi}{4}=1{,}57$ s</li><li>PI: $K=0{,}45\cdot10=4{,}5$</li></ol>` },
    { title: 'Drie gelijke polen', ook: 'u13.g.zn3', html: r`
<p><b>Voorbeeld:</b> $\frac{32}{(s+2)^3}$, PID.</p>
<ol><li>$\omega_\pi=2\sqrt3=3{,}46$</li><li>versterking daar: $\frac{32}{8\cdot8}=0{,}5$</li><li>$K_0=\frac{1}{0{,}5}=2$</li><li>$T_0=\frac{2\pi}{3{,}46}=1{,}81$ s</li><li>$K=0{,}6\cdot2=1{,}2$</li></ol>` },
    { title: 'Eerste orde met dode tijd', ook: 'u13.g.znfopdt u13.l4.q4', html: r`
<p>Bij $\frac{K_{pr}e^{-sL}}{Ts+1}$ krijg je $\omega_\pi$ vaak gegeven.</p>
<p><b>Voorbeeld:</b> $\frac{2e^{-s}}{5s+1}$, $\omega_\pi=1{,}69$, PI.</p>
<ol><li>versterking daar: $\frac{2}{\sqrt{1+8{,}45^2}}=0{,}235$</li><li>$K_0=\frac{1}{0{,}235}=4{,}25$</li><li>$T_0=\frac{2\pi}{1{,}69}=3{,}72$ s</li><li>$K=0{,}45\cdot4{,}25=1{,}91$ en $T_I=0{,}85\cdot3{,}72=3{,}16$</li></ol>
<p>Zoek je zelf $\omega_\pi$ met arctan, zet je rekenmachine op <b>radialen</b>.</p>` },
    { title: 'Integrator met dode tijd', oefen: 'u13.g.znintd', html: r`
<p>Hier is het heel simpel:</p>
<p>$$T_0=4L$$</p>
<p><b>Voorbeeld:</b> $L=3$ s: $T_0=12$ s.</p>` }
  ];

  T['u13.l5'] = [
    { title: 'De lambdamethode', oefen: 'u13.l5.q4', ook: 'u13.l5.q3 u13.l5.q5', html: r`
<p>Een rustiger recept voor een <b>PI</b>-regelaar. Je hoeft niets te laten slingeren:</p>
<ol><li>geef een stap en kijk wat er gebeurt</li><li>lees $L$ (wachttijd), $T$ (tijdconstante) en $Y_s$ (eindwaarde) af</li><li>kies $\lambda=p\cdot$ de grootste van $L$ en $T$</li><li>reken $K$ en $T_I$ uit</li></ol>` },
    { title: 'Lambda kiezen', oefen: 'u13.g.lambda', ook: 'u13.l5.q1', html: r`
<p>$$\lambda=p\cdot\max(L,T)$$</p>
<p><b>Voorbeeld:</b> $L=3$, $T=12$, $p=2$: $\lambda=24$.</p>
<p>Kleine $p$: snel. Grote $p$: rustig en stabiel.</p>` },
    { title: 'K en TI', oefen: 'u13.g.lambdak', ook: 'u13.l5.q2', html: r`
<p>$$K=\frac{U_s}{Y_s}\cdot\frac{T}{L+\lambda}\qquad T_I=T$$</p>
<p><b>Voorbeeld:</b> stap $U_s=4$ geeft $Y_s=8$, $L=2$, $T=10$, $p=1$.</p>
<ol><li>$\lambda=10$</li><li>$K=\frac48\cdot\frac{10}{12}=0{,}42$</li><li>$T_I=10$ s</li></ol>` },
    { title: 'Uit een grafiek', ook: 'u13.g.lambdaplot', html: r`
<ol><li>$L$: de tijd dat er nog niets gebeurt</li><li>zoek <b>63%</b> van de eindwaarde en lees het tijdstip af</li><li>$T$ = dat tijdstip <b>min</b> $L$</li><li>daarna: $\lambda$, $K$ en $T_I$</li></ol>
<p><b>Voorbeeld:</b> er gebeurt niets tot 2 s, 63% op 8 s: $L=2$, $T=6$.</p>` },
    { title: 'Extra voorzichtig', oefen: 'u13.g.lambda3', html: r`
<p>Dan vul je in plaats van $\lambda$ drie keer $\lambda$ in.</p>
<p><b>Voorbeeld:</b> $L=2$, $T=10$, versterking 4, $p=1$.</p>
<ol><li>$\lambda=10$, dus $3\lambda=30$</li><li>$K=\frac14\cdot\frac{10}{2+30}=0{,}078$</li></ol>` }
  ];

  T['u13.l6'] = [
    { title: 'Problemen in het echt', oefen: 'u13.l6.q5', html: r`
<table><tr><th>probleem</th><th>oplossing</th></tr><tr><td>harde klap als je de wens verandert</td><td>D alleen op de meting laten werken</td></tr><tr><td>onrustig door ruis</td><td>filter op de meting</td></tr><tr><td>te veel doorschot bij nieuwe wens</td><td>filter op de wens</td></tr><tr><td>integrator loopt op terwijl de klep al vol open is</td><td>integrator begrenzen (anti-windup)</td></tr></table>` },
    { title: 'De D-klap', oefen: 'u13.l6.q1', ook: 'u13.l6.q3', html: r`
<p>Springt de wens ineens, dan ziet D een oneindig snelle verandering en slaat uit.</p>
<p>Twee middelen: D alleen op de meting, of de wens <b>langzaam</b> laten oplopen.</p>
<p>Een filter op de wens verandert niets aan hoe storingen worden aangepakt.</p>` },
    { title: 'Wens langzaam laten oplopen', oefen: 'u13.g.rampsp', html: r`
<p>$$\text{tijd}=\frac{\text{hoe ver}}{\text{hoe snel}}$$</p>
<p><b>Voorbeeld:</b> van 20 naar 50 met 6 per seconde: $\frac{30}{6}=5$ s.</p>` },
    { title: 'D en ruis', oefen: 'u13.g.noise', ook: 'u13.l6.q2', html: r`
<p>D maakt snelle ruis <b>veel groter</b>:</p>
<p>$$\text{uit}=K\cdot T_D\cdot\text{hoogte}\cdot\omega\qquad\omega=2\pi f$$</p>
<p><b>Voorbeeld:</b> ruis 0,02 V op 100 Hz, $K=2$, $T_D=0{,}1$.</p>
<p>$2\cdot0{,}1\cdot0{,}02\cdot628=2{,}5$ V</p>` },
    { title: 'Een filter ertegen', oefen: 'u13.g.noisefilt', html: r`
<p>Een filter $\frac{1}{1+\tau s}$ laat over:</p>
<p>$$\frac{1}{\sqrt{1+(\omega\tau)^2}}$$</p>
<p><b>Voorbeeld:</b> $\tau=0{,}02$, $\omega=100$: $\frac{1}{\sqrt{5}}=0{,}45$.</p>` },
    { title: 'PID uitrekenen', oefen: 'u13.g.pidu', html: r`
<p>$$u=K\left(e+\frac{\text{oppervlakte}}{T_I}+T_D\cdot\text{helling}\right)$$</p>
<p><b>Voorbeeld:</b> $K=2$, $T_I=4$, $T_D=1$, fout $e=2t$, op $t=4$.</p>
<ol><li>fout 8, oppervlakte $\frac{8\cdot4}{2}=16$, helling 2</li><li>$u=2(8+4+2)=28$</li></ol>` },
    { title: 'Sneller maken met een compensator', oefen: 'u13.g.speed2', html: r`
<p>Je streept de trage polen weg en zet er snellere neer.</p>
<ul><li><b>boven</b>: de oude stukken</li><li><b>onder</b>: dezelfde, met de tijden gedeeld door de factor</li></ul>
<p><b>Voorbeeld:</b> $(1+6s)(1+3s)$, 3 keer sneller:</p>
<p>$$\frac{(1+6s)(1+3s)}{(1+2s)(1+s)}$$</p>` },
    { title: 'Goed om te weten', oefen: 'u13.l6.q6', ook: 'u13.l6.q4', html: r`
<ul><li>instellen op storingen geeft meestal <b>meer</b> doorschot bij een nieuwe wens</li><li>met dode tijd kun je niet eindeloos sneller worden: te veel versterking maakt het instabiel</li></ul>` }
  ];
})();
