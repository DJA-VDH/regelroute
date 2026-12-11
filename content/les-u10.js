/* Lessen vanaf nul: regelaars. */
(function () {
  'use strict';
  var r = String.raw;
  var T = DS.teach = DS.teach || {};

  T['u10.l1'] = [
    { title: 'Aan of uit', oefen: 'u10.l1.q1', ook: 'u10.l1.q2 u10.l1.q6', html: r`
<p>De simpelste regelaar kent twee standen: <b>aan</b> of <b>uit</b>. Zoals een thermostaat.</p>
<p>Zou hij precies bij 20 graden schakelen, dan klikt hij honderd keer per minuut. Daarom krijgt hij <b>hysterese</b>: een klein gebied waarin hij niets doet.</p>
<p>Gevolg: de temperatuur blijft altijd een beetje op en neer gaan. Een breder gebied = minder vaak schakelen, maar grotere schommeling.</p>` },
    { title: 'Bij welke temperatuur schakelt hij?', oefen: 'u10.g.hystpoint', html: r`
<p>De grenzen liggen de <b>halve breedte</b> boven en onder de instelwaarde.</p>
<p><b>Voorbeeld:</b> instelwaarde 20, breedte 4. Grenzen: 18 en 22.</p>
<table><tr><th></th><th>gaat aan bij</th><th>gaat uit bij</th></tr><tr><td>verwarmen</td><td>18 (te koud)</td><td>22</td></tr><tr><td>koelen</td><td>22 (te warm)</td><td>18</td></tr></table>` },
    { title: 'Staat hij nu aan?', oefen: 'u10.g.hyststate', html: r`
<p>Loop de temperaturen één voor één langs.</p>
<ul><li>buiten het gebied: de stand verandert</li><li>binnen het gebied: de stand blijft wat hij was</li></ul>
<p><b>Voorbeeld:</b> verwarming, aan onder 18, uit boven 22. Reeks: 17, 20, 23, 19.</p>
<ol><li>17: aan</li><li>20: blijft aan</li><li>23: uit</li><li>19: blijft uit</li></ol>` },
    { title: 'Hoeveel van de tijd aan?', oefen: 'u10.g.period', html: r`
<p><b>Voorbeeld:</b> aan stijgt het 2 graden per minuut, uit zakt het 0,5 per minuut. Breedte 4 graden.</p>
<ol><li>opwarmen: $\frac42=2$ min</li><li>afkoelen: $\frac{4}{0{,}5}=8$ min</li><li>een hele ronde (cyclus): $2+8=10$ min</li><li>deel van de tijd aan: $\frac{2}{10}=20\%$</li></ol>` },
    { title: 'Drie soorten gedrag', oefen: 'u10.g.ctrlplot', ook: 'u10.l1.q3 u10.l1.q5', html: r`
<ul><li><b>aan/uit</b>: een zaagtand rond de gewenste waarde</li><li><b>P</b> (zachtjes bijsturen): een vloeiende lijn die er net <b>onder</b> blijft steken</li><li><b>PI</b>: vloeiend en komt precies <b>op</b> de gewenste waarde</li></ul>
<p>Meer dan twee standen (een ventilator met vier standen, versnellingen) heet een meerstandenregeling.</p>` },
    { title: 'Met een computer', oefen: 'u10.l1.q4', html: r`
<ol><li>af en toe meten (bemonsteren)</li><li>de meting omzetten in een getal (ADC)</li><li>uitrekenen wat er moet gebeuren</li><li>het weer naar buiten sturen (DAC of PWM)</li></ol>` }
  ];

  T['u10.l2'] = [
    { title: 'P: hoe verder, hoe harder', oefen: 'u10.g.pu', ook: 'u10.l2.q1 u10.l2.q5', html: r`
<p>Een <b>P-regelaar</b> stuurt evenredig met de fout. Grote fout, hard sturen.</p>
<p>$$u=u_0+K_p\cdot e$$</p>
<ul><li>$u_0$: wat hij doet als de fout nul is</li><li>$K_p$: hoe heftig hij reageert</li></ul>
<p><b>Voorbeeld:</b> $u=50+5e$ en $e=-3$: $u=50-15=35$.</p>` },
    { title: 'Kp uit twee metingen', oefen: 'u10.g.pfit', html: r`
<p>$$K_p=\frac{\text{verschil in }u}{\text{verschil in }e}$$</p>
<p><b>Voorbeeld:</b> $u=30$ bij $e=2$ en $u=60$ bij $e=7$: $K_p=\frac{30}{5}=6$.</p>` },
    { title: 'Het proportionele gebied', oefen: 'u10.g.band', ook: 'u10.l2.q4', html: r`
<p>De verwarming kan niet meer dan vol en niet minder dan uit. Het gebied waarin hij netjes meebeweegt, heet het <b>proportionaliteitsgebied</b>.</p>
<p>$$K_p=\frac{\text{hele bereik van de actuator}}{\text{breedte van het gebied}}$$</p>
<p><b>Voorbeeld:</b> 0 tot 6 kW, gebied van 3 graden: $K_p=2$ kW per graad.</p>` },
    { title: 'P haalt het nooit helemaal', oefen: 'u10.g.pess', ook: 'u10.l2.q2', html: r`
<p>Om te kunnen sturen heeft P een fout nodig. Er blijft dus altijd een stukje over:</p>
<p>$$e_{blijvend}=\frac{r}{1+K\cdot K_p}$$</p>
<p>$K$ is de versterking van het proces (staat in het plaatje bij het procesblok), $r$ de stap.</p>
<p><b>Voorbeeld:</b> $K=2$, $K_p=2$, stap naar 100.</p>
<ol><li>fout: $\frac{100}{1+4}=20$</li><li>hij komt uit op $100-20=80$</li></ol>` },
    { title: 'Hoe groot moet Kp zijn?', oefen: 'u10.g.kpmin', html: r`
<p><b>Voorbeeld:</b> $K=2$, de fout mag hoogstens 10% zijn.</p>
<ol><li>$\frac{1}{1+2K_p}\le0{,}1$</li><li>dus $1+2K_p\ge10$</li><li>$K_p\ge4{,}5$</li></ol>` },
    { title: 'Hoger of lager Kp', oefen: 'u10.g.kpplot', ook: 'u10.l2.q3', html: r`
<p>Grotere $K_p$:</p>
<ul><li>sneller</li><li>kleinere blijvende fout (eindigt dichter bij de gewenste waarde)</li><li>maar: meer doorschot en slingeren</li></ul>` },
    { title: 'Een storing met P', oefen: 'u10.g.dryer', html: r`
<p><b>Voorbeeld:</b> $P=4+0{,}5\cdot(60-T)$ kW. Door de kou is nu 6 kW nodig. Waar komt $T$ uit?</p>
<ol><li>invullen: $6=4+0{,}5(60-T)$</li><li>$0{,}5(60-T)=2$, dus $60-T=4$</li><li>$T=56$ graden</li></ol>` }
  ];

  T['u10.l3'] = [
    { title: 'I: blijven duwen', oefen: 'u10.l3.q2', ook: 'u10.l3.q1', html: r`
<p>De <b>I-actie</b> telt de fout steeds op. Zolang er een fout is, duwt hij harder. Daardoor verdwijnt de blijvende fout.</p>
<p>Is de fout nul, dan stopt het optellen, maar wat hij al had blijft staan. De uitgang is dus niet nul.</p>` },
    { title: 'I is een oppervlakte', oefen: 'u10.g.iarea', html: r`
<p>$$u=\frac{K}{T_i}\cdot\text{oppervlakte onder de fout}$$</p>
<p>Oppervlakte = fout × tijd. Onder nul telt negatief.</p>
<p><b>Voorbeeld:</b> $\frac{K}{T_i}=\frac24$. Eerst fout 6 gedurende 2 s, dan −2 gedurende 3 s.</p>
<ol><li>oppervlakte: $12-6=6$</li><li>$u=0{,}5\cdot6=3$</li></ol>` },
    { title: 'PI: samen', oefen: 'u10.g.piu', ook: 'u10.l3.q5', html: r`
<p>Bij een constante fout $e$:</p>
<p>$$u(t)=K\cdot e\left(1+\frac{t}{T_i}\right)$$</p>
<p>Eerst een sprong (P), daarna rechtlijnig omhoog (I). Na $T_i$ seconden is hij precies verdubbeld.</p>
<p><b>Voorbeeld:</b> $K=2$, $T_i=10$, $e=3$, op $t=5$: $6\cdot1{,}5=9$.</p>` },
    { title: 'Ti aflezen', oefen: 'u10.g.findti', html: r`
<p><b>Voorbeeld:</b> fout 2. De uitgang springt naar 10 en is na 4 s op 30.</p>
<ol><li>de sprong is $K\cdot e$: $K=\frac{10}{2}=5$</li><li>helling: $\frac{30-10}{4}=5$ per seconde</li><li>helling $=\frac{Ke}{T_i}$, dus $T_i=\frac{10}{5}=2$ s</li></ol>` },
    { title: 'Als formule met s', oefen: 'u10.g.pitfform', ook: 'u10.l3.q3 u10.l3.q4', html: r`
<p>$$\frac UE=K\left(1+\frac{1}{T_i s}\right)=\frac{KT_i s+K}{T_i s}$$</p>
<p><b>Voorbeeld:</b> $K=2$, $T_i=5$: $\frac{10s+2}{5s}$.</p>
<p>Let op: een <b>kleinere</b> $T_i$ is een <b>sterkere</b> I-actie. Te veel geeft doorschot en slingeren.</p>` },
    { title: 'Herkennen in een plaatje', oefen: 'u10.g.actionplot', html: r`
<p>De fout springt ineens omhoog. Wat doet de uitgang?</p>
<table><tr><th>regelaar</th><th>je ziet</th></tr><tr><td>P</td><td>sprong, daarna vlak</td></tr><tr><td>I</td><td>geen sprong, loopt schuin op vanaf nul</td></tr><tr><td>PI</td><td>sprong en daarna schuin op</td></tr><tr><td>PD</td><td>een scherpe piek, daarna vlak</td></tr></table>` }
  ];

  T['u10.l4'] = [
    { title: 'D: vooruitkijken', oefen: 'u10.l4.q2', ook: 'u10.l4.q1 u10.l4.q5', html: r`
<p>De <b>D-actie</b> kijkt hoe <b>snel</b> de fout verandert. Nader je snel je doel, dan remt hij alvast. Zo schiet je minder door.</p>
<table><tr><th>actie</th><th>kijkt naar</th></tr><tr><td>P</td><td>de fout nu</td></tr><tr><td>I</td><td>alle fouten van vroeger bij elkaar</td></tr><tr><td>D</td><td>hoe snel de fout verandert</td></tr></table>
<p>Verandert de fout niet, dan doet D niets. Alleen D is dus niet genoeg.</p>` },
    { title: 'Het D-deel uitrekenen', oefen: 'u10.g.dpart', ook: 'u10.l4.q4', html: r`
<p>$$u_D=K\cdot T_d\cdot\frac{\text{verandering van }e}{\text{tijd}}$$</p>
<p><b>Voorbeeld:</b> fout van 8 naar 2 in 3 s, $K=4$, $T_d=1$: $4\cdot1\cdot\frac{-6}{3}=-8$.</p>
<p>D reageert sterk op snelle ruis in de meting. Dat is zijn nadeel.</p>` },
    { title: 'PD samen', oefen: 'u10.g.pdramp', ook: 'u10.l4.q3', html: r`
<p>$$u=K\left(e+T_d\cdot\dot e\right)\qquad\frac UE=K(1+T_d s)$$</p>
<p><b>Voorbeeld:</b> $K=3$, $T_d=2$, fout $e=4t$, op $t=5$.</p>
<ol><li>fout nu: 20</li><li>snelheid van de fout: 4</li><li>$u=3(20+2\cdot4)=84$</li></ol>` },
    { title: 'Met losse getallen', oefen: 'u10.g.pdform', html: r`
<p><b>Voorbeeld:</b> $u=100+2e+3\dot e$, met $e=5$ en de fout daalt 4 per seconde.</p>
<p>$u=100+2\cdot5+3\cdot(-4)=98$</p>` },
    { title: 'D is eerder', oefen: 'u10.g.lead', html: r`
<p>Bij een gelijkmatig oplopende fout bereikt PD dezelfde waarde precies $T_d$ seconden <b>eerder</b> dan P.</p>
<p><b>Voorbeeld:</b> P is er op $t=9$ en $T_d=3$: PD op $t=6$.</p>` },
    { title: 'Welke lijn is wat?', oefen: 'u10.g.pidplot', html: r`
<ul><li><b>P-deel</b>: zelfde vorm als de fout</li><li><b>I-deel</b>: de opgetelde oppervlakte. Gaat omhoog zolang de fout positief is, en blijft staan als de fout nul wordt</li><li><b>D-deel</b>: de helling. Alleen iets als de fout verandert</li></ul>` }
  ];

  T['u10.l5'] = [
    { title: 'PID: alle drie', oefen: 'u10.l5.q4', ook: 'u10.l5.q1 u10.l5.q3', html: r`
<p>Twee manieren om hetzelfde op te schrijven:</p>
<p>$$K_p+\frac{K_i}{s}+K_d s$$</p>
<p>of</p>
<p>$$K_p\left(1+\frac{1}{T_i s}+T_d s\right)$$</p>
<p>Er zit één integrator in (die $\frac1s$). Zet je $K_i$ en $K_d$ op nul, dan houd je P over.</p>` },
    { title: 'Van de ene vorm naar de andere', oefen: 'u10.g.tokikd', ook: 'u10.l5.q2 u10.l5.q5', html: r`
<p>$$K_i=\frac{K_p}{T_i}\qquad K_d=K_p\cdot T_d$$</p>
<p><b>Voorbeeld:</b> $K_p=10$, $T_i=2$, $T_d=0{,}5$: $K_i=5$ en $K_d=5$.</p>
<p>De I-actie uitzetten doe je met een <b>heel grote</b> $T_i$, niet met $T_i=0$ (dan deel je door nul).</p>` },
    { title: 'En terug', oefen: 'u10.g.totitd', html: r`
<p>$$T_i=\frac{K_p}{K_i}\qquad T_d=\frac{K_d}{K_p}$$</p>
<p><b>Voorbeeld:</b> $12+\frac{3}{s}+6s$: $T_i=4$ en $T_d=0{,}5$.</p>` },
    { title: 'Als één breuk', oefen: 'u10.g.pidtf', html: r`
<p>$$\frac UE=\frac{K_d s^2+K_p s+K_i}{s}$$</p>
<p><b>Voorbeeld:</b> $K_p=4$, $K_i=7$, $K_d=2$: $\frac{2s^2+4s+7}{s}$.</p>` },
    { title: 'De nulpunten', oefen: 'u10.g.pidzero', html: r`
<p>Zet de teller op nul.</p>
<p><b>Voorbeeld:</b> $14+\frac{20}{s}+2s$</p>
<ol><li>teller: $2s^2+14s+20$</li><li>delen door 2: $s^2+7s+10=(s+2)(s+5)$</li><li>nulpunten −2 en −5</li></ol>
<p>Het <b>verst</b> van nul is −5, het <b>dichtst</b> bij nul is −2. Lees goed welke ze vragen.</p>` },
    { title: 'De uitgang op een tijdstip', oefen: 'u10.g.pidramp', html: r`
<p>Bereken de drie delen apart, en tel op. Bij $e=a\cdot t$:</p>
<ul><li>P: $K_p\cdot a t$</li><li>I: $\frac{K_p}{T_i}\cdot\frac{a t^2}{2}$</li><li>D: $K_p T_d\cdot a$</li></ul>
<p><b>Voorbeeld:</b> $K_p=2$, $T_i=4$, $T_d=1$, $e=2t$, $t=4$: P = 16, I = 8, D = 4. Samen 28.</p>` }
  ];

  T['u10.l6'] = [
    { title: 'Vooruit regelen', oefen: 'u10.l6.q1', ook: 'u10.l6.q2', html: r`
<p>Gewone terugkoppeling wacht tot er iets misgaat. <b>Voorwaartse koppeling</b> meet de storing zelf en reageert meteen: je ziet dat het buiten kouder wordt en zet de verwarming al hoger.</p>
<p>Dat werkt alleen voor storingen die je <b>meet</b>.</p>` },
    { title: 'Hoeveel extra?', oefen: 'u10.g.ff', html: r`
<p><b>Voorbeeld:</b> een huis verliest 0,3 kW per graad verschil. Buiten zakt het van 10 naar 2 graden.</p>
<p>Extra nodig: $0{,}3\cdot8=2{,}4$ kW.</p>` },
    { title: 'De storing precies opheffen', oefen: 'u10.g.ffgain', html: r`
<p><b>Voorbeeld:</b> $y=4u+3v$. Je kiest $u=K_f v$ zodat $v$ niets meer doet.</p>
<ol><li>invullen: $y=4K_f v+3v$</li><li>dat moet nul zijn: $4K_f+3=0$</li><li>$K_f=-\frac34=-0{,}75$</li></ol>` },
    { title: 'Een tank met P-regeling', oefen: 'u10.l6.q5', html: r`
<p>Er komt ineens extra water bij:</p>
<ol><li>er komt meer in dan eruit gaat</li><li>het niveau stijgt</li><li>de regelaar knijpt zijn klep dicht</li><li>nieuw evenwicht, maar iets te hoog</li></ol>` },
    { title: 'Het nieuwe evenwicht uitrekenen', oefen: 'u10.g.levelp', html: r`
<p><b>Voorbeeld:</b> $u=10+0{,}5(40-h)$. Er komt een storing van 2 liter per minuut bij.</p>
<ol><li>de klep moet 2 minder geven: $u=10-2=8$</li><li>invullen: $8=10+0{,}5(40-h)$</li><li>$0{,}5(40-h)=-2$, dus $40-h=-4$</li><li>nieuw niveau: $h=44$ cm</li></ol>` },
    { title: 'Hoeveel stijgt het niveau?', oefen: 'u10.g.levelkp', html: r`
<p>$$\Delta h=\frac{v}{K_p}$$</p>
<p><b>Voorbeeld:</b> storing 8 liter per minuut, het niveau mag 5 cm verschuiven: $K_p\ge\frac85=1{,}6$.</p>` },
    { title: 'Met PI komt het terug', oefen: 'u10.g.levelpi', ook: 'u10.l6.q3 u10.l6.q4', html: r`
<p>De I-actie blijft bijsturen tot het niveau <b>precies</b> goed is.</p>
<p>Dan moet de klep de storing helemaal opvangen. Het I-deel eindigt op <b>min de storing</b>.</p>
<p><b>Voorbeeld:</b> de klep stond op 30, storing +3.</p>
<ul><li>niveaufout aan het eind: 0</li><li>I-deel: −3</li><li>klep: $30-3=27$</li></ul>` },
    { title: 'Hoe snel gaat dat?', oefen: 'u10.g.leveltau', html: r`
<p><b>Voorbeeld:</b> $8\dot h=u+v-w$ met $u=w-0{,}2h$.</p>
<ol><li>invullen: $8\dot h+0{,}2h=v$</li><li>delen door 0,2: $40\dot h+h=5v$</li><li>tijdconstante: 40 minuten</li></ol>
<p>Kortweg: $\tau=\frac{\text{getal voor }\dot h}{K_p}$.</p>` }
  ];
})();
