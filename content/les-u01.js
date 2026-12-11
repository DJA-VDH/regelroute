/* Lessen vanaf nul: wat is regeltechniek. */
(function () {
  'use strict';
  var r = String.raw;
  var T = DS.teach = DS.teach || {};

  T['u01.l1'] = [
    { title: 'Wat is regelen?', oefen: 'u01.g.isloop', ook: 'u01.l1.q1 u01.l1.q2 u01.l1.q6', html: r`
<p><b>Regelen</b> is: zorgen dat iets vanzelf op de waarde blijft die jij wilt. Je doet drie dingen, steeds opnieuw:</p>
<ol><li><b>meten</b> hoe het nu is</li><li><b>vergelijken</b> met wat je wilt</li><li><b>bijsturen</b></li></ol>
<p>Een thermostaat doet dat: temperatuur meten, vergelijken met 20 graden, verwarming aan of uit.</p>
<p>Een eierwekker of verkeerslicht met een vast schema meet <b>niets</b>. Dat is dus geen regeling met terugkoppeling.</p>
<p>De vraag om jezelf te stellen: <b>wordt het resultaat gemeten en wordt daarop gereageerd?</b></p>` },
    { title: 'Wat wordt er geregeld?', oefen: 'u01.g.pv', ook: 'u01.l1.q3 u01.l1.q5', html: r`
<p>De <b>geregelde grootheid</b> is het ding dat jij op een bepaalde waarde wilt houden.</p>
<table><tr><th>apparaat</th><th>geregelde grootheid</th></tr><tr><td>cruise control</td><td>de snelheid</td></tr><tr><td>thermostaat</td><td>de temperatuur</td></tr><tr><td>vlotter in de wc</td><td>het waterniveau</td></tr><tr><td>stuurautomaat van een schip</td><td>de koers (richting)</td></tr><tr><td>insulinepomp</td><td>de bloedsuiker</td></tr></table>
<p>Soms meet je iets anders dan wat je eigenlijk wilt. ABS meet de wielen om te voorkomen dat je slipt.</p>` },
    { title: 'SISO en MIMO', oefen: 'u01.g.siso', ook: 'u01.l1.q4 u01.l1.q7', html: r`
<ul><li><b>SISO</b> = Single Input, Single Output: <b>één</b> ding sturen, <b>één</b> ding regelen</li><li><b>MIMO</b> = Multiple Input, Multiple Output: <b>meerdere</b> tegelijk</li></ul>
<p>Koelkast: één temperatuur, één motor. Dus SISO.</p>
<p>Drone: vier motoren die samen hoogte en stand regelen. Dus MIMO. Dat is lastiger, omdat ze elkaar beïnvloeden.</p>` }
  ];

  T['u01.l2'] = [
    { title: 'Open lus', oefen: 'u01.g.openclosed', ook: 'u01.l2.q2', html: r`
<p><b>Open lus</b>: je stuurt en kijkt niet wat er gebeurt.</p>
<p>Een sproeier op een tijdklok sproeit 15 minuten, ook als het regent.</p>
<p><b>Gesloten lus</b>: je meet het resultaat en past je aan. Een drone die op 10 meter blijft hangen, meet steeds zijn hoogte.</p>
<p>Let op: meet een apparaat iets anders dan zijn eigen resultaat (een straatlamp die het daglicht meet, niet zijn eigen licht), dan is het toch open lus.</p>` },
    { title: 'De rondgang', oefen: 'u01.l2.q3', ook: 'u01.l2.q1 u01.l2.q4 u01.l2.q6', html: r`
<p>In een gesloten lus gaat het steeds zo rond:</p>
<ol><li>de <b>sensor</b> meet de uitgang</li><li>de <b>comparator</b> vergelijkt die met wat je wilt</li><li>de <b>regelaar</b> berekent wat er moet gebeuren</li><li>de <b>actuator</b> doet het (motor, klep, verwarming)</li></ol>
<p>Het verschil heet de <b>fout</b>: $e=r-z$. Hierin is $r$ wat je wilt en $z$ wat je meet.</p>
<p>Omdat de meting wordt <b>afgetrokken</b>, heet dit tegenkoppeling.</p>` },
    { title: 'Open lus uitrekenen', oefen: 'u01.g.openmodel', html: r`
<p>In open lus vertrouw je op een <b>model</b>: een schatting van wat je apparaat doet.</p>
<p><b>Voorbeeld:</b> je denkt dat 1 cm gaspedaal 50 km/u geeft. Je wilt 100. In werkelijkheid geeft 1 cm 60 km/u.</p>
<ol><li>Wat jij doet: $\frac{100}{50}=2$ cm gas</li><li>Wat er gebeurt: $2\cdot60=120$ km/u</li></ol>
<p>Je zit ernaast en niemand merkt het.</p>` },
    { title: 'Gesloten lus uitrekenen', oefen: 'u01.g.closedgain', ook: 'u01.l2.q5', html: r`
<p>$G$ is wat het apparaat doet, $K$ is hoe hard de regelaar reageert. Met terugkoppeling krijg je:</p>
<p>$$y=\frac{GK}{1+GK}\,r$$</p>
<p><b>Voorbeeld:</b> $G=4$, $K=2$, $r=90$.</p>
<ol><li>$GK=4\cdot2=8$</li><li>$\frac{8}{1+8}=\frac89$</li><li>$y=\frac89\cdot90=80$</li></ol>
<p>De breuk is altijd een beetje kleiner dan 1. Hoe groter $K$, hoe dichter bij 1.</p>` },
    { title: 'Waarom dat zo handig is', oefen: 'u01.g.robust', html: r`
<p>Stel het apparaat slijt en $G$ wordt kleiner. In gesloten lus merk je daar weinig van.</p>
<p><b>Voorbeeld:</b> $G=10$, $K=2$, en $G$ daalt 50% (naar 5). Hoeveel procent daalt $y$?</p>
<ol><li>Eerst: $\frac{20}{21}=0{,}952$</li><li>Daarna: $\frac{10}{11}=0{,}909$</li><li>Daling: $\frac{0{,}952-0{,}909}{0{,}952}\cdot100=4{,}5\%$</li></ol>
<p>Het apparaat is 50% slechter, maar de uitkomst maar 4,5%.</p>` }
  ];

  T['u01.l3'] = [
    { title: 'Wie doet wat', oefen: 'u01.g.roleof', ook: 'u01.l3.q1 u01.l3.q3 u01.l3.q4 u01.l3.q5', html: r`
<p>Neem de verwarming van een kamer:</p>
<table><tr><th>rol</th><th>in de kamer</th></tr><tr><td><b>instelwaarde</b>: wat je wilt</td><td>20 graden</td></tr><tr><td><b>regelaar</b>: beslist</td><td>de thermostaat</td></tr><tr><td><b>actuator</b>: doet het werk</td><td>de cv-ketel</td></tr><tr><td><b>proces</b>: wat je beïnvloedt</td><td>de kamer</td></tr><tr><td><b>geregelde grootheid</b></td><td>de echte temperatuur</td></tr><tr><td><b>sensor</b>: meet</td><td>de temperatuurvoeler</td></tr><tr><td><b>storing</b>: werkt tegen</td><td>een open raam</td></tr></table>
<p>Het verschil tussen <b>proces</b> en <b>grootheid</b>: het proces is het ding (de kamer), de grootheid is het getal (de temperatuur).</p>` },
    { title: 'Zelf de onderdelen aanwijzen', oefen: 'u01.g.part', html: r`
<p>Vraag je bij elk onderdeel af:</p>
<ul><li>Wat <b>wil</b> ik? → instelwaarde</li><li>Wat <b>denkt</b>? (computer, algoritme, thermostaat) → regelaar</li><li>Wat <b>duwt, draait of verwarmt</b>? → actuator</li><li>Welk <b>ding</b> verandert daardoor? → proces</li><li>Wat <b>meet</b>? → sensor</li><li>Wat komt <b>van buiten</b> en zit in de weg? → storing</li></ul>
<p><b>Voorbeeld</b> cruise control: helling = storing, gasklep = actuator, auto = proces, snelheidsmeter = sensor.</p>` },
    { title: 'De fout uitrekenen', oefen: 'u01.g.error', html: r`
<p>$$e=r-z$$</p>
<p>Wat je wilt min wat je meet. Het teken doet ertoe.</p>
<p><b>Voorbeeld:</b> je wilt 50, je meet 58: $e=50-58=-8$. Min betekent: je zit te hoog.</p>` },
    { title: 'De Engelse woorden', oefen: 'u01.l3.q2', html: r`
<table><tr><th>Nederlands</th><th>Engels</th></tr><tr><td>instelwaarde</td><td>setpoint</td></tr><tr><td>storing</td><td>disturbance</td></tr><tr><td>terugkoppeling</td><td>feedback</td></tr><tr><td>regelobject (proces)</td><td>plant</td></tr><tr><td>gever (sensor)</td><td>sensor</td></tr></table>` }
  ];

  T['u01.l4'] = [
    { title: 'Wat je ermee wint', oefen: 'u01.g.advantage', ook: 'u01.l4.q1', html: r`
<table><tr><th>voordeel</th><th>voorbeeld</th></tr><tr><td><b>storingen onderdrukken</b></td><td>kamer blijft warm als het buiten kouder wordt</td></tr><tr><td><b>instelwaarde volgen</b></td><td>een kraan doet precies wat de joystick doet</td></tr><tr><td><b>instabiel proces stabiliseren</b></td><td>een Segway valt niet om</td></tr><tr><td><b>sneller en beter gedrag</b></td><td>een motor is veel vlugger op toeren</td></tr></table>
<p>Vraag: komt er iets <b>van buiten</b> in de weg (storing), <b>verandert jouw wens</b> (volgen), of zou het ding <b>vanzelf omvallen</b> (stabiliseren)?</p>` },
    { title: 'Volgen of storing?', oefen: 'u01.g.servo', ook: 'u01.l4.q5', html: r`
<ul><li><b>Jij</b> verandert wat je wilt (andere temperatuur kiezen) → een nieuwe instelwaarde <b>volgen</b></li><li><b>Iets van buiten</b> gebeurt (helling, open raam, meer waterverbruik) → een storing <b>compenseren</b></li></ul>
<p>Een regeling die steeds een veranderende wens moet volgen heet een <b>servosysteem</b>.</p>` },
    { title: 'Wat het kost', oefen: 'u01.l4.q4', ook: 'u01.l4.q2', html: r`
<ul><li>meer onderdelen: ingewikkelder en duurder</li><li>kans op <b>instabiliteit</b>: te laat of te hard bijsturen en het gaat slingeren, ook als het apparaat zelf rustig was</li><li>je bent afhankelijk van de <b>sensor</b></li></ul>
<p>Volgen kan een regeling juist wel: dat is geen nadeel.</p>` },
    { title: 'Een foute sensor', oefen: 'u01.g.sensorfault', ook: 'u01.l4.q3', html: r`
<p>De regelaar zorgt dat de <b>gemeten</b> waarde klopt. Meet de sensor fout, dan zit de werkelijkheid ernaast, en niemand weet het.</p>
<p><b>Voorbeeld:</b> je stelt 60 graden in. De sensor geeft 2 graden <b>te veel</b> aan.</p>
<ol><li>De regelaar zorgt dat de sensor 60 zegt</li><li>In het echt is het dan $60-2=58$ graden</li></ol>
<p>Geeft hij 2 te <b>weinig</b> aan, dan is het in het echt 62.</p>` }
  ];

  T['u01.l5'] = [
    { title: 'De regulator van Watt', oefen: 'u01.l5.q3', ook: 'u01.l5.q1', html: r`
<p>Op een stoommachine zaten twee draaiende kogels (Watt, 1769). Draait de machine <b>te snel</b>, dan zwaaien de kogels naar buiten en gaat de stoomklep <b>verder dicht</b>. Regelen zonder elektronica.</p>
<p>In 1927 bedacht <b>Black</b> de versterker met tegenkoppeling: om elektronische versterking nauwkeurig en stabiel te maken.</p>
<p><b>Nyquist</b> (1932) bedacht een manier om te zien of een regeling stabiel is.</p>` },
    { title: 'Het verhaal op volgorde', oefen: 'u01.g.historder', ook: 'u01.l5.q2', html: r`
<table><tr><th>jaar</th><th>wat</th></tr><tr><td>1769</td><td>Watt: kogelregulator</td></tr><tr><td>1868</td><td>Maxwell: wiskunde erbij</td></tr><tr><td>1913</td><td>Ford: lopende band</td></tr><tr><td>1927</td><td>Black: versterker met tegenkoppeling</td></tr><tr><td>1932</td><td>Nyquist: stabiliteit</td></tr><tr><td>1952</td><td>computerbestuurde freesmachines (NC)</td></tr><tr><td>1954</td><td>Devol: eerste industriële robot</td></tr><tr><td>1957</td><td>Spoetnik: ruimtevaart</td></tr><tr><td>1970</td><td>toestandsmodellen, optimale regeling</td></tr><tr><td>1980</td><td>robuuste regeltechniek</td></tr><tr><td>1995</td><td>GPS werkt volledig</td></tr><tr><td>1997</td><td>Marsrobot Sojourner</td></tr></table>` },
    { title: 'Jaartallen onthouden', oefen: 'u01.g.histmatch', html: r`
<p>Denk in blokken:</p>
<ul><li><b>stoom</b>: Watt 1769, Maxwell 1868</li><li><b>begin 1900</b>: Ford 1913, Black 1927, Nyquist 1932</li><li><b>jaren 50</b>: freesmachine 1952, robot 1954, Spoetnik 1957</li><li><b>later</b>: toestandsmodellen 1970, robuust 1980, GPS 1995, Mars 1997</li></ul>` },
    { title: 'Zo ontwerp je een regeling', oefen: 'u01.g.design', ook: 'u01.l5.q4 u01.l5.q5', html: r`
<ol><li>regeldoelen vaststellen (waarom?)</li><li>bepalen welke grootheden je regelt (wat?)</li><li>specificaties opstellen (hoe goed?)</li><li>opbouw kiezen: sensor en actuator (waarmee?)</li><li>model maken</li><li>regelaar kiezen</li><li>afstellen en testen</li></ol>
<p>Haal je de eisen niet, dan ga je een paar stappen terug en probeer je opnieuw.</p>` }
  ];
})();
