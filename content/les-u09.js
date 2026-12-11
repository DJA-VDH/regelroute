/* Lessen vanaf nul: blokschema's. */
(function () {
  'use strict';
  var r = String.raw;
  var T = DS.teach = DS.teach || {};

  T['u09.l1'] = [
    { title: 'Drie tekens', oefen: 'u09.l1.q3', ook: 'u09.l1.q4', html: r`
<p>Een <b>blokschema</b> is een tekening van wat er met een signaal gebeurt.</p>
<ul><li><b>pijl</b>: een signaal, en welke kant het op gaat</li><li><b>blok</b>: doet er iets mee: uitgang = $G$ × ingang</li><li><b>sommatiepunt</b> (rondje): signalen optellen of aftrekken</li><li><b>aftakpunt</b> (stip): hetzelfde signaal gaat twee kanten op, allebei <b>volledig</b></li></ul>` },
    { title: 'De letters', oefen: 'u09.g.signal', ook: 'u09.l1.q1 u09.l1.q2', html: r`
<p>In een regelkring heten de signalen altijd hetzelfde:</p>
<table><tr><th>letter</th><th>wat</th><th>waar</th></tr><tr><td>$R$</td><td>wat je wilt</td><td>helemaal links</td></tr><tr><td>$E$</td><td>fout</td><td>na het rondje</td></tr><tr><td>$U$</td><td>stuursignaal</td><td>na de regelaar</td></tr><tr><td>$Y$</td><td>uitgang</td><td>helemaal rechts</td></tr><tr><td>$Z$</td><td>meetsignaal</td><td>onderlangs terug, na de sensor</td></tr></table>` },
    { title: 'Een rondje uitrekenen', oefen: 'u09.g.sum', ook: 'u09.l1.q5', html: r`
<p>Bij elke ingang van een sommatiepunt staat een plus of een min. Gewoon optellen en aftrekken.</p>
<p><b>Voorbeeld:</b> $+10$, $-4$ en $+3$: $10-4+3=9$.</p>
<p>In een regelkring: $E=R-Z$.</p>` },
    { title: 'De kring langslopen', oefen: 'u09.g.walk', html: r`
<p><b>Voorbeeld:</b> $R=10$, $Y=20$, regelaar $G_R=4$, sensor $G_G=0{,}2$.</p>
<ol><li>meting: $Z=0{,}2\cdot20=4$</li><li>fout: $E=10-4=6$</li><li>stuursignaal: $U=4\cdot6=24$</li></ol>` },
    { title: 'Achteruit rekenen', oefen: 'u09.g.back', html: r`
<p>Twee blokken achter elkaar: $Y=G_1\cdot G_2\cdot R$. Dus de ingang is de uitgang <b>gedeeld</b> door allebei.</p>
<p><b>Voorbeeld:</b> $G_1=4$, $G_2=2$, uitgang 40: $R=\frac{40}{8}=5$.</p>` }
  ];

  T['u09.l2'] = [
    { title: 'Achter elkaar: vermenigvuldigen', oefen: 'u09.g.series', ook: 'u09.l2.q1 u09.l2.q3 u09.l2.q4', html: r`
<p>Blokken in serie mag je samen nemen door ze te <b>vermenigvuldigen</b>. De volgorde maakt niet uit.</p>
<p><b>Voorbeeld:</b> $\frac{3}{s+1}$ en $\frac{4}{s+2}$</p>
<ol><li>boven: $3\cdot4=12$</li><li>onder: $(s+1)(s+2)=s^2+3s+2$</li><li>$\frac{12}{s^2+3s+2}$</li></ol>` },
    { title: 'Naast elkaar: optellen', oefen: 'u09.g.parallel', ook: 'u09.l2.q2 u09.l2.q5', html: r`
<p>Gaat het signaal door twee blokken tegelijk en komt het daarna weer samen: <b>optellen</b> (of aftrekken, als er een min staat).</p>
<p><b>Voorbeeld:</b> $\frac{2}{s+1}+\frac{4}{s+2}$</p>
<p>Gelijke noemers maken:</p>
<p>$$\frac{2(s+2)+4(s+1)}{(s+1)(s+2)}=\frac{6s+8}{(s+1)(s+2)}$$</p>
<p>Dus $c_1=6$ en $c_0=8$.</p>` },
    { title: 'Allebei in één schema', oefen: 'u09.g.mixed', html: r`
<p>Werk van binnen naar buiten.</p>
<p><b>Voorbeeld:</b> $G_1=6$ en $G_2=2$ parallel (met een min bij $G_2$), daarachter $G_3=3$.</p>
<ol><li>parallel: $6-2=4$</li><li>serie: $4\cdot3=12$</li></ol>` },
    { title: 'De versterking in rust', oefen: 'u09.g.dcseries', html: r`
<p>Wil je weten wat er na lang wachten gebeurt: vul overal $s=0$ in.</p>
<p><b>Voorbeeld:</b> $\frac{4}{1+9s}$, $\frac{3}{1+5s}$ en $0{,}5$ in serie: $4\cdot3\cdot0{,}5=6$.</p>` }
  ];

  T['u09.l3'] = [
    { title: 'De belangrijkste formule', oefen: 'u09.g.fbgain', ook: 'u09.l3.q1 u09.l3.q2', html: r`
<p>Een kring met terugkoppeling: $G$ vooruit, $H$ terug. Het geheel is:</p>
<p>$$\frac YR=\frac{G}{1+GH}$$</p>
<p>In woorden: <b>de weg vooruit, gedeeld door 1 plus het hele rondje</b>.</p>
<p><b>Voorbeeld:</b> $G=20$, $H=1$: $\frac{20}{21}=0{,}952$.</p>` },
    { title: 'Waar komt die vandaan?', oefen: 'u09.l3.q3', ook: 'u09.l3.q4 u09.l3.q6', html: r`
<ol><li>de fout: $E=R-HY$</li><li>de uitgang: $Y=GE$</li><li>invullen: $Y=GR-GHY$</li><li>alle $Y$ naar links: $Y(1+GH)=GR$</li><li>delen: $\frac YR=\frac{G}{1+GH}$</li></ol>
<p>Zo vind je ook de fout: $\frac ER=\frac{1}{1+GH}$. En is $GH$ heel groot, dan is $\frac YR\approx\frac1H$.</p>` },
    { title: 'Met een formule in het blok', oefen: 'u09.g.fbtf', html: r`
<p>Bij $G=\frac{b}{\text{noemer}}$ komt er onder gewoon $b\cdot H$ bij.</p>
<p><b>Voorbeeld:</b> $G=\frac{5}{s^2+4s+3}$, $H=2$:</p>
<p>$$\frac{5}{s^2+4s+3+10}=\frac{5}{s^2+4s+13}$$</p>` },
    { title: 'Sneller door terugkoppeling', oefen: 'u09.g.fbfirst', html: r`
<p><b>Voorbeeld:</b> $G=\frac{8}{2s+1}$, $H=1$.</p>
<ol><li>$\frac{8}{2s+1+8}=\frac{8}{2s+9}$</li><li>zorg dat onder een 1 staat: deel door 9</li><li>$\frac{0{,}889}{0{,}222s+1}$</li><li>versterking 0,889 en tijdconstante 0,222 s</li></ol>
<p>De tijdconstante ging van 2 naar 0,22 s: veel sneller.</p>` },
    { title: 'Reactie op een stap', oefen: 'u09.g.stepP', html: r`
<p><b>Voorbeeld:</b> regelaar $K_p=4$, proces $\frac{1}{2s+1}$, eenheidsstap. $y$ op $t=1$?</p>
<ol><li>gesloten lus: $\frac{4}{2s+5}$</li><li>delen door 5: $\frac{0{,}8}{0{,}4s+1}$</li><li>$y=0{,}8\left(1-e^{-t/0{,}4}\right)$</li><li>$y(1)=0{,}734$</li></ol>` },
    { title: 'Met een PI-regelaar', oefen: 'u09.g.pitf', html: r`
<p><b>Voorbeeld:</b> $G_c=3+\frac4s$, proces $\frac{1}{1+2s}$, $H=1$.</p>
<ol><li>één breuk: $G_c=\frac{3s+4}{s}$</li><li>keer het proces: $\frac{3s+4}{s(1+2s)}$</li><li>formule: boven blijft, onder komt boven erbij</li><li>$\frac{3s+4}{s(1+2s)+3s+4}=\frac{3s+4}{2s^2+4s+4}$</li></ol>` },
    { title: 'Een plus in plaats van een min', oefen: 'u09.g.positive', ook: 'u09.l3.q5', html: r`
<p>Wordt de terugkoppeling <b>opgeteld</b> (meekoppeling), dan draait het teken om:</p>
<p>$$\frac YR=\frac{G}{1-GH}$$</p>
<p><b>Voorbeeld:</b> $G=5$, $H=0{,}1$: $\frac{5}{0{,}5}=10$.</p>` },
    { title: 'Welke G heb je nodig?', oefen: 'u09.g.findg', html: r`
<p>Draai de formule om. $T$ is wat je wilt dat eruit komt:</p>
<p>$$G=\frac{T}{1-TH}$$</p>
<p><b>Voorbeeld:</b> $T=0{,}8$, $H=1$: $G=\frac{0{,}8}{0{,}2}=4$.</p>` }
  ];

  T['u09.l4'] = [
    { title: 'Van binnen naar buiten', oefen: 'u09.l4.q3', html: r`
<p>Een groot schema maak je stap voor stap kleiner:</p>
<ol><li>blokken in serie of parallel samennemen</li><li>de <b>binnenste</b> lus vervangen door één blok</li><li>dat blok samennemen met de buren</li><li>dan de buitenste lus</li></ol>` },
    { title: 'Een binnenlus', oefen: 'u09.g.inner', html: r`
<p><b>Voorbeeld:</b> $G=\frac{6}{s+8}$ met terugkoppeling $H=2$.</p>
<ol><li>$\frac{G}{1+GH}=\frac{6}{s+8+6\cdot2}$</li><li>$=\frac{6}{s+20}$</li></ol>
<p>Dus $p=20$: het oude getal plus boven keer $H$.</p>` },
    { title: 'Vier veelvoorkomende schema\'s', oefen: 'u09.g.reduce', html: r`
<p>Altijd: <b>weg vooruit / (1 ± elk rondje)</b>.</p>
<table><tr><th>schema</th><th>uitkomst</th></tr><tr><td>terugkoppeling $H_1$ vanaf <b>achter</b> $G_2$</td><td>$\frac{G_1G_2}{1+G_1G_2H_1}$</td></tr><tr><td>terugkoppeling $H_1$ vanaf <b>vóór</b> $G_2$ (dus $G_2$ zit er niet in)</td><td>$\frac{G_1G_2}{1+G_1H_1}$</td></tr><tr><td>binnenlus <b>met plus</b> om $G_2$, buitenlus met min</td><td>$\frac{G_1G_2}{1-G_2H_1+G_1G_2}$</td></tr></table>
<p>Kijk dus goed <b>waar de terugweg begint</b> en of er een plus of min staat.</p>` },
    { title: 'Met getallen', oefen: 'u09.g.reducenum', html: r`
<p>Zoek eerst welk schema het is, vul dan in.</p>
<p><b>Voorbeeld 1:</b> binnenlus $H_1=2$ om $G_2=5$, buitenlus $H_2=0{,}1$, $G_1=5$:</p>
<p>$$\frac{G_1G_2}{1+G_2H_1+G_1G_2H_2}=\frac{25}{13{,}5}=1{,}85$$</p>
<p><b>Voorbeeld 2:</b> $G_1=2$ en $G_2=3$ parallel, dan $G_3=3$, dan terugkoppeling 1:</p>
<ol><li>samen: $(2+3)\cdot3=15$</li><li>$\frac{15}{16}=0{,}938$</li></ol>` },
    { title: 'Een rondje verschuiven', oefen: 'u09.l4.q1', ook: 'u09.l4.q4', html: r`
<p>Je mag een sommatiepunt over een blok heen schuiven, als je de zijtak repareert.</p>
<ul><li>van <b>achter naar vóór</b> het blok: het zijsignaal gaat nu door $G$, en dat mocht niet. Zet er $\frac1G$ in</li><li>van <b>vóór naar achter</b>: het zijsignaal mist nu $G$. Zet er $G$ in</li></ul>
<p>Twee rondjes direct achter elkaar mag je gewoon omwisselen.</p>` },
    { title: 'Een stip verschuiven', oefen: 'u09.g.move', ook: 'u09.l4.q2 u09.l4.q5', html: r`
<p>Bij een aftakpunt moet de zijtak hetzelfde signaal blijven geven.</p>
<ul><li>stip van <b>vóór naar achter</b> het blok: het signaal is nu al door $G$. Haal dat weg: $\frac1G$</li><li>stip van <b>achter naar vóór</b>: het signaal is nog niet door $G$. Doe het zelf: $G$</li></ul>
<p>Een stip en een rondje mag je niet zomaar omwisselen.</p>` }
  ];

  T['u09.l5'] = [
    { title: 'Het rondje: lusversterking', oefen: 'u09.g.loopgain', ook: 'u09.l5.q5', html: r`
<p>De <b>lusoverdracht</b> $G_k$ is alles wat je tegenkomt als je één rondje loopt:</p>
<p>$$G_k=G_R\cdot G_P\cdot G_G$$</p>
<p>(regelaar, proces, sensor)</p>
<p><b>Voorbeeld:</b> $5\cdot3\cdot0{,}2=3$.</p>
<p>Dat is iets anders dan de gesloten lus $Y/R$.</p>` },
    { title: 'Elke overdracht in één regel', oefen: 'u09.g.whichtf', ook: 'u09.l5.q2 u09.l5.q4', html: r`
<p>Boven staat wat je onderweg tegenkomt, van begin tot eind:</p>
<p>$$\frac{\text{onderweg}}{1+G_k}$$</p>
<table><tr><th>van → naar</th><th>boven</th></tr><tr><td>$R\to Y$</td><td>$G_RG_P$</td></tr><tr><td>$V\to Y$ (storing)</td><td>$G_P$</td></tr><tr><td>$R\to E$ (fout)</td><td>$1$</td></tr><tr><td>$R\to Z$ (meting)</td><td>$G_RG_PG_G$</td></tr></table>
<p>Onder staat altijd hetzelfde: $1+G_k$.</p>` },
    { title: 'Een storing', oefen: 'u09.g.disturb', ook: 'u09.l5.q1 u09.l5.q3', html: r`
<p>$$\Delta Y=\frac{G_P}{1+G_RG_P}\,V$$</p>
<p><b>Voorbeeld:</b> $G_R=9$, $G_P=1$, storing 5: $\frac{1}{10}\cdot5=0{,}5$.</p>
<p>Zonder regeling was het 5. Grotere $G_R$ = minder last van storingen.</p>` },
    { title: 'Wens en storing samen', oefen: 'u09.g.superpos', html: r`
<p>Reken ze apart en tel op:</p>
<p>$$Y=\frac{G_RG_P\,R+G_P\,V}{1+G_RG_P}$$</p>
<p><b>Voorbeeld:</b> $G_R=4$, $G_P=2$, $R=9$, $V=3$: $\frac{72+6}{9}=8{,}67$.</p>` },
    { title: 'Hoe sterk moet de regelaar zijn?', oefen: 'u09.g.needgain', html: r`
<p>De storing wordt $1+G_RG_P$ keer zwakker.</p>
<p><b>Voorbeeld:</b> $G_P=2$, de storing moet 20 keer zwakker.</p>
<ol><li>$1+2G_R=20$</li><li>$G_R=\frac{19}{2}=9{,}5$</li></ol>` }
  ];
})();
