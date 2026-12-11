/* Lessen vanaf nul: Python. */
(function () {
  'use strict';
  var r = String.raw;
  var T = DS.teach = DS.teach || {};

  /* ============ u16.l1 basis ============ */
  T['u16.l1'] = [
    { title: 'Een variabele', oefen: 'u16.l1.q8', html: r`
<p>Een <b>variabele</b> is een doosje met een naam, waar iets in zit.</p>
<pre>x = 5            # een geheel getal
v = 3.14         # een kommagetal
aan = True       # waar of niet waar
naam = "motor"   # tekst
rij = [1, 2]     # een lijst</pre>
<table><tr><th>soort</th><th>naam in Python</th></tr><tr><td>geheel getal</td><td><code>int</code></td></tr><tr><td>kommagetal</td><td><code>float</code></td></tr><tr><td>tekst</td><td><code>str</code></td></tr><tr><td>waar/niet waar</td><td><code>bool</code></td></tr><tr><td>lijst</td><td><code>list</code></td></tr></table>
<p>Anders dan in C:</p>
<ul><li>je zegt niet welk soort het is</li><li>geen puntkomma, en inspringen in plaats van accolades</li><li>niet eerst compileren, en geen <code>main()</code> nodig</li><li>geen <code>x++</code> (schrijf <code>x += 1</code>) en geen <code>do … while</code></li></ul>` },
    { title: 'Rekenen', oefen: 'u16.g.ops', ook: 'u16.l1.q2 u16.l1.q3', html: r`
<pre>7 / 2     # 3.5   gewoon delen
7 // 2    # 3     hoe vaak past 2 erin
7 % 2     # 1     wat er overblijft
7 ** 2    # 49    tot de macht 2</pre>
<p><code>/</code> geeft altijd een kommagetal, ook bij <code>10 / 5</code> (dat is <code>2.0</code>).</p>
<p><code>print(a, b)</code> zet de twee uitkomsten naast elkaar met een spatie ertussen.</p>` },
    { title: 'Welk soort komt eruit?', oefen: 'u16.g.type', html: r`
<table><tr><th>code</th><th>soort</th><th>waarom</th></tr><tr><td><code>9 / 3</code></td><td>float</td><td><code>/</code> altijd</td></tr><tr><td><code>9 // 2</code></td><td>int</td><td>heel delen</td></tr><tr><td><code>4 * 1.5</code></td><td>float</td><td>er zit een kommagetal in</td></tr><tr><td><code>5 &gt; 2</code></td><td>bool</td><td>vergelijken</td></tr><tr><td><code>"x" == "y"</code></td><td>bool</td><td>vergelijken</td></tr><tr><td><code>"ab" * 2</code></td><td>str</td><td>blijft tekst</td></tr><tr><td><code>len("hoi")</code></td><td>int</td><td>aantal letters</td></tr><tr><td><code>None</code></td><td>NoneType</td><td>"niets"</td></tr></table>
<p><code>int( )</code>, <code>float( )</code> en <code>str( )</code> geven precies wat hun naam zegt.</p>` },
    { title: 'Omzetten naar een heel getal', oefen: 'u16.g.intround', ook: 'u16.l1.q7', html: r`
<pre>int(3.9)     # 3   hakt de rest eraf
round(3.9)   # 4   rondt af
int(7.2)     # 7
round(7.2)   # 7</pre>
<p><code>int</code> rondt <b>niet</b> af. Hij gooit alles achter de komma weg, ook bij min: <code>int(-6.5)</code> is <code>-6</code>.</p>
<p>Zit het precies op de helft, dan kiest <code>round</code> het <b>even</b> getal:</p>
<pre>round(2.5)    # 2
round(3.5)    # 4
round(-6.5)   # -6</pre>` },
    { title: 'Tekst plakken of optellen', oefen: 'u16.g.strmul', ook: 'u16.l1.q4', html: r`
<p><code>+</code> doet bij tekst iets anders dan bij getallen:</p>
<pre>"4" + "2"    # "42"  plakken
 4  +  2     # 6     optellen</pre>
<p>Tekst keer een getal herhaalt de tekst:</p>
<pre>"7" * 3      # "777"</pre>
<p>Mixen met <code>+</code> mag niet: <code>"4" + 2</code> geeft een fout (<code>TypeError</code>). Zet eerst om:</p>
<pre>str(2)     # "2"   getal wordt tekst
int("4")   # 4     tekst wordt getal</pre>` },
    { title: 'Invoer en f-strings', oefen: 'u16.g.fstring', ook: 'u16.l1.q1 u16.l1.q6', html: r`
<p><code>input()</code> geeft <b>altijd tekst</b>. Wil je rekenen, zet er dan <code>float( )</code> of <code>int( )</code> omheen:</p>
<pre>v = float(input("Spanning: "))</pre>
<p>Een <b>f-string</b> zet een variabele in een zin:</p>
<pre>v = 1.23456
print(f"Spanning: {v:.2f} V")
# Spanning: 1.23 V</pre>
<p><code>:.2f</code> betekent: 2 cijfers achter de komma.</p>` },
    { title: 'Kiezen met if', oefen: 'u16.g.ifelif', ook: 'u16.l1.q5', html: r`
<pre>if x &lt; 20:
    print("laag")
elif x &lt;= 90:
    print("normaal")
else:
    print("hoog")</pre>
<p>Python loopt van boven naar beneden en doet <b>alleen het eerste</b> blok dat klopt.</p>
<ul><li><code>x = 5</code>: eerste klopt, dus "laag"</li><li><code>x = 50</code>: eerste niet, tweede wel, dus "normaal"</li><li><code>x = 200</code>: geen van beide, dus "hoog"</li></ul>
<p>De ingesprongen regels horen bij de <code>if</code>.</p>` },
    { title: 'Herhalen met while', oefen: 'u16.g.while', html: r`
<p><code>while</code> herhaalt <b>zolang</b> iets waar is.</p>
<pre>x = 0
n = 0
while x &lt; 6:
    x += 2     # x wordt 2 groter
    n += 1     # tel de rondjes
print(x, n)    # 6 3</pre>
<table><tr><th>rondje</th><th>x</th><th>n</th></tr><tr><td>1</td><td>2</td><td>1</td></tr><tr><td>2</td><td>4</td><td>2</td></tr><tr><td>3</td><td>6</td><td>3</td></tr></table>
<p>Daarna is <code>6 &lt; 6</code> niet waar, dus stopt hij.</p>` }
  ];

  /* ============ u16.l2 strings ============ */
  T['u16.l2'] = [
    { title: 'Tekst is een rij tekens', oefen: 'u16.g.index', ook: 'u16.l2.q1', html: r`
<p>Elke letter heeft een nummer. Tellen begint bij <b>0</b>.</p>
<pre>s = "motor"
#    01234
s[0]     # "m"
s[2]     # "t"
s[-1]    # "r"   -1 is de laatste
s[-2]    # "o"   één voor de laatste
len(s)   # 5     aantal letters</pre>
<p>Je kunt een letter niet los veranderen: <code>s[0] = "k"</code> geeft een fout.</p>` },
    { title: 'Een stuk eruit knippen', oefen: 'u16.g.slice', ook: 'u16.l2.q4 u16.l2.q6', html: r`
<p><code>s[begin:eind]</code> pakt een stuk. Het begin doet mee, het <b>eind niet</b>.</p>
<pre>s = "abcdefgh"
s[1:4]   # "bcd"
s[:3]    # "abc"  vanaf het begin
s[5:]    # "fgh"  tot het einde
s[-2:]   # "gh"   de laatste twee
s[2:-3]  # "cde"  de laatste drie niet</pre>` },
    { title: 'Stappen, en achteruit', oefen: 'u16.g.slicestep', ook: 'u16.l2.q2 u16.g.whichslice', html: r`
<p>Een derde getal is de stapgrootte.</p>
<pre>s = "abcdefgh"
#    01234567
s[0:7:2]    # "aceg"  steeds 2 verder
s[1:8:3]    # "beh"
s[6:0:-2]   # "gec"   achteruit
s[::-1]     # alles omgekeerd</pre>
<p>Staat er geen eind bij een stap achteruit, zoals <code>s[6::-2]</code>, dan loopt hij tot en met de eerste letter: <code>"geca"</code>.</p>` },
    { title: 'Handige bewerkingen', oefen: 'u16.g.methods', ook: 'u16.l2.q5', html: r`
<pre>s = " Hoek "
s.strip()    # "Hoek"   spaties weg
s.upper()    # " HOEK "
s.lower()    # " hoek "</pre>
<p>Ze maken een <b>nieuwe</b> tekst. <code>s</code> zelf verandert niet, tenzij je het opslaat: <code>s = s.strip()</code></p>` },
    { title: 'Splitsen en samenvoegen', oefen: 'u16.g.splitjoin', ook: 'u16.l2.q3', html: r`
<pre>regel = "id:t:adc"
delen = regel.split(":")
# ["id", "t", "adc"]
len(delen)           # 3
"-".join(delen)      # "id-t-adc"
delen[2:]            # ["adc"]</pre>
<p><code>split</code> knipt bij elk scheidingsteken. <code>join</code> plakt de stukken weer aan elkaar.</p>` }
  ];

  /* ============ u16.l3 lijsten en functies ============ */
  T['u16.l3'] = [
    { title: 'Lijsten', oefen: 'u16.g.listops', ook: 'u16.l3.q4 u16.l3.q6', html: r`
<p>Een lijst is een rij dingen die je kunt aanpassen.</p>
<pre>a = [1, 2, 3]
a.append(4)      # [1, 2, 3, 4]
a.insert(1, 9)   # [1, 9, 2, 3, 4]
a.pop()          # laatste eraf
a.remove(9)      # eerste 9 eruit
# nu: [1, 2, 3]</pre>
<p><code>insert(1, 9)</code> betekent: zet 9 op plek 1 (de tweede plek).</p>` },
    { title: 'Sorteren: let op', oefen: 'u16.g.sorting', ook: 'u16.l3.q1', html: r`
<pre>L = [3, 1, 2]
M = L.sort()
print(L)   # [1, 2, 3]
print(M)   # None</pre>
<p><code>.sort()</code> sorteert de lijst zelf en geeft <b>niets</b> terug (<code>None</code>).</p>
<p>Wil je een nieuwe lijst, gebruik dan <code>M = sorted(L)</code>.</p>` },
    { title: 'range: een rij getallen', oefen: 'u16.g.range', html: r`
<p><code>range(begin, eind, stap)</code>. Het eind doet <b>niet</b> mee.</p>
<pre>list(range(4))          # [0, 1, 2, 3]
list(range(2, 6))       # [2, 3, 4, 5]
list(range(5, 17, 4))   # [5, 9, 13]</pre>` },
    { title: 'Tellen in een lus', oefen: 'u16.g.threshold', html: r`
<pre>hoeken = [40, 60, 70]
n = 0
totaal = 0
for h in hoeken:
    if h &gt; 50:
        n += 1
        totaal += h
print(n, totaal)   # 2 130</pre>
<p><code>for h in hoeken</code> pakt de getallen één voor één. Alleen als <code>h</code> boven 50 is, tel je hem mee.</p>` },
    { title: 'Een lijst maken in één regel', oefen: 'u16.g.comprehension', html: r`
<pre>r = [x * 3 for x in range(6)
     if x % 2 == 0]
print(r)   # [0, 6, 12]</pre>
<p>Lees het van achteren:</p>
<ol><li><code>range(6)</code>: 0 t/m 5</li><li><code>if x % 2 == 0</code>: alleen de even: 0, 2, 4</li><li><code>x * 3</code>: elk keer 3: 0, 6, 12</li></ol>` },
    { title: 'enumerate: met nummers', oefen: 'u16.g.enumerate', html: r`
<pre>letters = ["a", "b", "c"]
for i, w in enumerate(letters, start=5):
    print(f"{i}{w}", end=" ")
# 5a 6b 7c</pre>
<p>Je krijgt per ronde een nummer <code>i</code> en de waarde <code>w</code>. <code>end=" "</code> zorgt dat alles op één regel komt.</p>` },
    { title: 'Een eigen functie', oefen: 'u16.g.defaults', ook: 'u16.l3.q7', html: r`
<pre>def schaal(w, factor=6, offset=0):
    return w * factor + offset

schaal(8)             # 48
schaal(8, 4)          # 32
schaal(8, offset=3)   # 51</pre>
<p><code>factor=6</code> is een <b>standaardwaarde</b>: geef je niets mee, dan is het 6.</p>` },
    { title: 'print is niet return', oefen: 'u16.g.retprint', ook: 'u16.l3.q3', html: r`
<ul><li><code>print</code> laat iets <b>zien</b></li><li><code>return</code> geeft iets <b>terug</b> zodat je ermee verder kunt</li></ul>
<pre>def f(x):
    print(x * 3, end=" ")

y = f(7)      # print 21
print(y)      # print None</pre>
<p>Zonder <code>return</code> komt er niets terug: <code>None</code>.</p>` },
    { title: 'Binnen en buiten een functie', oefen: 'u16.g.scope', ook: 'u16.l3.q8', html: r`
<pre>x = 4

def f():
    x = 31       # een andere x
    return x + 5

print(f(), x)    # 36 4</pre>
<p>De <code>x</code> in de functie bestaat alleen daar. De <code>x</code> buiten blijft 4.</p>
<p>Geef gegevens daarom door via de haakjes en <code>return</code>.</p>` },
    { title: 'Twee dingen wisselen', oefen: 'u16.g.swap', ook: 'u16.l3.q2', html: r`
<pre>a, b = 9, 5
a, b = b, a + b
# nu a = 5 en b = 14</pre>
<p>Python rekent <b>eerst de hele rechterkant uit met de oude waarden</b>, en vult daarna pas in.</p>
<p>In een lus doe je dit gewoon een paar keer achter elkaar. Na nog een keer is het a = 14 en b = 19.</p>
<p>Een rij met ronde haken, <code>(9, 5)</code>, heet een tuple. Die kun je niet meer aanpassen.</p>` },
    { title: 'Dictionary: opzoeken op naam', oefen: 'u16.g.dict', ook: 'u16.l3.q5', html: r`
<pre>p = {"kaas": 9, "kip": 11}
p["ui"] = 7        # erbij
p["kaas"] = 8      # aanpassen
del p["kip"]       # weg
len(p)             # 2
sum(p.values())    # 15
"kip" in p         # False</pre>
<p>Links van de dubbele punt de naam (key), rechts de waarde. Een lijst kan geen key zijn.</p>` }
  ];

  /* ============ u16.l4 modules, bestanden, fouten ============ */
  T['u16.l4'] = [
    { title: 'Code van anderen gebruiken', oefen: 'u16.l4.q2', ook: 'u16.l4.q5', html: r`
<pre>import random
from math import sqrt
import numpy as np</pre>
<ul><li><b>module</b>: één Python-bestand met functies</li><li><b>package</b>: een bundel modules</li><li><b>pip</b>: het programma dat packages installeert</li><li><b>virtual environment</b>: een eigen map met packages per project</li></ul>
<p>Noem je eigen bestand nooit <code>random.py</code> of <code>csv.py</code>. Dan importeert Python jouw bestand in plaats van het echte.</p>` },
    { title: 'Zelf draaien of importeren', oefen: 'u16.g.name', ook: 'u16.l4.q1', html: r`
<p>Bij <code>import</code> voert Python het hele andere bestand uit. Behalve wat achter deze regel staat:</p>
<pre># sensor.py
print("A")

if __name__ == "__main__":
    print("Q")</pre>
<ul><li>Start je <code>sensor.py</code> zelf: je ziet A en Q</li><li>Doe je <code>import sensor</code> in een ander bestand: alleen A</li></ul>` },
    { title: 'Willekeurige getallen', oefen: 'u16.g.randint', ook: 'u16.l4.q6', html: r`
<pre>random.uniform(1, 6)   # kommagetal
random.randint(1, 6)   # heel getal
random.seed(7)         # vast begin</pre>
<p>Bij <code>randint(1, 6)</code> doen <b>allebei</b> de grenzen mee: 1 kan, 6 kan, 7 niet.</p>
<p>Bij <code>range(1, 6)</code> doet de 6 juist <b>niet</b> mee.</p>
<p>Met een vaste seed krijg je elke keer dezelfde reeks.</p>` },
    { title: 'Bestanden schrijven', oefen: 'u16.g.filemode', ook: 'u16.l4.q3 u16.l4.q4', html: r`
<pre>with open("log.txt", "w") as f:
    f.write("start ")</pre>
<table><tr><th>letter</th><th>wat er gebeurt</th></tr><tr><td><code>"w"</code></td><td>schrijven, <b>wist eerst alles</b></td></tr><tr><td><code>"a"</code></td><td>erachter plakken</td></tr><tr><td><code>"r"</code></td><td>lezen</td></tr></table>
<p>Eerst "w" met <code>start</code>, dan "a" met <code>ok</code>: in het bestand staat <code>start ok</code>. Daarna weer "w" met <code>stop</code>: alleen <code>stop</code>.</p>
<p><code>with</code> sluit het bestand vanzelf.</p>` },
    { title: 'Fouten opvangen', oefen: 'u16.g.tryexcept', ook: 'u16.l4.q7', html: r`
<pre>try:
    r = 100 / int(s)
    print("ok")
except ValueError:
    print("V")
except ZeroDivisionError:
    print("Z")</pre>
<table><tr><th>s is</th><th>wat gebeurt er</th></tr><tr><td><code>"5"</code></td><td>lukt: ok</td></tr><tr><td><code>"drie"</code></td><td>geen getal: V</td></tr><tr><td><code>"0"</code></td><td>delen door nul: Z</td></tr></table>` },
    { title: 'Zelf een fout geven', oefen: 'u16.g.validate', ook: 'u16.l4.q9', html: r`
<p><code>raise</code> betekent: stop, dit klopt niet.</p>
<pre>def controle(n, laag, hoog):
    if n &lt;= 0:
        raise ValueError("aantal fout")
    if laag &gt;= hoog:
        raise ValueError("grenzen fout")
    return "ok"</pre>
<p>Bij de <b>eerste</b> controle die niet klopt stopt de functie meteen.</p>
<ul><li><code>controle(5, 0, 10)</code>: ok</li><li><code>controle(0, 0, 10)</code>: aantal fout</li><li><code>controle(5, 20, 10)</code>: grenzen fout</li></ul>` },
    { title: 'De volgorde van een programma', oefen: 'u16.l4.q8', html: r`
<p>Een meetprogramma volgt het gezond verstand:</p>
<ol><li>de instellingen aan de gebruiker vragen</li><li>controleren of die invoer kan</li><li>de metingen maken</li><li>ze opslaan in een CSV-bestand</li><li>het bestand weer inlezen en de statistiek tonen</li></ol>
<p>Elke stap is een eigen functie.</p>` }
  ];

  /* ============ u16.l5 numpy ============ */
  T['u16.l5'] = [
    { title: 'NumPy-array', oefen: 'u16.g.npindex', html: r`
<p>Een <b>array</b> is een lijst waar je snel mee kunt rekenen.</p>
<pre>import numpy as np
a = np.array([10, 20, 30, 40])
#              0   1   2   3
a[0]      # 10
a[1:3]    # [20 30]
a[:3]     # [10 20 30]
a[-2:]    # [30 40]  de laatste twee</pre>
<p>Net als bij tekst: het eind (3) doet niet mee. NumPy print zonder komma's.</p>` },
    { title: 'Een tabel: rijen en kolommen', oefen: 'u16.g.np2d', html: r`
<pre>d = np.array([[84, 435],
              [63, 336],
              [70, 981]])
d[1]        # rij 1:  [63 336]
d[:, 0]     # kolom 0: [84 63 70]
d[1:, 0]    # vanaf rij 1: [63 70]</pre>
<p>Altijd <code>d[rij, kolom]</code>. Een losse <code>:</code> betekent "allemaal".</p>` },
    { title: 'Hoe groot is hij?', oefen: 'u16.g.shape', ook: 'u16.l5.q3', html: r`
<pre>d = np.zeros((3, 2))
d.shape   # (3, 2)  3 rijen, 2 kolommen
d.ndim    # 2       aantal richtingen
d.size    # 6       aantal getallen</pre>
<p><code>np.zeros</code> maakt een tabel vol nullen. <code>size</code> is rijen keer kolommen.</p>` },
    { title: 'Met alles tegelijk rekenen', oefen: 'u16.g.vector', ook: 'u16.l5.q4', html: r`
<pre>a = np.array([1, 2, 3])
a * 5 + 1     # [ 6 11 16]</pre>
<p>Elk getal wordt apart uitgerekend. Je hebt geen lus nodig.</p>
<p>Een gewone lijst doet iets anders: <code>[1, 2, 3] * 2</code> wordt <code>[1, 2, 3, 1, 2, 3]</code>.</p>` },
    { title: 'Filteren', oefen: 'u16.g.mask', ook: 'u16.l5.q5', html: r`
<pre>a = np.array([22, 86, 40, 93])
a &gt; 43       # [False True False True]
a[a &gt; 43]    # [86 93]</pre>
<p>Zet de voorwaarde tussen de haken en je houdt alleen die getallen over.</p>` },
    { title: 'Tellen hoeveel er voldoen', oefen: 'u16.g.maskcount', html: r`
<pre>h = np.array([-7, -139, 56, 153])
buiten = (h &lt; -120) | (h &gt; 120)
buiten.sum()   # 2</pre>
<p><code>|</code> betekent <b>of</b>. Hier: kleiner dan -120 of groter dan 120. Dat zijn -139 en 153.</p>
<p><code>.sum()</code> telt hoe vaak het True is.</p>` },
    { title: 'Gemiddelde en spreiding', oefen: 'u16.g.mean', html: r`
<p><code>np.mean</code> is het gemiddelde. <code>np.std</code> is hoe ver de getallen daar gemiddeld vanaf liggen.</p>
<p><b>Voorbeeld</b> met 10, 20, 30, 40:</p>
<ol><li>Gemiddelde: 25</li><li>Afstand tot 25: -15, -5, 5, 15</li><li>Kwadraten: 225, 25, 25, 225</li><li>Gemiddelde daarvan: 125</li><li>Wortel: <b>11,18</b></li></ol>` },
    { title: 'RMS', oefen: 'u16.g.rms', ook: 'u16.l5.q6', html: r`
<p><b>RMS</b> zegt hoe groot een signaal gemiddeld is, ook als het om nul heen zwaait. Drie stappen, in omgekeerde volgorde van de naam: <b>kwadraat, gemiddelde, wortel</b>.</p>
<pre>np.sqrt(np.mean(y**2))</pre>
<p><b>Voorbeeld</b> met 3, -4, 0, 5:</p>
<ol><li>Kwadraten: 9, 16, 0, 25</li><li>Gemiddelde: 50 / 4 = 12,5</li><li>Wortel: 3,54</li></ol>` },
    { title: 'arange', oefen: 'u16.g.arange', html: r`
<pre>np.arange(1, 8, 2)   # [1 3 5 7]
np.arange(0, 4)      # [0 1 2 3]</pre>
<p>Begin, eind, stap. Het eind doet niet mee.</p>` },
    { title: 'Grafieken tekenen', oefen: 'u16.l5.q1', ook: 'u16.l5.q7', html: r`
<pre>import matplotlib.pyplot as plt
plt.plot(x, y)        # lijn
plt.hist(y, bins=10)  # verdeling
plt.xlabel("Sample")
plt.ylabel("lux")
plt.title("Lichtsensor")
plt.axhline(45)       # streep op 45
plt.legend()          # welke lijn is wat
plt.show()            # nu zie je hem</pre>
<p>Zet er altijd een titel en tekst bij de assen bij.</p>` },
    { title: 'Histogram: tellen per vak', oefen: 'u16.g.histcount', ook: 'u16.l5.q2 u16.l5.q8', html: r`
<pre>y = np.array([5, 6, 14, 16,
              22, 27, 29])
counts, edges = np.histogram(
    y, bins=3, range=(0, 30))
# counts = [2 2 3]</pre>
<p>0 tot 30 in 3 vakken: 0-10, 10-20 en 20-30. Tel hoeveel getallen in elk vak vallen: 2, 2 en 3.</p>
<p><code>counts</code> zijn de aantallen, <code>edges</code> de grenzen. De volgorde van de metingen zie je niet meer.</p>` },
    { title: 'Van meetgetal naar volt', oefen: 'u16.g.adcvolt', html: r`
<p>Een <b>ADC</b> maakt van een spanning een getal. Een 12-bits ADC geeft 0 t/m 4095. Daarbij is 4095 de volle 3,3 V.</p>
<p>$$V=\frac{\text{getal}}{4095}\cdot3{,}3$$</p>
<p><b>Voorbeeld:</b> getal 2000: $\frac{2000}{4095}\cdot3{,}3=1{,}61$ V.</p>` }
  ];

  /* ============ u16.l6 klassen ============ */
  T['u16.l6'] = [
    { title: 'Klasse en object', oefen: 'u16.l6.q3', html: r`
<p>Een <b>klasse</b> is een bouwtekening. Een <b>object</b> is iets dat je ermee gebouwd hebt.</p>
<p>Tekening: "pomp". Objecten: de pomp in de kelder en de pomp in de tuin.</p>
<ul><li><b>attribuut</b>: iets wat het object weet (naam, snelheid)</li><li><b>methode</b>: iets wat het object kan (starten, stoppen)</li></ul>` },
    { title: '__init__ en self', oefen: 'u16.l6.q1', ook: 'u16.l6.q2 u16.l6.q6', html: r`
<pre>class Pomp:
    def __init__(self, naam):
        self.naam = naam
        self.draait = False

    def start(self):
        self.draait = True

p = Pomp("P1")
p.start()</pre>
<p><code>__init__</code> loopt vanzelf als je een pomp maakt.</p>
<p><code>self</code> betekent: <b>dit object zelf</b>. Bij <code>p.start()</code> is <code>self</code> dus <code>p</code>. Je hoeft hem niet zelf mee te geven.</p>` },
    { title: 'Elk object zijn eigen waarden', oefen: 'u16.g.counter', ook: 'u16.l6.q4 u16.l6.q5', html: r`
<pre>class Teller:
    def __init__(self):
        self.n = 0
    def tik(self):
        self.n += 3
    def reset(self):
        self.n = 0

links = Teller()
rechts = Teller()
links.tik()
links.tik()
rechts.tik()
rechts.reset()
print(rechts.n, links.n)   # 0 6</pre>
<p>Houd per object apart bij wat er in <code>n</code> staat.</p>` },
    { title: 'None: nog niets', oefen: 'u16.g.channel', html: r`
<pre>class Kanaal:
    def __init__(self, offset):
        self.offset = offset
        self.t = None
    def meet(self, ruw):
        self.t = ruw + self.offset

motor = Kanaal(-2)
kamer = Kanaal(3)
motor.meet(40)
print(motor.t, kamer.t)  # 38 None</pre>
<p><code>None</code> betekent: leeg. De kamer heeft nooit gemeten, dus daar staat nog <code>None</code>.</p>` },
    { title: 'Methode die een methode gebruikt', oefen: 'u16.g.selfmethod', html: r`
<pre>class Rek:
    def __init__(self, x):
        self.x = x
    def plus(self, d):
        self.x += d
        return self.x
    def maal_plus(self, k, d):
        self.x *= k
        return self.plus(d)

r = Rek(5)
y = r.maal_plus(2, 3)
print(y, r.x)    # 13 13</pre>
<ol><li>x begint op 5</li><li>keer 2: 10</li><li>plus 3: 13</li></ol>` },
    { title: 'Overerven', oefen: 'u16.g.inherit', ook: 'u16.l6.q7 u16.l6.q8', html: r`
<p>Een klasse kan alles overnemen van een andere, en een paar dingen veranderen.</p>
<pre>class Sensor:
    factor = 1
    def eenheid(self):
        return "V"
    def lees(self, ruw):
        return ruw * self.factor

class Speciaal(Sensor):
    factor = 4

s = Speciaal()
print(s.lees(5), s.eenheid())  # 20 V</pre>
<p><code>lees</code> en <code>eenheid</code> zijn geërfd. Alleen <code>factor</code> is nieuw. Staat er in <code>Speciaal</code> een eigen <code>eenheid</code>, dan wint die.</p>
<p><code>super().__init__()</code> roept de <code>__init__</code> van de oude klasse aan.</p>` },
    { title: 'Robot: rechtdoor rijden', oefen: 'u16.g.robotmove', html: r`
<p>De robot heeft een plek (x, y) en kijkt een kant op, hoek θ. Rijdt hij afstand d:</p>
<p>$$x_{nieuw}=x+d\cos\theta\qquad y_{nieuw}=y+d\sin\theta$$</p>
<table><tr><th>θ</th><th>kijkt naar</th></tr><tr><td><code>0</code></td><td>rechts (x erbij)</td></tr><tr><td><code>pi/2</code></td><td>boven (y erbij)</td></tr><tr><td><code>pi</code></td><td>links (x eraf)</td></tr><tr><td><code>-pi/2</code></td><td>onder (y eraf)</td></tr></table>
<p><b>Voorbeeld:</b> op (2, 1), kijkt links, rijdt 5: nieuwe x = 2 − 5 = −3.</p>` },
    { title: 'Robot: naar een doel', ook: 'u16.g.robotgoto', html: r`
<p>Eerst het verschil: dx = doel x − eigen x, en dy net zo.</p>
<p><b>Afstand</b> (Pythagoras): $\sqrt{dx^2+dy^2}$</p>
<p><b>Richting</b>: <code>atan2(dy, dx)</code>, op je rekenmachine in radialen.</p>
<p><b>Voorbeeld:</b> van (1, 1) naar (4, 5).</p>
<ol><li>dx = 3, dy = 4</li><li>afstand = √(9 + 16) = 5</li><li>richting = atan2(4, 3) = 0,93 rad</li></ol>
<p>Is dx negatief, tel dan bij de uitkomst van tan⁻¹(dy/dx) nog π op (of trek π af als dy ook negatief is).</p>` }
  ];

  /* ============ u16.l7 PyQt6 ============ */
  T['u16.l7'] = [
    { title: 'Een programma met een venster', oefen: 'u16.l7.q5', ook: 'u16.l7.q8', html: r`
<pre>app = QApplication(sys.argv)
venster = MainWindow()
venster.show()
sys.exit(app.exec())</pre>
<ol><li>de app maken</li><li>het venster maken</li><li>het venster laten zien</li><li><code>app.exec()</code>: wachten op klikken</li></ol>
<p>Zonder die laatste regel flitst het venster en is het meteen weg, want het programma is dan klaar.</p>` },
    { title: 'Knoppen op hun plek', oefen: 'u16.l7.q6', html: r`
<p>Alles wat je ziet (knop, tekst, grafiek) heet een <b>widget</b>.</p>
<p>Je zet ze niet op vaste pixels, maar in een <b>layout</b>:</p>
<ul><li><code>QVBoxLayout</code>: onder elkaar</li><li><code>QHBoxLayout</code>: naast elkaar</li></ul>
<p>Dan past alles zich aan als het venster groter wordt.</p>` },
    { title: 'Wat gebeurt er bij een klik?', oefen: 'u16.g.connectline', ook: 'u16.l7.q1', html: r`
<pre>knop.clicked.connect(self.on_klik)</pre>
<p>Lees: "als er op de knop wordt geklikt, voer dan <code>on_klik</code> uit".</p>
<p><b>Geen haakjes</b> achter <code>on_klik</code>. Met <code>()</code> voer je hem nu meteen uit, in plaats van pas bij een klik.</p>
<table><tr><th>soort knop</th><th>wat je schrijft</th></tr><tr><td>gewone knop</td><td><code>.clicked.connect(...)</code></td></tr><tr><td>aan/uit-knop</td><td><code>.toggled.connect(...)</code></td></tr></table>` },
    { title: 'Een aan/uit-knop', oefen: 'u16.g.toggle', ook: 'u16.l7.q3', html: r`
<pre>knop.setCheckable(True)
knop.toggled.connect(self.on_toggle)</pre>
<p><code>setCheckable(True)</code> maakt er een schakelaar van. Elke klik draait hem om: uit, aan, uit, aan.</p>
<p>Bij een <b>oneven</b> aantal klikken is hij omgedraaid, bij een even aantal staat hij zoals hij begon.</p>
<ul><li><code>isChecked()</code>: staat hij aan?</li><li><code>setEnabled(False)</code>: grijs, je kunt niet klikken</li><li><code>setText("Stop")</code>: ander opschrift</li></ul>` },
    { title: 'Nooit wachten', oefen: 'u16.l7.q2', html: r`
<p>Het venster doet maar <b>één ding tegelijk</b>. Staat in jouw functie <code>time.sleep(3)</code>, dan reageert het venster 3 seconden nergens op.</p>
<p>Gebruik daarom nooit <code>sleep</code> of een eindeloze lus in een knopfunctie.</p>` },
    { title: 'Modi: wat mag wanneer', oefen: 'u16.g.modes', ook: 'u16.l7.q4', html: r`
<p>Een apparaat is steeds in één <b>modus</b>, bijvoorbeeld UIT, METEN of KALIBREREN. Per modus zijn sommige knoppen grijs.</p>
<p>Bij zo'n vraag loop je de regels één voor één na.</p>
<p><b>Voorbeeld</b>, modus METEN:</p>
<ul><li>"Start meten is actief tenzij de modus KALIBREREN is": modus is niet kalibreren, dus <b>actief</b></li><li>"Start kalibreren is actief tenzij de modus METEN is": het is METEN, dus <b>niet actief</b></li><li>"Opslaan is alleen actief in METEN": <b>actief</b></li></ul>
<p>In code regel je dit op één plek. Zet je daar zelf een knop om, dan houd je met <code>blockSignals(True)</code> tegen dat dat weer als klik telt.</p>` },
    { title: 'De timer', oefen: 'u16.g.timerticks', ook: 'u16.l7.q7', html: r`
<pre>self.timer = QTimer(self)
self.timer.timeout.connect(
    self.ververs)
self.timer.start(250)</pre>
<p>Nu wordt <code>ververs</code> elke 250 milliseconden uitgevoerd.</p>
<p><b>Hoe vaak in 5 seconden?</b> 5 s = 5000 ms, en 5000 / 250 = 20 keer.</p>` },
    { title: 'Hoeveel metingen per tik?', oefen: 'u16.g.samplespertick', html: r`
<p>De sensor levert metingen, de timer haalt ze op.</p>
<p><b>Voorbeeld:</b> 200 metingen per seconde, timer elke 40 ms.</p>
<ol><li>40 ms = 0,04 seconde</li><li>200 × 0,04 = 8 metingen per tik</li></ol>` }
  ];

  /* ============ u16.l10 live data ============ */
  T['u16.l10'] = [
    { title: 'Alleen de laatste bewaren', oefen: 'u16.g.deque', html: r`
<pre>from collections import deque
b = deque(maxlen=3)
for v in [1, 2, 3, 4, 5]:
    b.append(v)
list(b)    # [3, 4, 5]</pre>
<p>Er passen maar 3 in. Komt er een nieuwe bij, dan valt de <b>oudste</b> eraf. Dat heet een ringbuffer.</p>
<p>Je antwoord is dus altijd: de laatste <code>maxlen</code> getallen.</p>` },
    { title: 'Zelf rondjes draaien', oefen: 'u16.g.ringsim', html: r`
<pre>data = [0] * 3     # [0, 0, 0]
i = 0
for v in [1, 3, 8, 28]:
    data[i] = v
    i = (i + 1) % 3
print(data)        # [28, 3, 8]</pre>
<p><code>% 3</code> zorgt dat na plek 2 weer plek 0 komt.</p>
<ol><li>1 op plek 0</li><li>3 op plek 1</li><li>8 op plek 2</li><li>28 weer op plek 0, over de 1 heen</li></ol>` },
    { title: 'Waar staat de oudste?', oefen: 'u16.g.ringindex', html: r`
<p>Is de buffer vol, dan staat de oudste waarde precies op de plek waar je straks gaat schrijven:</p>
<p><b>aantal geschreven % aantal plaatsen</b></p>
<p><b>Voorbeeld:</b> 5 plaatsen, 13 waarden geschreven. 13 / 5 is 2, rest <b>3</b>. De oudste staat op plek 3.</p>` },
    { title: 'Hoe groot moet de buffer?', oefen: 'u16.g.buffersize', html: r`
<p><b>aantal = seconden × metingen per seconde</b></p>
<p>"Hz" betekent: keer per seconde.</p>
<p><b>Voorbeeld:</b> 10 seconden bij 50 Hz: 10 × 50 = 500.</p>` },
    { title: 'Een grafiek die meebeweegt', oefen: 'u16.l10.q2', ook: 'u16.l10.q7 u16.l10.q8', html: r`
<pre>curve = plot.plot()      # één keer
curve.setData(t, y)      # steeds</pre>
<p>Maak de lijn <b>één keer</b> en vervang daarna alleen de getallen. Elke keer een nieuwe lijn maken is traag en flikkert.</p>
<p>Ook snel: niet alles bewaren (de ringbuffer) en NumPy-arrays gebruiken.</p>
<p>Ongeveer 30 keer per seconde tekenen is genoeg, meer zie je niet. De metingen die ertussen binnenkomen bewaar je gewoon.</p>` },
    { title: 'Histogram: één grens meer', oefen: 'u16.g.bins', ook: 'u16.l10.q5', html: r`
<p>Voor 3 vakken heb je 4 grenzen nodig:</p>
<pre>|  vak 1  |  vak 2  |  vak 3  |
0        10        20        30</pre>
<p>Bij <code>bins=n</code> heeft <code>edges</code> dus <b>n + 1</b> getallen.</p>` },
    { title: 'Zelf tekenen', oefen: 'u16.l10.q4', html: r`
<p>Een eigen tekening (de slinger) maak je in de methode <code>paintEvent</code>.</p>
<p>Die roep je <b>nooit zelf</b> aan. Je zegt <code>self.update()</code>, en Qt tekent dan opnieuw.</p>` },
    { title: 'Waar komt het gewicht?', oefen: 'u16.g.pendulumxy', html: r`
<p>De slinger hangt aan een draaipunt. Op een scherm loopt y naar <b>beneden</b>.</p>
<p>$$x=x_p+L\sin\theta\qquad y=y_p+L\cos\theta$$</p>
<p><b>Voorbeeld:</b> draaipunt (100, 20), lengte 60, hoek 30°.</p>
<ol><li>x = 100 + 60 · sin 30 = 100 + 30 = 130</li><li>y = 20 + 60 · cos 30 = 20 + 52 = 72</li></ol>
<p>Bij een negatieve hoek is de sinus negatief: dan komt hij links van het draaipunt.</p>` },
    { title: 'De wachtrij', oefen: 'u16.g.drain', ook: 'u16.l10.q1 u16.l10.q6', html: r`
<p>Een <b>queue</b> is een wachtrij: het meetproces zet er getallen in, het venster haalt ze eruit.</p>
<pre>q.put(15)
q.put(29)
q.get_nowait()   # 15  de eerste
q.qsize()        # 1   nog eentje</pre>
<p>Wie er eerst in ging, komt er eerst uit.</p>
<p><b>Voorbeeld:</b> er gaan 8, 4, 6 en 2 in en je haalt er 3 uit. Je hebt dan <code>[8, 4, 6]</code> en in de wachtrij zit er nog <code>1</code>.</p>
<p><code>get_nowait()</code> wacht niet. <code>get()</code> wacht wel, en dan bevriest je venster. Alleen het hoofdprogramma mag het venster aanpassen.</p>` },
    { title: 'Netjes afsluiten', oefen: 'u16.l10.q3', html: r`
<p>Sluit je het venster, dan moet het meetproces ook stoppen. De volgorde:</p>
<ol><li><code>timer.stop()</code>: niet meer verversen</li><li><code>stop_event.set()</code>: zeg "stop maar"</li><li><code>worker.join()</code>: wacht tot hij klaar is</li><li>doet hij het niet: <code>terminate()</code></li><li><code>event.accept()</code>: venster dicht</li></ol>` }
  ];

  /* ============ u16.l8 seriele data ============ */
  T['u16.l8'] = [
    { title: 'Wat de chip stuurt', oefen: 'u16.g.splitpacket', html: r`
<p>De microcontroller stuurt steeds een regel tekst:</p>
<pre>$PEND,63518,2048,1*35</pre>
<p>Dat is: begin (<code>$</code>), naam, tijd, meetgetal, status, dan <code>*</code> en een controlegetal.</p>
<p>Uit elkaar halen:</p>
<pre>regel = regel.strip()
body, cs = regel[1:].split("*")
velden = body.split(",")
velden[0]    # "PEND"
velden[2]    # "2048"</pre>
<p><code>regel[1:]</code> slaat het eerste teken over.</p>` },
    { title: 'Hex: tellen met letters', oefen: 'u16.g.hexfmt', html: r`
<p>In <b>hex</b> tel je met 16 cijfers: 0-9 en dan A=10, B=11, C=12, D=13, E=14, F=15.</p>
<p>Twee tekens: de eerste keer 16, plus de tweede.</p>
<pre>int("5C", 16)    # 5*16 + 12 = 92
int("02", 16)    # 2
int("1A", 16)    # 16 + 10 = 26</pre>
<p>Andersom: <code>:02X</code> in een f-string schrijft een getal als twee hex-tekens.</p>
<pre>f"{92:02X}"      # "5C"
f"{9:02X}"       # "09"</pre>
<p>Zo reken je het uit: 92 / 16 is 5, rest 12. Dus 5 en C.</p>` },
    { title: 'XOR uitrekenen', oefen: 'u16.g.xor', ook: 'u16.l8.q1', html: r`
<p>De zender rekent uit alle tekens tussen <code>$</code> en <code>*</code> een controlegetal, met <b>XOR</b>.</p>
<p>XOR: zet de bits onder elkaar. Per kolom: een <b>oneven</b> aantal enen geeft 1, een even aantal geeft 0.</p>
<pre>  01000001   (A)
  00101100   (,)
  00110001   (1)
  --------
  01011100</pre>
<p>Dan in twee groepjes van 4: <code>0101</code> = 5 en <code>1100</code> = 12 = C. Antwoord: <b>5C</b>.</p>` },
    { title: 'Klopt het pakket?', oefen: 'u16.g.valid', ook: 'u16.l8.q8', html: r`
<p>De ontvanger rekent het controlegetal zelf ook uit.</p>
<ul><li><b>Gelijk</b> aan wat er achter de <code>*</code> staat: het pakket is goed</li><li><b>Ongelijk</b>: onderweg iets misgegaan, weggooien</li></ul>
<p>Het vangt de meeste foutjes, maar niet alle.</p>` },
    { title: 'De volgorde van controleren', oefen: 'u16.l8.q2', html: r`
<ol><li>er tekst van maken en spaties weghalen</li><li>begint hij met het goede teken?</li><li>splitsen bij <code>*</code></li><li>het controlegetal nakijken</li><li>splitsen bij de komma's en omzetten naar getallen</li><li>het meetgetal omrekenen naar een hoek</li></ol>
<p>Eerst controleren, dan pas gebruiken.</p>` },
    { title: 'Van meetgetal naar hoek', oefen: 'u16.g.angle', html: r`
<p>Het getal loopt van 0 tot 4095. Dat hoort bij −90° tot +90°, dus 180 graden in totaal.</p>
<p>$$\theta=\frac{adc}{4095}\cdot180-90$$</p>
<p><b>Voorbeeld:</b> 1000: $\frac{1000}{4095}\cdot180-90=43{,}96-90=-46{,}0$ graden.</p>` },
    { title: 'Kalibreren', oefen: 'u16.l8.q7', ook: 'u16.g.offset', html: r`
<p>De sensor zit nooit precies recht. Daarom meet je eerst terwijl de slinger <b>stil hangt</b>. Wat je dan meet, is de fout (de <b>offset</b>).</p>
<ol><li>Neem het gemiddelde van de metingen in rust</li><li>Reken dat om naar graden: dat is de offset</li><li>Daarna: gecorrigeerde hoek = gemeten hoek − offset</li></ol>
<p><b>Voorbeeld:</b> in rust gemiddeld 2000, dat is −2,09°. Later meet je 2500, dat is 19,89°. Gecorrigeerd: 19,89 − (−2,09) = 21,98°.</p>` },
    { title: 'Klopt je meting met de theorie?', oefen: 'u16.g.decay', html: r`
<p>De slinger zwaait steeds minder ver:</p>
<p>$$\theta(t)=\theta_{bias}+\theta_0\,e^{-t/\tau}\cos\frac{2\pi t}{T}$$</p>
<p>Handig: na precies een heel aantal zwaaien is de cosinus <b>1</b>. Dan blijft over:</p>
<p>$$\theta=\theta_{bias}+\theta_0\,e^{-t/\tau}$$</p>
<p><b>Voorbeeld:</b> 2 perioden van 1,42 s is t = 2,84. Met bias 1, $\theta_0=6$ en $\tau=3{,}26$:</p>
<p>$1+6\cdot e^{-2{,}84/3{,}26}=1+6\cdot0{,}418=3{,}51$ graden.</p>` },
    { title: 'Meten in een apart proces', oefen: 'u16.l8.q4', ook: 'u16.l8.q3 u16.l8.q5 u16.l8.q6', html: r`
<p>Wachten op de sensor mag het venster niet ophouden. Daarom draait het uitlezen in een <b>tweede programmaatje</b> naast het eerste.</p>
<table><tr><th>onderdeel</th><th>wat het doet</th></tr><tr><td><code>Process</code></td><td>het tweede programma. Het werk staat in <code>run()</code></td></tr><tr><td><code>Queue</code></td><td>de metingen doorgeven</td></tr><tr><td><code>Event</code></td><td>het stopsein</td></tr></table>
<p>De USB-poort (COM) kan maar door <b>één</b> programma tegelijk gebruikt worden. Sluit dus de Serial Monitor.</p>` }
  ];

  /* ============ u16.l9 git en jupyter ============ */
  T['u16.l9'] = [
    { title: 'Git en GitHub', oefen: 'u16.l9.q2', html: r`
<p><b>Git</b> maakt foto's van je code, zodat je altijd terug kunt. <b>GitHub</b> is de website waar die op staan.</p>
<ul><li><b>commit</b>: een foto maken, op je eigen computer</li><li><b>push</b>: je foto's naar GitHub sturen</li><li><b>pull</b>: het nieuwste van GitHub ophalen</li></ul>
<p>Na een commit staat het dus nog <b>niet</b> online.</p>` },
    { title: 'Elke dag dezelfde stappen', oefen: 'u16.l9.q1', html: r`
<ol><li><b>pull</b>: eerst het nieuwste ophalen</li><li>werken aan je bestanden</li><li><b>stage</b> (add): kiezen wat in de foto komt</li><li><b>commit</b>: de foto maken, met een korte omschrijving</li><li><b>push</b>: versturen</li><li>op GitHub kijken of het er staat</li></ol>` },
    { title: 'De commando\'s', oefen: 'u16.g.gitcmd', html: r`
<table><tr><th>je wilt</th><th>typ</th></tr><tr><td>een project van GitHub kopiëren</td><td><code>git clone &lt;url&gt;</code></td></tr><tr><td>zien wat er veranderd is</td><td><code>git status</code></td></tr><tr><td>een bestand klaarzetten</td><td><code>git add main.py</code></td></tr><tr><td>vastleggen met een berichtje</td><td><code>git commit -m "Add parser"</code></td></tr><tr><td>versturen</td><td><code>git push</code></td></tr><tr><td>ophalen</td><td><code>git pull</code></td></tr></table>
<p>Eén keer aan het begin zeg je wie je bent:</p>
<pre>git config --global user.name "Naam"</pre>` },
    { title: 'De tekens in VS Code', oefen: 'u16.g.badge', html: r`
<ul><li><b>↓3</b>: er staan 3 commits op GitHub die jij nog niet hebt. Doe pull.</li><li><b>↑2</b>: jij hebt 2 commits die nog niet op GitHub staan. Doe push.</li></ul>
<p>Pijl omlaag is ophalen, pijl omhoog is versturen.</p>
<p>Achter een bestand staat soms een letter:</p>
<table><tr><th>letter</th><th>Engels</th><th>betekent</th></tr><tr><td><b>U</b></td><td>untracked</td><td>nieuw, Git volgt het nog niet</td></tr><tr><td><b>M</b></td><td>modified</td><td>aangepast</td></tr><tr><td><b>D</b></td><td>deleted</td><td>verwijderd</td></tr><tr><td><b>C</b></td><td>conflict</td><td>merge conflict</td></tr></table>` },
    { title: 'Wat niet mee mag', oefen: 'u16.l9.q3', html: r`
<p>In het bestand <code>.gitignore</code> zet je wat Git moet overslaan:</p>
<ul><li>de map <code>venv/</code> (kun je opnieuw maken)</li><li>wachtwoorden en geheime sleutels (vaak in <code>.env</code>)</li><li>tijdelijke bestanden die Python zelf maakt (cache)</li></ul>
<p>Je eigen code en <code>requirements.txt</code> moeten er juist wél op.</p>` },
    { title: 'Als twee mensen hetzelfde aanpassen', oefen: 'u16.l9.q6', html: r`
<p>Dan weet Git niet wie gelijk heeft: een <b>merge conflict</b>. Oplossen:</p>
<ol><li>open het bestand</li><li>bekijk beide versies en kies, of voeg ze samen</li><li>haal alle tekens <code>&lt;&lt;&lt;&lt;</code>, <code>====</code> en <code>&gt;&gt;&gt;&gt;</code> weg</li><li>stage, commit en push</li></ol>
<p>Werk ieder in een eigen <b>branch</b> (zijtak), dan gebeurt het minder.</p>` },
    { title: 'VS Code en notebooks', oefen: 'u16.g.keys', ook: 'u16.l9.q5', html: r`
<p>Bij het installeren van Python vink je <b>Add python.exe to PATH</b> aan.</p>
<p>Een <b>notebook</b> bestaat uit blokjes (cellen) die je los kunt uitvoeren:</p>
<table><tr><th>toetsen</th><th>wat er gebeurt</th></tr><tr><td><code>Ctrl + Enter</code></td><td>cel uitvoeren en blijven staan</td></tr><tr><td><code>Shift + Enter</code></td><td>cel uitvoeren en naar de volgende</td></tr><tr><td><code>Ctrl + Shift + P</code></td><td>Command Palette (alle opdrachten)</td></tr><tr><td><code>Ctrl + Shift + X</code></td><td>Extensions</td></tr><tr><td><code>Ctrl + Shift + G</code></td><td>Source Control (Git)</td></tr><tr><td><code>Ctrl + &#96;</code></td><td>terminal</td></tr></table>
<p>Ezelsbruggetje: <b>P</b> van Palette, <b>X</b> van eXtensions, <b>G</b> van Git.</p>` },
    { title: 'Inleveren', oefen: 'u16.l9.q7', ook: 'u16.l9.q4', html: r`
<ul><li><code>README.md</code>: wat het programma doet, hoe je het installeert en hoe je het start</li><li><code>requirements.txt</code>: welke packages nodig zijn</li></ul>
<p>Houd de gevraagde bestandsnamen en klassennamen <b>precies</b> aan, want dat wordt automatisch gecontroleerd.</p>` }
  ];

  /* ============ u16.l11 mondeling ============ */
  T['u16.l11'] = [
    { title: 'Zo reist een meting', ook: 'u16.l11.q1 u16.l11.q2 u16.l11.q3', html: r`
<p>Bij de mondelinge toets moet je dit kunnen vertellen:</p>
<ol><li>de chip stuurt een regel via de <b>USB-poort</b></li><li>het <b>meetproces</b> leest en controleert hem</li><li>het zet de meting in de <b>queue</b> (wachtrij)</li><li>de <b>timer</b> van het venster haalt hem eruit</li><li>hij gaat naar de <b>grafiek</b>, de <b>slinger</b> en het <b>logbestand</b></li></ol>
<p>Twee processen, omdat wachten op de poort het venster niet mag bevriezen. Ze delen geen variabelen, daarom de queue. Leeg je die niet, dan zie je later oude metingen.</p>` },
    { title: 'Als je iets moet aanpassen', oefen: 'u16.l11.q8', ook: 'u16.l11.q4 u16.l11.q5 u16.l11.q6 u16.l11.q7', html: r`
<ol><li>herhaal de vraag in eigen woorden</li><li>zeg <b>waar</b> het hoort: rekenen bij de dataverwerking, tonen in het venster</li><li>maak de kleinste wijziging die werkt</li><li>test en zeg wat je verwacht te zien</li></ol>
<p>Weet ook waarom: één <b>modus</b>-variabele zorgt dat meten en kalibreren nooit tegelijk kunnen. <code>if __name__ == "__main__":</code> voorkomt dat het tweede proces weer een venster opent. En je test je leescode zonder apparaat door zelf regels tekst te maken.</p>` },
    { title: 'Vaker of minder vaak verversen', oefen: 'u16.g.mod_timer', html: r`
<p>De timer wil milliseconden <b>tussen</b> twee tikken:</p>
<p><b>ms = 1000 / aantal keer per seconde</b></p>
<pre># 4 keer per seconde
self.timer.start(250)</pre>` },
    { title: 'Langer terugkijken', oefen: 'u16.g.mod_buffer', html: r`
<p><b>maxlen = seconden × metingen per seconde</b></p>
<pre># 5 seconden bij 100 Hz
b = deque(maxlen=500)</pre>` },
    { title: 'Fouten zoeken: het venster', html: r`
<p>Je krijgt een stukje code en moet zeggen wat er mis is. Dit zijn de bekende fouten:</p>
<table><tr><th>je ziet</th><th>het probleem</th></tr><tr><td><code>while</code> met <code>time.sleep</code></td><td>venster bevriest, gebruik een <code>QTimer</code></td></tr><tr><td><code>connect(self.start())</code></td><td>haakjes: loopt nu al, niet bij de klik</td></tr><tr><td><code>queue.get()</code> in het venster</td><td>wacht, dus venster bevriest</td></tr><tr><td><code>plot.clear()</code> en weer <code>plot()</code></td><td>steeds een nieuwe lijn, gebruik <code>setData</code></td></tr><tr><td>geen <code>super().__init__()</code></td><td>het venster is niet goed gestart</td></tr><tr><td>alleen <code>setEnabled(True)</code></td><td>de knop wordt nooit meer uitgezet</td></tr><tr><td><code>worker.run()</code></td><td>geen nieuw proces, moet <code>start()</code> zijn</td></tr></table>` },
    { title: 'Fouten zoeken: gewone code', oefen: 'u16.g.bug', html: r`
<table><tr><th>je ziet</th><th>het probleem</th></tr><tr><td><code>n = 0</code> in <code>__init__</code></td><td>moet <code>self.n = 0</code> zijn</td></tr><tr><td>lijst waar steeds bij komt</td><td>groeit eindeloos, gebruik <code>deque(maxlen=...)</code></td></tr><tr><td><code>open(..., "w")</code> in een lus</td><td>wist steeds wat er stond</td></tr><tr><td>rekenen met iets uit <code>split</code></td><td>het is nog tekst, eerst <code>int()</code></td></tr><tr><td>functie zonder <code>return</code></td><td>je krijgt <code>None</code> terug</td></tr></table>` },
    { title: 'Grootste uitslag', oefen: 'u16.g.mod_filter', html: r`
<p>De slinger gaat naar links (min) en rechts (plus). De grootste uitslag is het grootste getal <b>zonder min-teken</b>:</p>
<pre>y = np.array([11, -30, 10])
np.abs(y)           # [11 30 10]
np.max(np.abs(y))   # 30</pre>
<p>Soms wil je de hele spreiding, van laagste tot hoogste:</p>
<pre>np.max(y) - np.min(y)   # 11 - (-30) = 41</pre>` },
    { title: 'Gemiddelde van de laatste drie', oefen: 'u16.g.mod_ma', html: r`
<pre>b = deque(maxlen=3)
for v in [4, 7, 10, 13, 10]:
    b.append(v)
sum(b) // len(b)    # 11</pre>
<ol><li>er blijven 3 over: 10, 13, 10</li><li>optellen: 33</li><li><code>//</code> 3 = 11 (delen en afhakken)</li></ol>` }
  ];
})();
