/* Service Worker · Global Transport Manager (Hybrid Edition)
   Strategie:
   · App-Shell (index.html, Manifest, Icons): beim Installieren vorab gecacht, Navigation = Netz zuerst, Cache als Offline-Fallback
   · Leaflet (cdnjs): stale-while-revalidate im Laufzeit-Cache → ab dem 2. Start auch offline verfügbar
   · Kartenkacheln & Routing-Server: werden bewusst NICHT hier gecacht – das übernimmt die App in IndexedDB
     (mit Zoom-/Mengenlimit, Drosselung und Löschfunktion = Fair-Use gegenüber den Kachel-Servern)
   Bei Änderungen an index.html die Version erhöhen, damit alte Caches verworfen werden. */
const VERSION = 'gtm-shell-v1.0.3';
const RUNTIME = 'gtm-runtime-v1';
const CORE = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== RUNTIME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (/(^|\.)tile\.openstreetmap\.org$|router\.project-osrm\.org$/.test(url.host)) return;      // → IndexedDB der App
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { const cp = r.clone(); caches.open(VERSION).then(c => c.put('./index.html', cp)); return r; })
      .catch(() => caches.match('./index.html').then(r => r || caches.match('./'))));
    return;
  }
  if (url.host === 'cdnjs.cloudflare.com') {
    e.respondWith(caches.open(RUNTIME).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (url.origin === location.origin) {
    e.respondWith(caches.match(req).then(h => h || fetch(req).then(r => { if (r.ok) { const cp = r.clone(); caches.open(VERSION).then(c => c.put(req, cp)); } return r; })));
  }
});
