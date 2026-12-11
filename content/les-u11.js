/* Lessen vanaf nul: stabiliteit en fouten. */
(function () {
  'use strict';
  var r = String.raw;
  var T = DS.teach = DS.teach || {};

  T['u11.l1'] = [
    { title: 'Polen bepalen alles', oefen: 'u11.g.poles', ook: 'u11.l1.q6', html: r`
<ul><li><b>pool</b>: de $s$ waarvoor de onderkant van de breuk nul is</li><li><b>nulpunt</b>: de $s$ waarvoor de bovenkant nul is</li></ul>
<p><b>Voorbeeld:</b> $\frac{s+6}{s^2+7s+12}$</p>
<ol><li>onder ontbinden: $(s+3)(s+4)$</li><li>polen: −3 en −4. Nulpunt: −6</li><li>de pool die het verst van de verticale as ligt: <b>−4</b></li></ol>
<p>Lees goed wat ze vragen: het <b>verst</b> van de as is −4, het <b>dichtst</b> bij de as is −3.</p>` },
    { title: 'Complexe polen', oefen: 'u11.g.whichpoles', ook: 'u11.l1.q5', html: r`
<p>Staat er $(s+3)^2+4$ onder, stel dat op nul:</p>
<p>$(s+3)^2=-4$, dus $s=-3\pm2j$</p>
<p>Het getal bij $s$ geeft het stuk naar links, de wortel uit het losse getal het stuk omhoog en omlaag. Ze komen altijd in paren.</p>` },
    { title: 'Stabiel of niet', oefen: 'u11.g.stable', ook: 'u11.l1.q1 u11.l1.q2 u11.l1.q4', html: r`
<table><tr><th>waar liggen de polen</th><th>oordeel</th></tr><tr><td>allemaal <b>links</b> (negatief)</td><td>stabiel</td></tr><tr><td>minstens één <b>rechts</b> (positief)</td><td>instabiel</td></tr><tr><td>precies <b>op de as</b></td><td>op de grens: blijft trillen</td></tr></table>
<p>Snel zien bij $s^2+as+b$:</p>
<ul><li>$s^2+8s+17$: alles plus → stabiel</li><li>$s^2+16$: geen middenstuk → op de grens</li><li>$s^2+2s-8$: een min → instabiel</li></ul>
<p>Alleen polen tellen. Een nulpunt rechts maakt niets instabiel.</p>` },
    { title: 'Op een kaart', oefen: 'u11.g.pzpick', html: r`
<p>Een pool is een kruisje, een nulpunt een rondje.</p>
<p>Stabiel = <b>alle kruisjes links</b> van de verticale as. Waar de rondjes staan maakt niet uit.</p>` },
    { title: 'De pool met een regelaar erbij', oefen: 'u11.g.closedpole', ook: 'u11.l1.q3', html: r`
<p>Met terugkoppeling verschuiven de polen. Zoek ze met:</p>
<p>$$1+K_p\cdot G=0$$</p>
<p><b>Voorbeeld:</b> $G=\frac{1}{s+3}$, $K_p=5$.</p>
<ol><li>$1+\frac{5}{s+3}=0$</li><li>keer $(s+3)$: $s+3+5=0$</li><li>pool: $s=-8$</li></ol>` },
    { title: 'Instabiel stabiel maken', oefen: 'u11.g.kmin', html: r`
<p><b>Voorbeeld:</b> $G=\frac{2}{s-6}$ (pool op +6, dus instabiel).</p>
<ol><li>met regelaar: $s-6+2K_p=0$</li><li>pool: $s=6-2K_p$</li><li>negatief als $K_p\gt3$</li></ol>
<p>Bij $\frac{2}{s^2+6s-4}$ net zo: onder komt $s^2+6s+(2K_p-4)$. Alles moet positief zijn, dus $K_p\gt2$.</p>` }
  ];

  T['u11.l2'] = [
    { title: 'Wat zie je bij welke pool?', oefen: 'u11.g.pz2resp', ook: 'u11.l2.q2 u11.g.resp2pz', html: r`
<table><tr><th>pool</th><th>reactie op een tik</th></tr><tr><td>links, op de as</td><td>zakt netjes weg</td></tr><tr><td>links, paar boven en onder</td><td>trilt en dooft uit</td></tr><tr><td>op de verticale as, paar</td><td>blijft even hard trillen</td></tr><tr><td>in nul</td><td>blijft op een vaste waarde</td></tr><tr><td>rechts</td><td>groeit steeds harder</td></tr></table>
<p>Links = dooft uit. Omhoog = trilt. Hoe hoger, hoe sneller de trilling.</p>` },
    { title: 'De vorm opschrijven', oefen: 'u11.g.timeform', ook: 'u11.l2.q4', html: r`
<p>Elke pool geeft een stukje:</p>
<ul><li>pool $-2$ geeft $Ae^{-2t}$</li><li>paar $-3\pm4j$ geeft $Be^{-3t}\sin(4t+\varphi)$</li></ul>
<p>Het stuk links komt in de e-macht, het stuk omhoog in de sinus.</p>` },
    { title: 'De traagste wint', oefen: 'u11.g.domtau', ook: 'u11.l2.q1 u11.l2.q3', html: r`
<p>Een pool ver naar links is snel weg. De pool <b>het dichtst bij de verticale as</b> blijft het langst: die heet dominant.</p>
<p>$$\tau=\frac{1}{\text{afstand tot de as}}$$</p>
<p><b>Voorbeeld:</b> polen −5, −0,5 en −30. Dominant is −0,5, dus $\tau=2$ s.</p>` },
    { title: 'Insteltijd', oefen: 'u11.g.settle', html: r`
<p>$$t_s\approx\frac{3}{\sigma}$$</p>
<p>$\sigma$ is hoe ver de pool naar links ligt. Het $j$-deel doet niet mee.</p>
<p><b>Voorbeeld:</b> polen $-3\pm5j$: $t_s=1$ s.</p>` },
    { title: 'Demping uit de polen', oefen: 'u11.g.zetawn', ook: 'u11.l2.q5', html: r`
<p><b>Voorbeeld:</b> polen $-6\pm8j$.</p>
<ol><li>afstand tot nul: $\omega_n=\sqrt{36+64}=10$</li><li>$\zeta=\frac{6}{10}=0{,}6$</li></ol>
<p>Draait de pool richting de verticale as, dan wordt $\zeta$ kleiner en het doorschot groter.</p>` }
  ];

  T['u11.l3'] = [
    { title: 'Systeemtype: tel de losse s-en', oefen: 'u11.g.typecancel', ook: 'u11.l3.q1 u11.l3.q5 u11.l3.q6', html: r`
<p>Het <b>type</b> is hoeveel keer er een losse $s$ onder de breuk staat. Elke losse $s$ is een integrator.</p>
<table><tr><th>breuk</th><th>type</th></tr><tr><td>$\frac{1}{s+4}$</td><td>0 (die $s$ zit vast aan +4)</td></tr><tr><td>$\frac{5}{s(s+3)}$</td><td>1</td></tr><tr><td>$\frac{s+1}{s^2(s+4)}$</td><td>2</td></tr></table>
<p>Let op: een <b>losse</b> $s$ <b>boven</b> streept er onder eentje weg.</p>
<p><b>Voorbeeld:</b> $\frac{5s}{s^2(s+4)}$: onder 2, boven 1, dus type 1.</p>
<p>Iets als $(s+9)$ boven streept niets weg.</p>` },
    { title: 'Eerst buiten haakjes halen', oefen: 'u11.g.typepoly', html: r`
<p><b>Voorbeeld:</b> $\frac{11}{s^5+7s^4+3s^3}$</p>
<ol><li>haal $s^3$ buiten haakjes: $s^3(s^2+7s+3)$</li><li>type 3</li></ol>
<p>Kortweg: de <b>laagste macht</b> onder.</p>` },
    { title: 'Regelaar plus proces', oefen: 'u11.g.type', ook: 'u11.l3.q2 u11.l3.q3 u11.l3.q4', html: r`
<p>Tel die van allebei op.</p>
<table><tr><th>regelaar</th><th>ziet eruit als</th><th>voegt toe</th></tr><tr><td>P</td><td>$K_p$</td><td>0</td></tr><tr><td>PD</td><td>$K(1+T_d s)$</td><td>0</td></tr><tr><td>I</td><td>$\frac{K_i}{s}$</td><td>1</td></tr><tr><td>PI</td><td>$K_p+\frac{K_i}{s}$</td><td>1</td></tr><tr><td>PID</td><td>alle drie</td><td>1</td></tr></table>
<p>Een motor met de <b>hoek</b> als uitgang heeft van zichzelf al 1.</p>` },
    { title: 'Welke regelaar heb je nodig?', oefen: 'u11.g.whichctrl', html: r`
<p>Om de fout helemaal weg te krijgen:</p>
<ul><li>bij een <b>stap</b>: type 1 nodig</li><li>bij een <b>helling</b>: type 2 nodig</li></ul>
<p>Wat het proces al heeft, hoeft de regelaar niet te leveren.</p>
<p><b>Voorbeeld:</b> proces $\frac{3}{s(s+5)}$ heeft al 1. Bij een stap is P genoeg. Bij een helling is er nog 1 nodig: PI.</p>` }
  ];

  T['u11.l4'] = [
    { title: 'De blijvende fout', oefen: 'u11.l4.q1', ook: 'u11.l4.q3 u11.l4.q4', html: r`
<table><tr><th></th><th>stap</th><th>helling</th></tr><tr><td>type 0</td><td>een vaste fout</td><td>fout groeit eindeloos</td></tr><tr><td>type 1</td><td>0</td><td>een vaste fout</td></tr><tr><td>type 2</td><td>0</td><td>0</td></tr></table>
<p>Meer versterking maakt een vaste fout kleiner, maar nooit nul.</p>` },
    { title: 'Aflezen uit de tabel', oefen: 'u11.g.esstable', ook: 'u11.l4.q5', html: r`
<ol><li>tel de losse $s$-en: het type</li><li>kijk of de ingang een stap of een helling is</li><li>zoek in de tabel</li></ol>
<p>Dit mag alleen als de regeling <b>stabiel</b> is.</p>` },
    { title: 'Type 0 bij een stap', oefen: 'u11.g.e0', ook: 'u11.l4.q2', html: r`
<p>$$e=\frac{\text{grootte van de stap}}{1+K_p\cdot K\cdot H}$$</p>
<p>$K$ is het proces met $s=0$.</p>
<p><b>Voorbeeld:</b> $K_p=4$, $G=\frac{0{,}5}{1+2s}$, $H=1$, stap 6: $\frac{6}{1+2}=2$.</p>` },
    { title: 'Type 1 bij een helling', oefen: 'u11.g.e1', ook: 'u11.l4.q6', html: r`
<p>$$e=\frac{a}{\lim_{s\to0}sG_cG}$$</p>
<p>In woorden: streep de losse $s$ weg, vul daarna $s=0$ in, en deel de helling door dat getal.</p>
<p><b>Voorbeeld:</b> $K_p=10$, $G=\frac{4}{s(s+5)}$, ingang $t$.</p>
<ol><li>zonder de losse $s$: $\frac{40}{s+5}$, met $s=0$: 8</li><li>fout: $\frac18=0{,}125$</li></ol>` },
    { title: 'Helling met PI', oefen: 'u11.g.pie1', html: r`
<p>Bij een PI-regelaar telt hier alleen het I-getal $K_i$:</p>
<p>$$e=\frac{a}{K_i\cdot K}$$</p>
<p><b>Voorbeeld:</b> $G_c=3+\frac2s$, $G=\frac{5}{1+4s}$, ingang $3t$: $\frac{3}{2\cdot5}=0{,}3$.</p>` },
    { title: 'Hoe groot moet Kp zijn?', oefen: 'u11.g.kpmin', html: r`
<p><b>Voorbeeld:</b> $G=\frac{4}{1+8s}$, fout hoogstens 5%.</p>
<ol><li>$\frac{1}{1+4K_p}\le0{,}05$</li><li>$1+4K_p\ge20$</li><li>$K_p\ge4{,}75$</li></ol>` },
    { title: 'Zonder terugkoppeling', oefen: 'u11.g.openloop', html: r`
<p>Dan is de uitgang gewoon $G_c\cdot K\cdot$ stap.</p>
<p><b>Voorbeeld:</b> $G_c=0{,}3$, $G=\frac{3}{1+s}$, stap 10.</p>
<ol><li>uitgang: $0{,}3\cdot3\cdot10=9$</li><li>fout: $10-9=1$</li></ol>` }
  ];

  T['u11.l5'] = [
    { title: 'Waar komt de uitgang uit?', oefen: 'u11.g.yfinal', ook: 'u11.l5.q2', html: r`
<p>$$y_{eind}=a\cdot\frac{K_pK}{1+K_pK\,H}$$</p>
<p><b>Voorbeeld:</b> $K_p=3$, $G=\frac{1}{1+8s}$, $H=2$, stap 14.</p>
<p>$14\cdot\frac{3}{1+6}=6$</p>
<p>Zit er een integrator in de lus, dan wordt de uitkomst precies $\frac aH$.</p>` },
    { title: 'Met de eindwaardestelling', oefen: 'u11.g.fvt', ook: 'u11.l5.q3 u11.l5.q5', html: r`
<p>Keer $s$, dan $s=0$.</p>
<p><b>Voorbeeld:</b> $Y=\frac{20(s+3)}{s(s^2+3s+6)}$</p>
<ol><li>de losse $s$ valt weg</li><li>$\frac{20\cdot3}{6}=10$</li></ol>
<p>Mag niet als er een pool rechts zit, zoals $(s-1)$.</p>` },
    { title: 'De hele formule met PI', oefen: 'u11.g.pitf', ook: 'u11.l5.q1', html: r`
<p><b>Voorbeeld:</b> $G_c=3+\frac4s$, $G=\frac{2}{1+5s}$, $H=1$.</p>
<ol><li>$G_c=\frac{3s+4}{s}$</li><li>keer $G$: $\frac{6s+8}{s(1+5s)}$</li><li>gesloten: onder komt boven erbij</li><li>$\frac{6s+8}{5s^2+7s+8}$</li></ol>
<p>Met $s=0$ komt er $\frac88=1$ uit: de PI haalt de gewenste waarde precies.</p>` },
    { title: 'De tentamenvraag', ook: 'u11.g.examq2', html: r`
<p>Vaak vier vragen achter elkaar:</p>
<ol><li><b>Y/R</b>: regelaar tot één breuk, keer proces, dan onder = oude onderkant + bovenkant (keer $H$)</li><li><b>type</b>: tel de losse $s$-en in regelaar × proces. PI geeft er 1</li><li><b>fout bij een stap</b>: type 1, dus 0</li><li><b>eindwaarde</b>: vul $s=0$ in bij $Y/R$, keer de stap</li></ol>` },
    { title: 'Sneller door regelen', oefen: 'u11.g.tauclosed', ook: 'u11.l5.q4', html: r`
<p>$$\tau_{nieuw}=\frac{\tau}{1+K_pK}$$</p>
<p><b>Voorbeeld:</b> $\frac{1}{1+50s}$ met $K_p=4$: $\frac{50}{5}=10$ s.</p>` }
  ];

  T['u11.l6'] = [
    { title: 'Een storing', oefen: 'u11.g.ev', ook: 'u11.l6.q3', html: r`
<p>Een storing die vóór het proces binnenkomt, verschuift de uitgang met:</p>
<p>$$\Delta y=V\cdot\frac{K}{1+K_pK}$$</p>
<p><b>Voorbeeld:</b> $V=7$, $K_p=3$, $G=\frac{2}{1+9s}$: $7\cdot\frac{2}{1+6}=2$.</p>
<table><tr><th>storing komt</th><th>formule</th></tr><tr><td>op de uitgang</td><td>$\frac{1}{1+G_RG_P}$</td></tr><tr><td>vóór het proces</td><td>$\frac{G_P}{1+G_RG_P}$</td></tr><tr><td>instelwaarde of meetruis</td><td>$\frac{G_RG_P}{1+G_RG_P}$</td></tr></table>` },
    { title: 'Als het proces integreert', oefen: 'u11.g.evint', html: r`
<p>Bij $G=\frac{1}{s(s+a)}$ en een P-regelaar blijft er over:</p>
<p>$$\Delta y=\frac{V}{K_p}$$</p>
<p><b>Voorbeeld:</b> $V=10$, $K_p=5$: 2.</p>` },
    { title: 'Wanneer verdwijnt de storing?', oefen: 'u11.g.evzero', ook: 'u11.l6.q1', html: r`
<p>Alleen als de <b>regelaar</b> een integrator heeft (PI of PID).</p>
<p>Een integrator in het proces helpt niet: die zit achter de plek waar de storing binnenkomt.</p>` },
    { title: 'Gevoeligheid', oefen: 'u11.g.sens', ook: 'u11.l6.q2', html: r`
<p>$L$ is het hele rondje.</p>
<ul><li>$S=\frac{1}{1+L}$: hoeveel je van storingen merkt</li><li>$T=\frac{L}{1+L}$: hoe goed je de wens volgt</li></ul>
<p>Samen altijd 1.</p>
<p><b>Voorbeeld:</b> $L(0)=9$: $T=0{,}9$ en $S=0{,}1$.</p>` },
    { title: 'Gevoeligheid bij een frequentie', oefen: 'u11.g.sw', html: r`
<p>Bij $L=\frac{K}{1+\tau s}$:</p>
<p>$$\abs{S}=\frac{\sqrt{1+(\omega\tau)^2}}{\sqrt{(1+K)^2+(\omega\tau)^2}}$$</p>
<p><b>Voorbeeld:</b> $K=3$, $\tau=2$, $\omega=1$: $\frac{\sqrt5}{\sqrt{20}}=0{,}5$.</p>` },
    { title: 'Hoeveel mag het model ernaast zitten?', oefen: 'u11.g.robust', html: r`
<p>$$\text{toegestane fout}\lt\frac{1}{\abs{T}}$$</p>
<p><b>Voorbeeld:</b> piek $\abs{T}=4$: de modelfout mag hoogstens 25% zijn.</p>` },
    { title: 'Grenzen van regelen', oefen: 'u11.l6.q5', ook: 'u11.l6.q4 u11.l6.q6 u11.l6.q7', html: r`
<ul><li><b>dode tijd</b> beperkt hoe snel je kunt regelen</li><li><b>D-actie</b> versterkt snelle meetruis</li><li><b>sneller</b> betekent vaak minder stabiel</li><li>storingen onderdrukken lukt niet bij elke frequentie</li><li><b>grote bandbreedte</b> = volgt snel</li></ul>
<p>Zonder terugkoppeling gebruik je de sensor niet, dus dan kan meetruis ook niets aanrichten.</p>` }
  ];
})();
