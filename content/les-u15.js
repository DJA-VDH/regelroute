/* Lessen vanaf nul: numerieke methoden (Euler en Heun). */
(function () {
  'use strict';
  var r = String.raw;
  var T = DS.teach = DS.teach || {};

  /* ============ u15.l1 Euler ============ */
  T['u15.l1'] = [
    { title: 'Waarom een computer?', oefen: 'u15.l1.q7', ook: 'u15.l1.q3', html: r`
<p>Veel differentiaalvergelijkingen kun je niet met pen en papier oplossen. Dan laat je de computer het <b>stap voor stap</b> benaderen.</p>
<p>Je hebt twee dingen: waar je <b>begint</b>, en de DV die zegt <b>hoe steil</b> het op elk punt gaat:</p>
<p>$$\frac{dy}{dt}=f(t,y)$$</p>
<p>$f$ is gewoon de rechterkant van de DV. Het is de helling.</p>
<p>Het resultaat is <b>nooit precies</b>, altijd een benadering.</p>` },
    { title: 'De methode van Euler', oefen: 'u15.l1.q1', ook: 'u15.l1.q2 u15.l1.q6', html: r`
<p>Net als wandelen: kijk welke kant het nu op gaat, en zet een klein stapje in die richting.</p>
<p>$$y_{nieuw}=y_{oud}+h\cdot\text{helling}$$</p>
<p>$h$ is de <b>stapgrootte</b>: hoeveel tijd je per stap vooruit gaat. In wiskundetaal:</p>
<p>$$y_{n+1}=y_n+h\cdot f(t_n,y_n)$$</p>` },
    { title: 'Eén stap', oefen: 'u15.g.euler1', html: r`
<p><b>Voorbeeld:</b> $\frac{dy}{dt}=2y-1$, begin $y=5$, stap $h=0{,}5$.</p>
<ol><li><b>Helling</b> uitrekenen met de oude $y$: $2\cdot5-1=9$</li><li><b>Stap zetten:</b> $5+0{,}5\cdot9=9{,}5$</li></ol>
<p>Dat is alles: helling uitrekenen, stap zetten.</p>` },
    { title: 'Twee stappen', oefen: 'u15.g.euler2', ook: 'u15.g.eulersteps u15.l1.q5', html: r`
<p>Voor de tweede stap begin je bij je nieuwe punt. Let op: de tijd schuift ook op.</p>
<p><b>Voorbeeld:</b> $\frac{dy}{dt}=-t\,y^2$, begin $y=1$ op $t=0$, $h=0{,}2$.</p>
<ol><li>Stap 1: helling $=-0\cdot1=0$, dus $y_1=1+0{,}2\cdot0=1$</li><li>Nu $t=0{,}2$: helling $=-0{,}2\cdot1=-0{,}2$</li><li>Stap 2: $y_2=1+0{,}2\cdot(-0{,}2)=0{,}96$</li></ol>` },
    { title: 'Hoeveel stappen?', oefen: 'u15.g.nsteps', html: r`
<p>$$\text{aantal stappen}=\frac{\text{totale tijd}}{h}$$</p>
<p><b>Voorbeeld:</b> 10 seconden met $h=0{,}002$: $10/0{,}002=5000$ stappen.</p>` },
    { title: 'Hoe ver zit je ernaast?', oefen: 'u15.g.eulererr', html: r`
<p>De <b>fout</b> is het verschil tussen de echte oplossing en die van Euler.</p>
<p><b>Voorbeeld:</b> $\frac{dy}{dt}=0{,}5y$, begin 6, $h=0{,}1$.</p>
<ol><li>Euler: $6+0{,}1\cdot3=6{,}3$</li><li>Echt: $6e^{0{,}5\cdot0{,}1}=6{,}3076$</li><li>Fout: $0{,}0076$</li></ol>
<p>Verschil tussen numeriek en analytisch (leerdoel!): analytisch geeft een exacte formule, numeriek geeft getallen die er dicht bij liggen maar werkt ook als er geen formule bestaat.</p>` },
    { title: 'In Python', oefen: 'u15.l1.q4', html: r`
<p>Een lus die steeds dezelfde stap zet:</p>
<p><code>y[n+1] = y[n] + h * helling</code></p>
<p>Voor $\frac{dy}{dt}=-2y$ is dat <code>y[n+1] = y[n] + h * (-2 * y[n])</code>.</p>
<p>Rechts staat altijd de <b>oude</b> waarde, links de nieuwe.</p>` }
  ];

  /* ============ u15.l2 Heun ============ */
  T['u15.l2'] = [
    { title: 'Slimmer dan Euler', oefen: 'u15.l2.q3', html: r`
<p>Euler kijkt alleen naar de helling aan het <b>begin</b> van de stap. Maar onderweg verandert de helling.</p>
<p><b>Heun</b> kijkt aan het begin <b>én</b> aan het eind, en neemt het gemiddelde. Dat kost twee keer rekenen per stap, maar is veel nauwkeuriger.</p>` },
    { title: 'De vier stappen', oefen: 'u15.l2.q1', ook: 'u15.l2.q2 u15.l2.q4 u15.l2.q6', html: r`
<ol><li><b>Helling aan het begin:</b> $k_1=f(t_n,y_n)$</li><li><b>Proefstap</b> (gewoon Euler): $y^*=y_n+h\,k_1$</li><li><b>Helling aan het eind:</b> $k_2=f(t_n+h,\,y^*)$</li><li><b>Echte stap</b> met het gemiddelde:</li></ol>
<p>$$y_{n+1}=y_n+\frac{h}{2}(k_1+k_2)$$</p>
<p>Stap 2 heet de voorspelling, stap 4 de correctie.</p>` },
    { title: 'Een heel voorbeeld', oefen: 'u15.g.heun1', ook: 'u15.g.heunsteps', html: r`
<p>$\frac{dy}{dt}=-y+t$, begin $y=1$ op $t=0$, $h=0{,}2$.</p>
<ol><li>$k_1=-1+0=-1$</li><li>$y^*=1+0{,}2\cdot(-1)=0{,}8$</li><li>$k_2$ met $t=0{,}2$ en $y=0{,}8$: $-0{,}8+0{,}2=-0{,}6$</li><li>$y_1=1+0{,}1\cdot(-1-0{,}6)=0{,}84$</li></ol>` },
    { title: 'Verschil met Euler', oefen: 'u15.g.heunvs', ook: 'u15.l2.q5', html: r`
<p>Reken allebei uit en doe <b>Heun min Euler</b>. Euler is gewoon de proefstap $y^*$, Heun het eindantwoord.</p>
<p>In het vorige voorbeeld: Euler $0{,}8$, Heun $0{,}84$, verschil $0{,}04$.</p>
<p>Is de helling overal hetzelfde (een getal), dan geven ze precies hetzelfde.</p>` },
    { title: 'Sneltruc bij dy/dt = -ay', oefen: 'u15.g.heunfactor', html: r`
<p>Bij deze vorm wordt elke stap met hetzelfde getal vermenigvuldigd:</p>
<p>$$\text{factor}=1-ah+\frac{(ah)^2}{2}$$</p>
<p><b>Voorbeeld:</b> $\frac{dy}{dt}=-4y$, begin 12, $h=0{,}1$. Twee stappen.</p>
<ol><li>$ah=0{,}4$, factor $=1-0{,}4+0{,}08=0{,}68$</li><li>$y_1=12\cdot0{,}68=8{,}16$</li><li>$y_2=8{,}16\cdot0{,}68=5{,}55$</li></ol>` }
  ];

  /* ============ u15.l3 stapgrootte ============ */
  T['u15.l3'] = [
    { title: 'Kleine stappen zijn nauwkeuriger', oefen: 'u15.g.errscale', ook: 'u15.l3.q1 u15.l3.q2 u15.l3.q6', html: r`
<p>Kleinere $h$: dichter bij de waarheid, maar meer stappen, dus langer rekenen.</p>
<table><tr><th>methode</th><th>maak h 2 keer zo klein</th></tr><tr><td>Euler</td><td>fout 2 keer zo klein</td></tr><tr><td>Heun</td><td>fout <b>4</b> keer zo klein</td></tr></table>
<p>Maak je $h$ <b>n keer</b> zo klein, dan deel je de fout bij Euler door $n$ en bij Heun door $n^2$.</p>
<p><b>Voorbeeld:</b> Heun heeft fout 0,8. Maak $h$ 4 keer zo klein: de fout wordt $0{,}8/16=0{,}05$.</p>` },
    { title: 'Te grote stappen: het ontploft', oefen: 'u15.g.hbehav', ook: 'u15.g.hplot u15.l3.q3', html: r`
<p>Bij $\frac{dy}{dt}=-ay$ vermenigvuldigt Euler elke stap met $(1-ah)$.</p>
<table><tr><th>a·h</th><th>wat je ziet</th></tr><tr><td>kleiner dan 1</td><td>netjes naar 0</td></tr><tr><td>tussen 1 en 2</td><td>springt om en om plus en min, wordt wel kleiner</td></tr><tr><td>precies 2</td><td>blijft heen en weer springen</td></tr><tr><td>groter dan 2</td><td>wordt steeds groter: <b>instabiel</b></td></tr></table>
<p><b>Voorbeeld:</b> $a=2$, $h=1{,}2$: factor $1-2{,}4=-1{,}4$. De uitslag groeit, terwijl het echte systeem gewoon uitdooft.</p>` },
    { title: 'Hoe groot mag h zijn?', oefen: 'u15.g.hmax', html: r`
<p>Voor een systeem met tijdconstante $\tau$ moet gelden:</p>
<p>$$h\lt 2\tau$$</p>
<p><b>Voorbeeld:</b> $3\dot{y}+y=u$, dus $\tau=3$. Dan $h$ kleiner dan 6 seconden.</p>
<p>In de praktijk neem je $h$ veel kleiner.</p>` },
    { title: 'Is mijn stap klein genoeg?', oefen: 'u15.l3.q5', ook: 'u15.l3.q4', html: r`
<p>Ken je de echte oplossing niet, doe dan dit:</p>
<ol><li>Simuleer met $h$</li><li>Simuleer nog eens met $h/2$</li><li>Zie je bijna geen verschil, dan is $h$ klein genoeg</li></ol>` }
  ];

  /* ============ u15.l4 tweede orde als stelsel ============ */
  T['u15.l4'] = [
    { title: 'Het probleem', oefen: 'u15.l4.q1', ook: 'u15.l4.q3 u15.l4.q6', html: r`
<p>Euler werkt alleen met <b>één</b> afgeleide. Bij $y''$ splits je daarom in twee stukken:</p>
<p>$$x_1=y\quad(\text{de positie})\qquad x_2=y'\quad(\text{de snelheid})$$</p>
<p>Dan geldt vanzelf:</p>
<p>$$x_1'=x_2$$</p>
<p>(De verandering van de positie is de snelheid.)</p>` },
    { title: 'De tweede vergelijking', oefen: 'u15.g.x2rhs', ook: 'u15.l4.q2', html: r`
<p>$x_2'$ is hetzelfde als $y''$. Dus: <b>maak y'' vrij</b> en vervang de letters.</p>
<p><b>Voorbeeld:</b> $y''+3y'+5y=3$</p>
<ol><li>Alles naar rechts: $y''=-5y-3y'+3$</li><li>$y$ wordt $x_1$, $y'$ wordt $x_2$</li></ol>
<p>$$x_2'=-5x_1-3x_2+3$$</p>` },
    { title: 'De versnelling aan het begin', oefen: 'u15.g.accel', html: r`
<p>Weet je $y$ en $y'$, dan reken je $y''$ gewoon uit.</p>
<p><b>Voorbeeld:</b> $y''+2y'+2y=8$ met $y=1$ en $y'=-3$.</p>
<p>$y''=8-2\cdot(-3)-2\cdot1=8+6-2=12$</p>` },
    { title: 'Eén Euler-stap met twee tegelijk', oefen: 'u15.g.sysstep', ook: 'u15.l4.q5', html: r`
<p>Doe beide tegelijk, en gebruik rechts <b>altijd de oude waarden</b>.</p>
<p><b>Voorbeeld:</b> $x_1'=x_2$ en $x_2'=-3x_1-x_2+2$. Begin $x_1=3$, $x_2=1$, $h=0{,}2$.</p>
<ol><li>Hellingen: $x_1'=1$ en $x_2'=-9-1+2=-8$</li><li>$x_1=3+0{,}2\cdot1=3{,}2$</li><li>$x_2=1+0{,}2\cdot(-8)=-0{,}6$</li></ol>` },
    { title: 'Twee stappen', oefen: 'u15.g.sysstep2', ook: 'u15.l4.q4', html: r`
<p><b>Voorbeeld:</b> $y''+y'+5y=0$, $y=2$, $y'=2$, $h=0{,}2$. Gevraagd: $y$ na twee stappen.</p>
<ol><li>Stelsel: $x_1'=x_2$ en $x_2'=-5x_1-x_2$</li><li>Stap 1: $x_1=2+0{,}2\cdot2=2{,}4$ en $x_2=2+0{,}2\cdot(-12)=-0{,}4$</li><li>Stap 2: $x_1=2{,}4+0{,}2\cdot(-0{,}4)=2{,}32$</li></ol>` },
    { title: 'De slinger simuleren', oefen: 'u15.g.pendstep', html: r`
<p>De echte slinger met $\sin\theta$ kun je niet met de hand oplossen, maar simuleren gaat precies hetzelfde. Zet je rekenmachine op <b>radialen</b>.</p>
<p><b>Voorbeeld:</b> $\ddot{\theta}=-0{,}5\dot{\theta}-12{,}26\sin\theta$. Begin $\theta=0{,}8$, snelheid $0{,}5$, $h=0{,}1$.</p>
<ol><li>Versnelling: $-0{,}25-12{,}26\cdot0{,}717=-9{,}05$</li><li>Nieuwe snelheid: $0{,}5+0{,}1\cdot(-9{,}05)=-0{,}405$</li><li>Nieuwe hoek (met de oude snelheid): $0{,}8+0{,}1\cdot0{,}5=0{,}85$</li></ol>
<p>Staat er in de opgave gewoon $\theta$ in plaats van $\sin\theta$ (het gelineariseerde model), dan vul je de hoek zelf in, zonder sinus.</p>` }
  ];
})();
