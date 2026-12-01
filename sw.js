const VERSION = '21';
const CACHE = `baby-vaccine-v${VERSION}`;
const ASSETS = [`./?v=${VERSION}`, `./index.html?v=${VERSION}`, `./styles.css?v=${VERSION}`, `./cloud.css?v=${VERSION}`, `./app.js?v=${VERSION}`, `./manifest.webmanifest?v=${VERSION}`, './icon.svg', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(names => Promise.all(names.filter(name => name.startsWith('baby-vaccine-') && name !== CACHE).map(name => caches.delete(name)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(fetch(event.request).then(response => {
    if (response.ok) {
      const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(event.request, copy));
      if (event.request.mode === 'navigate') caches.open(CACHE).then(cache => cache.put(`./index.html?v=${VERSION}`, response.clone()));
    }
    return response;
  }).catch(() => event.request.mode === 'navigate' ? caches.match(`./index.html?v=${VERSION}`) : caches.match(event.request)));
});
