const VERSION = '19';
const CACHE = `baby-vaccine-v${VERSION}`;
const ASSETS = [`./?v=${VERSION}`, `./index.html?v=${VERSION}`, `./styles.css?v=${VERSION}`, `./cloud.css?v=${VERSION}`, `./app.js?v=${VERSION}`, `./manifest.webmanifest?v=${VERSION}`, './icon.svg', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).then(response => {
      const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(`./index.html?v=${VERSION}`, copy));
      return response;
    }).catch(() => caches.match(`./index.html?v=${VERSION}`)));
    return;
  }
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(event.request, copy));
    return response;
  }).catch(() => caches.match(`./index.html?v=${VERSION}`))));
});
