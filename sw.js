/* Offline: eerst uit de cache, op de achtergrond bijwerken. Verhoog CACHE bij een grote update. */
'use strict';
var CACHE = 'regelroute-v14';
var CONTENT = ['u01-intro', 'u02-modelleren', 'u03-eerste-orde', 'u04-tweede-orde', 'u05-laplace', 'u06-systeemrespons',
  'u07-fysische-systemen', 'u08-dc-motor', 'u09-blokschemas', 'u10-regelaars', 'u11-stabiliteit-fouten', 'u12-bode',
  'u13-marges-tuning', 'u14-linearisatie', 'u15-simulatie', 'u16-python', 'u17-practica', 'u18-examen', 'les-u01', 'les-u02', 'les-u03', 'les-u04', 'les-u05', 'les-u06', 'les-u07', 'les-u08', 'les-u09', 'les-u10', 'les-u11', 'les-u12', 'les-u13', 'les-u14', 'les-u15', 'les-u16', 'les-u17', 'les-u18', 'uitleg-1'];
var FILES = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css', 'css/math.css', 'css/fx.css',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'js/lib/rng.js', 'js/lib/format.js', 'js/lib/math.js', 'js/lib/control.js', 'js/lib/plot.js', 'js/lib/qhelpers.js',
  'js/core/registry.js', 'js/core/check.js', 'js/core/store.js', 'js/data/cloud.js', 'js/core/sync.js', 'js/core/engine.js', 'js/core/planner.js',
  'js/data/deadlines.js', 'js/core/personal.js',
  'js/ui/mascot.js', 'js/ui/fx.js', 'js/ui/lightning.js', 'js/ui/questions.js', 'js/ui/lesson.js', 'js/ui/path.js', 'js/ui/review.js', 'js/ui/sheets.js',
  'js/ui/planning.js', 'js/ui/onboarding.js', 'js/ui/profile.js', 'js/app.js'
].concat(CONTENT.map(function (n) { return 'content/' + n + '.js'; }));

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) {
    /* per bestand, zodat één ontbrekend bestand de installatie niet breekt */
    return Promise.all(FILES.map(function (f) {
      return cache.add(new Request(f, { cache: 'reload' })).catch(function () { });
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('regelroute-') === 0 && k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  var url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || url.pathname.indexOf('/tests/') >= 0) return;
  event.respondWith(caches.open(CACHE).then(function (cache) {
    return cache.match(req, { ignoreSearch: true }).then(function (hit) {
      var fresh = fetch(req).then(function (res) {
        if (res && res.ok) cache.put(url.origin + url.pathname, res.clone());
        return res;
      });
      if (hit) {
        event.waitUntil(fresh.catch(function () { }));
        return hit;
      }
      return fresh;
    });
  }));
});
