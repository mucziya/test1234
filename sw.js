const CACHE_NAME = 'zimmettakip-v2';
const OLD_CACHE_NAMES = ['zimmettakip-v1'];
const LOCAL_URLS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.svg',
  './icon-512.svg'
];
const CDN_URLS = [
  'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js',
  'https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(LOCAL_URLS)
          .then(() => {
            const cdnPromises = CDN_URLS.map(url => {
              return fetch(url)
                .then(response => {
                  if (response.ok) {
                    return cache.put(url, response);
                  }
                  return Promise.resolve();
                })
                .catch(() => Promise.resolve());
            });
            return Promise.all(cdnPromises);
          });
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames.filter(cacheName => {
            return cacheName.startsWith('zimmettakip-') &&
              !OLD_CACHE_NAMES.includes(cacheName) &&
              cacheName !== CACHE_NAME;
          }).map(cacheName => caches.delete(cacheName))
        );
      })
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const url = event.request.url;
  const isCDN = CDN_URLS.some(cdn => url.includes(cdn));

  event.respondWith(
    caches.match(event.request)
      .then(cached => {
        if (cached) return cached;
        return fetch(event.request)
          .then(response => {
            if (!response.ok || response.type === 'opaque') return response;
            return caches.open(CACHE_NAME)
              .then(cache => {
                cache.put(event.request, response.clone());
                return response;
              });
          });
      })
      .catch(() => {
        if (isCDN) {
          return new Response('CDN kaynagi erisilemez durumda.', { status: 503, statusText: 'Offline' });
        }
        return caches.match('./index.html');
      })
  );
});
