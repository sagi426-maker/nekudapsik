// Opens offline. Network first (updates land right away), cache as fallback.
const CACHE = 'halav-v2';
const SHELL = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "icons/favicon.ico",
  "icons/favicon-32.png",
  "icons/apple-touch-icon-180.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-192.png",
  "icons/icon-maskable-512.png",
  "img/attachment.jpg",
  "img/fill.jpg",
  "img/hero.jpg",
  "img/p2-fix.jpg",
  "img/p2-grip.jpg",
  "img/p2-lower.jpg",
  "img/p2-nozzle.jpg",
  "img/p2-pitcher.jpg",
  "img/p2-pour-space.jpg",
  "img/p2-prime-compare.jpg",
  "img/p2-prime-pitcher.jpg",
  "img/p2-right.jpg",
  "img/p2-shot35.jpg",
  "img/p2-start-deep.jpg",
  "img/p2-tap.jpg",
  "img/p2-tilt-angle.jpg",
  "img/p2-tilt-prop.jpg",
  "img/p2-vortex.jpg",
  "img/p2-wrong.jpg",
  "img/phase1-drawing.jpg",
  "img/phase1-real.jpg",
  "img/phase2-drawing.jpg",
  "img/phase2-real.jpg",
  "img/placement-drawing.jpg",
  "img/placement-real.jpg",
  "img/polish-shot.jpg",
  "img/polish.jpg",
  "img/pour.jpg",
  "img/purge.jpg",
  "img/shot.jpg",
  "img/steam-off.jpg",
  "img/steam-on.jpg",
  "img/touch.jpg",
  "img/wet-paint.jpg"
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok && new URL(req.url).origin === location.origin) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req).then((r) => r || caches.match('index.html')))
  );
});
