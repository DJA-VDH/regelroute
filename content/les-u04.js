/* Lessen vanaf nul: tweede-orde differentiaalvergelijkingen. */
(function () {
  'use strict';
  var r = String.raw;
  var T = DS.teach = DS.teach || {};

  /* ============ u04.l1 karakteristieke vergelijking ============ */
  T['u04.l1'] = [
    { title: 'De grote truc', oefen: 'u04.g.chareq', ook: 'u04.l1.q1 u04.l1.q3', html: r`
<p>Nu staan er <b>twee</b> afgeleiden in, en rechts 0:</p>
<p>$$ay''+by'+cy=0$$</p>
<p>($y'$ is hetzelfde als $\dot{y}$.) Het lijkt lastig, maar je maakt er een gewone kwadratische vergelijking van:</p>
<table><tr><th>vervang</th><th>door</th></tr><tr><td>$y''$</td><td>$m^2$</td></tr><tr><td>$y'$</td><td>$m$</td></tr><tr><td>$y$</td><td>$1$</td></tr></table>
<p>$$am^2+bm+c=0$$</p>
<p>Dat is de <b>karakteristieke vergelijking</b>. (Het werkt omdat de oplossing een e-macht $e^{mx}$ is.)</p>
<p><b>Voorbeeld:</b> $y''-5y'+6y=0$ wordt $m^2-5m+6=0$.</p>` },
    { title: 'De wortels uitrekenen', oefen: 'u04.g.rootsreal', html: r`
<p>De <b>wortels</b> zijn de waarden van $m$ die kloppen. Gebruik de abc-formule:</p>
<p>$$m=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$$</p>
<p><b>Voorbeeld:</b> $m^2-5m+6=0$, dus $a=1$, $b=-5$, $c=6$.</p>
<ol><li>Onder de wortel: $25-24=1$</li><li>$m=\frac{5\pm1}{2}$</li><li>Dus $m=3$ en $m=2$</li></ol>
<p><b>Zonder middelste term</b> is het nog makkelijker: $3m^2-48=0$ geeft $m^2=16$, dus $m=4$ en $m=-4$.</p>` },
    { title: 'De discriminant', oefen: 'u04.g.discr', ook: 'u04.l1.q4', html: r`
<p>Het stuk onder de wortel heet de <b>discriminant</b>:</p>
<p>$$D=b^2-4ac$$</p>
<table><tr><th>D</th><th>wortels</th></tr><tr><td>positief</td><td>twee verschillende getallen</td></tr><tr><td>nul</td><td>twee keer hetzelfde getal</td></tr><tr><td>negatief</td><td>complexe getallen (met $j$)</td></tr></table>
<p><b>Voorbeeld:</b> $6y''-2y'+7y=0$: $D=(-2)^2-4\cdot6\cdot7=4-168=-164$.</p>` },
    { title: 'Als D negatief is', oefen: 'u04.g.rootscplx', html: r`
<p>De wortel van een negatief getal bestaat niet gewoon. Daarvoor schrijf je $j$, met $j^2=-1$. Dus $\sqrt{-36}=6j$.</p>
<p><b>Voorbeeld:</b> $y''+10y'+34y=0$</p>
<ol><li>$D=100-136=-36$</li><li>$m=\frac{-10\pm6j}{2}$</li><li>$m=-5\pm3j$</li></ol>
<p>Het gewone deel heet $\alpha$ (hier $-5$), het deel bij $j$ heet $\beta$ (hier $3$).</p>` },
    { title: 'Andersom: van oplossing naar DV', oefen: 'u04.g.fromroots', html: r`
<p>Staat de oplossing er al, dan lees je de wortels uit de e-machten en bouw je de vergelijking terug.</p>
<p><b>Voorbeeld:</b> $y=Ae^{-2x}+Be^{6x}$</p>
<ol><li>Wortels: $-2$ en $6$</li><li>Schrijf $(m+2)(m-6)=0$ (tekens omgedraaid)</li><li>Uitwerken: $m^2-4m-12=0$</li><li>DV: $y''-4y'-12y=0$</li></ol>` },
    { title: 'Oplossingen mag je optellen', oefen: 'u04.l1.q2', ook: 'u04.l1.q5', html: r`
<p>Heb je twee oplossingen gevonden, dan is elke combinatie ook een oplossing:</p>
<p>$$y=A\cdot y_1+B\cdot y_2$$</p>
<p>$A$ en $B$ mogen elk getal zijn, ook negatief. Daarom staan er in de oplossing van een 2e-orde DV altijd <b>twee</b> onbekende letters.</p>` }
  ];

  /* ============ u04.l2 demping ============ */
  T['u04.l2'] = [
    { title: 'Geval 1: twee verschillende wortels', oefen: 'u04.g.classify', ook: 'u04.l2.q4 u04.l2.q5', html: r`
<p>De wortels bepalen hoe de oplossing eruitziet. Er zijn drie gevallen.</p>
<p><b>D positief</b>, twee gewone wortels $m_1$ en $m_2$:</p>
<p>$$y=Ae^{m_1x}+Be^{m_2x}$$</p>
<p>Dit heet <b>overgedempt</b>: het gaat rustig naar nul zonder te trillen, zoals een deur met een stroeve dranger.</p>
<p>Alle drie op een rij:</p>
<table><tr><th>D</th><th>naam</th><th>gedrag</th></tr><tr><td>positief</td><td>overgedempt</td><td>langzaam, geen trilling</td></tr><tr><td>nul</td><td>kritisch gedempt</td><td>zo snel mogelijk, geen trilling</td></tr><tr><td>negatief</td><td>ondergedempt</td><td>trilt na</td></tr></table>` },
    { title: 'Geval 2: twee keer dezelfde wortel', html: r`
<p><b>D is nul</b>, je vindt één wortel $m$. Dan zet je bij het tweede stuk een extra $x$:</p>
<p>$$y=Ae^{mx}+Bxe^{mx}$$</p>
<p><b>Voorbeeld:</b> $y''+14y'+49y=0$ geeft $(m+7)^2=0$, dus $m=-7$:</p>
<p>$$y=Ae^{-7x}+Bxe^{-7x}$$</p>` },
    { title: 'Geval 3: complexe wortels', oefen: 'u04.g.gensol', ook: 'u04.l2.q1 u04.l2.q2 u04.l2.q3', html: r`
<p><b>D negatief</b>, wortels $\alpha\pm j\beta$. Dan gaat het trillen:</p>
<p>$$y=e^{\alpha x}\left(A\cos\beta x+B\sin\beta x\right)$$</p>
<ul><li>$\alpha$ komt in de e-macht: hoe snel het uitdooft</li><li>$\beta$ komt in de cosinus en sinus: hoe snel het trilt</li></ul>
<p><b>Voorbeeld:</b> wortels $-2\pm4j$ geven $y=e^{-2x}(A\cos4x+B\sin4x)$.</p>
<p>Is er geen $\alpha$, zoals bij $y''+9y=0$ (wortels $\pm3j$), dan blijft het eeuwig trillen: $y=A\cos3x+B\sin3x$.</p>` },
    { title: 'Herken de grafiek', oefen: 'u04.g.plotpick', html: r`
<ul><li><b>Geen golven</b>, glijdt naar nul: overgedempt of kritisch</li><li><b>Golven die kleiner worden</b>: complex met negatieve $\alpha$</li><li><b>Golven die even groot blijven</b>: complex zonder $\alpha$</li><li><b>Loopt weg</b>, wordt steeds groter: een positieve wortel of positieve $\alpha$</li></ul>` },
    { title: 'Stabiel of niet?', oefen: 'u04.g.stable', html: r`
<p><b>Stabiel</b> betekent: na een tijdje gaat het vanzelf naar nul.</p>
<p>Regel: dat gebeurt alleen als <b>alle wortels een negatief gewoon deel hebben</b>.</p>
<table><tr><th>wortels</th><th>stabiel?</th></tr><tr><td>$-2$ en $-5$</td><td>ja</td></tr><tr><td>$-1\pm3j$</td><td>ja</td></tr><tr><td>$-2$ en $4$</td><td>nee, de $4$ loopt weg</td></tr><tr><td>$\pm2j$</td><td>nee, blijft trillen</td></tr></table>` },
    { title: 'Kritische demping bij het blok', oefen: 'u04.g.critb', html: r`
<p>Bij $m\ddot{y}+b\dot{y}+ky=0$ ligt de grens (D = 0) bij:</p>
<p>$$b=2\sqrt{mk}$$</p>
<p>Meer demping is overgedempt, minder is ondergedempt.</p>
<p><b>Voorbeeld:</b> $m=1$, $k=40$: $b=2\sqrt{40}=12{,}6$.</p>` },
    { title: 'Kritische demping in een schakeling', oefen: 'u04.g.critr', ook: 'u04.l2.q6', html: r`
<p>Bij een spoel, weerstand en condensator achter elkaar:</p>
<p>$$R=2\sqrt{\frac{L}{C}}$$</p>
<p>Grotere $R$ is overgedempt, kleinere $R$ gaat trillen.</p>
<p><b>Voorbeeld:</b> $L=1$ mH, $C=4$ µF.</p>
<ol><li>$\frac{L}{C}=\frac{0{,}001}{0{,}000004}=250$</li><li>$R=2\sqrt{250}=31{,}6$ Ω</li></ol>` }
  ];

  /* ============ u04.l3 particuliere oplossing ============ */
  T['u04.l3'] = [
    { title: 'Als rechts geen nul staat', oefen: 'u04.l3.q3', html: r`
<p>Staat rechts iets anders dan 0, dan duwt er iets van buiten. De DV heet dan <b>inhomogeen</b>. Je lost hem op in drie stappen:</p>
<ol><li>Doe alsof rechts 0 staat en los op. Dat is $y_h$ (wat je net geleerd hebt).</li><li>Zoek één oplossing die bij de rechterkant past. Dat is $y_p$.</li><li>Tel ze op:</li></ol>
<p>$$y=y_h+y_p$$</p>` },
    { title: 'Gok de goede vorm', oefen: 'u04.g.trial', ook: 'u04.l3.q1 u04.l3.q4', html: r`
<p>Voor $y_p$ gok je iets dat lijkt op de rechterkant. De letters reken je daarna uit.</p>
<table><tr><th>rechts staat</th><th>gok</th></tr><tr><td>een getal</td><td>$C$</td></tr><tr><td>iets met $x$</td><td>$Cx+D$</td></tr><tr><td>iets met $x^2$</td><td>$Cx^2+Dx+E$</td></tr><tr><td>$e^{px}$</td><td>$Ce^{px}$</td></tr><tr><td>sinus of cosinus</td><td>$C\cos x+D\sin x$</td></tr></table>
<p>Bij sinus <b>altijd allebei</b>, ook als er rechts maar één staat.</p>` },
    { title: 'Rechts staat een getal', oefen: 'u04.g.piconst', html: r`
<p>Gok $y_p=C$. De afgeleiden van een getal zijn 0, dus er blijft bijna niets over.</p>
<p><b>Voorbeeld:</b> $y''+2y'+4y=-40$</p>
<p>$0+0+4C=-40$, dus $C=-10$.</p>` },
    { title: 'Rechts staat een e-macht', oefen: 'u04.g.piexp', html: r`
<p>Gok $y_p=Ce^{px}$.</p>
<p><b>Voorbeeld:</b> $y''+5y'+2y=25e^{x}$</p>
<ol><li>Gok $Ce^{x}$. Elke afgeleide is weer $Ce^{x}$.</li><li>Invullen: $C+5C+2C=25$</li><li>$8C=25$, dus $C=3{,}13$</li></ol>` },
    { title: 'Rechts staat iets met x', oefen: 'u04.g.pilinear', html: r`
<p>Gok $y_p=Cx+D$. Dan is $y'=C$ en $y''=0$.</p>
<p><b>Voorbeeld:</b> $y''+6y'+2y=12x$</p>
<ol><li>Invullen: $0+6C+2Cx+2D=12x$</li><li>Bij de $x$: $2C=12$, dus $C=6$</li><li>Losse getallen samen 0: $6\cdot6+2D=0$, dus $D=-18$</li></ol>` },
    { title: 'Rechts staat een sinus', oefen: 'u04.g.pisine', html: r`
<p>Gok $y_p=C\cos x+D\sin x$.</p>
<p><b>Voorbeeld:</b> $y''+5y'+8y=16\sin x$</p>
<ol><li>$y'=-C\sin x+D\cos x$</li><li>$y''=-C\cos x-D\sin x$</li><li>Invullen en de cosinussen verzamelen: $-C+5D+8C$, dus $7C+5D=0$</li><li>De sinussen: $-D-5C+8D$, dus $-5C+7D=16$</li><li>Twee vergelijkingen oplossen: $C=-1{,}08$ en $D=1{,}51$</li></ol>` },
    { title: 'Als je gok er al in zit', oefen: 'u04.g.piresonant', ook: 'u04.l3.q2 u04.l3.q5', html: r`
<p>Soms zit je gok al in $y_h$. Dan werkt hij niet. <b>Zet er een extra $x$ voor.</b></p>
<p><b>Voorbeeld:</b> $y''-4y'+3y=6e^{3x}$</p>
<ol><li>Eerst $y_h$: wortels 1 en 3, dus $y_h=Ae^{x}+Be^{3x}$</li><li>Je zou $Ce^{3x}$ gokken, maar die staat al in $y_h$</li><li>Dus: $y_p=Cxe^{3x}$</li></ol>` }
  ];

  /* ============ u04.l4 beginvoorwaarden ============ */
  T['u04.l4'] = [
    { title: 'De volgorde', oefen: 'u04.l4.q3', ook: 'u04.l4.q2', html: r`
<p>Nu vind je de letters $A$ en $B$. Altijd in deze volgorde:</p>
<ol><li>Zoek $y_h$</li><li>Zoek $y_p$</li><li>Tel op: $y=y_h+y_p$</li><li><b>Pas nu</b> de beginwaarden invullen</li></ol>
<p>Je hebt er twee: $y(0)$ (waar het begint) en $y'(0)$ (hoe snel het dan gaat). Twee gegevens, twee onbekenden.</p>` },
    { title: 'Twee verschillende wortels', oefen: 'u04.g.icreal', html: r`
<p><b>Voorbeeld:</b> $y=Ae^{-6x}+Be^{-2x}$ met $y(0)=-6$ en $y'(0)=20$</p>
<ol><li>$x=0$ invullen ($e^0=1$): $A+B=-6$</li><li>Afgeleide: $y'=-6Ae^{-6x}-2Be^{-2x}$</li><li>$x=0$ invullen: $-6A-2B=20$</li><li>Uit stap 1: $A=-6-B$. In stap 3: $36+6B-2B=20$</li><li>$B=-4$, dus $A=-2$</li></ol>` },
    { title: 'Met een los getal erbij', oefen: 'u04.g.icpi', ook: 'u04.l4.q1', html: r`
<p>Zit er een $y_p$ in, dan telt die mee als je $x=0$ invult.</p>
<p><b>Voorbeeld:</b> $y=2+Ae^{-2x}+Be^{-5x}$ met $y(0)=0$ en $y'(0)=0$</p>
<ol><li>$2+A+B=0$</li><li>$-2A-5B=0$</li><li>Uit stap 1: $A=-2-B$. Invullen: $4+2B-5B=0$</li><li>$B=1{,}33$ en $A=-3{,}33$</li></ol>` },
    { title: 'Dubbele wortel', oefen: 'u04.g.icrepeat', html: r`
<p>Bij $y=Ae^{mx}+Bxe^{mx}$ gaat het snel:</p>
<p>$$A=y(0)\qquad B=y'(0)-mA$$</p>
<p><b>Voorbeeld:</b> $m=-2$, $y(0)=3$, $y'(0)=1$.</p>
<p>$A=3$ en $B=1-(-2)\cdot3=7$.</p>` },
    { title: 'Complexe wortels', oefen: 'u04.g.iccplx', ook: 'u04.l4.q4', html: r`
<p>Bij $y=e^{\alpha x}(A\cos\beta x+B\sin\beta x)$:</p>
<p>$$A=y(0)\qquad B=\frac{y'(0)-\alpha A}{\beta}$$</p>
<p><b>Voorbeeld:</b> $\alpha=-4$, $\beta=2$, $y(0)=7$, $y'(0)=7$.</p>
<ol><li>$A=7$</li><li>$B=\frac{7-(-4)\cdot7}{2}=\frac{35}{2}=17{,}5$</li></ol>` },
    { title: 'Een waarde uitrekenen', oefen: 'u04.g.icvalue', html: r`
<p>Als alles bekend is, vul je gewoon de $x$ in.</p>
<p><b>Voorbeeld:</b> $y=2e^{-4x}+4e^{-3x}$, bereken $y(1)$.</p>
<p>$2e^{-4}+4e^{-3}=0{,}037+0{,}199=0{,}236$</p>` },
    { title: 'Alles achter elkaar', ook: 'u04.g.fullsteps', html: r`
<p>Zo ziet een hele tentamenopgave eruit: $y''+7y'+10y=20$ met $y(0)=3$ en $y'(0)=0$.</p>
<ol><li><b>Karakteristieke vergelijking:</b> $m^2+7m+10=0$, wortels $-2$ en $-5$</li><li><b>y_h:</b> $Ae^{-2x}+Be^{-5x}$</li><li><b>y_p:</b> rechts een getal, dus $10C=20$ en $C=2$</li><li><b>Optellen:</b> $y=2+Ae^{-2x}+Be^{-5x}$</li><li><b>Beginwaarden:</b> $2+A+B=3$ en $-2A-5B=0$</li><li><b>Oplossen:</b> $A=1{,}67$ en $B=-0{,}67$</li></ol>` }
  ];

  /* ============ u04.l5 ingangen en hogere orde ============ */
  T['u04.l5'] = [
    { title: 'Zelfde systeem, andere duw', oefen: 'u04.g.whichforce', ook: 'u04.l5.q3', html: r`
<p>Neem een blok aan een veer met demping. Hoe het beweegt hangt af van <b>hoe je ertegen duwt</b>. Zo herken je de grafiek:</p>
<table><tr><th>ingang</th><th>wat de grafiek doet</th></tr><tr><td><b>impuls</b> (een tik)</td><td>schiet meteen steil weg, schommelt en komt terug op <b>0</b></td></tr><tr><td><b>stap</b> (aanzetten)</td><td>begint rustig, schiet iets voorbij <b>1</b> en blijft daar</td></tr><tr><td><b>sinus</b></td><td>blijft heen en weer gaan</td></tr></table>
<p>Geef je de tik 2 seconden later, dan krijg je precies dezelfde grafiek, alleen 2 seconden later.</p>` },
    { title: 'Hoe groot wordt de trilling?', oefen: 'u04.l5.q5', html: r`
<p>Duw je met een sinus, dan gok je weer een cosinus en een sinus.</p>
<p><b>Voorbeeld:</b> $\ddot{x}+\dot{x}+x=\sin t$</p>
<ol><li>Gok: $x=C\cos t+D\sin t$</li><li>$\dot{x}=-C\sin t+D\cos t$ en $\ddot{x}=-C\cos t-D\sin t$</li><li>Alles optellen. De cosinussen: $-C+D+C=D$. Dat moet 0 zijn.</li><li>De sinussen: $-D-C+D=-C$. Dat moet 1 zijn.</li></ol>
<p>Dus $x=-\cos t$. De uitslag (amplitude) is <b>1</b>.</p>` },
    { title: 'Drie afgeleiden of meer', oefen: 'u04.g.cubicsol', ook: 'u04.l5.q2 u04.l5.q4', html: r`
<p>Bij $y'''$ werkt het precies hetzelfde, alleen krijg je $m^3$ en dus <b>drie</b> wortels. Elke wortel krijgt zijn eigen e-macht.</p>
<p><b>Voorbeeld:</b> wortels $-1$, $-4$ en $2$:</p>
<p>$$y=Ae^{-x}+Be^{-4x}+Ce^{2x}$$</p>
<p>Regel: orde $n$ geeft $n$ onbekende letters.</p>
<p>Wortels van zo'n derdegraads vergelijking uitrekenen is veel werk (er bestaat wel een formule), dus meestal krijg je ze gegeven of rekent de computer ze uit.</p>` },
    { title: 'Welke wortel duurt het langst?', oefen: 'u04.g.dominant', ook: 'u04.l5.q1', html: r`
<p>$e^{-12t}$ is bijna meteen verdwenen. $e^{-t}$ blijft veel langer zichtbaar.</p>
<p>Regel: <b>de wortel het dichtst bij nul dooft het langzaamst uit.</b> Die bepaalt wat je op den duur ziet.</p>
<p><b>Voorbeeld:</b> wortels $-12$, $-3$ en $-0{,}5$. De langzaamste is $-0{,}5$.</p>` },
    { title: 'Stabiel bij meer wortels', oefen: 'u04.g.cubicstable', html: r`
<p>Zelfde regel als eerder: stabiel als <b>alle</b> wortels een negatief gewoon deel hebben.</p>
<p>Eén positieve is genoeg om het te laten weglopen.</p>
<p><b>Voorbeeld:</b> $-3$, $-2$ en $1$ is niet stabiel door die $1$.</p>` }
  ];
})();
