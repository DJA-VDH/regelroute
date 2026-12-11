/* Lessen vanaf nul: examentraining, per type tentamenvraag. */
(function () {
  'use strict';
  var r = String.raw;
  var T = DS.teach = DS.teach || {};

  T['u18.l1'] = [
    { title: 'Wat mag mee?', oefen: 'u18.l1.q5', html: r`
<ul><li>wel: het digitale <b>formuleblad</b>, kladpapier van de zaal, een gewone wetenschappelijke rekenmachine</li><li>niet: een grafische rekenmachine of eigen aantekeningen</li></ul>` },
    { title: 'Welke formule pak je?', oefen: 'u18.l1.q1', html: r`
<table><tr><th>de vraag</th><th>pak</th></tr><tr><td>waar eindigt het na lange tijd?</td><td>eindwaardestelling</td></tr><tr><td>welke fout blijft over?</td><td>tabel met type 0, 1, 2</td></tr><tr><td>piek in het Bodediagram?</td><td>$\omega_r=\omega_n\sqrt{1-2\zeta^2}$</td></tr><tr><td>terugkoppeling samenvoegen?</td><td>$\frac{G}{1+GH}$</td></tr></table>` },
    { title: 'Van tijd naar s en terug', oefen: 'u18.g.sheetpair', html: r`
<p>Dit staat op het blad. Je hoeft alleen de goede regel te vinden.</p>
<table><tr><th>in de tijd</th><th>met s</th></tr><tr><td>$e^{-at}$</td><td>$\frac{1}{s+a}$</td></tr><tr><td>$1-e^{-at}$</td><td>$\frac{a}{s(s+a)}$</td></tr><tr><td>$at$</td><td>$\frac{a}{s^2}$</td></tr><tr><td>$\sin(at)$</td><td>$\frac{a}{s^2+a^2}$</td></tr><tr><td>$\cos(at)$</td><td>$\frac{s}{s^2+a^2}$</td></tr></table>
<p><b>Voorbeeld:</b> $\frac{5}{s^2+25}$ is $\sin(5t)$.</p>` },
    { title: 'Eerst de goede vorm', oefen: 'u18.l1.q3', ook: 'u18.l1.q2', html: r`
<p>Het blad wil dat onder met een <b>kale</b> $s^2$ begint. Deel dus boven en onder door het getal ervoor.</p>
<p><b>Voorbeeld:</b> $\frac{12}{3s^2+6s+15}$ wordt $\frac{4}{s^2+2s+5}$.</p>
<p>Het blad rekent met 1 boven. Staat er 4, doe je antwoord dan keer 4.</p>` },
    { title: 'Welk geval?', oefen: 'u18.g.case', ook: 'u18.l1.q4', html: r`
<p>Bij $s^2+as+b$:</p>
<ol><li>$\omega_n=\sqrt b$</li><li>$\zeta=\frac{a}{2\omega_n}$</li></ol>
<table><tr><th>$\zeta$</th><th>geval</th><th>polen</th></tr><tr><td>0</td><td>ongedempt</td><td>blijft slingeren</td></tr><tr><td>tussen 0 en 1</td><td>ondergedempt</td><td>complex paar, slingert uit</td></tr><tr><td>1</td><td>kritisch gedempt</td><td>twee gelijke</td></tr><tr><td>boven 1</td><td>overgedempt</td><td>twee verschillende</td></tr></table>` },
    { title: 'De blijvende fout', oefen: 'u18.g.esscell', html: r`
<ol><li>type = aantal losse $s$-en onder</li><li>kijk in de tabel</li></ol>
<table><tr><th></th><th>stap</th><th>helling</th></tr><tr><td>type 0</td><td>$\frac{1}{1+K}$</td><td>∞</td></tr><tr><td>type 1</td><td>0</td><td>$\frac{1}{K}$</td></tr></table>
<p>$K$ is wat overblijft als je de losse $s$ wegstreept en $s=0$ invult.</p>` },
    { title: 'Reactie op een tik', oefen: 'u18.g.impulse', html: r`
<p>Voor $\frac{K}{s^2+as+b}$ die slingert:</p>
<ol><li>$\sigma=\frac a2$</li><li>$\omega_d=\sqrt{b-\sigma^2}$</li><li>$y=\frac{K}{\omega_d}\,e^{-\sigma t}\sin(\omega_d t)$</li></ol>
<p><b>Voorbeeld:</b> $\frac{8}{s^2+2s+17}$ op $t=0{,}5$.</p>
<ol><li>$\sigma=1$, $\omega_d=4$</li><li>$y=2e^{-0{,}5}\sin 2=1{,}10$</li></ol>
<p>Rekenmachine op <b>radialen</b>!</p>` }
  ];

  T['u18.l2'] = [
    { title: 'De tentamenvraag: massa met veer', oefen: 'u18.l2.q1', html: r`
<p>Een massa hangt met een veer en een demper aan punt B. Je beweegt B, wat doet de massa? Altijd deze stappen:</p>
<ol><li>de vergelijking met $s$ schrijven</li><li>uitgang delen door ingang</li><li>de ingang invullen</li><li>$\omega_n$ en $\zeta$ bepalen</li><li>terug naar de tijd met het formuleblad</li></ol>` },
    { title: 'Met s schrijven', ook: 'u18.l2.q3', html: r`
<p>$\ddot y$ wordt $s^2Y$, $\dot y$ wordt $sY$, $y$ wordt $Y$.</p>
<p>$m\ddot y+b\dot y+ky=kx$ wordt:</p>
<p>$$(ms^2+bs+k)Y=kX$$</p>
<p>Dus:</p>
<p>$$\frac YX=\frac{k}{ms^2+bs+k}$$</p>` },
    { title: 'Welke ingang?', oefen: 'u18.l2.q2', ook: 'u18.l2.q4', html: r`
<table><tr><th>in het verhaal</th><th>ingang</th><th>met s</th></tr><tr><td>korte tik, heen en meteen terug</td><td>impuls $\delta(t)$</td><td>$X=1$</td></tr><tr><td>verspringt en blijft daar</td><td>stap</td><td>$X=\frac{\text{grootte}}{s}$</td></tr></table>
<p>Bij een stap op B komt de massa uiteindelijk precies even ver als B.</p>` },
    { title: 'Een tik: helemaal uitrekenen', oefen: 'u18.l2.q5', ook: 'u18.g.msdimp', html: r`
<p><b>Voorbeeld:</b> $m=1$, $b=6$, $k=25$, korte tik.</p>
<ol><li>$\frac YX=\frac{25}{s^2+6s+25}$ en $X=1$</li><li>$\omega_n=\sqrt{25}=5$</li><li>$\zeta=\frac{6}{2\cdot5}=0{,}6$</li><li>$\sigma=\frac62=3$ (hoe snel het uitsterft: $\frac{b}{2m}$)</li><li>$\omega_d=\sqrt{25-9}=4$</li><li>$y=\frac{25}{4}e^{-3t}\sin(4t)$</li></ol>
<p>Is $m$ niet 1, deel dan eerst alles door $m$.</p>` },
    { title: 'Als het niet slingert', oefen: 'u18.g.msdover', html: r`
<p>Kun je onder ontbinden in twee gewone factoren, dan zijn het twee e-machten.</p>
<p><b>Voorbeeld:</b> $\frac{12}{s^2+7s+12}$</p>
<ol><li>ontbinden: $(s+3)(s+4)$</li><li>verschil tussen de twee getallen: $4-3=1$</li><li>getal boven delen door dat verschil: $\frac{12}{1}=12$</li><li>$y=12(e^{-3t}-e^{-4t})$</li></ol>
<p>Eerst de e-macht met het kleinste getal, min die met het grootste.</p>` },
    { title: 'Een stap: eind en hoogste punt', ook: 'u18.g.msdstep', html: r`
<p><b>Voorbeeld:</b> $m=1$, $b=6$, $k=25$, B verspringt 4 cm.</p>
<ol><li>eind: 4 cm (net zo ver als B)</li><li>$\sigma=3$ en $\omega_d=4$</li><li>eerste piek: $t=\frac{\pi}{\omega_d}=0{,}785$ s</li><li>te ver: $e^{-\sigma t}=e^{-2{,}36}=0{,}095$</li><li>hoogste punt: $4\cdot1{,}095=4{,}38$ cm</li></ol>` },
    { title: 'Met een kracht', ook: 'u18.g.msdforce', html: r`
<p>Nu duwt er een kracht $F$. Boven staat dan gewoon 1:</p>
<p>$$\frac YF=\frac{1}{ms^2+bs+k}$$</p>
<p><b>Voorbeeld:</b> $m=2$, $b=8$, $k=50$, kracht 10 N.</p>
<ol><li>$\frac{1}{2s^2+8s+50}$</li><li>uiteindelijk: $\frac Fk=\frac{10}{50}=0{,}2$ m</li><li>$\zeta=\frac{b}{2\sqrt{km}}=\frac{8}{2\cdot10}=0{,}4$</li></ol>` },
    { title: 'De goede grafiek', oefen: 'u18.g.msdsketch', html: r`
<p>Een <b>tik</b> bij weinig demping: begint op 0, slingert rond 0 en dooft uit.</p>
<p>Een grafiek die bij 1 eindigt, hoort bij een stap, niet bij een tik.</p>` }
  ];

  T['u18.l3'] = [
    { title: 'De tentamenvraag: een regelkring', oefen: 'u18.l3.q1', ook: 'u18.l3.q5', html: r`
<p>Een proces $\frac{K}{\tau s+1}$ met een regelaar ervoor, teruggekoppeld.</p>
<ul><li><b>P</b>: altijd een klein beetje fout over. Meer versterking: sneller en minder fout</li><li><b>PI</b>: fout wordt nul</li></ul>` },
    { title: 'Met een P-regelaar', ook: 'u18.g.clp', html: r`
<p><b>Voorbeeld:</b> $K_p=4$, proces $\frac{2}{3s+1}$, stap van 1.</p>
<ol><li>samen boven: $4\cdot2=8$</li><li>onder: oude onderkant plus 8: $3s+9$</li><li>$\frac YR=\frac{8}{3s+9}$</li><li>eindwaarde ($s=0$): $\frac89$</li><li>snelheid: onder gedeeld door het getal voor $s$: $\frac93=3$</li><li>$y=\frac89(1-e^{-3t})$</li><li>fout: $1-\frac89=\frac19=0{,}11$</li></ol>` },
    { title: 'Waar eindigt hij?', oefen: 'u18.g.clfinal', html: r`
<ul><li><b>PI</b>: precies op de wens</li><li><b>P</b>: wens keer $\frac{K_pK}{1+K_pK}$</li></ul>
<p><b>Voorbeeld:</b> P, $K_p=2$, $K=4$, wens 18: $18\cdot\frac89=16$.</p>` },
    { title: 'PI als één breuk', oefen: 'u18.l3.q2', ook: 'u18.l3.q3', html: r`
<p>$$K_p+\frac{K_i}{s}=\frac{K_ps+K_i}{s}$$</p>
<p>Door die losse $s$ onder is het samen <b>type 1</b>.</p>` },
    { title: 'Met een PI-regelaar', ook: 'u18.g.clpi', html: r`
<p><b>Voorbeeld:</b> $K_p=2$, $K_i=4$, proces $\frac{3}{2s+1}$.</p>
<ol><li>regelaar: $\frac{2s+4}{s}$</li><li>keer proces: $\frac{6s+12}{s(2s+1)}$</li><li>gesloten: onder plus boven: $\frac{6s+12}{2s^2+7s+12}$</li><li>type: 1 (één losse $s$)</li><li>fout bij een stap: 0</li><li>eindwaarde: $\frac{12}{12}=1$</li><li>fout bij een helling: $\frac{1}{K\cdot K_i}=\frac{1}{3\cdot4}=0{,}083$</li></ol>` },
    { title: 'Fout bij een helling', oefen: 'u18.g.clramp', ook: 'u18.l3.q4', html: r`
<p>Met PI:</p>
<p>$$e=\frac{1}{K\cdot K_i}$$</p>
<p><b>Voorbeeld:</b> proces $\frac{5}{3s+1}$, $K_i=2$: $\frac{1}{10}=0{,}1$.</p>
<p>Zonder I (type 0) groeit de fout bij een helling eindeloos.</p>` },
    { title: 'Kp kiezen', oefen: 'u18.g.cldesign', html: r`
<p><b>Een bepaalde fout.</b> $\frac{1}{1+K_pK}=$ de fout. Voorbeeld: 5% met $K=2$: $1+2K_p=20$, dus $K_p=9{,}5$.</p>
<p><b>Zoveel keer zo snel.</b> $1+K_pK=$ dat aantal. Voorbeeld: 5 keer met $K=2$: $K_p=2$.</p>` }
  ];

  T['u18.l4'] = [
    { title: 'De tentamenvraag: een filter', oefen: 'u18.l4.q1', ook: 'u18.l4.q2', html: r`
<ul><li><b>laagdoorlaat</b>: laat langzame signalen door. Spoel in de weg, of condensator naar ground</li><li><b>hoogdoorlaat</b>: laat snelle door. Condensator in de weg (die houdt gelijkspanning tegen)</li></ul>` },
    { title: 'Onderdelen met s', oefen: 'u18.l4.q3', html: r`
<table><tr><th>onderdeel</th><th>"weerstand"</th></tr><tr><td>weerstand</td><td>$R$</td></tr><tr><td>spoel</td><td>$sL$</td></tr><tr><td>condensator</td><td>$\frac{1}{sC}$</td></tr></table>
<p>Dan reken je als een spanningsdeler: het deel waarover je meet, gedeeld door alles samen.</p>` },
    { title: 'Hz en rad/s', oefen: 'u18.l4.q4', html: r`
<p>$$\omega=2\pi f$$</p>
<p>10 kHz is dus 62 832 rad/s. Vergeet die $2\pi$ niet.</p>` },
    { title: 'RL-filter: R uitrekenen', ook: 'u18.l4.q5', html: r`
<p>$$R=2\pi f_c L$$</p>
<p><b>Voorbeeld:</b> 1 kHz met 10 mH: $6283\cdot0{,}01=62{,}8$ Ω.</p>` },
    { title: 'RL: de hele vraag', ook: 'u18.g.rl', html: r`
<ol><li>overdracht: $\frac{R/L}{s+R/L}$</li><li>weerstand: $R=2\pi f_cL$</li><li>reactie op een stap: $1-e^{-\frac RL t}$</li><li>63% is bereikt na $\tau=\frac LR$</li></ol>
<p><b>Voorbeeld:</b> $L=10$ mH, $R=62{,}8$ Ω: $\tau=0{,}000159$ s = 159 µs.</p>` },
    { title: 'RC: de hele vraag', ook: 'u18.g.rc', html: r`
<ol><li>overdracht: $\frac{1}{1+sRC}$</li><li>weerstand: $R=\frac{1}{2\pi f_cC}$</li><li>na een stap, op $t=3\tau$: <b>95%</b> van de stap</li></ol>
<p><b>Voorbeeld:</b> 100 nF, 1 kHz, stap 10 V.</p>
<ol><li>$R=\frac{1}{6283\cdot0{,}0000001}=1592$ Ω</li><li>na $3\tau$: 9,5 V</li></ol>` },
    { title: 'Hoogdoorlaat na een stap', oefen: 'u18.g.hp', html: r`
<p>Die springt mee en zakt dan weer naar nul:</p>
<p>$$u=U\cdot e^{-t/RC}$$</p>
<p><b>Voorbeeld:</b> 10 kΩ, 1 µF, stap 6 V, na 20 ms.</p>
<ol><li>$RC=10$ ms</li><li>$u=6e^{-2}=0{,}81$ V</li></ol>` },
    { title: 'fc of L zoeken', oefen: 'u18.g.compfc', html: r`
<p>$$f_c=\frac{R}{2\pi L}\qquad L=\frac{R}{2\pi f_c}$$</p>
<p><b>Voorbeeld:</b> 100 Ω en 2 mH: $\frac{100}{2\pi\cdot0{,}002}=7958$ Hz.</p>
<p>Let op de eenheden: mH is $0{,}001$, µH is $0{,}000001$.</p>` }
  ];

  T['u18.l5'] = [
    { title: 'De tentamenvraag: demping', oefen: 'u18.l5.q1', ook: 'u18.l5.q3', html: r`
<p>Bij $\frac{1}{s^2+as+b}$:</p>
<ul><li>$\omega_n=\sqrt b$ (de <b>wortel</b> van $b$)</li><li>$\zeta=\frac{a}{2\sqrt b}$</li></ul>
<p>Maak je $a$ twee keer zo groot, dan wordt $\zeta$ dat ook.</p>` },
    { title: 'a kiezen', ook: 'u18.l5.q4', html: r`
<p>Draai de formule om:</p>
<p>$$a=2\zeta\sqrt b$$</p>
<p><b>Voorbeeld:</b> $b=900$ en je wilt $\zeta=0{,}5$: $a=2\cdot0{,}5\cdot30=30$.</p>` },
    { title: 'De piek, in Hz', oefen: 'u18.l5.q2', ook: 'u18.g.zeta', html: r`
<p>$$\omega_r=\omega_n\sqrt{1-2\zeta^2}\qquad f_r=\frac{\omega_r}{2\pi}$$</p>
<p><b>Voorbeeld:</b> $s^2+as+900$, $\zeta=0{,}5$.</p>
<ol><li>$a=30$</li><li>$\omega_r=30\sqrt{0{,}5}=21{,}2$</li><li>$f_r=3{,}38$ Hz</li></ol>` },
    { title: 'Staat er een getal voor s²?', ook: 'u18.g.zetaback', html: r`
<p>Eerst alles daardoor delen.</p>
<p><b>Voorbeeld:</b> $\frac{75}{3s^2+12s+75}$</p>
<ol><li>delen door 3: onder $s^2+4s+25$</li><li>$\omega_n=5$</li><li>$\zeta=\frac{4}{10}=0{,}4$</li><li>$\omega_r=5\sqrt{0{,}68}=4{,}12$</li><li>$f_r=0{,}66$ Hz</li></ol>` },
    { title: 'Is er een piek?', oefen: 'u18.g.hasres', html: r`
<p>Alleen als $\zeta\lt0{,}707$.</p>
<p><b>Voorbeeld:</b> $s^2+2s+9$: $\zeta=\frac{2}{6}=0{,}33$, dus ja.</p>` },
    { title: 'RLC-kring', oefen: 'u18.g.rlc', html: r`
<ol><li>$\omega_n=\frac{1}{\sqrt{LC}}$</li><li>$R=2\zeta\,\omega_n L$</li></ol>
<p><b>Voorbeeld:</b> 10 mH, 1 µF, $\zeta=0{,}5$.</p>
<ol><li>$\omega_n=10\,000$</li><li>$R=2\cdot0{,}5\cdot10\,000\cdot0{,}01=100$ Ω</li></ol>` }
  ];
})();
