// Keeps the inventory app's own files on the device so it opens without signal.
// The last inventory figures are kept by index.html; saving a harvest or count still needs signal.
var CACHE = 'inv-v2';
var FILES = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/favicon-48.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }));
  self.skipWaiting();
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return /^inv-/.test(k) && k !== CACHE; }).map(function (k) { return caches.delete(k); })); })
    .then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // Network first so updates arrive; the cached copy when there's no signal.
  // no-cache: always ask GitHub whether the file changed, so a new version shows on the next open (not 10 minutes later).
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then(function (r) {
    var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});
