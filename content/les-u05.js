/* Lessen vanaf nul: Laplace. */
(function () {
  'use strict';
  var r = String.raw;
  var T = DS.teach = DS.teach || {};

  T['u05.l1'] = [
    { title: 'Waarom Laplace?', oefen: 'u05.l1.q1', ook: 'u05.l1.q2', html: r`
<p>Een differentiaalvergelijking (met afgeleiden erin) is lastig op te lossen. <b>Laplace is een vertaling</b> waardoor het gewoon rekenen met letters wordt.</p>
<ol><li>vertaal de vergelijking: de tijd $t$ verdwijnt, er komt een letter $s$</li><li>reken $Y(s)$ uit, zoals op de middelbare school</li><li>vertaal terug naar de tijd</li></ol>
<p>De kern: <b>afgeleide nemen wordt vermenigvuldigen met $s$</b>.</p>
<p>Laplace kijkt alleen naar wat er vanaf $t=0$ gebeurt.</p>` },
    { title: 'De definitie', oefen: 'u05.l1.q11', ook: 'u05.l1.q8', html: r`
<p>$$F(s)=\int_0^{\infty}f(t)\,e^{-st}\,dt$$</p>
<p>Voor de simpelste functie, $f(t)=1$:</p>
<ol><li>invullen: $\int_0^{\infty}e^{-st}dt$</li><li>primitiveren en de grenzen invullen: $\frac{e^{-s\cdot\infty}-e^{0}}{-s}$</li><li>$e^{-\infty}=0$ en $e^0=1$: $\frac{0-1}{-s}$</li><li>uitkomst: $\frac1s$</li></ol>` },
    { title: 'De definitie met een e-macht', oefen: 'u05.g.defint', html: r`
<p>Voor $f(t)=A\,e^{-at}$ komt er altijd uit:</p>
<p>$$F(s)=\frac{A}{s+a}$$</p>
<p><b>Voorbeeld:</b> $f(t)=8e^{-2t}$, wat is $F$ bij $s=2$?</p>
<ol><li>$F(s)=\frac{8}{s+2}$</li><li>invullen: $\frac{8}{2+2}=2$</li></ol>` },
    { title: 'Getallen met j', oefen: 'u05.g.cmul', ook: 'u05.l1.q10 u05.l1.q12', html: r`
<p>$j$ is een getal waarvoor geldt: $j^2=-1$. Een <b>complex getal</b> heeft een gewoon deel (reëel) en een deel met $j$ (imaginair): $3+j4$.</p>
<p><b>Vermenigvuldigen</b>: haakjes uitwerken, dan $j^2$ vervangen door $-1$.</p>
<p>$(2+j3)(1+j4)=2+j8+j3+j^2 12$</p>
<p>$=2-12+j11=-10+j11$</p>
<ul><li>de <b>geconjugeerde</b>: draai het teken voor $j$ om. Van $4-j3$ is dat $4+j3$</li><li>keer $j$ = 90 graden draaien, tegen de klok in</li></ul>` },
    { title: 'Delen met j', oefen: 'u05.g.cdiv', html: r`
<p>Truc: vermenigvuldig boven en onder met de <b>geconjugeerde van de onderkant</b>. Dan verdwijnt $j$ onder.</p>
<p><b>Voorbeeld:</b> $\frac{5+j5}{1+j2}$</p>
<ol><li>boven en onder keer $1-j2$</li><li>onder: $1^2+2^2=5$</li><li>boven: $(5+j5)(1-j2)=15-j5$</li><li>delen door 5: $3-j1$</li></ol>
<p>Reëel deel 3, imaginair deel −1.</p>` },
    { title: 'Lengte', oefen: 'u05.g.cabs', html: r`
<p>Teken $a+jb$ als punt: $a$ naar rechts, $b$ omhoog. De afstand tot nul is (Pythagoras):</p>
<p>$$\abs{z}=\sqrt{a^2+b^2}$$</p>
<p><b>Voorbeeld:</b> $z=-6+j8$: $\sqrt{36+64}=10$.</p>` },
    { title: 'Hoek', oefen: 'u05.g.carg', ook: 'u05.l1.q5', html: r`
<p>De hoek is gemeten vanaf de rechterkant.</p>
<ol><li>reken $\arctan\frac{\abs{b}}{\abs{a}}$ uit</li><li>kijk in welk vak het punt ligt</li></ol>
<table><tr><th>$a$</th><th>$b$</th><th>hoek</th></tr><tr><td>plus</td><td>plus</td><td>die hoek</td></tr><tr><td>min</td><td>plus</td><td>180 − die hoek</td></tr><tr><td>min</td><td>min</td><td>−180 + die hoek</td></tr><tr><td>plus</td><td>min</td><td>− die hoek</td></tr></table>
<p><b>Voorbeeld:</b> $-3+j4$: $\arctan\frac43=53{,}1$. Linksboven, dus $180-53{,}1=126{,}9$ graden.</p>
<p>Handig: $e^{j\varphi}=\cos\varphi+j\sin\varphi$ is het punt op afstand 1 onder hoek $\varphi$.</p>` },
    { title: 'Polen en nulpunten', oefen: 'u05.g.pzread', ook: 'u05.l1.q3 u05.l1.q6 u05.l1.q9', html: r`
<p>$F(s)$ is meestal een breuk.</p>
<ul><li><b>nulpunt</b>: de $s$ waarvoor de <b>teller</b> (boven) 0 is</li><li><b>pool</b>: de $s$ waarvoor de <b>noemer</b> (onder) 0 is</li></ul>
<p><b>Voorbeeld:</b> $\frac{5(s+4)}{(s+2)(s+7)}$</p>
<p>Nulpunt: $s=-4$. Polen: $s=-2$ en $s=-7$. Let op dat het teken omdraait.</p>
<p>Je tekent ze in het <b>s-vlak</b>: horizontaal $\sigma$ (het gewone deel), verticaal $\omega$ (het j-deel). Pool is een kruisje, nulpunt een rondje.</p>` },
    { title: 'Complexe polen', oefen: 'u05.g.cpoles', ook: 'u05.l1.q4 u05.l1.q7', html: r`
<p>Kun je de noemer niet gewoon ontbinden, maak er dan een kwadraat plus een getal van.</p>
<p><b>Voorbeeld:</b> $s^2+4s+13$</p>
<ol><li>neem de helft van 4: dat is 2, dus $(s+2)^2=s^2+4s+4$</li><li>nog nodig: $13-4=9=3^2$</li><li>dus $(s+2)^2+3^2$</li><li>polen: $s=-2\pm j3$</li></ol>
<p>Ze komen altijd als paar: één boven en één onder de as.</p>` },
    { title: 'Het juiste plaatje kiezen', oefen: 'u05.g.pzpick', html: r`
<p>Staat er $(s+a)^2+b^2$ in de noemer, dan zijn de polen $-a\pm jb$:</p>
<ul><li>$a$ naar <b>links</b></li><li>$b$ omhoog <b>en</b> $b$ omlaag</li></ul>
<p><b>Voorbeeld:</b> $(s+3)^2+2^2$: twee kruisjes op 3 naar links, 2 boven en 2 onder.</p>` }
  ];

  T['u05.l2'] = [
    { title: 'De tabel', oefen: 'u05.l2.q1', ook: 'u05.l2.q6', html: r`
<p>Je hoeft niet steeds te integreren. Je zoekt het op:</p>
<table><tr><th>in de tijd</th><th>met $s$</th></tr><tr><td>impuls $\delta(t)$ (korte tik)</td><td>$1$</td></tr><tr><td>stap: $1$</td><td>$\frac{1}{s}$</td></tr><tr><td>helling: $t$</td><td>$\frac{1}{s^2}$</td></tr><tr><td>$e^{-at}$</td><td>$\frac{1}{s+a}$</td></tr></table>
<p>Dit staat op je formuleblad.</p>` },
    { title: 'Optellen mag', oefen: 'u05.g.linexp', ook: 'u05.l2.q4 u05.l2.q5 u05.g.tilesexp', html: r`
<p>Je vertaalt elk stuk apart. Een getal ervoor blijft gewoon staan.</p>
<p><b>Voorbeeld:</b> $6e^{-2t}-3e^{4t}$ wordt $\frac{6}{s+2}-\frac{3}{s-4}$</p>
<p>Let op het teken: bij $e^{-2t}$ komt er $s+2$, bij $e^{+4t}$ komt er $s-4$.</p>
<p>Vermenigvuldigen van twee functies mag je <b>niet</b> stuk voor stuk doen.</p>` },
    { title: 'Machten van t', oefen: 'u05.g.linpoly', ook: 'u05.l2.q3', html: r`
<p>$$t^n\;\to\;\frac{n!}{s^{n+1}}$$</p>
<p>$n!$ is alle getallen tot $n$ keer elkaar: $2!=2$, $3!=6$.</p>
<table><tr><th>tijd</th><th>met $s$</th></tr><tr><td>$t$</td><td>$\frac{1}{s^2}$</td></tr><tr><td>$t^2$</td><td>$\frac{2}{s^3}$</td></tr><tr><td>$t^3$</td><td>$\frac{6}{s^4}$</td></tr></table>
<p><b>Voorbeeld:</b> $3+5t+4t^2$ wordt $\frac3s+\frac{5}{s^2}+\frac{8}{s^3}$ (want $4\cdot2=8$).</p>` },
    { title: 'Een getal invullen', oefen: 'u05.g.tnval', html: r`
<p><b>Voorbeeld:</b> $f(t)=3t^2$, bereken $F(2)$.</p>
<ol><li>vertalen: $F(s)=3\cdot\frac{2}{s^3}=\frac{6}{s^3}$</li><li>invullen: $\frac{6}{2^3}=\frac68=0{,}75$</li></ol>` },
    { title: 'Sinus en cosinus', oefen: 'u05.g.lintrig', ook: 'u05.l2.q8', html: r`
<p>$$\sin\omega t\to\frac{\omega}{s^2+\omega^2}\qquad\cos\omega t\to\frac{s}{s^2+\omega^2}$$</p>
<p>Onthoud: bij <b>cos</b> staat boven een $s$, bij <b>sin</b> het getal $\omega$.</p>
<p><b>Voorbeeld:</b> $5\cos 3t+2\sin 3t$</p>
<ol><li>cos: $\frac{5s}{s^2+9}$</li><li>sin: $\frac{2\cdot3}{s^2+9}=\frac{6}{s^2+9}$</li><li>samen: $\frac{5s+6}{s^2+9}$</li></ol>` },
    { title: 'Alles bij elkaar invullen', oefen: 'u05.g.evalF', html: r`
<p><b>Voorbeeld:</b> $f(t)=6+2e^{-t}+3\sin 2t$, bereken $F(1)$.</p>
<ol><li>vertalen: $\frac6s+\frac{2}{s+1}+\frac{6}{s^2+4}$</li><li>invullen $s=1$: $6+1+1{,}2$</li><li>uitkomst: $8{,}2$</li></ol>` },
    { title: 'Een uitdempende trilling', oefen: 'u05.g.damped', ook: 'u05.l2.q2 u05.l2.q7', html: r`
<p>Staat er $e^{-at}$ vóór een sin of cos, vervang dan <b>elke $s$ door $s+a$</b>.</p>
<p>$$e^{-at}\sin\omega t\to\frac{\omega}{(s+a)^2+\omega^2}$$</p>
<p>$$e^{-at}\cos\omega t\to\frac{s+a}{(s+a)^2+\omega^2}$$</p>
<p><b>Voorbeeld:</b> $4e^{-2t}\cos 5t$ wordt $\frac{4(s+2)}{(s+2)^2+25}$</p>
<p>Met sin: $4e^{-2t}\sin 5t$ wordt $\frac{20}{(s+2)^2+25}$</p>` },
    { title: 'Macht van t met e-macht', oefen: 'u05.g.tnexp', html: r`
<p>Zelfde truc: eerst $t^n$, dan elke $s$ vervangen door $s+a$.</p>
<p>$$t^n e^{-at}\to\frac{n!}{(s+a)^{n+1}}$$</p>
<p><b>Voorbeeld:</b> $4t^2e^{-3t}$ wordt $\frac{4\cdot2}{(s+3)^3}=\frac{8}{(s+3)^3}$</p>` },
    { title: 'Terug opzoeken', oefen: 'u05.g.revtable', html: r`
<p>Je kunt de tabel ook van rechts naar links lezen. Kijk eerst naar de <b>onderkant</b>:</p>
<table><tr><th>onder staat</th><th>dan is het</th></tr><tr><td>$s+9$</td><td>een e-macht</td></tr><tr><td>$s^3$</td><td>een macht van $t$</td></tr><tr><td>$s^2+16$</td><td>sin of cos van $4t$</td></tr></table>
<ul><li>$\frac{4}{s+9}$ is $4e^{-9t}$</li><li>$\frac{12}{s^3}$ is $6t^2$ (want $t^2$ geeft al een 2)</li><li>$\frac{7s}{s^2+16}$ is $7\cos 4t$</li></ul>` }
  ];

  T['u05.l3'] = [
    { title: 'Afgeleide', oefen: 'u05.g.deriv', ook: 'u05.l3.q1 u05.l3.q2', html: r`
<p>Afgeleide nemen = keer $s$, <b>min de beginwaarde</b>.</p>
<p>$$\dot y\to sY-y(0)$$</p>
<p>$$\ddot y\to s^2Y-s\,y(0)-\dot y(0)$$</p>
<p>($\dot y$ is de snelheid van $y$, $\ddot y$ de versnelling.)</p>
<p><b>Voorbeeld:</b> $y(0)=2$ en $\dot y(0)=4$: $\ddot y$ wordt $s^2Y-2s-4$.</p>` },
    { title: 'Met getallen', oefen: 'u05.g.derivnum', html: r`
<p><b>Voorbeeld:</b> $Y(3)=2$ en $y(0)=1$. Wat is de vertaling van $\dot y$ bij $s=3$?</p>
<p>$sY-y(0)=3\cdot2-1=5$</p>` },
    { title: 'Integreren', oefen: 'u05.g.integ', ook: 'u05.l3.q5', html: r`
<p>Integreren is het omgekeerde van afleiden, dus: <b>delen door $s$</b>.</p>
<p><b>Voorbeeld:</b> $\int_0^t 4e^{-2v}dv$</p>
<ol><li>de binnenkant: $\frac{4}{s+2}$</li><li>delen door $s$: $\frac{4}{s(s+2)}$</li></ol>
<p>Bij een cos valt de $s$ boven weg: $\frac{8s}{s^2+16}$ gedeeld door $s$ is $\frac{8}{s^2+16}$.</p>` },
    { title: 'Keer een e-macht', oefen: 'u05.g.shift', ook: 'u05.l3.q3', html: r`
<p>$e^{-at}$ erbij in de tijd = <b>elke $s$ wordt $s+a$</b>.</p>
<p><b>Voorbeeld:</b> $e^{-5t}t^2$</p>
<ol><li>eerst $t^2$: $\frac{2}{s^3}$</li><li>$s$ wordt $s+5$: $\frac{2}{(s+5)^3}$</li></ol>` },
    { title: 'Te laat beginnen', oefen: 'u05.g.delay', ook: 'u05.l3.q4', html: r`
<p>$H(t-p)$ is een schakelaar die pas op tijd $p$ aangaat.</p>
<p>Begint iets $p$ seconden later, dan komt er <b>$e^{-ps}$</b> voor. Dat heet dode tijd.</p>
<p><b>Voorbeeld:</b> $3H(t-2)\,(t-2)$</p>
<p>Zonder uitstel is het $3t$, dus $\frac{3}{s^2}$. Met 2 s uitstel: $e^{-2s}\frac{3}{s^2}$.</p>` },
    { title: 'Let op: niet alles verschoven', oefen: 'u05.g.cut', ook: 'u05.l3.q8', html: r`
<p>Staat er $H(t-4)\cdot 2t$, dan is de schakelaar verschoven maar de $t$ <b>niet</b>.</p>
<p>Truc: vul op de plek van $t$ in: $t+4$.</p>
<ol><li>$2(t+4)=2t+8$</li><li>vertalen: $\frac{2}{s^2}+\frac8s$</li><li>de vertraging ervoor: $e^{-4s}\left(\frac{2}{s^2}+\frac8s\right)$</li></ol>` },
    { title: 'Een blokpuls', oefen: 'u05.g.pulse', html: r`
<p>"5 tussen $t=1$ en $t=3$, verder 0". Dat is: op 1 een stap van 5 <b>aan</b>, op 3 een stap van 5 <b>eraf</b>.</p>
<p>$$F(s)=\frac{5\left(e^{-s}-e^{-3s}\right)}{s}$$</p>` },
    { title: 'Steeds herhalen', oefen: 'u05.g.periodic', ook: 'u05.l3.q6', html: r`
<p>Herhaalt een signaal zich elke $T$ seconden: vertaal <b>één keer</b> en deel door $1-e^{-sT}$.</p>
<p><b>Voorbeeld:</b> blokgolf, 2 s op 5 en 2 s op 0. Dus $T=4$.</p>
<ol><li>één blok: $\frac{5(1-e^{-2s})}{s}$</li><li>herhalen: $\frac{5(1-e^{-2s})}{s(1-e^{-4s})}$</li></ol>` },
    { title: 'De impuls', oefen: 'u05.g.sift', ook: 'u05.l3.q9', html: r`
<p>$\delta(t-1)$ is een oneindig korte tik op $t=1$, met oppervlakte 1.</p>
<p>Integreer je die keer een functie, dan krijg je gewoon <b>de waarde van de functie op dat moment</b>.</p>
<p><b>Voorbeeld:</b> $\int\delta(t-2)(t^2+1)\,dt=2^2+1=5$</p>` },
    { title: 'Impulsrespons', oefen: 'u05.l3.q7', html: r`
<p>Een systeem heeft een <b>overdrachtsfunctie</b> $G(s)$: uitgang gedeeld door ingang.</p>
<p>Geef je het systeem een korte tik, dan is de ingang gewoon 1. De uitgang is dan $G(s)$ zelf.</p>
<p>Dus: $G(s)$ terugvertalen geeft precies de reactie op een tik. Dat heet de <b>impulsrespons</b>.</p>` }
  ];

  T['u05.l4'] = [
    { title: 'Het plan', oefen: 'u05.l4.q4', ook: 'u05.l4.q6', html: r`
<p>Terug naar de tijd. Grote breuken staan niet in de tabel, kleine wel. Dus hak je hem in stukjes:</p>
<ol><li>de noemer ontbinden (de polen zoeken)</li><li>schrijven als losse breuken met onbekende letters $A$, $B$</li><li>$A$ en $B$ uitrekenen</li><li>elk stukje opzoeken in de tabel</li></ol>
<p>Een pool op $-3$ wordt altijd iets met $e^{-3t}$.</p>` },
    { title: 'De afdekmethode', oefen: 'u05.g.cover', ook: 'u05.l4.q8', html: r`
<p>$$\frac{5s+1}{(s+1)(s+2)}=\frac{A}{s+1}+\frac{B}{s+2}$$</p>
<p><b>$A$ vinden:</b></p>
<ol><li>wanneer is $s+1$ nul? Bij $s=-1$</li><li>leg je vinger op $(s+1)$ in de grote breuk</li><li>vul $s=-1$ in bij wat overblijft: $\frac{-5+1}{-1+2}=-4$</li></ol>
<p><b>$B$:</b> vinger op $(s+2)$, $s=-2$: $\frac{-10+1}{-2+1}=9$</p>` },
    { title: 'En dan terug', oefen: 'u05.g.inv2', ook: 'u05.g.pfsteps', html: r`
<p>Met $A=-4$ en $B=9$:</p>
<p>$$F(s)=\frac{-4}{s+1}+\frac{9}{s+2}$$</p>
<p>wordt, met de tabel:</p>
<p>$$f(t)=-4e^{-t}+9e^{-2t}$$</p>
<p>Wil je een waarde, vul dan $t$ in. Bij $t=0{,}2$: $-4\cdot0{,}819+9\cdot0{,}670=2{,}76$.</p>` },
    { title: 'Drie polen', oefen: 'u05.g.pf0', html: r`
<p>Werkt precies zo, ook met een losse $s$ (die is nul bij $s=0$).</p>
<p>$$\frac{24}{s(s+2)(s+4)}=\frac As+\frac{B}{s+2}+\frac{C}{s+4}$$</p>
<ul><li>$s=0$: $A=\frac{24}{2\cdot4}=3$</li><li>$s=-2$: $B=\frac{24}{(-2)\cdot2}=-6$</li><li>$s=-4$: $C=\frac{24}{(-4)\cdot(-2)}=3$</li></ul>` },
    { title: 'Een dubbele pool', oefen: 'u05.g.invrep', ook: 'u05.l4.q5', html: r`
<p>Staat er een kwadraat onder, dan komt er een $t$ bij:</p>
<p>$$\frac{1}{(s+a)^2}\to t\,e^{-at}\qquad\frac{1}{(s+a)^3}\to\frac{t^2}{2}e^{-at}$$</p>
<p><b>Voorbeeld:</b> $\frac{7}{(s+2)^2}$ wordt $7te^{-2t}$.</p>` },
    { title: 'Splitsen bij een dubbele pool', oefen: 'u05.g.reppf', ook: 'u05.l4.q1', html: r`
<p>Je hebt dan <b>twee</b> breuken nodig voor die pool: één met kwadraat en één zonder.</p>
<p><b>Voorbeeld:</b> $\frac{3s+11}{(s+2)^2}$</p>
<ol><li>maak boven ook $(s+2)$: $3s+11=3(s+2)+5$</li><li>delen: $\frac{3}{s+2}+\frac{5}{(s+2)^2}$</li><li>dus $B_1=3$ (bij de gewone) en $B_2=5$ (bij het kwadraat)</li></ol>` },
    { title: 'Dubbele pool met een losse s', ook: 'u05.g.repsimple', html: r`
<p>$$\frac{18}{s(s+3)^2}=\frac As+\frac{B}{s+3}+\frac{C}{(s+3)^2}$$</p>
<ol><li>$A$ met de vinger, $s=0$: $\frac{18}{9}=2$</li><li>$C$ met de vinger op $(s+3)^2$, $s=-3$: $\frac{18}{-3}=-6$</li><li>$B$ is hier gewoon $-A=-2$</li><li>terug: $f(t)=2-2e^{-3t}-6te^{-3t}$</li></ol>
<p>Voor een waarde vul je $t$ in. Bij $t=1$: $1{,}60$.</p>` },
    { title: 'Kwadraat afsplitsen', oefen: 'u05.g.square', ook: 'u05.l4.q2', html: r`
<p><b>Voorbeeld:</b> $s^2+8s+25$ schrijven als $(s+a)^2+\omega^2$</p>
<ol><li>$a$ is de helft van 8: $a=4$</li><li>$\omega^2=25-4^2=9$, dus $\omega=3$</li><li>$(s+4)^2+3^2$</li></ol>` },
    { title: 'Sinus terughalen', oefen: 'u05.g.invsin', ook: 'u05.l4.q3', html: r`
<p>$$\frac{\omega}{s^2+\omega^2}\to\sin\omega t$$</p>
<p>Staat boven niet precies $\omega$, deel dan het getal door $\omega$.</p>
<p><b>Voorbeeld:</b> $\frac{6}{s^2+9}$. Hier is $\omega=3$, en $\frac63=2$. Dus $2\sin 3t$.</p>
<p>Bij $t=0{,}5$: $2\sin(1{,}5)=1{,}99$ (rekenmachine op <b>radialen</b>).</p>` },
    { title: 'Uitdempende trilling terughalen', oefen: 'u05.g.invcplx', ook: 'u05.l4.q7', html: r`
<p><b>Voorbeeld:</b> $\frac{3s+18}{s^2+4s+13}$</p>
<ol><li>onder: $(s+2)^2+3^2$, dus $e^{-2t}$ en een trilling met $3t$</li><li>boven ook met $(s+2)$: $3s+18=3(s+2)+12$</li><li>het stuk met $(s+2)$ geeft cos: $3\cos 3t$</li><li>de rest delen door 3: $\frac{12}{3}=4$, dat geeft $4\sin 3t$</li></ol>
<p>$$f(t)=e^{-2t}(3\cos 3t+4\sin 3t)$$</p>` }
  ];

  T['u05.l5'] = [
    { title: 'Het recept', oefen: 'u05.l5.q1', html: r`
<ol><li>vertaal de hele vergelijking naar $s$ (met de beginwaarden)</li><li>reken $Y(s)$ uit</li><li>splits in kleine breuken</li><li>vertaal terug</li></ol>` },
    { title: 'Eerste orde', oefen: 'u05.l5.q2', ook: 'u05.g.ode1', html: r`
<p><b>Voorbeeld:</b> $\dot y+4y=8$ met $y(0)=5$</p>
<ol><li>vertalen: $(sY-5)+4Y=\frac8s$</li><li>$Y$ samen nemen: $(s+4)Y=\frac8s+5$</li><li>$Y(s)=\frac{5s+8}{s(s+4)}$</li><li>eindwaarde: na lang wachten verandert niets meer, dus $4y=8$, $y=2$</li><li>oplossing: $y=2+3e^{-4t}$ (begint op 5, eindigt op 2)</li><li>bij $t=0{,}5$: $2+3e^{-2}=2{,}41$</li></ol>` },
    { title: 'Overdrachtsfunctie', oefen: 'u05.g.tfode', ook: 'u05.l5.q3 u05.l5.q4 u05.l5.q5 u05.l5.q6', html: r`
<p>Alle beginwaarden nul. Dan is elke punt gewoon een keer $s$.</p>
<p>$$G(s)=\frac{Y}{U}=\frac{\text{wat bij de ingang staat}}{\text{wat bij de uitgang staat}}$$</p>
<p><b>Voorbeeld:</b> $\ddot y+6\dot y+8y=3\dot u+5u$</p>
<ol><li>$(s^2+6s+8)Y=(3s+5)U$</li><li>$G(s)=\frac{3s+5}{s^2+6s+8}$</li></ol>
<p>De uitgang vind je daarna met $Y=G\cdot U$.</p>` },
    { title: 'Tweede orde met een stap', ook: 'u05.g.ode2', html: r`
<p><b>Voorbeeld:</b> $\ddot y+4\dot y+3y=6u$, $u$ is een stap, begin op nul.</p>
<ol><li>$(s^2+4s+3)Y=\frac6s$</li><li>$Y=\frac{6}{s(s+1)(s+3)}$</li><li>afdekken: $A_0=\frac{6}{3}=2$, $A_1=\frac{6}{(-1)\cdot2}=-3$, $A_2=\frac{6}{(-3)(-2)}=1$</li><li>$y(t)=2-3e^{-t}+e^{-3t}$</li></ol>` },
    { title: 'Met beginwaarden', oefen: 'u05.g.ic2', html: r`
<p><b>Voorbeeld:</b> $\ddot y+5\dot y+6y=0$ met $y(0)=1$ en $\dot y(0)=2$</p>
<ol><li>vertalen: $(s^2Y-s-2)+5(sY-1)+6Y=0$</li><li>alles zonder $Y$ naar rechts: $(s^2+5s+6)Y=s+2+5$</li><li>$Y=\frac{s+7}{s^2+5s+6}$</li></ol>` },
    { title: 'Beginwaarden en dan terug', oefen: 'u05.g.homog', html: r`
<p><b>Voorbeeld:</b> $\ddot y+3\dot y+2y=0$, $y(0)=2$, $\dot y(0)=1$. Bereken $y(1)$.</p>
<ol><li>$Y=\frac{2s+7}{(s+1)(s+2)}$</li><li>afdekken: $A=\frac{5}{1}=5$, $B=\frac{3}{-1}=-3$</li><li>$y=5e^{-t}-3e^{-2t}$</li><li>$y(1)=5\cdot0{,}368-3\cdot0{,}135=1{,}43$</li></ol>` },
    { title: 'Een e-macht als ingang', oefen: 'u05.g.expin', html: r`
<p><b>Voorbeeld:</b> $\dot y+2y=6e^{-t}$, $y(0)=0$. Bereken $y(0{,}5)$.</p>
<ol><li>$(s+2)Y=\frac{6}{s+1}$</li><li>$Y=\frac{6}{(s+1)(s+2)}$</li><li>afdekken: $\frac{6}{s+1}-\frac{6}{s+2}$</li><li>$y=6\left(e^{-t}-e^{-2t}\right)$</li><li>$y(0{,}5)=6(0{,}607-0{,}368)=1{,}43$</li></ol>` },
    { title: 'Een tik als ingang', oefen: 'u05.g.impulse', html: r`
<p>Een impuls vertaalt naar $1$, dus $Y(s)=G(s)$.</p>
<p><b>Voorbeeld:</b> $G=\frac{6}{s^2+5s+4}$, bereken $y(0{,}2)$.</p>
<ol><li>onder ontbinden: $(s+1)(s+4)$</li><li>afdekken: $\frac{2}{s+1}-\frac{2}{s+4}$</li><li>$y=2\left(e^{-t}-e^{-4t}\right)$</li><li>$y(0{,}2)=2(0{,}819-0{,}449)=0{,}739$</li></ol>` },
    { title: 'Een sinus als ingang', oefen: 'u05.g.sinein', ook: 'u05.l5.q7', html: r`
<p>Bij $\dot y+ay=b\sin\omega t$ bestaat de oplossing uit een stuk dat wegsterft ($Ae^{-at}$) en een sinus die blijft.</p>
<p><b>Voorbeeld:</b> $\dot y+2y=4\sin 3t$</p>
<p><b>Het stuk $A$:</b> $Y=\frac{4\cdot3}{(s+2)(s^2+9)}$. Vinger op $(s+2)$, $s=-2$: $A=\frac{12}{4+9}=0{,}923$</p>
<p><b>De amplitude van de sinus die blijft:</b></p>
<p>$$\frac{b}{\sqrt{a^2+\omega^2}}=\frac{4}{\sqrt{4+9}}=1{,}11$$</p>` }
  ];

  T['u05.l6'] = [
    { title: 'De eindwaarde', oefen: 'u05.g.fvt', ook: 'u05.l6.q1', html: r`
<p>Waar komt het signaal uit na heel lang wachten? Daarvoor hoef je niet terug te vertalen:</p>
<p>$$f(\infty)=\lim_{s\to0}sF(s)$$</p>
<p>In woorden: <b>keer $s$, en vul dan $s=0$ in</b>.</p>
<p><b>Voorbeeld:</b> $F=\frac{5s^2+2s+24}{s(s^2+3s+6)}$</p>
<ol><li>keer $s$: de losse $s$ onder valt weg</li><li>$s=0$ invullen: $\frac{24}{6}=4$</li></ol>` },
    { title: 'De beginwaarde', oefen: 'u05.g.ivt', ook: 'u05.l6.q2 u05.g.bvsteps', html: r`
<p>$$f(0)=\lim_{s\to\infty}sF(s)$$</p>
<p>Keer $s$, en maak $s$ <b>heel groot</b>. Dan tellen alleen de hoogste machten.</p>
<p><b>Voorbeeld:</b> $F=\frac{5s^2+2s+24}{s(s^2+3s+6)}$</p>
<p>Na keer $s$ blijft van boven $5s^2$ over en van onder $s^2$: $f(0)=5$.</p>
<p>Ezelsbruggetje: <b>begin</b> = $s$ groot, <b>eind</b> = $s$ nul. Precies omgekeerd.</p>` },
    { title: 'Mag het wel?', oefen: 'u05.g.allowed', ook: 'u05.l6.q3 u05.l6.q4 u05.l6.q6 u05.l6.q7', html: r`
<p>De eindwaarde bestaat alleen als het signaal <b>tot rust komt</b>. Kijk naar de polen, nadat je met $s$ hebt vermenigvuldigd: ze moeten allemaal <b>negatief</b> zijn.</p>
<table><tr><th>$F(s)$</th><th>mag het?</th></tr><tr><td>$\frac{3}{s(s+7)}$</td><td>ja</td></tr><tr><td>$\frac{3}{s^2+25}$</td><td>nee: blijft trillen</td></tr><tr><td>$\frac{1}{s(s-2)}$</td><td>nee: pool op +2, groeit eindeloos</td></tr><tr><td>$\frac{1}{s^2}$</td><td>nee: twee keer pool in 0</td></tr></table>` },
    { title: 'Welke mag?', oefen: 'u05.g.pickfvt', html: r`
<p>Streep weg:</p>
<ul><li>een min in $(s-2)$: pool rechts</li><li>$s^2+9$ zonder stuk met alleen $s$: blijft trillen</li><li>$s^2$ als losse factor: dubbele pool in 0</li></ul>
<p>Wat overblijft, met alleen plussen en hoogstens één losse $s$, mag.</p>` },
    { title: 'Eindwaarde na een stap', oefen: 'u05.g.stepfinal', ook: 'u05.l6.q5', html: r`
<p>Snelle regel: <b>eindwaarde = grootte van de stap × $G(0)$</b>.</p>
<p><b>Voorbeeld:</b> stap van 4 in $G=\frac{10}{s^2+3s+5}$</p>
<ol><li>$G(0)=\frac{10}{5}=2$</li><li>$4\cdot2=8$</li></ol>` },
    { title: 'Hoe steil begint hij?', oefen: 'u05.g.slope0', html: r`
<p>Bij $G(s)=\frac{K}{\tau s+1}$ en een stap van grootte $A$ is de helling aan het begin:</p>
<p>$$\dot y(0)=\frac{A\cdot K}{\tau}$$</p>
<p><b>Voorbeeld:</b> $G=\frac{4}{0{,}5s+1}$, stap 3: $\frac{3\cdot4}{0{,}5}=24$.</p>` }
  ];
})();
