// Speichert die ganze App im Gerät, damit sie ohne Internet läuft. (automatisch erzeugt von build-web.sh)
const CACHE = 'woerterbuch-e27ec4cfbc';
const FILES = [
    './',
    './apple-touch-icon.png',
    './icon-192.png',
    './icon-512.png',
    './index.html',
    './manifest.webmanifest',
    './pkg/snippets/woerterbuch-cc616ae3868c7f88/inline0.js',
    './pkg/woerterbuch.js',
    './pkg/woerterbuch_bg.wasm',
];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Zuerst aus dem Gerät laden, nur wenn etwas fehlt aus dem Netz.
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(event.request).then((resp) => {
        if (resp && resp.ok && new URL(event.request.url).origin === self.location.origin) {
          const copy = resp.clone();
          caches.open(CACHE).then((c) => c.put(event.request, copy));
        }
        return resp;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
