const CACHE_NAME = 'magic-colouring-v3';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  // For page navigations: try network with a short timeout so updates arrive right away
  // when on Wi-Fi, while falling back immediately to cache when offline / in Airplane Mode!
  if (event.request.mode === 'navigate') {
    event.respondWith(
      new Promise((resolve) => {
        let settled = false;
        const done = (res) => {
          if (settled) return;
          settled = true;
          resolve(res);
        };

        const timer = setTimeout(() => {
          caches.match('./index.html', { ignoreSearch: true }).then((cached) => {
            if (cached) done(cached);
          });
        }, 1800);

        fetch(event.request)
          .then((res) => {
            clearTimeout(timer);
            if (res && res.ok) {
              caches.open(CACHE_NAME).then((c) => c.put('./index.html', res.clone()));
            }
            done(res);
          })
          .catch(() => {
            clearTimeout(timer);
            caches.match('./index.html', { ignoreSearch: true }).then((cached) => {
              done(cached || new Response('Offline', { status: 503 }));
            });
          });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      return cached || fetch(event.request).catch(() => caches.match('./index.html'));
    })
  );
});
