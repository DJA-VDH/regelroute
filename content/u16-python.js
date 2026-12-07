/* u16 Python voor regeltechniek (zijpad). Vaste vraag-ids: nieuwe vragen alleen achteraan toevoegen. */
(function () {
  'use strict';
  var M = DS.M, F = DS.F;
  var esc = M.esc;
  var NB = '\u00a0\u00a0\u00a0\u00a0';

  /* ---------- hulpfuncties ---------- */
  function pre(s) { return '<pre><code>' + esc(s) + '</code></pre>'; }
  function c(s) { return '<code>' + esc(s) + '</code>'; }
  function uniq(list) {
    return list.filter(function (x, i) { return list.indexOf(x) === i; });
  }
  function ids(lesson, list) {
    list.forEach(function (q, i) { q.id = 'u16.l' + lesson + '.q' + (i + 1); });
    return list;
  }
  function gen(slug, title, fn, weight, variety) {
    var g = { id: 'u16.g.' + slug, title: title, weight: weight || 2, gen: fn };
    if (variety !== undefined) g.variety = variety;
    return g;
  }
  /* alternatieve schrijfwijzen voor lijsten en tuples */
  function variants(out) {
    var v = [out];
    if (/^[\[(].*[\])]$/.test(out)) {
      v.push(out.replace(/, /g, ','));
      v.push(out.replace(/, /g, ' , '));
    }
    return uniq(v);
  }
  /* "wat print deze code?" met invulveld */
  function printQ(code, out, explain, o) {
    o = o || {};
    return {
      type: 'text',
      prompt: (o.prompt || 'Wat print deze code? Typ de uitvoer precies na.') + pre(code),
      answer: uniq(variants(out).concat(o.alt || [])),
      caseSensitive: !!o.cs,
      explain: explain,
      py: code,
      pyOut: out
    };
  }
  /* "wat print deze code?" als meerkeuze */
  function pickQ(R, code, out, wrong, explain, o) {
    o = o || {};
    var w = uniq(wrong).filter(function (x) { return x !== out; }).slice(0, 3);
    var opts = R.shuffle([out].concat(w));
    return {
      type: 'mc',
      prompt: (o.prompt || 'Wat print deze code?') + pre(code),
      options: opts.map(c),
      answer: opts.indexOf(out),
      explain: explain,
      py: code,
      pyOut: out
    };
  }
  /* meerkeuze uit tekstopties: juiste eerst opgeven */
  function mcq(R, prompt, right, wrong, explain) {
    var w = uniq(wrong).filter(function (x) { return x !== right; }).slice(0, 3);
    var opts = R.shuffle([right].concat(w));
    return { type: 'mc', prompt: prompt, options: opts, answer: opts.indexOf(right), explain: explain };
  }
  function pyList(a) { return '[' + a.join(', ') + ']'; }
  /* zoals NumPy een array met gehele getallen print */
  function npList(a) {
    var s = a.map(String);
    var w = Math.max.apply(null, s.map(function (x) { return x.length; }));
    return '[' + s.map(function (x) { return new Array(w - x.length + 1).join(' ') + x; }).join(' ') + ']';
  }
  function npQ(code, arr, explain) {
    return printQ(code, npList(arr), explain, {
      prompt: 'Wat print deze code? (NumPy zet geen komma\'s tussen de getallen.)',
      alt: ['[' + arr.join(' ') + ']', pyList(arr), '[' + arr.join(',') + ']', arr.join(' ')]
    });
  }
  /* Python-slicing nagebootst */
  function slice(s, a, b, st) {
    st = st || 1;
    var n = s.length, out = [];
    function fix(v, def) {
      if (v === null) return def;
      if (v < 0) { v += n; if (v < 0) v = st < 0 ? -1 : 0; } else if (v >= n) v = st < 0 ? n - 1 : n;
      return v;
    }
    var i = fix(a, st < 0 ? n - 1 : 0), j = fix(b, st < 0 ? -1 : n);
    for (; st > 0 ? i < j : i > j; i += st) out.push(s[i]);
    return typeof s === 'string' ? out.join('') : out;
  }
  function sl(a, b, st) {
    return (a === null ? '' : a) + ':' + (b === null ? '' : b) + (st && st !== 1 ? ':' + st : '');
  }
  function pyRound(x) {
    var f = Math.floor(x), d = x - f;
    if (Math.abs(d - 0.5) < 1e-9) return f % 2 === 0 ? f : f + 1;
    return Math.round(x);
  }
  function hex2(n) { return (n < 16 ? '0' : '') + n.toString(16).toUpperCase(); }
  function xor(s) {
    var v = 0;
    for (var i = 0; i < s.length; i++) v ^= s.charCodeAt(i);
    return v;
  }
  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
  function distinct(R, n, lo, hi) {
    var pool = [];
    for (var i = lo; i <= hi; i++) pool.push(i);
    return R.sample(pool, n);
  }

  /* =====================================================================
     l1 Basis
     ===================================================================== */
  var l1 = {
    id: 'u16.l1', title: 'Basis: types, casting en f-strings', minutes: 12, exam: 0,
    theory: [
      { title: 'Types en variabelen', html:
        '<p>Python heeft geen typeaanduiding en geen puntkomma: een variabele ontstaat zodra je er iets aan toekent (<code>x = 5</code>). <b>Inspringen</b> (indentation) bepaalt welke regels bij een blok horen.</p>' +
        '<table><tr><th>Type</th><th>Voorbeeld</th></tr><tr><td><code>int</code></td><td><code>42</code></td></tr><tr><td><code>float</code></td><td><code>3.14</code></td></tr><tr><td><code>bool</code></td><td><code>True</code>, <code>False</code></td></tr><tr><td><code>str</code></td><td><code>"hoek"</code></td></tr><tr><td><code>NoneType</code></td><td><code>None</code></td></tr></table>' +
        '<p>Met <code>type(x)</code> vraag je het type op. Omzetten (casting) doe je met <code>int()</code>, <code>float()</code>, <code>str()</code>.</p>' },
      { title: 'Rekenen', html:
        '<table><tr><th>Operator</th><th>Betekenis</th></tr><tr><td><code>/</code></td><td>delen, altijd een <code>float</code></td></tr><tr><td><code>//</code></td><td>gehele deling (naar beneden afgerond)</td></tr><tr><td><code>%</code></td><td>rest (modulo)</td></tr><tr><td><code>**</code></td><td>machtsverheffen</td></tr></table>' +
        '<p><code>int()</code> kapt de decimalen af, <code>round()</code> rondt af (precies op de helft: naar het even getal). <code>++</code> bestaat niet: gebruik <code>x += 1</code>.</p>' },
      { title: 'Uitvoer en invoer', html:
        '<p>Een <b>f-string</b> zet variabelen direct in tekst:</p>' + pre('v = 1.23456\nprint(f"Spanning: {v:.2f} V")   # Spanning: 1.23 V') +
        '<p><code>input()</code> geeft <b>altijd een string</b> terug. Wil je rekenen, cast dan: <code>n = int(input("Aantal: "))</code>.</p>' },
      { title: 'Voorwaarden en lussen', html:
        pre('if x < 0:\n    print("laag")\nelif x <= 90:\n    print("normaal")\nelse:\n    print("hoog")\n\nwhile True:\n    if input() == "q":\n        break') +
        '<p>Er zijn twee lussen: <code>for</code> en <code>while</code>. <code>break</code> springt uit de lus.</p>' }
    ],
    questions: ids(1, [
      { type: 'tf', statement: 'De functie <code>input()</code> geeft een <code>int</code> terug als de gebruiker cijfers typt.', answer: false, explain: '<code>input()</code> geeft altijd een <code>str</code>. Cast zelf met <code>int()</code> of <code>float()</code>.' },
      { type: 'mc', prompt: 'Wat is het type van het resultaat van <code>10 / 5</code>?', options: ['<code>float</code>', '<code>int</code>', '<code>str</code>', '<code>bool</code>'], answer: 0, explain: '<code>/</code> levert in Python 3 altijd een <code>float</code> (hier <code>2.0</code>).' },
      { type: 'match', prompt: 'Koppel de operator aan de betekenis.', pairs: [['<code>//</code>', 'gehele deling'], ['<code>%</code>', 'rest na delen'], ['<code>**</code>', 'macht'], ['<code>/</code>', 'gewone deling']], explain: '<code>17 // 5 = 3</code>, <code>17 % 5 = 2</code>, <code>2 ** 3 = 8</code>, <code>17 / 5 = 3.4</code>.' },
      { type: 'mc', prompt: 'Wat gebeurt er bij <code>print("Motor " + 5)</code>?', options: ['Een foutmelding (<code>TypeError</code>)', 'Er verschijnt <code>Motor 5</code>', 'Er verschijnt <code>Motor Motor Motor Motor Motor</code>', 'Er verschijnt niets'], answer: 0, explain: 'Je kunt een string en een getal niet optellen. Gebruik <code>"Motor " + str(5)</code> of een f-string.' },
      { type: 'tf', statement: 'In Python bepaalt het inspringen welke regels bij een <code>if</code>-blok horen.', answer: true, explain: 'Er zijn geen accolades; het inspringniveau is de blokstructuur.' },
      { type: 'fill', text: 'Maak van de invoer een getal en toon het met twee decimalen:<pre><code>v = {0}(input("V: "))\nprint(f"{v{1}} V")</code></pre>', blanks: [{ options: ['float', 'str', 'bool'], answer: 0 }, { options: [':.2f', '.2', ':2'], answer: 0 }], explain: '<code>float()</code> maakt een kommagetal; <code>:.2f</code> betekent: float met 2 decimalen.' },
      { type: 'flash', front: 'Verschil tussen <code>int(3.9)</code> en <code>round(3.9)</code>?', back: '<code>int</code> kapt af naar <code>3</code>, <code>round</code> rondt af naar <code>4</code>.', explain: '<code>int()</code> gooit de decimalen weg; <code>round()</code> kiest het dichtstbijzijnde gehele getal.' },
      { type: 'multi', prompt: 'Welke uitspraken over Python kloppen (vergeleken met C)?', options: ['Je hoeft niet eerst te compileren', 'Variabelen krijgen geen typeaanduiding', 'Er is geen <code>do … while</code>-lus', '<code>x++</code> verhoogt x met 1', 'Een <code>main()</code>-functie is verplicht'], answer: [0, 1, 2], explain: 'Python wordt direct door de interpreter uitgevoerd. <code>++</code> bestaat niet en <code>main()</code> is niet verplicht.' }
    ]),
    generators: [
      gen('ops', 'Gehele deling en rest', function (R) {
        var b = R.int(3, 9), a = R.int(b + 3, 60);
        var q = Math.floor(a / b), r = a % b;
        var code = 'a = ' + a + '\nb = ' + b + '\nprint(a // b, a % b)';
        return printQ(code, q + ' ' + r, c(a + ' // ' + b) + ' = ' + q + ' en ' + c(a + ' % ' + b) + ' = ' + r + ', want ' + q + ' · ' + b + ' + ' + r + ' = ' + a + '.');
      }, 3),
      gen('intround', 'int() tegenover round()', function (R) {
        var x = R.int(2, 40) + R.pick([0.2, 0.4, 0.5, 0.6, 0.7, 0.9]);
        if (R.bool(0.3)) x = -x;
        var i = Math.trunc(x), r = pyRound(x);
        var code = 'x = ' + x.toFixed(1) + '\nprint(int(x), round(x))';
        return printQ(code, i + ' ' + r, '<code>int()</code> kapt richting nul af: ' + i + '. <code>round()</code> rondt af' + (Math.abs(x % 1) === 0.5 ? ' (precies .5 gaat naar het even getal)' : '') + ': ' + r + '.');
      }),
      gen('fstring', 'f-string met opmaak', function (R) {
        var n = R.int(1, 99), d3 = R.pick([1, 2, 3, 4, 6, 7, 8, 9]), d2 = R.int(0, 9), d1 = R.int(0, 9);
        var x = n + '.' + d1 + '' + d2 + '' + d3;
        var item = R.pick([['hoek', 'deg'], ['spanning', 'V'], ['stroom', 'A'], ['tijd', 's']]);
        var shown = Number(x).toFixed(2);
        var code = item[0] + ' = ' + x + '\nprint(f"' + item[0] + ': {' + item[0] + ':.2f} ' + item[1] + '")';
        var out = item[0] + ': ' + shown + ' ' + item[1];
        return printQ(code, out, '<code>:.2f</code> rondt af op 2 decimalen: ' + c(out) + '. De tekst buiten de accolades blijft letterlijk staan.', { cs: true });
      }),
      gen('strmul', 'String of getal?', function (R) {
        var a = R.int(2, 9), n = R.int(2, 4);
        var plus = R.bool();
        var code = 's = "' + a + '"\nn = ' + n + '\nprint(' + (plus ? 's + str(n), int(s) + n' : 's * n, int(s) * n') + ')';
        var first = plus ? '' + a + n : new Array(n + 1).join(String(a));
        var second = plus ? a + n : a * n;
        return printQ(code, first + ' ' + second, plus ? 'Bij strings plakt <code>+</code> aan elkaar (' + first + '); na <code>int()</code> wordt er gerekend (' + second + ').' : 'Een string maal een geheel getal herhaalt de tekst (' + first + '); na <code>int()</code> is het gewoon vermenigvuldigen (' + second + ').');
      }, 3),
      gen('type', 'Welk type is dit?', function (R) {
        var cases = [
          ['7 / 7', 'float'], ['7 // 2', 'int'], ['"7" * 3', 'str'], ['7 > 3', 'bool'], ['None', 'NoneType'],
          ['int("12")', 'int'], ['str(3.5)', 'str'], ['float(4)', 'float'], ['2 * 3.0', 'float'], ['len("abc")', 'int'], ['"a" == "b"', 'bool'], ['[1, 2]', 'list']
        ];
        var k = R.pick(cases);
        return mcq(R, 'Welk type heeft deze uitdrukking?' + pre(k[0]), c(k[1]), R.shuffle(['float', 'int', 'str', 'bool', 'NoneType', 'list'].filter(function (t) { return t !== k[1]; })).map(c), c(k[0]) + ' heeft type ' + c(k[1]) + '.');
      }, 1, 8),
      gen('ifelif', 'if / elif / else volgen', function (R) {
        var lo = R.pick([0, 10, 20]), hi = lo + R.pick([30, 50, 90]);
        var x = R.pick([lo - R.int(1, 15), lo, lo + R.int(1, 20), hi, hi + R.int(1, 40)]);
        var out = x < lo ? 'laag' : x <= hi ? 'normaal' : 'hoog';
        var code = 'x = ' + x + '\nif x < ' + lo + ':\n    print("laag")\nelif x <= ' + hi + ':\n    print("normaal")\nelse:\n    print("hoog")';
        return printQ(code, out, 'x = ' + x + '. De eerste voorwaarde die waar is wint, dus er verschijnt ' + c(out) + '. Let op bij de grenzen: <code>&lt;</code> tegenover <code>&lt;=</code>.');
      }),
      gen('while', 'Een while-lus uitvoeren', function (R) {
        var step = R.int(2, 6), limit = R.int(12, 30);
        var i = 0, n = 0;
        while (i < limit) { i += step; n += 1; }
        var code = 'x = 0\nn = 0\nwhile x < ' + limit + ':\n    x += ' + step + '\n    n += 1\nprint(x, n)';
        return printQ(code, i + ' ' + n, 'x loopt in stappen van ' + step + ' en de lus stopt zodra x niet meer kleiner is dan ' + limit + ': x = ' + i + ' na ' + n + ' rondes.');
      })
    ]
  };

  /* =====================================================================
     l2 Strings
     ===================================================================== */
  var WORDS = ['abcdefgh', 'regeltechniek', 'pendulum', 'dashboard', 'sensorwaarde', 'actuator', 'kalibreren', 'frequentie', 'multimeter', 'oscilloscoop', 'versterker', 'condensator'];
  var l2 = {
    id: 'u16.l2', title: 'Strings en slicing', minutes: 12, exam: 0,
    theory: [
      { title: 'Indexeren', html:
        '<p>Een string is een reeks tekens. De index begint bij <b>0</b>; negatieve indexen tellen vanaf het einde.</p>' + pre('s = "motor"\ns[0]    # "m"\ns[-1]   # "r"\nlen(s)  # 5') },
      { title: 'Slicing [start:stop:step]', html:
        '<p><code>start</code> telt mee, <code>stop</code> <b>niet</b>. Laat je iets weg, dan geldt het begin, het einde of stap 1.</p>' + pre('s = "abcdefgh"\ns[1:4]     # "bcd"\ns[:3]      # "abc"\ns[-2:]     # "gh"\ns[::2]     # "aceg"\ns[6:0:-2]  # "gec"\ns[::-1]    # omgekeerd') },
      { title: 'Onveranderlijk en handige methodes', html:
        '<p>Strings zijn <b>onveranderlijk</b> (immutable): je maakt een nieuwe, zoals <code>s = "m" + s[1:]</code>. Methodes geven dus een nieuwe string terug.</p>' +
        '<ul><li><code>s.upper()</code>, <code>s.lower()</code></li><li><code>s.strip()</code>: spaties en regeleinden aan de randen weg</li><li><code>s.split(",")</code>: string naar lijst</li><li><code>"-".join(lijst)</code>: lijst naar string</li><li><code>s.startswith("a")</code></li></ul>' }
    ],
    questions: ids(2, [
      { type: 'tf', statement: 'Met <code>s[0] = "k"</code> kun je de eerste letter van een string vervangen.', answer: false, explain: 'Strings zijn immutable. Maak een nieuwe string: <code>s = "k" + s[1:]</code>.' },
      { type: 'mc', prompt: 'Welke slice draait een string om?', options: ['<code>s[::-1]</code>', '<code>s[-1:]</code>', '<code>s[:-1]</code>', '<code>s[1::-1]</code>'], answer: 0, explain: 'Stap <code>-1</code> zonder start en stop loopt van achter naar voor.' },
      { type: 'match', prompt: 'Koppel de methode aan wat die doet.', pairs: [['<code>.split(",")</code>', 'string opdelen in een lijst'], ['<code>.join(lijst)</code>', 'lijst samenvoegen tot string'], ['<code>.strip()</code>', 'witruimte aan de randen verwijderen'], ['<code>.upper()</code>', 'hoofdletters']], explain: 'Deze vier gebruik je veel bij het ontleden van meetberichten.' },
      { type: 'mc', prompt: 'Wat is <code>"abc"[1:2]</code>?', options: ['<code>"b"</code>', '<code>"ab"</code>', '<code>"bc"</code>', '<code>"c"</code>'], answer: 0, explain: 'Index 1 telt mee, index 2 niet.' },
      { type: 'tf', statement: '<code>s.upper()</code> verandert de inhoud van <code>s</code> zelf.', answer: false, explain: 'Het geeft een nieuwe string terug. Wil je die bewaren: <code>s = s.upper()</code>.' },
      { type: 'multi', prompt: 'Welke geven de eerste drie tekens van <code>s</code> (een lange string)?', options: ['<code>s[:3]</code>', '<code>s[0:3]</code>', '<code>s[0:3:1]</code>', '<code>s[1:3]</code>', '<code>s[3:]</code>'], answer: [0, 1, 2], explain: 'Start 0 en stap 1 zijn de standaardwaarden.' }
    ]),
    generators: [
      gen('slice', 'Slice uitrekenen', function (R) {
        var s = R.pick(WORDS), n = s.length, a, b, st = 1, kind = R.int(0, 4);
        if (kind === 0) { a = R.int(0, 3); b = a + R.int(2, 4); }
        else if (kind === 1) { a = null; b = R.int(2, 5); }
        else if (kind === 2) { a = -R.int(2, 4); b = null; }
        else if (kind === 3) { a = R.int(0, 2); b = n - R.int(0, 1); st = R.int(2, 3); }
        else { a = R.int(1, 3); b = -R.int(1, 3); }
        var out = slice(s, a, b, st);
        var code = 's = "' + s + '"\nprint(s[' + sl(a, b, st) + '])';
        return printQ(code, out, 'Indexen beginnen bij 0 en de stop-index telt niet mee' + (st > 1 ? '; je neemt elk ' + st + 'e teken' : '') + ': ' + c(out) + '.', { cs: true });
      }, 3),
      gen('slicestep', 'Slicen met negatieve stap', function (R) {
        var s = R.pick(WORDS), n = s.length, st = -R.int(1, 3);
        var a = R.bool(0.3) ? null : R.int(4, n - 1);
        var b = R.bool(0.4) ? null : R.int(0, 2);
        var out = slice(s, a, b, st);
        var code = 's = "' + s + '"\nprint(s[' + (a === null ? '' : a) + ':' + (b === null ? '' : b) + ':' + st + '])';
        return printQ(code, out, 'Met een negatieve stap loop je van rechts naar links, van de start tot vlak vóór de stop: ' + c(out) + '.', { cs: true });
      }),
      gen('whichslice', 'Welke slice levert dit op?', function (R) {
        var s = 'abcdefghijklmnop';
        var a = R.int(0, 6), st = R.int(1, 3), len = R.int(3, 5);
        var b = a + (len - 1) * st + 1;
        var out = slice(s, a, b, st);
        var right = 's[' + sl(a, b, st) + ']';
        var cands = [[a, b - 1, st], [a + 1, b, st], [a + 1, b + 1, st], [a, b, st === 1 ? 2 : 1], [a, b + st, st], [Math.max(0, a - 1), b, st]];
        var wrong = [];
        R.shuffle(cands).forEach(function (k) {
          if (slice(s, k[0], k[1], k[2]) !== out) wrong.push('s[' + sl(k[0], k[1], k[2]) + ']');
        });
        return mcq(R, 'Gegeven <code>s = "' + s + '"</code>. Welke uitdrukking levert ' + c('"' + out + '"') + ' op?', c(right), wrong.map(c),
          'Start bij index ' + a + ' (letter ' + s[a] + '), stap ' + st + ', en stop vóór index ' + b + '.');
      }),
      gen('index', 'Indexen en len()', function (R) {
        var s = R.pick(WORDS), i = R.int(1, 4), j = R.int(1, 4);
        var out = s[i] + ' ' + s[s.length - j] + ' ' + s.length;
        var code = 's = "' + s + '"\nprint(s[' + i + '], s[-' + j + '], len(s))';
        return printQ(code, out, c('s[' + i + ']') + ' = ' + s[i] + ' (tel vanaf 0), ' + c('s[-' + j + ']') + ' = ' + s[s.length - j] + ' (tel vanaf het einde) en de lengte is ' + s.length + '.', { cs: true });
      }),
      gen('splitjoin', 'split() en join()', function (R) {
        var sep = R.pick([';', ',', ':']), glue = R.pick(['-', '+', '/']);
        var parts = R.sample(['t', 'adc', 'hoek', 'status', 'id', 'ref', 'u', 'y'], R.int(3, 4));
        var k = R.int(1, parts.length - 1);
        var code = 'regel = "' + parts.join(sep) + '"\ndelen = regel.split("' + sep + '")\nprint(len(delen), "' + glue + '".join(delen[' + k + ':]))';
        var out = parts.length + ' ' + parts.slice(k).join(glue);
        return printQ(code, out, '<code>split</code> geeft ' + parts.length + ' delen; <code>delen[' + k + ':]</code> begint bij ' + c(parts[k]) + ' en <code>join</code> plakt ze met ' + c(glue) + '.', { cs: true });
      }),
      gen('methods', 'String-methodes', function (R) {
        var w = R.pick(['Sensor', 'Motor', 'Ventiel', 'Hoek', 'Pomp', 'Slinger']);
        var k = R.int(1, 3);
        var mode = R.pick(['upper', 'lower']);
        var out = (mode === 'upper' ? w.toUpperCase() : w.toLowerCase()) + ' ' + w + ' ' + w.slice(0, k);
        var code = 'naam = "  ' + w + '  ".strip()\nprint(naam.' + mode + '(), naam, naam[:' + k + '])';
        return printQ(code, out, '<code>strip()</code> haalt de spaties weg. <code>' + mode + '()</code> geeft een nieuwe string; <code>naam</code> zelf verandert niet.', { cs: true });
      })
    ]
  };

  /* =====================================================================
     l3 Lijsten, lussen, functies, tuples, dictionaries
     ===================================================================== */
  var l3 = {
    id: 'u16.l3', title: 'Lijsten, lussen en functies', minutes: 18, exam: 0, size: 12,
    theory: [
      { title: 'Lijsten', html:
        '<p>Een lijst is geordend en <b>veranderlijk</b> (mutable).</p>' + pre('nums = [1, 2, 3]\nnums.append(4)      # achteraan\nnums.insert(0, 9)   # op index 0\nnums.extend([5, 6]) # lijst erachter\nnums.pop()          # laatste weg\nnums.remove(9)      # eerste 9 weg\ndel nums[0]         # op index weg') +
        '<p><code>nums.sort()</code> sorteert de lijst zelf en geeft <code>None</code> terug. <code>sorted(nums)</code> geeft een nieuwe lijst en laat het origineel met rust.</p>' },
      { title: 'Lussen', html:
        '<p><code>range(start, stop, step)</code> loopt tot en <b>zonder</b> stop.</p>' + pre('for i, w in enumerate(waarden, start=1):\n    print(i, w)\n\nkwadraten = [i**2 for i in range(1, 11)]\ngroot = [w for w in waarden if w > 90]') },
      { title: 'Functies', html:
        pre('def gemiddelde(waarden, decimalen=1):\n    """Docstring: wat doet de functie."""\n    if not waarden:\n        raise ValueError("Lege lijst")\n    return round(sum(waarden) / len(waarden), decimalen)') +
        '<ul><li><code>print</code> toont iets; <code>return</code> geeft een waarde terug aan de aanroeper. Zonder <code>return</code> is het resultaat <code>None</code>.</li><li>Een standaardwaarde (default parameter) geldt als je het argument weglaat.</li><li>Variabelen in een functie zijn lokaal (scope). Geef gegevens door via parameters.</li><li>Verdeel een programma in kleine functies en laat <code>main()</code> ze aansturen.</li></ul>' },
      { title: 'Tuples en dictionaries', html:
        '<p>Een <b>tuple</b> <code>(2, "een")</code> is onveranderlijk; <code>(5,)</code> heeft één element. Wisselen kan met <code>a, b = b, a</code>.</p><p>Een <b>dictionary</b> koppelt unieke sleutels aan waarden:</p>' + pre('p = {"kaas": 9, "kip": 11}\np["kaas"] = 8        # wijzigen\np["spek"] = 12       # toevoegen\n"kip" in p           # True\ndel p["kip"]\nfor naam, prijs in p.items():\n    print(naam, prijs)') }
    ],
    questions: ids(3, [
      { type: 'tf', statement: '<code>x = lijst.sort()</code> zet de gesorteerde lijst in <code>x</code>.', answer: false, explain: '<code>sort()</code> sorteert op de plek zelf en geeft <code>None</code> terug. Gebruik <code>sorted(lijst)</code> voor een nieuwe lijst.' },
      { type: 'tf', statement: 'Een tuple kun je na het aanmaken niet meer wijzigen.', answer: true, explain: 'Tuples zijn immutable; <code>t[1] = 4</code> geeft een fout.' },
      { type: 'mc', prompt: 'Wat geeft een functie terug die alleen <code>print()</code> gebruikt en geen <code>return</code> heeft?', options: ['<code>None</code>', 'De geprinte tekst', '<code>0</code>', 'Een foutmelding'], answer: 0, explain: 'Zonder <code>return</code> is het resultaat altijd <code>None</code>.' },
      { type: 'match', prompt: 'Koppel de lijstbewerking aan het effect.', pairs: [['<code>append(x)</code>', 'x achteraan toevoegen'], ['<code>insert(i, x)</code>', 'x op positie i zetten'], ['<code>pop()</code>', 'laatste element verwijderen en teruggeven'], ['<code>remove(x)</code>', 'eerste voorkomen van x verwijderen']], explain: '<code>remove</code> zoekt op waarde; <code>pop</code> en <code>del</code> werken op index.' },
      { type: 'mc', prompt: 'Wat kan <b>niet</b> als sleutel (key) van een dictionary?', options: ['Een lijst', 'Een string', 'Een geheel getal', 'Een tuple van getallen'], answer: 0, explain: 'Sleutels moeten onveranderlijk (immutable) zijn; een lijst is veranderlijk.' },
      { type: 'tf', statement: 'Staat een waarde twee keer in de lijst, dan verwijdert <code>remove()</code> alleen de eerste.', answer: true, explain: 'En staat de waarde er niet in, dan krijg je een <code>ValueError</code>.' },
      { type: 'order', prompt: 'Zet de regels van een functie die het grootste getal teruggeeft in de juiste volgorde.', items: [c('def grootste(waarden):'), c(NB + 'beste = waarden[0]'), c(NB + 'for w in waarden:'), c(NB + NB + 'if w > beste:'), c(NB + NB + NB + 'beste = w'), c(NB + 'return beste')], explain: 'Startwaarde kiezen, alle elementen langslopen, bijwerken en pas na de lus teruggeven.' },
      { type: 'flash', front: 'Waarom liever parameters en <code>return</code> dan globale variabelen?', back: 'Elke functie is dan los te begrijpen, te testen en te hergebruiken, zonder verborgen afhankelijkheden.', explain: 'Dit is ook een typische vraag bij een mondelinge toelichting.' }
    ]),
    generators: [
      gen('listops', 'Lijst bewerken', function (R) {
        var n = distinct(R, 3, 1, 20), x = R.int(21, 30), y = R.int(31, 40), i = R.int(0, 2);
        var a = n.slice(), lines = ['nums = ' + pyList(n)];
        a.push(x); lines.push('nums.append(' + x + ')');
        a.splice(i, 0, y); lines.push('nums.insert(' + i + ', ' + y + ')');
        if (R.bool()) { a.pop(); lines.push('nums.pop()'); }
        else { var gone = R.pick(n); a.splice(a.indexOf(gone), 1); lines.push('nums.remove(' + gone + ')'); }
        lines.push('print(nums)');
        return printQ(lines.join('\n'), pyList(a), 'Voer de bewerkingen één voor één uit; het eindresultaat is ' + c(pyList(a)) + '.');
      }, 3),
      gen('range', 'Wat levert range()?', function (R) {
        var st = R.int(2, 5), a = R.int(0, 6), b = a + st * R.int(3, 4) + R.int(0, st - 1);
        var out = [];
        for (var v = a; v < b; v += st) out.push(v);
        return printQ('print(list(range(' + a + ', ' + b + ', ' + st + ')))', pyList(out), 'Begin bij ' + a + ', tel steeds ' + st + ' op en stop vóór ' + b + '.');
      }),
      gen('threshold', 'Lus met voorwaarde', function (R) {
        var w = distinct(R, 5, 10, 99), t = R.int(30, 70);
        var high = w.filter(function (v) { return v > t; });
        var code = 'hoeken = ' + pyList(w) + '\nn = 0\ntotaal = 0\nfor h in hoeken:\n    if h > ' + t + ':\n        n += 1\n        totaal += h\nprint(n, totaal)';
        return printQ(code, high.length + ' ' + sum(high), 'Boven ' + t + ' liggen: ' + (high.length ? high.join(', ') : 'geen enkele waarde') + '. Dus n = ' + high.length + ' en totaal = ' + sum(high) + '.');
      }),
      gen('comprehension', 'List comprehension', function (R) {
        var n = R.int(4, 8), k = R.int(2, 5), odd = R.int(0, 1);
        var out = [];
        for (var x = 0; x < n; x++) if (x % 2 === odd) out.push(x * k);
        var code = 'r = [x * ' + k + ' for x in range(' + n + ') if x % 2 == ' + odd + ']\nprint(r)';
        return printQ(code, pyList(out), '<code>range(' + n + ')</code> loopt van 0 t/m ' + (n - 1) + '. Houd de ' + (odd ? 'oneven' : 'even') + ' x over en vermenigvuldig met ' + k + '.');
      }),
      gen('sorting', 'sort() tegenover sorted()', function (R) {
        var a = distinct(R, 4, 1, 30);
        var s = a.slice().sort(function (x, y) { return x - y; });
        if (s.join() === a.join()) a.reverse();
        var inPlace = R.bool();
        var code = 'L = ' + pyList(a) + '\n' + (inPlace ? 'M = L.sort()' : 'M = sorted(L)') + '\nprint(L, M)';
        var out = inPlace ? pyList(s) + ' None' : pyList(a) + ' ' + pyList(s);
        return pickQ(R, code, out, [pyList(s) + ' None', pyList(a) + ' ' + pyList(s), pyList(s) + ' ' + pyList(s), pyList(a) + ' None'],
          inPlace ? '<code>sort()</code> wijzigt L zelf en geeft <code>None</code> terug.' : '<code>sorted()</code> maakt een nieuwe lijst; L blijft zoals hij was.');
      }),
      gen('defaults', 'Functie met standaardwaarde', function (R) {
        var k = R.int(2, 6), a = R.int(2, 9), b = R.int(1, 9), o = R.int(1, 5);
        var code = 'def schaal(waarde, factor=' + k + ', offset=0):\n    return waarde * factor + offset\n\nprint(schaal(' + a + '), schaal(' + a + ', ' + b + '), schaal(' + a + ', offset=' + o + '))';
        var out = (a * k) + ' ' + (a * b) + ' ' + (a * k + o);
        return printQ(code, out, 'Zonder tweede argument geldt factor=' + k + '. Met <code>offset=' + o + '</code> sla je factor over: ' + c(out) + '.');
      }, 3),
      gen('retprint', 'return of print?', function (R) {
        var a = R.int(2, 12), b = R.int(2, 9), ret = R.bool();
        var code = 'def f(x):\n    ' + (ret ? 'return x * ' + b : 'print(x * ' + b + ', end=" ")') + '\n\ny = f(' + a + ')\nprint(y)';
        var p = a * b;
        return pickQ(R, code, ret ? String(p) : p + ' None', [String(p), p + ' None', 'None', p + ' ' + p],
          ret ? '<code>return</code> geeft ' + p + ' terug en die wordt eenmaal geprint.' : 'De functie print zelf ' + p + ' maar geeft niets terug, dus y is <code>None</code>.');
      }),
      gen('scope', 'Bereik van variabelen', function (R) {
        var a = R.int(2, 20), b = R.int(21, 40), d = R.int(1, 5);
        var code = 'x = ' + a + '\ndef f():\n    x = ' + b + '\n    return x + ' + d + '\n\nprint(f(), x)';
        return printQ(code, (b + d) + ' ' + a, 'De x in de functie is een lokale variabele. De globale x blijft ' + a + '.');
      }),
      gen('dict', 'Dictionary bijwerken', function (R) {
        var keys = R.sample(['kaas', 'kip', 'groente', 'spek', 'tonijn', 'ui'], 4);
        var v = distinct(R, 4, 5, 30);
        var code = 'p = {"' + keys[0] + '": ' + v[0] + ', "' + keys[1] + '": ' + v[1] + '}\np["' + keys[2] + '"] = ' + v[2] + '\np["' + keys[0] + '"] = ' + v[3] + '\ndel p["' + keys[1] + '"]\nprint(len(p), sum(p.values()), "' + keys[1] + '" in p)';
        var out = '2 ' + (v[3] + v[2]) + ' False';
        return printQ(code, out, 'Na toevoegen, wijzigen en verwijderen blijven ' + keys[0] + ' (' + v[3] + ') en ' + keys[2] + ' (' + v[2] + ') over.');
      }),
      gen('enumerate', 'enumerate() lezen', function (R) {
        var names = R.sample(['a', 'b', 'c', 'd', 'k', 'm', 'x', 'y'], 3), s = R.int(0, 5);
        var out = names.map(function (n, i) { return (i + s) + n; }).join(' ');
        var code = 'for i, w in enumerate(["' + names.join('", "') + '"], start=' + s + '):\n    print(f"{i}{w}", end=" ")';
        return printQ(code, out, '<code>enumerate</code> geeft paren (teller, element); de teller begint hier bij ' + s + '. <code>end=" "</code> zet alles op één regel.', { cs: true });
      }),
      gen('swap', 'Tuple unpacking', function (R) {
        var a = R.int(1, 9), b = R.int(1, 9), n = R.int(2, 3);
        var x = a, y = b;
        for (var i = 0; i < n; i++) { var t = x; x = y; y = t + y; }
        var code = 'a, b = ' + a + ', ' + b + '\nfor _ in range(' + n + '):\n    a, b = b, a + b\nprint(a, b)';
        return printQ(code, x + ' ' + y, 'Eerst wordt de rechterkant helemaal uitgerekend met de oude waarden, daarna pas toegekend.');
      }, 1)
    ]
  };

  /* =====================================================================
     l4 Modules, __name__, random, bestanden, fouten
     ===================================================================== */
  var l4 = {
    id: 'u16.l4', title: 'Modules, bestanden en fouten', minutes: 16, exam: 0, size: 12,
    theory: [
      { title: 'Modules en imports', html:
        '<p>Een <b>module</b> is meestal één <code>.py</code>-bestand; een <b>package</b> bundelt modules. <code>pip</code> installeert packages, een <b>virtual environment</b> houdt de afhankelijkheden per project apart.</p>' +
        pre('import random              # random.randint(...)\nfrom math import sqrt      # sqrt(...)\nimport numpy as np         # korte naam') +
        '<p>Noem je eigen bestand nooit <code>random.py</code>, <code>csv.py</code> of <code>math.py</code>: dan importeer je jezelf in plaats van de standaardbibliotheek.</p>' },
      { title: 'if __name__ == "__main__"', html:
        '<p>Draai je een bestand zelf, dan is <code>__name__</code> gelijk aan <code>"__main__"</code>. Importeer je het, dan is <code>__name__</code> de modulenaam. Alle code op het hoogste niveau wordt bij het importeren <b>wel</b> uitgevoerd.</p>' +
        pre('def main():\n    ...\n\nif __name__ == "__main__":\n    main()   # alleen bij direct uitvoeren') },
      { title: 'random', html:
        '<ul><li><code>random.uniform(a, b)</code>: kommagetal tussen a en b</li><li><code>random.randint(a, b)</code>: geheel getal, <b>inclusief</b> beide grenzen</li><li><code>random.seed(7)</code>: dezelfde reeks bij elke run (reproduceerbaar)</li></ul>' },
      { title: 'Bestanden en CSV', html:
        '<p>Modes: <code>"w"</code> schrijft en overschrijft, <code>"a"</code> voegt toe, <code>"r"</code> leest. <code>with</code> sluit het bestand automatisch.</p>' +
        pre('import csv\nwith open("licht.csv", "w", newline="", encoding="utf-8") as f:\n    schrijver = csv.writer(f)\n    schrijver.writerow(["nr", "lux"])\n    for nr, lux in enumerate(metingen, start=1):\n        schrijver.writerow([nr, lux])\n\nwith open("licht.csv", newline="", encoding="utf-8") as f:\n    waarden = [float(r["lux"]) for r in csv.DictReader(f)]') },
      { title: 'Fouten afvangen', html:
        pre('while True:\n    try:\n        aantal = int(input("Aantal (q = stop): "))\n        if aantal <= 0:\n            raise ValueError("Moet positief zijn")\n        break\n    except ValueError as fout:\n        print("Ongeldig:", fout)') +
        '<p><code>ValueError</code>: verkeerde waarde. <code>OSError</code>: bestand niet te openen of te schrijven. <code>KeyError</code>: sleutel of kolom bestaat niet. Vang alleen fouten die je verwacht.</p>' }
    ],
    questions: ids(4, [
      { type: 'tf', statement: 'Bij <code>import hulp</code> wordt de code op het hoogste niveau van <code>hulp.py</code> uitgevoerd.', answer: true, explain: 'Daarom zet je startcode achter <code>if __name__ == "__main__":</code>.' },
      { type: 'match', prompt: 'Koppel het begrip aan de omschrijving.', pairs: [['module', 'één Python-bestand'], ['package', 'bundel van samenhangende modules'], ['pip', 'installeert packages'], ['virtual environment', 'aparte omgeving per project']], explain: 'Met <code>requirements.txt</code> leg je vast welke packages je project nodig heeft.' },
      { type: 'mc', prompt: 'Je wilt meetregels achter een bestaand logbestand zetten. Welke mode?', options: ['<code>"a"</code>', '<code>"w"</code>', '<code>"r"</code>', '<code>"x"</code>'], answer: 0, explain: '<code>"a"</code> (append) voegt toe; <code>"w"</code> wist eerst de inhoud.' },
      { type: 'mc', prompt: 'Waarom gebruik je <code>with open(...)</code>?', options: ['Het bestand wordt automatisch gesloten, ook bij een fout', 'Het bestand wordt sneller geschreven', 'Fouten worden genegeerd', 'Het maakt automatisch een CSV'], answer: 0, explain: '<code>with</code> is een context manager die netjes opruimt.' },
      { type: 'tf', statement: 'Het is een goed idee je eigen script <code>random.py</code> te noemen.', answer: false, explain: 'Dan krijgt <code>import random</code> jouw bestand in plaats van de standaardmodule.' },
      { type: 'mc', prompt: 'Wat doet <code>random.seed(7)</code>?', options: ['De pseudo-willekeurige reeks wordt herhaalbaar', 'Er worden 7 getallen gemaakt', 'De getallen liggen tussen 0 en 7', 'De getallen worden echt willekeurig'], answer: 0, explain: 'Dezelfde seed geeft dezelfde reeks: handig om te testen.' },
      { type: 'mc', prompt: 'De gebruiker typt <code>abc</code> bij <code>int(input())</code>. Welke exception?', options: ['<code>ValueError</code>', '<code>OSError</code>', '<code>KeyError</code>', '<code>SyntaxError</code>'], answer: 0, explain: 'De tekst kan niet naar een geheel getal worden omgezet.' },
      { type: 'order', prompt: 'Zet de stappen van een sensorprogramma met functies in een logische volgorde.', items: ['Instellingen aan de gebruiker vragen', 'De invoer controleren', 'Metingen genereren', 'Metingen in een CSV opslaan', 'Het bestand inlezen en statistiek tonen'], explain: 'Elke stap kan een eigen functie zijn; <code>main()</code> roept ze na elkaar aan.' },
      { type: 'multi', prompt: 'Welke invoercontroles horen bij een programma dat metingen tussen een minimum en maximum maakt?', options: ['Aantal moet groter dan 0 zijn', 'Minimum moet kleiner zijn dan maximum', 'Niet-numerieke tekst netjes afvangen', 'Aantal moet een even getal zijn', 'Minimum mag nooit negatief zijn'], answer: [0, 1, 2], explain: 'Even aantallen of positieve minima zijn nergens voor nodig; hoeken kunnen prima negatief zijn.' }
    ]),
    generators: [
      gen('name', 'Wie print wat bij importeren?', function (R) {
        var mod = R.pick(['hulp', 'sensor', 'meting', 'filter', 'regel']);
        var A = R.pick(['A', 'P', 'K']), B = R.pick(['B', 'Q', 'L']), C = R.pick(['C', 'S', 'N']);
        var modSrc = 'print("' + A + '")\n\nif __name__ == "__main__":\n    print("' + B + '")';
        var mainSrc = 'import ' + mod + '\nprint("' + C + '")';
        var direct = R.bool(0.4);
        var out = direct ? A + ' ' + B : A + ' ' + C;
        var wrong = [A + ' ' + B, A + ' ' + C, A + ' ' + B + ' ' + C, direct ? B : C];
        var opts = R.shuffle(uniq([out].concat(wrong))).slice(0, 4);
        if (opts.indexOf(out) < 0) opts[0] = out;
        return {
          type: 'mc',
          prompt: '<p><b>' + mod + '.py</b></p>' + pre(modSrc) + '<p><b>main.py</b></p>' + pre(mainSrc) + '<p>Je voert <code>' + (direct ? mod : 'main') + '.py</code> uit. Welke uitvoer (regels na elkaar) zie je?</p>',
          options: opts.map(c), answer: opts.indexOf(out),
          explain: direct ? 'Direct uitgevoerd is <code>__name__ == "__main__"</code> waar, dus beide prints: ' + c(out) + '.' : 'Bij importeren loopt de print op het hoogste niveau wel (' + A + '), maar het <code>__main__</code>-blok niet. Daarna print main ' + C + '.',
          pyFiles: { name: mod + '.py', src: modSrc, main: mainSrc, direct: direct }, pyOut: out
        };
      }, 3),
      gen('randint', 'Bereik van randint, range en uniform', function (R) {
        var a = R.int(0, 20), b = a + R.int(4, 30);
        var kind = R.int(0, 1);
        if (kind === 0) {
          return mcq(R, 'Welke waarde kan <code>random.randint(' + a + ', ' + b + ')</code> <b>niet</b> opleveren?', c(String(b + 1)), [c(String(a)), c(String(b)), c(String(Math.floor((a + b) / 2)))],
            '<code>randint</code> neemt beide grenzen mee: ' + a + ' t/m ' + b + '.');
        }
        return mcq(R, 'Welke waarde komt <b>niet</b> voor in <code>range(' + a + ', ' + b + ')</code>?', c(String(b)), [c(String(a)), c(String(b - 1)), c(String(a + 1))],
          '<code>range</code> stopt vóór de stopwaarde (anders dan <code>randint</code>).');
      }),
      gen('filemode', 'Schrijfmodes volgen', function (R) {
        var words = R.sample(['start', 'meting', 'ok', 'stop', 'reset', 'alarm', 'log'], 3);
        var modes = ['w', R.pick(['a', 'w']), R.pick(['a', 'a', 'w'])];
        var kept = [];
        var code = '';
        words.forEach(function (w, i) {
          if (modes[i] === 'w') kept = [];
          kept.push(w);
          code += 'with open("log.txt", "' + modes[i] + '") as f:\n    f.write("' + w + ' ")\n';
        });
        code += 'with open("log.txt", "r") as f:\n    print(f.read())';
        var out = kept.join(' ');
        return printQ(code, out, 'Elke <code>"w"</code> wist het bestand eerst, <code>"a"</code> plakt erachter. Er blijft over: ' + c(out) + '.');
      }),
      gen('tryexcept', 'try / except volgen', function (R) {
        var pool = ['5', '12', 'x', 'nul', '0', '4', 'drie', '8'];
        var items = R.sample(pool, 3);
        var out = items.map(function (s) {
          if (!/^\d+$/.test(s)) return 'V';
          return s === '0' ? 'Z' : 'ok';
        }).join(' ');
        var code = 'for s in ["' + items.join('", "') + '"]:\n    try:\n        r = 100 / int(s)\n        print("ok", end=" ")\n    except ValueError:\n        print("V", end=" ")\n    except ZeroDivisionError:\n        print("Z", end=" ")';
        return printQ(code, out, 'Tekst die geen getal is geeft <code>ValueError</code> (V), delen door nul geeft <code>ZeroDivisionError</code> (Z), anders ok.');
      }, 3),
      gen('validate', 'Welke foutmelding verschijnt?', function (R) {
        var n = R.pick([-3, 0, 5, 10]), lo = R.pick([-90, -10, 0, 20, 50]), hi = R.pick([10, 30, 90]);
        var out = n <= 0 ? 'aantal fout' : lo >= hi ? 'grenzen fout' : 'ok';
        var code = 'def controle(n, laag, hoog):\n    if n <= 0:\n        raise ValueError("aantal fout")\n    if laag >= hoog:\n        raise ValueError("grenzen fout")\n    return "ok"\n\ntry:\n    print(controle(' + n + ', ' + lo + ', ' + hi + '))\nexcept ValueError as fout:\n    print(fout)';
        return printQ(code, out, 'De eerste voorwaarde die faalt gooit de exception; de rest van de functie wordt dan overgeslagen.');
      })
    ]
  };

  /* =====================================================================
     l5 NumPy en Matplotlib
     ===================================================================== */
  var l5 = {
    id: 'u16.l5', title: 'NumPy en Matplotlib', minutes: 18, exam: 0, size: 12,
    theory: [
      { title: 'Arrays', html:
        pre('import numpy as np\na = np.array([21.5, 72.1, 32.8])\na[0], a[-1], a[1:3]\n\nd = np.array([[21.5, 450],\n              [22.1, 470],\n              [22.8, 490]])\nd.shape   # (3, 2): 3 rijen, 2 kolommen\nd.ndim    # 2\nd.size    # 6\nd[1]      # tweede rij\nd[:, 0]   # eerste kolom') },
      { title: 'Vectorrekenen en filteren', html:
        '<p>Bewerkingen gelden voor alle elementen tegelijk, zonder lus (vectorized).</p>' + pre('adc = np.array([500, 2000, 4000])\nvolt = adc / 4095 * 3.3\nmask = adc > 1000        # [False  True  True]\nadc[mask]                # [2000 4000]\nmask.sum()               # 2 waarden voldoen') },
      { title: 'Statistiek', html:
        '<p><code>np.mean</code>, <code>np.median</code>, <code>np.min</code>, <code>np.max</code>, <code>np.std</code> (standaard populatie, <code>ddof=0</code>).</p><p><b>RMS</b> (effectieve waarde): $y_{rms}=\\sqrt{\\frac{1}{N}\\sum y^2}$, in code <code>np.sqrt(np.mean(y**2))</code>.</p><p><code>np.histogram(y, bins=n)</code> geeft <code>counts, edges</code> (n aantallen en n+1 grenzen).</p>' },
      { title: 'Grafieken', html:
        pre('import matplotlib.pyplot as plt\nnr = np.arange(len(lux))\nplt.plot(nr, lux, marker="o", label="Meting")\nplt.axhline(300, linestyle="--", label="Drempel")\nplt.xlabel("Sample")\nplt.ylabel("lux")\nplt.title("Lichtsensor")\nplt.legend()\nplt.grid(True)\nplt.show()\n\nplt.hist(lux, bins=10, edgecolor="black")') +
        '<p>Een lijnplot toont het verloop in de tijd, een histogram de verdeling (de volgorde gaat verloren). Zet altijd titel en aslabels erbij.</p>' }
    ],
    questions: ids(5, [
      { type: 'match', prompt: 'Koppel de Matplotlib-functie aan het doel.', pairs: [['<code>plt.plot</code>', 'verloop als lijn'], ['<code>plt.hist</code>', 'verdeling in klassen'], ['<code>plt.axhline</code>', 'horizontale drempellijn'], ['<code>plt.legend</code>', 'toelichting bij de reeksen'], ['<code>plt.show</code>', 'figuur tonen']], explain: 'Dit zijn de basisfuncties van <code>pyplot</code>.' },
      { type: 'tf', statement: 'Een histogram laat zien in welke volgorde de metingen binnenkwamen.', answer: false, explain: 'Een histogram telt alleen hoe vaak waarden in een interval vallen.' },
      { type: 'mc', prompt: 'Wat betekent <code>shape == (100, 3)</code>?', options: ['100 rijen en 3 kolommen', '3 rijen en 100 kolommen', '300 dimensies', '103 elementen'], answer: 0, explain: 'Eerst rijen, dan kolommen; <code>size</code> is 300 en <code>ndim</code> is 2.' },
      { type: 'tf', statement: '<code>[1, 2, 3] * 2</code> (gewone lijst) geeft hetzelfde als <code>np.array([1, 2, 3]) * 2</code>.', answer: false, explain: 'De lijst wordt herhaald (<code>[1, 2, 3, 1, 2, 3]</code>); de array wordt elementsgewijs verdubbeld.' },
      { type: 'mc', prompt: 'Hoe selecteer je de metingen boven de 45 graden uit array <code>h</code>?', options: ['<code>h[h &gt; 45]</code>', '<code>h &gt; 45</code>', '<code>h[45:]</code>', '<code>np.max(h, 45)</code>'], answer: 0, explain: '<code>h &gt; 45</code> is alleen het masker van True/False; ermee indexeren geeft de waarden.' },
      { type: 'mc', prompt: 'Een slinger zwaait symmetrisch rond nul. Wat verwacht je?', options: ['Gemiddelde ongeveer 0, RMS duidelijk groter dan 0', 'Gemiddelde en RMS beide 0', 'RMS ongeveer 0, gemiddelde groter dan 0', 'RMS negatief'], answer: 0, explain: 'In het gemiddelde heffen plus en min elkaar op; bij RMS worden de waarden eerst gekwadrateerd.' },
      { type: 'multi', prompt: 'Wat hoort bij een goed leesbare grafiek?', options: ['Titel', 'Aslabels met eenheid', 'Legenda bij meerdere reeksen', 'Zo veel mogelijk kleuren'], answer: [0, 1, 2], explain: 'Kleur gebruik je om te onderscheiden, niet als versiering.' },
      { type: 'fill', text: 'Tel de waarden en bewaar de volgorde van de uitkomst goed:<pre><code>{0}, {1} = np.histogram(y, bins=20)</code></pre>', blanks: [{ options: ['counts', 'edges'], answer: 0 }, { options: ['edges', 'counts'], answer: 0 }], explain: '<code>np.histogram</code> geeft eerst de aantallen en dan de grenzen terug.' }
    ]),
    generators: [
      gen('npindex', 'Indexeren in 1D', function (R) {
        var a = distinct(R, 6, 10, 99);
        var i = R.int(0, 2), j = i + R.int(2, 3);
        var kind = R.int(0, 2);
        var expr = kind === 0 ? sl(i, j) : kind === 1 ? sl(null, j) : sl(-R.int(2, 3), null);
        var p = expr.split(':');
        var res = slice(a, p[0] === '' ? null : Number(p[0]), p[1] === '' ? null : Number(p[1]), 1);
        var code = 'import numpy as np\na = np.array(' + pyList(a) + ')\nprint(a[' + expr + '])';
        return npQ(code, res, 'Slicen werkt als bij lijsten: de stop-index telt niet mee. Resultaat: ' + c(npList(res)) + '.');
      }),
      gen('np2d', 'Rij of kolom kiezen', function (R) {
        var rows = [0, 1, 2].map(function () { return [R.int(10, 99), R.int(100, 999)]; });
        var k = R.int(0, 3), r = R.int(0, 2), col = R.int(0, 1);
        var expr, res;
        if (k === 0) { expr = 'd[' + r + ']'; res = rows[r]; }
        else if (k === 1) { expr = 'd[:, ' + col + ']'; res = rows.map(function (x) { return x[col]; }); }
        else if (k === 2) { expr = 'd[' + r + ', ' + col + ']'; res = null; }
        else { expr = 'd[1:, ' + col + ']'; res = rows.slice(1).map(function (x) { return x[col]; }); }
        var code = 'import numpy as np\nd = np.array([' + rows.map(pyList).join(', ') + '])\nprint(' + expr + ')';
        var why = 'In <code>d[rij, kolom]</code> betekent <code>:</code> "alles".';
        return res ? npQ(code, res, why) : printQ(code, String(rows[r][col]), why + ' Rij ' + r + ', kolom ' + col + '.');
      }, 3),
      gen('shape', 'shape, ndim en size', function (R) {
        var r = R.int(2, 9), k = R.int(2, 6);
        var code = 'import numpy as np\nd = np.zeros((' + r + ', ' + k + '))\nprint(d.shape, d.ndim, d.size)';
        var out = '(' + r + ', ' + k + ') 2 ' + (r * k);
        return printQ(code, out, r + ' rijen en ' + k + ' kolommen: 2 dimensies en ' + (r * k) + ' elementen.', { alt: ['(' + r + ',' + k + ') 2 ' + (r * k)] });
      }),
      gen('vector', 'Vectorrekenen', function (R) {
        var a = distinct(R, 4, 1, 20), k = R.int(2, 6), m = R.int(1, 9);
        var res = a.map(function (v) { return v * k + m; });
        var code = 'import numpy as np\na = np.array(' + pyList(a) + ')\nprint(a * ' + k + ' + ' + m + ')';
        return npQ(code, res, 'Elk element wordt met ' + k + ' vermenigvuldigd en met ' + m + ' verhoogd.');
      }),
      gen('mask', 'Filteren met een masker', function (R) {
        var a = distinct(R, 6, 5, 95), t = R.int(25, 70);
        var res = a.filter(function (v) { return v > t; });
        if (!res.length) { t = Math.min.apply(null, a); res = a.filter(function (v) { return v > t; }); }
        var code = 'import numpy as np\na = np.array(' + pyList(a) + ')\nprint(a[a > ' + t + '])';
        return npQ(code, res, 'Alleen de waarden groter dan ' + t + ' blijven over, in de oorspronkelijke volgorde.');
      }, 3),
      gen('maskcount', 'Aantal buiten de grenzen', function (R) {
        var lim = R.pick([90, 120, 180]);
        var a = [];
        for (var i = 0; i < 8; i++) a.push(R.int(-lim - 50, lim + 50));
        var n = a.filter(function (v) { return v < -lim || v > lim; }).length;
        var code = 'import numpy as np\nh = np.array(' + pyList(a) + ')\nbuiten = (h < -' + lim + ') | (h > ' + lim + ')\nprint(buiten.sum())';
        return printQ(code, String(n), '<code>|</code> is de elementsgewijze of. <code>sum()</code> telt het aantal True: ' + n + '.');
      }),
      gen('mean', 'Gemiddelde en afwijking', function (R) {
        var m = R.int(20, 60), d = R.int(2, 12), e = R.int(1, 9);
        var a = R.shuffle([m - d, m + d, m - e, m + e]);
        var std = Math.sqrt((2 * d * d + 2 * e * e) / 4);
        var which = R.pick(['mean', 'std']);
        var v = which === 'mean' ? m : std;
        var code = 'import numpy as np\na = np.array(' + pyList(a) + ')\nprint(np.' + which + '(a))';
        return {
          type: 'num', prompt: 'Welke waarde print deze code? (2 decimalen)' + pre(code), answer: v, tol: { rel: 0.005, abs: 0.01 },
          explain: which === 'mean' ? 'Som gedeeld door 4: ' + m + '.' : 'Gemiddelde = ' + m + '. Wortel uit het gemiddelde van de gekwadrateerde afwijkingen: √((' + (d * d) + '·2 + ' + (e * e) + '·2)/4) = ' + F.num(std) + ' (ddof=0).',
          py: code, pyNum: v
        };
      }),
      gen('rms', 'RMS berekenen', function (R) {
        var a = R.int(1, 9), b = R.int(1, 9), d = R.int(1, 9), e = R.int(1, 9);
        var y = [a, -b, d, -e];
        var v = Math.sqrt((a * a + b * b + d * d + e * e) / 4);
        var code = 'import numpy as np\ny = np.array(' + pyList(y) + ')\nprint(np.sqrt(np.mean(y**2)))';
        return {
          type: 'num', prompt: 'Welke RMS-waarde print deze code? (2 decimalen)' + pre(code), answer: v, tol: { rel: 0.005, abs: 0.01 },
          explain: 'Kwadraten optellen: ' + (a * a + b * b + d * d + e * e) + '. Delen door 4 en de wortel nemen: ' + F.num(v) + '. Het teken valt weg door het kwadraat.',
          py: code, pyNum: v
        };
      }),
      gen('arange', 'np.arange', function (R) {
        var a = R.int(0, 5), st = R.int(2, 5), n = R.int(3, 6);
        var b = a + st * n - R.int(0, st - 1);
        var res = [];
        for (var v = a; v < b; v += st) res.push(v);
        return npQ('import numpy as np\nprint(np.arange(' + a + ', ' + b + ', ' + st + '))', res, 'Net als <code>range</code>: van ' + a + ' in stappen van ' + st + ', zonder ' + b + '.');
      }, 1),
      gen('histcount', 'Histogram tellen', function (R) {
        var a = [];
        for (var i = 0; i < 7; i++) a.push(R.int(0, 29));
        var counts = [0, 0, 0];
        a.forEach(function (v) { counts[Math.floor(v / 10)] += 1; });
        var code = 'import numpy as np\ny = np.array(' + pyList(a) + ')\ncounts, edges = np.histogram(y, bins=3, range=(0, 30))\nprint(counts)';
        return npQ(code, counts, 'De klassen zijn 0–10, 10–20 en 20–30 (de ondergrens telt mee). Tel hoeveel waarden in elke klasse vallen.');
      }),
      gen('adcvolt', 'ADC naar spanning', function (R) {
        var adc = R.int(100, 4000), ref = R.pick([3.3, 5]);
        var v = adc / 4095 * ref;
        return { type: 'num', unit: 'V', tol: { rel: 0.01 },
          prompt: 'Een 12-bits ADC (0–4095) met een referentie van ' + F.num(ref) + ' V geeft ' + adc + ' (ideaal lineair). Welke spanning is dat?',
          answer: v, explain: adc + ' / 4095 · ' + F.num(ref) + ' V = ' + F.num(v) + ' V. In NumPy doe je dit voor een hele array in één regel.' };
      }, 1)
    ]
  };

  /* =====================================================================
     l6 Klassen
     ===================================================================== */
  var l6 = {
    id: 'u16.l6', title: 'Klassen en objecten', minutes: 18, exam: 0, size: 12,
    theory: [
      { title: 'Waarom klassen?', html:
        '<p>Een <b>class</b> is een blauwdruk. Elk <b>object</b> (instance) dat je ermee maakt heeft zijn eigen gegevens (<b>attributen</b>) en deelt het gedrag (<b>methodes</b>). Zo staan data en functies bij elkaar in plaats van in losse variabelen.</p>' },
      { title: 'Constructor en self', html:
        pre('class Pomp:\n    def __init__(self, naam, debiet):\n        self.naam = naam       # uit het argument\n        self.debiet = debiet\n        self.draait = False    # vaste beginwaarde\n\n    def start(self):\n        self.draait = True\n\n    def liters(self, minuten):\n        return self.debiet * minuten if self.draait else 0\n\np = Pomp("P1", 12)\np.start()\nprint(p.liters(5))   # 60') +
        '<p><code>__init__</code> loopt automatisch bij het aanmaken. <code>self</code> is het object zelf: bij <code>p.start()</code> geeft Python <code>p</code> door als <code>self</code>. Daarom heeft elke methode <code>self</code> als eerste parameter.</p>' },
      { title: 'Overerving', html:
        '<p>Een subklasse erft attributen en methodes en mag ze overschrijven (inheritance, override). <code>super().__init__()</code> roept de constructor van de basisklasse aan. Zo erft een venster van <code>QMainWindow</code> en een proces van <code>multiprocessing.Process</code>.</p>' +
        pre('class Sensor:\n    def __init__(self, naam):\n        self.naam = naam\n    def eenheid(self):\n        return "?"\n\nclass Lichtsensor(Sensor):\n    def __init__(self, naam):\n        super().__init__(naam)\n    def eenheid(self):\n        return "lux"') },
      { title: 'Voorbeeld: een rijdende robot', html:
        '<p>Toestand: positie (x, y) en kijkrichting θ in radialen (0 = positieve x, linksom positief).</p><ul><li>draaien: verschil = gewenste hoek − huidige hoek</li><li>vooruit: $x$ += $d\\cos\\theta$, $y$ += $d\\sin\\theta$</li><li>naar een doel: afstand = <code>hypot(dx, dy)</code>, richting = <code>atan2(dy, dx)</code>; eerst draaien, dan rijden. Bij afstand 0 niets doen.</li></ul>' }
    ],
    questions: ids(6, [
      { type: 'mc', prompt: 'Waar verwijst <code>self</code> naar?', options: ['Het object waarop de methode wordt aangeroepen', 'De klasse als geheel', 'Het bestand', 'De vorige methode'], answer: 0, explain: 'Bij <code>motor.record(50)</code> is <code>self</code> gelijk aan <code>motor</code>.' },
      { type: 'mc', prompt: 'Waarom heeft <code>def clear(self)</code> een parameter terwijl je <code>motor.clear()</code> zonder argument aanroept?', options: ['Python geeft het object vóór de punt automatisch door als <code>self</code>', 'De parameter is optioneel', 'Dat is een fout in de code', '<code>self</code> is altijd <code>None</code>'], answer: 0, explain: '<code>motor.clear()</code> is in feite <code>TemperatureChannel.clear(motor)</code>.' },
      { type: 'match', prompt: 'Koppel het OOP-begrip.', pairs: [['class', 'blauwdruk'], ['object', 'concreet exemplaar'], ['attribuut', 'gegeven dat bij een object hoort'], ['methode', 'functie binnen een class']], explain: 'Meerdere objecten van dezelfde class hebben elk hun eigen attributen.' },
      { type: 'order', prompt: 'Zet de regels van een klasse <code>Teller</code> in de juiste volgorde.', items: [c('class Teller:'), c(NB + 'def __init__(self):'), c(NB + NB + 'self.aantal = 0'), c(NB + 'def tik(self):'), c(NB + NB + 'self.aantal += 1'), c('t = Teller()'), c('t.tik()')], explain: 'Eerst de klasse met constructor en methode, daarna een object maken en gebruiken.' },
      { type: 'tf', statement: 'Twee objecten van dezelfde klasse delen automatisch dezelfde waarde van <code>self.count</code>.', answer: false, explain: 'Attributen die je via <code>self</code> zet horen bij dat ene object.' },
      { type: 'fill', text: 'Maak de constructor en methode compleet:<pre><code>class Kanaal:\n    def {0}(self, naam, offset):\n        {1}.naam = naam\n        self.offset = offset\n        self.waarde = None\n\n    def meet(self, ruw):\n        self.waarde = ruw + {2}</code></pre>', blanks: [{ options: ['__init__', '__main__', 'init'], answer: 0 }, { options: ['self', 'naam', 'Kanaal'], answer: 0 }, { options: ['self.offset', 'offset', 'Kanaal.offset'], answer: 0 }], explain: 'In een andere methode bereik je de opgeslagen offset alleen via <code>self.offset</code>; de naam <code>offset</code> bestaat daar niet.' },
      { type: 'mc', prompt: 'Wat doet <code>super().__init__()</code> in de constructor van een subklasse?', options: ['De constructor van de basisklasse uitvoeren', 'Een nieuw tweede object maken', 'Alle attributen wissen', 'De subklasse verwijderen'], answer: 0, explain: 'Zonder die aanroep is bijvoorbeeld een Qt-venster of een Process niet goed opgebouwd.' },
      { type: 'flash', front: 'Waarom bundel je het uitlezen, verwerken en opslaan in aparte klassen?', back: 'Elke klasse heeft één verantwoordelijkheid, kan los getest en aangepast worden, en de GUI hoeft niet te weten hoe de data wordt gelezen of opgeslagen.', explain: 'Dit heet scheiding van verantwoordelijkheden (separation of concerns).' }
    ]),
    generators: [
      gen('counter', 'Twee objecten volgen', function (R) {
        var step = R.int(1, 4);
        var names = ['links', 'rechts'];
        var count = { links: 0, rechts: 0 };
        var lines = [];
        for (var i = 0; i < 5; i++) {
          var who = R.pick(names);
          if (i > 1 && R.bool(0.2)) { count[who] = 0; lines.push(who + '.reset()'); } else { count[who] += step; lines.push(who + '.tik()'); }
        }
        var code = 'class Teller:\n    def __init__(self):\n        self.n = 0\n    def tik(self):\n        self.n += ' + step + '\n    def reset(self):\n        self.n = 0\n\nlinks = Teller()\nrechts = Teller()\n' + lines.join('\n') + '\nprint(links.n, rechts.n)';
        return printQ(code, count.links + ' ' + count.rechts, 'Elk object telt voor zichzelf: links = ' + count.links + ', rechts = ' + count.rechts + '.');
      }, 3),
      gen('channel', 'Attribuut met offset', function (R) {
        var o1 = R.pick([-3, -2, -1, 1, 2]), o2 = R.pick([-5, 3, 4, 5]);
        var a = R.int(20, 80), b = R.int(15, 30);
        var cleared = R.bool(0.4);
        var code = 'class Kanaal:\n    def __init__(self, offset):\n        self.offset = offset\n        self.t = None\n    def meet(self, ruw):\n        self.t = ruw + self.offset\n    def wis(self):\n        self.t = None\n\nmotor = Kanaal(' + o1 + ')\nkamer = Kanaal(' + o2 + ')\nmotor.meet(' + a + ')\n' + (cleared ? 'kamer.meet(' + b + ')\nmotor.wis()' : '') + (cleared ? '\n' : '') + 'print(motor.t, kamer.t)';
        var out = cleared ? 'None ' + (b + o2) : (a + o1) + ' None';
        return printQ(code, out, cleared ? 'De motor is gewist (None); de kamer houdt ' + b + ' + (' + o2 + ') = ' + (b + o2) + '.' : 'Alleen de motor kreeg een meting: ' + a + ' + (' + o1 + ') = ' + (a + o1) + '. De kamer staat nog op None.');
      }),
      gen('inherit', 'Overerving en override', function (R) {
        var base = R.pick(['V', 'A', 'deg']), sub = R.pick(['lux', 'bar', 'rpm']);
        var over = R.bool(0.6);
        var k = R.int(2, 6), x = R.int(2, 9);
        var code = 'class Sensor:\n    factor = 1\n    def eenheid(self):\n        return "' + base + '"\n    def lees(self, ruw):\n        return ruw * self.factor\n\nclass Speciaal(Sensor):\n    factor = ' + k + (over ? '\n    def eenheid(self):\n        return "' + sub + '"' : '') + '\n\ns = Speciaal()\nprint(s.lees(' + x + '), s.eenheid())';
        var out = (x * k) + ' ' + (over ? sub : base);
        return printQ(code, out, '<code>lees</code> wordt geërfd en gebruikt de factor van de subklasse (' + k + '). <code>eenheid</code> is ' + (over ? 'overschreven' : 'geërfd van Sensor') + '.');
      }),
      gen('selfmethod', 'Methode roept methode aan', function (R) {
        var start = R.int(1, 10), d = R.int(2, 9), k = R.int(2, 3);
        var code = 'class Rek:\n    def __init__(self, x):\n        self.x = x\n    def plus(self, d):\n        self.x += d\n        return self.x\n    def maal_plus(self, k, d):\n        self.x *= k\n        return self.plus(d)\n\nr = Rek(' + start + ')\ny = r.maal_plus(' + k + ', ' + d + ')\nprint(y, r.x)';
        var v = start * k + d;
        return printQ(code, v + ' ' + v, 'Eerst x · ' + k + ' = ' + (start * k) + ', dan + ' + d + ' = ' + v + '. De teruggegeven waarde en het attribuut zijn gelijk.');
      }),
      gen('robotmove', 'Robot rijden', function (R) {
        var x = R.int(-5, 5), y = R.int(-5, 5), d = R.int(2, 9);
        var dir = R.pick([[0, '0', 1, 0], [1, 'pi/2', 0, 1], [2, 'pi', -1, 0], [3, '-pi/2', 0, -1]]);
        var axis = R.pick(['x', 'y']);
        var v = axis === 'x' ? x + d * dir[2] : y + d * dir[3];
        return { type: 'num', tol: { abs: 0.01, rel: 0 },
          prompt: 'Een robot staat op (' + x + ', ' + y + ') en kijkt in richting θ = <code>' + dir[1] + '</code>. Hij rijdt ' + d + ' m vooruit. Wat is zijn nieuwe <b>' + axis + '</b>-coördinaat?',
          answer: v, explain: 'x += d·cos θ en y += d·sin θ. Hier: ' + axis + ' = ' + F.num(v) + '.' };
      }),
      gen('robotgoto', 'Naar een doel: afstand en richting', function (R) {
        var t = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]);
        var sx = R.sign(), sy = R.sign(), swap = R.bool();
        var dx = (swap ? t[1] : t[0]) * sx, dy = (swap ? t[0] : t[1]) * sy;
        var x = R.int(-4, 4), y = R.int(-4, 4);
        var ang = Math.atan2(dy, dx);
        return { type: 'steps',
          intro: '<p>Robot op (' + x + ', ' + y + '), doel (' + (x + dx) + ', ' + (y + dy) + ').</p>',
          parts: [
            { type: 'num', prompt: 'Hoe ver moet hij rijden?', unit: 'm', answer: t[2], explain: '' },
            { type: 'num', prompt: 'Welke richting is <code>atan2(dy, dx)</code> in radialen?', unit: 'rad', answer: ang, tol: { rel: 0.01, abs: 0.01 }, explain: '' }
          ],
          explain: 'dx = ' + dx + ', dy = ' + dy + '. Afstand = √(dx² + dy²) = ' + t[2] + '. Richting = atan2(' + dy + ', ' + dx + ') = ' + F.num(ang) + ' rad.' };
      }, 1)
    ]
  };

  /* =====================================================================
     l7 PyQt6: vensters, knoppen, toestanden, timers
     ===================================================================== */
  var MODES = [
    { name: 'wasmachine', on: ['WASSEN', 'SPOELEN'], extra: ['Zeep toevoegen', 'WASSEN'] },
    { name: 'pompinstallatie', on: ['VULLEN', 'LEGEN'], extra: ['Debiet instellen', 'VULLEN'] },
    { name: 'oven', on: ['VOORVERWARMEN', 'BAKKEN'], extra: ['Kooktimer starten', 'BAKKEN'] },
    { name: '3D-printer', on: ['NIVELLEREN', 'PRINTEN'], extra: ['Pauzeren', 'PRINTEN'] },
    { name: 'robotmaaier', on: ['LADEN', 'MAAIEN'], extra: ['Maaihoogte wijzigen', 'MAAIEN'] }
  ];
  var l7 = {
    id: 'u16.l7', title: 'PyQt6: knoppen, toestanden en timers', minutes: 18, exam: 0, size: 12,
    theory: [
      { title: 'Zo werkt een Qt-programma', html:
        pre('app = QApplication(sys.argv)\nvenster = MijnVenster()   # bewaar de referentie\nvenster.show()            # vensters starten verborgen\nsys.exit(app.exec())      # event loop') +
        '<p>De <b>event loop</b> wacht op gebeurtenissen (klik, timer, hertekenen) en roept jouw code aan, <b>één stuk tegelijk</b>. Doet een functie er 3 s over, dan is het venster 3 s bevroren.</p><p>Widgets zet je in <b>layouts</b> (<code>QVBoxLayout</code>, <code>QHBoxLayout</code>). Een <code>QMainWindow</code> heeft één central widget.</p>' },
      { title: 'Signals en slots', html:
        pre('knop.clicked.connect(self.on_klik)      # zonder haakjes!\nschakel.setCheckable(True)\nschakel.toggled.connect(self.on_toggle)  # krijgt een bool\nknop.setEnabled(False)                   # vergrendelen\nknop.clicked.connect(lambda: self.zet(0))  # met argument') +
        '<p>Een slot is een gewone methode. In PyQt6: <code>app.exec()</code> en volledige enum-namen zoals <code>Qt.Orientation.Horizontal</code>.</p>' },
      { title: 'Toestandsmachine', html:
        '<p>Laat knoppen nooit elkaar aanpassen. Leg de modus vast in een <code>Enum</code> en werk alles bij op <b>één plek</b>:</p>' +
        pre('class Stand(Enum):\n    UIT = auto()\n    KOELEN = auto()\n\ndef zet_stand(self, stand):\n    self.stand = stand\n    self.koelknop.blockSignals(True)\n    self.koelknop.setChecked(stand is Stand.KOELEN)\n    self.koelknop.blockSignals(False)\n    self.snelheid.setEnabled(stand is Stand.KOELEN)\n    self.label.setText(f"Stand: {stand.name}")') +
        '<p><code>setChecked</code> zendt zelf ook <code>toggled</code> uit; <code>blockSignals</code> voorkomt dat dit weer een moduswissel start.</p>' },
      { title: 'QTimer', html:
        pre('self.timer = QTimer(self)\nself.timer.timeout.connect(self.ververs)\nself.timer.start(250)    # elke 250 ms') +
        '<p>Gebruik nooit <code>while True</code> of <code>time.sleep()</code> in een slot. Lang werk of wachten op hardware hoort in een apart proces.</p>' }
    ],
    questions: ids(7, [
      { type: 'mc', prompt: 'Wat is het probleem met <code>knop.clicked.connect(self.start())</code>?', options: ['De methode wordt nu meteen uitgevoerd en niet gekoppeld aan de klik', 'Er ontbreekt een puntkomma', '<code>clicked</code> bestaat niet', 'Niets, het is correct'], answer: 0, explain: 'Geef de methode zelf door: <code>connect(self.start)</code>.' },
      { type: 'mc', prompt: 'Een slot bevat <code>time.sleep(3)</code>. Wat merkt de gebruiker?', options: ['Het venster reageert en hertekent 3 s niet', 'Alleen die ene knop is uitgeschakeld', 'Niets, Qt gebruikt automatisch een andere thread', 'Het programma sluit'], answer: 0, explain: 'Alles loopt in dezelfde event loop; zolang jouw functie loopt gebeurt er niets anders.' },
      { type: 'match', prompt: 'Koppel de aanroep aan het effect.', pairs: [['<code>setCheckable(True)</code>', 'knop wordt aan/uit-schakelaar'], ['<code>setEnabled(False)</code>', 'knop grijs en niet klikbaar'], ['<code>isChecked()</code>', 'huidige schakelstand lezen'], ['<code>setText("Stop")</code>', 'opschrift wijzigen']], explain: 'Hiermee bouw je de bediening van elk dashboard.' },
      { type: 'mc', prompt: 'Waarom <code>blockSignals(True)</code> rond <code>setChecked(...)</code>?', options: ['Anders zendt <code>setChecked</code> weer <code>toggled</code> uit en wisselt de modus opnieuw', 'Anders crasht Qt', 'Om muisklikken van de gebruiker te blokkeren', 'Om de knop grijs te maken'], answer: 0, explain: 'Je synchroniseert alleen de weergave en wilt geen nieuwe gebeurtenis veroorzaken.' },
      { type: 'order', prompt: 'Zet het opstarten van een PyQt6-programma op volgorde.', items: [c('app = QApplication(sys.argv)'), c('venster = MainWindow()'), c('venster.show()'), c('sys.exit(app.exec())')], explain: 'Eerst de applicatie, dan het venster, tonen en de event loop starten.' },
      { type: 'tf', statement: 'Je plaatst widgets bij voorkeur met vaste pixelcoördinaten.', answer: false, explain: 'Gebruik layouts; die schalen mee als het venster groter of kleiner wordt.' },
      { type: 'fill', text: 'Start een timer die elke 200 ms <code>ververs</code> aanroept:<pre><code>self.timer = QTimer(self)\nself.timer.{0}.connect(self.{1})\nself.timer.start({2})</code></pre>', blanks: [{ options: ['timeout', 'clicked', 'toggled'], answer: 0 }, { options: ['ververs', 'ververs()'], answer: 0 }, { options: ['200', '0.2', '5'], answer: 0 }], explain: 'Het signaal heet <code>timeout</code>, je koppelt de methode zonder haakjes en de periode is in milliseconden.' },
      { type: 'mc', prompt: 'Venster flitst even en verdwijnt direct. Meest waarschijnlijke oorzaak?', options: ['<code>app.exec()</code> ontbreekt', 'Er is geen layout', 'De timer is te snel', 'De knop heeft geen tekst'], answer: 0, explain: 'Zonder event loop eindigt het script meteen.' }
    ]),
    generators: [
      gen('modes', 'Welke knoppen zijn vergrendeld?', function (R) {
        var m = R.pick(MODES);
        var states = ['UIT'].concat(m.on);
        var st = R.pick(states);
        var A = 'Start ' + m.on[0].toLowerCase(), B = 'Start ' + m.on[1].toLowerCase(), X = m.extra[0];
        var rule = '<ul><li>"' + A + '" is actief tenzij de modus ' + m.on[1] + ' is</li><li>"' + B + '" is actief tenzij de modus ' + m.on[0] + ' is</li><li>"' + X + '" is alleen actief in ' + m.extra[1] + '</li></ul>';
        var enabled = [st !== m.on[1], st !== m.on[0], st === m.extra[1]];
        var names = [A, B, X];
        var answer = [];
        enabled.forEach(function (e, i) { if (e) answer.push(i); });
        return { type: 'multi', prompt: 'Een ' + m.name + ' heeft de modi UIT, ' + m.on.join(' en ') + '. Regels:' + rule + 'Welke knoppen zijn <b>actief</b> in de modus <b>' + st + '</b>?', options: names, answer: answer,
          explain: 'Loop de regels na voor modus ' + st + '. Actief: ' + answer.map(function (i) { return '"' + names[i] + '"'; }).join(', ') + '. Dit soort logica hoort in één methode <code>set_mode()</code>.' };
      }, 3, 8),
      gen('toggle', 'Aan/uit-knop volgen', function (R) {
        var clicks = R.int(1, 7), start = R.bool(), word = R.pick(['Log', 'Pomp', 'Meting', 'Lamp', 'Motor']);
        var on = clicks % 2 === 1 ? !start : start;
        var right = on ? word + ': AAN' : word + ': UIT';
        var code = 'knop.setCheckable(True)\n# begintoestand: isChecked() == ' + (start ? 'True' : 'False') + '\n\ndef on_toggle(checked):\n    label.setText("' + word + ': AAN" if checked else "' + word + ': UIT")';
        return mcq(R, pre(code) + 'De gebruiker klikt ' + clicks + ' keer. Wat staat er daarna in het label?', right, [on ? word + ': UIT' : word + ': AAN', word + ': True', word + ': ' + clicks], 'Elke klik keert de stand om. Na ' + clicks + ' klik(ken) is de knop ' + (on ? 'aan' : 'uit') + '.');
      }, 1),
      gen('timerticks', 'Hoe vaak tikt de timer?', function (R) {
        var ms = R.pick([10, 20, 25, 40, 50, 100, 200, 250, 500]), s = R.int(2, 12);
        var v = s * 1000 / ms;
        return { type: 'num', tol: { rel: 0, abs: 0.5 }, prompt: '<code>self.timer.start(' + ms + ')</code>. Hoe vaak wordt de slot ongeveer aangeroepen in ' + s + ' seconden?', answer: v,
          explain: s + ' s = ' + (s * 1000) + ' ms; gedeeld door ' + ms + ' ms = ' + F.num(v) + ' keer.' };
      }),
      gen('samplespertick', 'Samples per verversing', function (R) {
        var hz = R.pick([50, 100, 200, 250, 500]), ms = R.pick([20, 25, 33, 40, 50, 100]);
        var v = hz * ms / 1000;
        return { type: 'num', tol: { rel: 0.03, abs: 0.05 }, prompt: 'Een sensor levert ' + hz + ' samples per seconde, de GUI-timer loopt elke ' + ms + ' ms. Hoeveel samples staan er gemiddeld per tik klaar?', answer: v,
          explain: hz + ' · ' + F.num(ms / 1000) + ' s = ' + F.num(v) + '. Je haalt ze per tik allemaal op en tekent maar één keer.' };
      }),
      gen('connectline', 'Juiste koppelregel', function (R) {
        var k = R.pick(['start', 'stop', 'wis', 'opslaan', 'reset', 'kalibreer', 'meet']);
        var toggle = R.bool();
        var sig = toggle ? 'toggled' : 'clicked';
        var right = k + '_knop.' + sig + '.connect(self.on_' + k + ')';
        return mcq(R, (toggle ? 'Een aan/uit-knop <code>' + k + '_knop</code> moet <code>on_' + k + '(checked)</code> aanroepen bij elke wisseling.' : 'Een druk op <code>' + k + '_knop</code> moet <code>on_' + k + '()</code> aanroepen.') + ' Welke regel is juist?',
          c(right), [c(k + '_knop.' + sig + '.connect(self.on_' + k + '())'), c(k + '_knop.connect.' + sig + '(self.on_' + k + ')'), c('self.on_' + k + '.connect(' + k + '_knop.' + sig + ')')],
          'Vorm: <code>widget.signaal.connect(slot)</code>, zonder haakjes achter de slot.');
      }, 1)
    ]
  };

  /* =====================================================================
     l10 Live data tonen
     ===================================================================== */
  var l10 = {
    id: 'u16.l10', title: 'Live data: buffer, plot, widget en queue', minutes: 20, exam: 0, size: 12,
    theory: [
      { title: 'Ringbuffer', html:
        '<p>Voor "de laatste N metingen" gebruik je een <b>ringbuffer</b>: nieuwe waarden verdringen de oudste.</p>' + pre('from collections import deque\nb = deque(maxlen=3)\nfor v in [1, 2, 3, 4]:\n    b.append(v)\nlist(b)   # [2, 3, 4]') +
        '<p>Met een vaste array houd je een schrijfindex bij die rondloopt met <code>%</code>. Is de buffer vol, dan staat de <b>oudste</b> waarde precies op de volgende schrijfplek; uitlezen is dus het stuk vanaf die index gevolgd door het stuk ervoor.</p>' },
      { title: 'PyQtGraph', html:
        '<p>Snel genoeg voor live data (Matplotlib niet). Maak een curve <b>één keer</b> en vervang daarna alleen de data:</p>' + pre('plot = pg.PlotWidget()\nplot.setLabel("left", "Licht", units="lux")\nplot.setYRange(0, 1000)\ncurve = plot.plot()          # eenmalig\ncurve.setData(t - t[-1], y)  # bij elke tik') +
        '<p>Door <code>t - t[-1]</code> staat de nieuwste meting op 0 en schuift het beeld. Een histogram is een trapcurve (<code>stepMode="center"</code>) met N+1 grenzen en N aantallen, en mag niet leeg worden aangemaakt. Houd het bereik vast, dan verspringen de balken niet.</p>' },
      { title: 'Eigen widget tekenen', html:
        '<p>Erf van <code>QWidget</code>. Een setter bewaart de waarde en roept <code>self.update()</code> aan; Qt roept daarna <code>paintEvent</code> aan, waarin je met een <code>QPainter</code> tekent. Roep <code>paintEvent</code> nooit zelf aan.</p><p>Op het scherm loopt <b>y naar beneden</b>. Voor een slinger met lengte L en hoek θ vanaf recht omlaag:</p>$$x = x_p + L\\sin\\theta \\quad y = y_p + L\\cos\\theta$$<p><code>math.sin</code> verwacht radialen: <code>math.radians(graden)</code>.</p>' },
      { title: 'Queue en netjes afsluiten', html:
        '<p>Een werkproces zet data in een <code>multiprocessing.Queue</code>. De GUI haalt per tik alles op wat er <b>nu</b> staat met <code>get_nowait()</code> (stopt bij <code>queue.Empty</code>), nooit met de wachtende <code>get()</code>. Leeg de queue ook als je niet meet, anders zie je straks oude data. Alleen het hoofdproces mag widgets aanraken.</p><p>Bij sluiten (<code>closeEvent</code>): timer stoppen, stop-event zetten, <code>join</code> met timeout, zo nodig <code>terminate()</code>, event accepteren. Anders blijft het proces draaien en houdt het de COM-poort bezet.</p>' }
    ],
    questions: ids(10, [
      { type: 'mc', prompt: 'Waarom gebruik je in een GUI-slot <code>get_nowait()</code> en niet <code>get()</code>?', options: ['<code>get()</code> wacht tot er data is en kan het venster bevriezen', '<code>get()</code> gooit data weg', '<code>get_nowait()</code> is nauwkeuriger', '<code>get()</code> werkt alleen met strings'], answer: 0, explain: 'Een slot moet in een paar milliseconden klaar zijn.' },
      { type: 'mc', prompt: 'Wat is er mis met elke tik <code>plot.clear()</code> en daarna <code>plot.plot(x, y)</code>?', options: ['Steeds een nieuw curve-object: traag en flikkerend', '<code>plot()</code> werkt maar één keer', 'De x-as verdwijnt voorgoed', 'Er is niets mis'], answer: 0, explain: 'Maak de curve eenmaal en gebruik <code>setData</code>.' },
      { type: 'order', prompt: 'Zet het nette afsluiten in de juiste volgorde.', items: [c('self.timer.stop()'), c('self.stop_event.set()'), c('self.worker.join(timeout=2)'), c('if self.worker.is_alive(): self.worker.terminate()'), c('event.accept()')], explain: 'Eerst vriendelijk vragen en even wachten; geforceerd stoppen is het laatste redmiddel.' },
      { type: 'tf', statement: 'Je tekent een eigen widget opnieuw door zelf <code>paintEvent()</code> aan te roepen.', answer: false, explain: 'Roep <code>self.update()</code> aan; Qt plant dan het hertekenen.' },
      { type: 'mc', prompt: 'Foutmelding <code>len(X) must be len(Y)+1</code> bij een histogram. Oorzaak?', options: ['Bij <code>stepMode="center"</code> moeten er één meer grenzen dan aantallen zijn', 'De queue is leeg', 'De timer loopt niet', 'Het venster is te klein'], answer: 0, explain: 'Geef <code>edges</code> (N+1) en <code>counts</code> (N) door, ook bij het aanmaken.' },
      { type: 'tf', statement: 'Een ander proces mag rechtstreeks de tekst van een label in het hoofdvenster wijzigen.', answer: false, explain: 'Een ander proces heeft geen toegang tot de widgets. Het stuurt data via een queue en de GUI werkt het scherm bij.' },
      { type: 'mc', prompt: 'Waarom ververs je het scherm op ongeveer 30 Hz terwijl de data op 100 Hz binnenkomt?', options: ['Vaker tekenen ziet niemand en kost rekentijd; er gaat geen data verloren', 'Qt kan niet sneller dan 30 Hz', 'Anders loopt de seriële poort vast', 'Om data weg te filteren'], answer: 0, explain: 'Per tik verwerk je alle samples die intussen zijn aangekomen.' },
      { type: 'multi', prompt: 'Wat houdt een live plot snel?', options: ['Items eenmaal maken en <code>setData</code> gebruiken', 'Een begrensde buffer', 'NumPy-arrays doorgeven', 'Per sample het hele venster opnieuw opbouwen'], answer: [0, 1, 2], explain: 'Onbegrensde lijsten en steeds nieuwe plotitems maken het programma geleidelijk trager.' }
    ]),
    generators: [
      gen('deque', 'Ringbuffer met deque', function (R) {
        var n = R.int(2, 4), vals = distinct(R, n + R.int(1, 3), 1, 50);
        var out = vals.slice(-n);
        var code = 'from collections import deque\nb = deque(maxlen=' + n + ')\nfor v in ' + pyList(vals) + ':\n    b.append(v)\nprint(list(b))';
        return printQ(code, pyList(out), 'De buffer houdt alleen de laatste ' + n + ' waarden vast: ' + c(pyList(out)) + '.');
      }, 3),
      gen('ringindex', 'Schrijfindex van een ringbuffer', function (R) {
        var n = R.int(5, 12), m = n + R.int(2, 25);
        return { type: 'num', tol: { rel: 0, abs: 0.1 }, prompt: 'Een ringbuffer heeft ' + n + ' plaatsen (index 0 t/m ' + (n - 1) + ') en begint leeg bij index 0. Er zijn ' + m + ' waarden geschreven. Op welke index staat nu de <b>oudste</b> waarde?', answer: m % n,
          explain: 'De volgende schrijfindex is ' + m + ' % ' + n + ' = ' + (m % n) + '. Bij een volle buffer staat daar de oudste waarde (die wordt als eerste overschreven).' };
      }),
      gen('ringsim', 'Ringbuffer-array volgen', function (R) {
        var n = R.int(3, 4), vals = distinct(R, n + R.int(1, 2), 1, 30);
        var data = [];
        for (var i = 0; i < n; i++) data.push(0);
        var nxt = 0;
        vals.forEach(function (v) { data[nxt] = v; nxt = (nxt + 1) % n; });
        var code = 'data = [0] * ' + n + '\ni = 0\nfor v in ' + pyList(vals) + ':\n    data[i] = v\n    i = (i + 1) % ' + n + '\nprint(data)';
        return printQ(code, pyList(data), 'Na het einde begint de index weer bij 0 en overschrijft de oudste waarden.');
      }),
      gen('buffersize', 'Hoe groot moet de buffer zijn?', function (R) {
        var hz = R.pick([50, 100, 200, 500]), s = R.int(3, 30);
        return { type: 'num', tol: { rel: 0, abs: 0.5 }, prompt: 'Je wilt de laatste ' + s + ' seconden tonen van een signaal op ' + hz + ' Hz. Hoeveel samples moet de buffer bevatten?', answer: hz * s,
          explain: hz + ' samples/s · ' + s + ' s = ' + (hz * s) + '.' };
      }, 1),
      gen('drain', 'Queue leegmaken', function (R) {
        var vals = distinct(R, R.int(3, 5), 1, 40), max = R.int(2, 3);
        var taken = vals.slice(0, max), left = vals.length - taken.length;
        var code = 'import queue\nq = queue.Queue()\nfor v in ' + pyList(vals) + ':\n    q.put(v)\n\nitems = []\nfor _ in range(' + max + '):\n    try:\n        items.append(q.get_nowait())\n    except queue.Empty:\n        break\nprint(items, q.qsize())';
        var out = pyList(taken) + ' ' + left;
        return printQ(code, out, 'Een queue is first in, first out. Er worden hoogstens ' + max + ' items opgehaald; er blijven er ' + left + ' staan.', { alt: [pyList(taken).replace(/, /g, ',') + ' ' + left] });
      }),
      gen('pendulumxy', 'Schermpositie van een slinger', function (R) {
        var px = R.pick([100, 150, 200]), py = R.pick([20, 30, 40]), L = R.pick([80, 100, 120, 150]);
        var th = R.pick([-60, -45, -30, -15, 15, 30, 45, 60]);
        var axis = R.pick(['x', 'y']);
        var v = axis === 'x' ? px + L * Math.sin(th * Math.PI / 180) : py + L * Math.cos(th * Math.PI / 180);
        return { type: 'num', tol: { rel: 0, abs: 1 }, figure: DS.P.fig('pendulum', {}),
          prompt: 'Draaipunt op scherm (' + px + ', ' + py + '), lengte ' + L + ' px, hoek ' + F.num(th) + '° vanaf recht omlaag (positief = naar rechts). Wat is de <b>' + axis + '</b>-coördinaat van het gewicht? (y loopt naar beneden)',
          answer: v, explain: axis === 'x' ? 'x = ' + px + ' + ' + L + '·sin(' + F.num(th) + '°) = ' + F.num(v) + '.' : 'y = ' + py + ' + ' + L + '·cos(' + F.num(th) + '°) = ' + F.num(v) + ' (plus, want y loopt omlaag).' };
      }),
      gen('bins', 'Breedte van een klasse', function (R) {
        var half = R.pick([30, 40, 60, 90]), bins = R.pick([10, 12, 20, 40, 60]);
        var ask = R.pick(['breedte', 'grenzen']);
        var v = ask === 'breedte' ? 2 * half / bins : bins + 1;
        return { type: 'num', prompt: '<code>np.histogram(y, bins=' + bins + ', range=(-' + half + ', ' + half + '))</code>. ' + (ask === 'breedte' ? 'Hoe breed is één klasse?' : 'Hoeveel elementen heeft <code>edges</code>?'),
          answer: v, tol: { rel: 0.01, abs: 0 }, explain: ask === 'breedte' ? 'Bereik ' + (2 * half) + ' gedeeld door ' + bins + ' = ' + F.num(v) + '.' : 'N klassen hebben N+1 grenzen: ' + v + '.' };
      }, 1)
    ]
  };

  /* =====================================================================
     l8 Seriële data
     ===================================================================== */
  var BODY_CHARS = ['A', 'B', 'K', 'M', 'P', 'T', 'X', '1', '2', '3', '5', '7', '9', ','];
  function shortBody(R) {
    var a = R.pick(['A', 'B', 'K', 'M', 'P', 'T', 'X']);
    var d = R.pick(['1', '2', '3', '5', '7', '9']);
    var e = R.pick(BODY_CHARS.filter(function (x) { return x !== ','; }));
    return a + (R.bool() ? ',' + d : d + e);
  }
  function asciiTable(body) {
    return '<table><tr><th>teken</th><th>ASCII (hex)</th><th>binair</th></tr>' + body.split('').map(function (ch) {
      var code = ch.charCodeAt(0);
      var bin = code.toString(2);
      while (bin.length < 8) bin = '0' + bin;
      return '<tr><td><code>' + esc(ch) + '</code></td><td>' + hex2(code) + '</td><td>' + bin + '</td></tr>';
    }).join('') + '</table>';
  }
  function xorSteps(body) {
    var v = 0;
    return body.split('').map(function (ch) {
      var before = v;
      v ^= ch.charCodeAt(0);
      return hex2(before) + ' XOR ' + hex2(ch.charCodeAt(0)) + ' = ' + hex2(v);
    }).join('<br>');
  }
  var l8 = {
    id: 'u16.l8', title: 'Seriële data, checksum en multiprocessing', minutes: 20, exam: 0, size: 12,
    theory: [
      { title: 'Het datapakket', html:
        '<p>De microcontroller stuurt 100 keer per seconde (elke 10 ms) één regel:</p>' + pre('$PEND,<timestamp_ms>,<raw_adc>,<status>*<checksum>\\r\\n') +
        '<ul><li><code>$</code> markeert het begin, <code>*</code> scheidt de inhoud van de checksum</li><li>status 1 = de slinger beweegt, 0 = in rust</li><li>de ADC is 12 bit: 0…4095 komt overeen met −90°…+90°</li></ul><p>Ontleden gaat in stappen: <code>strip()</code> → begin en kop controleren → splitsen op <code>*</code> → checksum controleren → splitsen op <code>,</code> → omzetten met <code>int()</code>. Een kapot pakket sla je over; het programma mag er niet op crashen.</p>' },
      { title: 'XOR-checksum', html:
        '<p>XOR alle tekens <b>tussen</b> <code>$</code> en <code>*</code> en schrijf het resultaat als twee hexadecimale hoofdletters. XOR geeft per bit een 1 als de bits verschillen.</p>' + pre('cs = 0\nfor teken in "A,1":\n    cs ^= ord(teken)   # ord: tekencode\nprint(f"{cs:02X}")     # 5C\nint("5C", 16)          # 92') +
        '<p><b>Let op:</b> het voorbeeldpakket in de opdrachttekst lijkt een checksum te hebben die niet bij deze regel past. Reken het na en test je parser met pakketten van de simulator zelf.</p>' },
      { title: 'Van ADC naar hoek, en kalibreren', html:
        '$$\\theta_{ruw} = \\frac{adc}{4095}\\cdot 180\\deg - 90\\deg \\quad \\theta = \\theta_{ruw} - \\theta_{offset}$$<p>De sensor zit niet precies op nul: laat de slinger stil hangen, middel een reeks metingen en gebruik dat gemiddelde als offset (kalibratie).</p><p>De simulator rekent met een gedempte trilling $\\theta(t)=\\theta_{bias}+\\theta_0 e^{-t/\\tau}\\cos(2\\pi t/T)$ met T ≈ 1,42 s en τ ≈ 3,26 s (na 15 s nog 1 %). Zo kun je jouw metingen controleren.</p>' },
      { title: 'Seriële poort en multiprocessing', html:
        '<p>De poort draait op 115200 baud (pakket <code>pyserial</code>). Een COM-poort kan door maar <b>één programma</b> tegelijk open staan: sluit de Serial Monitor eerst.</p><p>Het uitlezen hoort in een apart <code>multiprocessing.Process</code>: je erft van <code>Process</code> en zet het werk in <code>run()</code>, je start het met <code>start()</code>, data gaat via een <code>Queue</code> en stoppen via een <code>Event</code>.</p><p>Bij de start-methode <i>spawn</i> (standaard op Windows) importeert het kindproces je hoofdbestand opnieuw. Zonder <code>if __name__ == "__main__":</code> start dat weer nieuwe processen en vensters.</p>' }
    ],
    questions: ids(8, [
      { type: 'mc', prompt: 'Over welke tekens wordt de checksum berekend?', options: ['Alle tekens tussen <code>$</code> en <code>*</code>', 'De hele regel inclusief <code>$</code> en <code>*</code>', 'Alleen de ADC-waarde', 'Alleen de cijfers'], answer: 0, explain: '<code>$</code>, <code>*</code>, de checksum zelf en het regeleinde doen niet mee.' },
      { type: 'order', prompt: 'Zet het verwerken van een binnengekomen regel in de juiste volgorde.', items: ['Bytes naar tekst omzetten en witruimte strippen', 'Controleren of de regel met het juiste kopteken begint', 'Inhoud en checksum scheiden bij het sterretje', 'De checksum narekenen en vergelijken', 'De velden splitsen op komma en omzetten naar getallen', 'De ADC-waarde omrekenen naar een hoek'], explain: 'Controleer eerst of het pakket heel is voordat je de inhoud vertrouwt.' },
      { type: 'tf', statement: 'De Arduino Serial Monitor en je Python-programma kunnen tegelijk dezelfde COM-poort uitlezen.', answer: false, explain: 'Een COM-poort is exclusief; je krijgt dan een toegangsfout.' },
      { type: 'mc', prompt: 'Waarom draait het uitlezen in een apart proces?', options: ['Wachten op de seriële poort mag de GUI niet blokkeren', 'Dan hoef je geen checksum te controleren', 'Een proces kan widgets sneller tekenen', 'Anders kan Python geen tekst lezen'], answer: 0, explain: 'De GUI en de acquisitie lopen dan onafhankelijk van elkaar.' },
      { type: 'match', prompt: 'Koppel het onderdeel van <code>multiprocessing</code> aan zijn rol.', pairs: [['<code>Process</code>', 'voert code los van de GUI uit'], ['<code>Queue</code>', 'veilig data doorgeven'], ['<code>Event</code>', 'seintje om te stoppen'], ['<code>join()</code>', 'wachten tot het klaar is']], explain: 'Samen vormen ze de opzet worker → queue → GUI.' },
      { type: 'mc', prompt: 'Welke methode van een <code>Process</code>-subklasse bevat het werk dat in het nieuwe proces draait?', options: ['<code>run()</code>', '<code>__init__()</code>', '<code>start()</code>', '<code>main()</code>'], answer: 0, explain: 'Je roept <code>start()</code> aan; dat voert in het nieuwe proces <code>run()</code> uit. <code>__init__</code> draait nog in het hoofdproces.' },
      { type: 'mc', prompt: 'Wanneer bepaal je de offset?', options: ['In de kalibratiemodus met een stil hangende slinger', 'Tijdens het meten, bij elke maximale uitwijking', 'Bij het opslaan van de CSV', 'Nooit, de sensor is altijd exact'], answer: 0, explain: 'In rust meet je precies de montagefout (bias).' },
      { type: 'flash', front: 'Wat is een checksum en wat vang je er wel en niet mee?', back: 'Een controlegetal over de inhoud. Het detecteert de meeste enkele transmissiefouten, maar niet alles: bijvoorbeeld twee omgewisselde tekens geven dezelfde XOR.', explain: 'XOR is commutatief, dus de volgorde doet er niet toe.' }
    ]),
    generators: [
      gen('xor', 'Checksum uitrekenen', function (R) {
        var body = shortBody(R);
        var v = xor(body);
        return {
          type: 'text', prompt: '<p>Bereken de XOR-checksum van het bericht ' + c('$' + body + '*..') + ' en geef twee hex-tekens.</p>' + asciiTable(body),
          answer: [hex2(v), '0x' + hex2(v)], explain: 'XOR de tekencodes één voor één:<br>' + xorSteps(body) + '<br>Checksum: ' + c(hex2(v)) + '.',
          py: 'cs = 0\nfor t in "' + body + '":\n    cs ^= ord(t)\nprint(f"{cs:02X}")', pyOut: hex2(v)
        };
      }, 3),
      gen('valid', 'Is dit pakket geldig?', function (R) {
        var body = shortBody(R);
        var v = xor(body), ok = R.bool();
        var given = ok ? v : v ^ R.pick([1, 2, 4, 8, 16, 32]);
        return { type: 'tf', statement: '<p>Het ontvangen pakket ' + c('$' + body + '*' + hex2(given)) + ' is geldig volgens de XOR-checksum.</p>' + asciiTable(body), answer: ok,
          explain: xorSteps(body) + '<br>Berekend ' + c(hex2(v)) + ', ontvangen ' + c(hex2(given)) + ': ' + (ok ? 'gelijk, dus geldig.' : 'verschillend, dus weggooien.') };
      }),
      gen('hexfmt', 'Hexadecimaal opmaken', function (R) {
        var n = R.int(1, 255);
        var back = R.bool();
        var code = back ? 'print(int("' + hex2(n) + '", 16))' : 'print(f"{' + n + ':02X}")';
        var out = back ? String(n) : hex2(n);
        return printQ(code, out, back ? hex2(n) + ' (hex) = ' + Math.floor(n / 16) + '·16 + ' + (n % 16) + ' = ' + n + '.' : '<code>02X</code>: hexadecimaal in hoofdletters, minimaal 2 tekens met voorloopnul. ' + n + ' = ' + c(hex2(n)) + '.');
      }),
      gen('splitpacket', 'Een bericht ontleden', function (R) {
        var t = R.int(1000, 99999), lux = R.int(0, 1023), flag = R.int(0, 1), cs = hex2(R.int(0, 255));
        var body = 'LUX,' + t + ',' + lux + ',' + flag;
        var which = R.int(0, 2);
        var expr = ['velden[2]', 'velden[0]', 'cs'][which];
        var out = [String(lux), 'LUX', cs][which];
        var code = 'regel = "#' + body + '*' + cs + '\\r\\n"\nregel = regel.strip()\nbody, cs = regel[1:].split("*")\nvelden = body.split(",")\nprint(' + expr + ')';
        return printQ(code, out, '<code>strip()</code> verwijdert het regeleinde, <code>[1:]</code> het kopteken, <code>split("*")</code> scheidt inhoud en checksum, <code>split(",")</code> de velden.');
      }),
      gen('angle', 'ADC-waarde naar hoek', function (R) {
        var adc = R.int(200, 3900);
        var v = adc / 4095 * 180 - 90;
        return { type: 'num', unit: '°', tol: { rel: 0.01, abs: 0.15 }, prompt: 'De ADC geeft ' + adc + ' (0…4095 ↔ −90°…+90°, geen offset). Welke hoek is dat?', answer: v,
          explain: adc + '/4095 · 180° − 90° = ' + F.num(v) + '°.' };
      }, 3),
      gen('offset', 'Kalibreren en corrigeren', function (R) {
        var rest = R.int(1750, 2350);
        var samples = [rest - 2, rest + 1, rest - 1, rest + 2];
        var raw = R.int(1500, 2600);
        if (Math.abs(raw - rest) < 60) raw = rest + 150;
        var off = rest / 4095 * 180 - 90;
        var ang = raw / 4095 * 180 - 90;
        return { type: 'steps', intro: '<p>In rust meet je de ADC-waarden ' + samples.join(', ') + '. Schaal: 0…4095 ↔ −90°…+90°.</p>',
          parts: [
            { type: 'num', prompt: 'Welke offset (in graden) volgt uit het gemiddelde?', unit: '°', answer: off, tol: { rel: 0.01, abs: 0.1 }, explain: '' },
            { type: 'num', prompt: 'Later meet je ' + raw + '. Wat is de gecorrigeerde hoek?', unit: '°', answer: ang - off, tol: { rel: 0.01, abs: 0.15 }, explain: '' }
          ],
          explain: 'Gemiddelde = ' + rest + ' → offset = ' + F.num(off) + '°. Ruwe hoek bij ' + raw + ' = ' + F.num(ang) + '°, gecorrigeerd = ' + F.num(ang) + ' − (' + F.num(off) + ') = ' + F.num(ang - off) + '°.' };
      }),
      gen('decay', 'Gedempte trilling controleren', function (R) {
        var th0 = R.int(5, 15), n = R.int(1, 6), bias = R.int(-10, 10);
        var T = 1.42, tau = 3.26, t = n * T;
        var v = bias + th0 * Math.exp(-t / tau);
        return { type: 'num', unit: '°', tol: { rel: 0.02, abs: 0.15 },
          prompt: 'Gebruik $\\theta(t)=\\theta_{bias}+\\theta_0 e^{-t/\\tau}\\cos(2\\pi t/T)$ met θ_bias = ' + F.num(bias) + '°, θ₀ = ' + th0 + '°, τ = 3,26 s en T = 1,42 s. Welke hoek verwacht je na precies ' + n + ' periode' + (n > 1 ? 'n' : '') + '?',
          answer: v, explain: 'Na een heel aantal perioden is de cosinus 1. t = ' + F.num(t) + ' s: ' + F.num(bias) + ' + ' + th0 + '·e^(−' + F.num(t) + '/3,26) = ' + F.num(v) + '°.' };
      }, 1)
    ]
  };

  /* =====================================================================
     l9 Git, GitHub, VS Code, Jupyter
     ===================================================================== */
  var GIT = [
    ['zien welke bestanden gewijzigd zijn', 'git status'],
    ['de nieuwste wijzigingen van GitHub ophalen', 'git pull'],
    ['het bestand main.py klaarzetten voor de volgende commit', 'git add main.py'],
    ['de klaargezette wijzigingen vastleggen met een boodschap', 'git commit -m "Add parser"'],
    ['je commits naar GitHub sturen', 'git push'],
    ['een bestaande repository naar je computer kopiëren', 'git clone <url>'],
    ['je naam instellen die bij commits staat', 'git config --global user.name "Naam"']
  ];
  var BADGES = [
    ['U', 'nieuw bestand dat Git nog niet volgt'],
    ['M', 'gevolgd bestand dat gewijzigd is'],
    ['D', 'verwijderd bestand'],
    ['C', 'merge conflict'],
    ['↑2', 'twee commits wachten om gepusht te worden'],
    ['↓3', 'drie commits wachten om gepulld te worden']
  ];
  var KEYS = [
    ['Ctrl + Shift + P', 'het Command Palette openen'],
    ['Ctrl + `', 'de terminal openen'],
    ['Ctrl + Shift + G', 'Source Control openen'],
    ['Ctrl + Shift + X', 'Extensions openen'],
    ['Shift + Enter', 'een notebookcel uitvoeren en naar de volgende gaan'],
    ['Ctrl + Enter', 'een notebookcel uitvoeren en blijven staan']
  ];
  var l9 = {
    id: 'u16.l9', title: 'Git, GitHub, VS Code en Jupyter', minutes: 12, exam: 0,
    theory: [
      { title: 'Git en GitHub', html:
        '<p><b>Git</b> bewaart momentopnamen (versies) van je code; <b>GitHub</b> is de online plek voor je repository. Eenmalig: Git installeren, naam en e-mail instellen (<code>git config</code>) en in VS Code inloggen.</p><p>Dagelijkse cyclus: <b>pull</b> → bewerken → <b>status</b> → <b>stage</b> (<code>add</code>) → <b>commit</b> → <b>push</b> → op GitHub controleren.</p><p>Commit vaak en klein, met een duidelijke boodschap in de gebiedende of tegenwoordige tijd, bijvoorbeeld <code>Add CSV export</code>.</p>' },
      { title: 'Samenwerken', html:
        '<ul><li><b>branch</b>: eigen zijtak per taak; daarna een <b>pull request</b> om samen te voegen</li><li><b>merge conflict</b>: twee wijzigingen op dezelfde regels. Kies of combineer, verwijder de markeringen <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code>, <code>=======</code>, <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code>, dan stage, commit en push</li><li><code>.gitignore</code>: sluit <code>venv/</code>, wachtwoorden en API-sleutels uit</li><li>opdrachten houd je in een <b>private</b> repository</li></ul>' },
      { title: 'VS Code en Jupyter opzetten', html:
        '<ol><li>Python installeren met <b>Add python.exe to PATH</b> aangevinkt</li><li>VS Code installeren met de extensies Python en Jupyter</li><li><code>pip install numpy scipy matplotlib ipykernel</code></li><li>Command Palette → <i>Create: New Jupyter Notebook</i> → kernel kiezen</li></ol><p>Een notebook bestaat uit code- en markdowncellen. Na het aanpassen van een klasse moet je de definitiecel <b>opnieuw uitvoeren</b>.</p>' },
      { title: 'Inleveren van de dashboardopdracht', html:
        '<p>Je levert de gezipte repository in en nodigt de practicumbegeleider uit op GitHub. Houd de gevraagde mappen, bestandsnamen en klassennamen <b>exact</b> aan, want er wordt automatisch gecontroleerd:</p>' + pre('src/main.py\nsrc/sensor_worker.py\nsrc/processor.py\nsrc/logger.py\nsrc/gui/main_window.py\nsrc/gui/pendulum_view.py\ntests/            (optioneel)\nrequirements.txt\nREADME.md') +
        '<p>Klassen: <code>SensorWorker</code>, <code>PendulumState</code> / <code>DataProcessor</code>, <code>DataLogger</code>, <code>PendulumWidget</code>, <code>MainWindow</code>.</p>' }
    ],
    questions: ids(9, [
      { type: 'order', prompt: 'Zet de dagelijkse Git-cyclus op volgorde.', items: ['Pull: laatste versie ophalen', 'Bestanden bewerken', 'Stage: wijzigingen klaarzetten', 'Commit: vastleggen met boodschap', 'Push: naar GitHub sturen'], explain: 'Eerst bijwerken voorkomt veel conflicten.' },
      { type: 'tf', statement: 'Na een commit staan je wijzigingen automatisch op GitHub.', answer: false, explain: 'Een commit is lokaal; pas na <code>git push</code> staat het online.' },
      { type: 'multi', prompt: 'Wat hoort in <code>.gitignore</code>?', options: ['<code>venv/</code>', '<code>.env</code> met wachtwoorden', 'Gecompileerde cachebestanden', '<code>README.md</code>', '<code>src/main.py</code>'], answer: [0, 1, 2], explain: 'Broncode en documentatie horen er juist wel in.' },
      { type: 'mc', prompt: 'Waar dient <code>requirements.txt</code> voor?', options: ['Vastleggen welke packages het project nodig heeft', 'De opdrachtbeschrijving bewaren', 'Wachtwoorden opslaan', 'Meetdata loggen'], answer: 0, explain: 'Iemand anders kan dan <code>pip install -r requirements.txt</code> draaien.' },
      { type: 'mc', prompt: 'Welk vakje moet je aanvinken bij het installeren van Python op Windows?', options: ['Add python.exe to PATH', 'Install for ARM', 'Disable pip', 'Portable mode'], answer: 0, explain: 'Anders vindt de terminal het commando <code>python</code> niet.' },
      { type: 'order', prompt: 'Een merge conflict oplossen: zet op volgorde.', items: ['Het conflictbestand openen', 'Beide versies bekijken en kiezen of combineren', 'Alle conflictmarkeringen verwijderen en opslaan', 'Het bestand stagen en committen', 'Pushen'], explain: 'Overschrijf nooit blind het werk van een ander.' },
      { type: 'mc', prompt: 'Wat moet de README van je project minstens uitleggen?', options: ['Wat het doet, hoe je het installeert en hoe je het start', 'Alleen je naam', 'De volledige broncode', 'Niets, die is optioneel'], answer: 0, explain: 'Bij de dashboardopdracht ook de opbouw van je architectuur.' }
    ]),
    generators: [
      gen('gitcmd', 'Welk Git-commando?', function (R) {
        var k = R.pick(GIT);
        return mcq(R, 'Je wilt ' + k[0] + '. Welk commando gebruik je?', c(k[1]), R.shuffle(GIT.filter(function (x) { return x !== k; })).map(function (x) { return c(x[1]); }), c(k[1]) + ' is voor ' + k[0] + '.');
      }, 2, 7),
      gen('badge', 'Wat betekent dit teken in VS Code?', function (R) {
        var k = R.pick(BADGES);
        return mcq(R, 'Wat betekent <code>' + k[0] + '</code> in het Source Control-paneel of de statusbalk?', k[1], R.shuffle(BADGES.filter(function (x) { return x !== k; })).map(function (x) { return x[1]; }), '<code>' + k[0] + '</code>: ' + k[1] + '.');
      }, 1, 6),
      gen('keys', 'Sneltoetsen', function (R) {
        var k = R.pick(KEYS);
        return mcq(R, 'Met welke toetsen kun je ' + k[1] + '?', c(k[0]), R.shuffle(KEYS.filter(function (x) { return x !== k; })).map(function (x) { return c(x[0]); }), c(k[0]) + '.');
      }, 1, 6)
    ]
  };

  /* =====================================================================
     l11 Mondelinge toets: code uitleggen en aanpassen
     ===================================================================== */
  var BUGS = [
    ['class Teller:\n    def __init__(self):\n        n = 0\n    def tik(self):\n        self.n += 1', '<code>n</code> is een lokale variabele; het moet <code>self.n = 0</code> zijn'],
    ['def gemiddelde(w):\n    r = sum(w) / len(w)\n\nx = gemiddelde([1, 2]) * 2', 'De functie mist <code>return</code>, dus het resultaat is <code>None</code>'],
    ['self.knop.clicked.connect(self.start_meting())', 'De haakjes roepen de methode meteen aan in plaats van haar te koppelen'],
    ['def ververs(self):\n    waarde = self.queue.get()\n    self.label.setText(str(waarde))', '<code>get()</code> blokkeert de GUI als de queue leeg is'],
    ['def meten(self):\n    while self.actief:\n        self.ververs()\n        time.sleep(0.03)', 'De lus houdt de event loop bezet; gebruik een <code>QTimer</code>'],
    ['def ververs(self):\n    self.plot.clear()\n    self.plot.plot(self.t, self.y)', 'Elke keer een nieuwe curve; maak haar eenmaal en gebruik <code>setData</code>'],
    ['worker = Lezer(q)\nworker.run()', '<code>run()</code> draait in het eigen proces; voor een nieuw proces is <code>start()</code> nodig'],
    ['class Venster(QMainWindow):\n    def __init__(self):\n        self.setWindowTitle("x")', '<code>super().__init__()</code> ontbreekt'],
    ['adc = regel.split(",")[2]\nhoek = adc / 4095 * 180 - 90', '<code>adc</code> is nog een string; eerst <code>int()</code>'],
    ['b = []\ndef ontvang(v):\n    b.append(v)   # 100 keer per seconde', 'De lijst groeit onbeperkt; gebruik een begrensde (ring)buffer'],
    ['if self.modus == "meten":\n    self.log_knop.setEnabled(True)\n# nergens een andere tak', 'Buiten de meetmodus wordt de knop niet weer vergrendeld'],
    ['f = open("data.csv", "w")\nfor rij in metingen:\n    f = open("data.csv", "w")\n    f.write(rij)', 'Steeds openen met <code>"w"</code> wist de vorige regels']
  ];
  var l11 = {
    id: 'u16.l11', title: 'Mondelinge toets: uitleggen en aanpassen', minutes: 20, exam: 0, size: 12,
    theory: [
      { title: 'Zo wordt je beoordeeld', html:
        '<p>Je werk wordt individueel mondeling beoordeeld: je moet je eigen code kunnen <b>uitleggen, aanpassen en uitbreiden</b> terwijl iemand meekijkt. Alleen werkende code is dus niet genoeg.</p><ul><li>Weet per klasse in één zin wat de verantwoordelijkheid is</li><li>Kun je de weg van één meting vertellen: poort → worker → queue → verwerking → plot, widget en logbestand</li><li>Oefen kleine aanpassingen: ander aantal bins, extra statistiek, andere verversingstijd, extra knop</li></ul>' },
      { title: 'Eisen om te kennen', html:
        '<ul><li>Modi IDLE, CALIBRATING en MEASURING; tijdens kalibreren zijn meten en loggen vergrendeld, tijdens meten de kalibratieknoppen</li><li>Onderdelen: bewegende slinger, hoek-tijdgrafiek, histogram met huidige, maximale, minimale en RMS-waarde, kalibratiebediening met statusmelding, loggen naar <code>.csv</code> of <code>.npz</code> (tijd, ruwe waarde, hoek, status)</li><li>100 Hz uitlezen in een apart proces, communicatie via een queue</li></ul>' },
      { title: 'Aanpak bij een aanpassing', html:
        '<ol><li>Herhaal de vraag in eigen woorden</li><li>Zeg in welke klasse de wijziging hoort en waarom</li><li>Maak de kleinste wijziging die werkt</li><li>Test en vertel wat je verwacht te zien</li></ol>' }
    ],
    questions: ids(11, [
      { type: 'flash', front: 'Vertel de weg van één meting van de microcontroller tot op het scherm.', back: 'Seriële poort → werkproces leest en controleert de regel → datapunt in de queue → GUI-timer haalt alles op → verwerking vult buffers en statistiek → plot, histogram en slinger bijwerken (en eventueel loggen).', explain: 'Als je dit vlot kunt vertellen, heb je de architectuur in je hoofd.' },
      { type: 'flash', front: 'Waarom multiprocessing, en waarom een queue?', back: 'Het wachten op de poort mag de GUI niet ophouden. Processen delen geen gewone variabelen; een queue geeft data veilig en in volgorde door.', explain: 'Noem ook: alleen het hoofdproces mag widgets aanraken.' },
      { type: 'flash', front: 'Wat gebeurt er als je de queue niet leegt terwijl je niet meet?', back: 'Hij loopt vol (of blijft groeien) en bij de start van een meting zie je eerst verouderde data.', explain: 'Daarom altijd leegmaken, alleen niet altijd bewaren.' },
      { type: 'flash', front: 'Hoe zorg je dat kalibreren en meten nooit tegelijk kunnen?', back: 'Eén modusvariabele (Enum) en één methode die bij elke wissel alle knoppen aan- of uitzet; de verwerking kijkt naar de modus, niet naar de knoppen.', explain: 'Dit is een toestandsmachine met elkaar uitsluitende toestanden.' },
      { type: 'flash', front: 'Waarom staat de opstartcode achter <code>if __name__ == "__main__":</code>?', back: 'Bij spawn importeert het kindproces het hoofdbestand. Zonder de controle zou het opnieuw processen en vensters starten.', explain: 'Op Windows is spawn de standaard.' },
      { type: 'flash', front: 'Hoe test je je parser zonder hardware?', back: 'Geef de parsefunctie zelfgemaakte regels: een goede, een met foute checksum, een halve regel en tekst met verkeerde kop. Controleer dat alleen de goede data oplevert en niets crasht.', explain: 'Houd het ontleden los van de seriële poort, dan kun je het testen.' },
      { type: 'flash', front: 'Waarom een ringbuffer en een vaste y-schaal in de live plot?', back: 'De buffer houdt geheugen en rekentijd begrensd; een vaste schaal geeft een rustig beeld en kost minder CPU dan automatisch schalen.', explain: 'Beide zijn prestatiemaatregelen bij 100 Hz.' },
      { type: 'mc', prompt: 'Je krijgt de vraag: "Voeg de gemiddelde hoek toe aan het statistiekpaneel." Waar hoort de <b>berekening</b>?', options: ['Bij de dataverwerking; het venster toont alleen het resultaat', 'In de tekenfunctie van de slinger', 'In het seriële werkproces', 'In de logger'], answer: 0, explain: 'Rekenen en tonen houd je gescheiden.' }
    ]),
    generators: [
      gen('bug', 'Zoek de fout', function (R) {
        var k = R.pick(BUGS);
        var others = R.shuffle(BUGS.filter(function (x) { return x !== k; })).map(function (x) { return x[1]; });
        return mcq(R, 'Wat is er mis met deze code?' + pre(k[0]), k[1], others, k[1] + '.');
      }, 3, 12),
      gen('mod_timer', 'Aanpassen: verversingssnelheid', function (R) {
        var hz = R.pick([2, 4, 5, 10, 20, 25, 40, 50]);
        var ms = 1000 / hz;
        return mcq(R, 'Aanpassing: "Ververs het scherm ' + hz + ' keer per seconde." Welke regel is juist?', c('self.timer.start(' + ms + ')'), [c('self.timer.start(' + hz + ')'), c('self.timer.start(' + (ms * 10) + ')'), c('time.sleep(' + (1 / hz) + ')')], '<code>start</code> wil de periode in ms: 1000 / ' + hz + ' = ' + ms + '.');
      }, 2),
      gen('mod_buffer', 'Aanpassen: tijdvenster van de plot', function (R) {
        var s = R.pick([2, 5, 8, 15, 20, 30, 60]);
        var n = s * 100;
        return mcq(R, 'De data komt op 100 Hz binnen. Aanpassing: "Toon de laatste ' + s + ' seconden." Welke buffer past?', c('deque(maxlen=' + n + ')'), [c('deque(maxlen=' + s + ')'), c('deque(maxlen=' + (n / 10) + ')'), c('deque(maxlen=' + (n * 10) + ')')], s + ' s · 100 Hz = ' + n + ' samples.');
      }, 1),
      gen('mod_filter', 'Aanpassen: voorspel de nieuwe uitvoer', function (R) {
        var a = distinct(R, 4, -30, 30);
        var abs = R.bool();
        var v = abs ? Math.max.apply(null, a.map(Math.abs)) : Math.max.apply(null, a) - Math.min.apply(null, a);
        var code = 'import numpy as np\ny = np.array(' + pyList(a) + ')\nprint(' + (abs ? 'np.max(np.abs(y))' : 'np.max(y) - np.min(y)') + ')';
        return printQ(code, String(v), abs ? 'Eerst de absolute waarden, dan het maximum: de grootste uitwijking naar beide kanten.' : 'Dit is de piek-piekwaarde: maximum min minimum.');
      }, 2),
      gen('mod_ma', 'Aanpassen: voortschrijdend gemiddelde', function (R) {
        var base = R.int(2, 20);
        var a = [base, base + 3, base + 6, base + 3 * R.int(3, 6), base + 3 * R.int(0, 2)];
        var n = 3;
        var out = Math.round(sum(a.slice(-n)) / n);
        if (sum(a.slice(-n)) % n !== 0) { a[4] += 3 - (sum(a.slice(-n)) % n); out = sum(a.slice(-n)) / n; }
        var code = 'from collections import deque\nb = deque(maxlen=' + n + ')\nfor v in ' + pyList(a) + ':\n    b.append(v)\nprint(sum(b) // len(b))';
        return printQ(code, String(out), 'De buffer bevat alleen de laatste ' + n + ' waarden (' + a.slice(-n).join(', ') + '); hun gemiddelde is ' + out + '. Zo filter je ruis.');
      }, 2)
    ]
  };

  DS.registerUnit({
    id: 'u16', order: 16, title: 'Python voor regeltechniek', subtitle: 'Van basis tot live dashboard',
    color: '#3776AB', icon: 'Py', track: 'python', examWeight: 0, independent: true,
    lessons: [l1, l2, l3, l4, l5, l6, l7, l10, l8, l9, l11]
  });
})();
