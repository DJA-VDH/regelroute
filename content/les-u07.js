/* Lessen vanaf nul: fysische systemen (massa-veer-demper en elektrische kringen).
   oefen = de vraag na de bladzijde; ook = andere opgaven waarbij "Hoe pak ik dit aan?" deze bladzijde toont. */
(function () {
  'use strict';
  var r = String.raw, P = DS.P;
  var T = DS.teach = DS.teach || {};

  /* ============ u07.l1 massa-veer-demper ============ */
  T['u07.l1'] = [
    { title: 'Even ophalen', oefen: 'u07.l1.q3', ook: 'u07.l1.q1 u07.l1.q5', html: P.fig('msd', {}) + r`
<p>Een blok aan een veer met een demper. Je hebt de DV al gezien:</p>
<p>$$m\ddot{y}+b\dot{y}+ky=F$$</p>
<table><tr><th>onderdeel</th><th>kracht</th><th>reageert op</th></tr><tr><td>massa $m$ (kg)</td><td>$m\ddot{y}$</td><td>versnelling</td></tr><tr><td>demper $b$ (N·s/m)</td><td>$b\dot{y}$</td><td>snelheid</td></tr><tr><td>veer $k$ (N/m)</td><td>$ky$</td><td>verplaatsing</td></tr></table>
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
<p>$$\text{met condensator: }\tau=RC\qquad\text{met spoel: }\tau=\frac{L}{R}$$</p>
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
<p>$$\text{met spoel: }R=2\pi f_c L\qquad\text{met condensator: }R=\frac{1}{2\pi f_c C}$$</p>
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
})();
