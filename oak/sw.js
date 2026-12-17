
const CACHE = 'dub-barbershop-v1';
const ASSETS = [
  './', './index.html', './catalog.html', './service.html', './cart.html',
  './checkout.html', './soon.html', './contacts.html', './team.html',
  './manifest.webmanifest', './assets/css/style.css', './assets/css/oak.css',
  './assets/css/inc/bootstrap/bootstrap.min.css', './assets/css/inc/splide/splide.min.css',
  './assets/js/bootstrap.min.js', './assets/js/splide.min.js', './assets/js/oak.js',
  './assets/img/cut.png', './assets/img/shop.png', './assets/img/icon-192.png', './assets/img/icon-512.png'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('dub-barbershop-') && name !== CACHE).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const known = ASSETS.some(path => new URL(path, self.registration.scope).pathname === new URL(request.url).pathname);
    if (known) {
      const cached = await cache.match(request, { ignoreSearch: true });
      if (cached) return cached;
    }
    return fetch(request);
  })());
});

