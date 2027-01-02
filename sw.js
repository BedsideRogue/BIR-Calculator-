// Smart Service Worker for Best Buy BIR Calculator + Services Calc
// - Network-first (with cache fallback) for HTML, styles.css, promos-data.js, services-data.js & lazy sow-details.js so promo/SOW updates appear immediately
// - Cache-first for immutable versioned CDN assets (JsBarcode) & PWA icons for instant repeat loads

const STATIC_CACHE = 'bir-static-v3';
const RUNTIME_CACHE = 'bir-runtime-v4';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== STATIC_CACHE && k !== RUNTIME_CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Cache-first for versioned JsBarcode CDN & local PWA icons/manifest
  const isImmutableCdn = url.hostname === 'cdn.jsdelivr.net';
  const isLocalStatic =
    url.origin === self.location.origin &&
    /\.(png|jpg|jpeg|svg|ico|webp|json)$/i.test(url.pathname);

  if (isImmutableCdn || isLocalStatic) {
    event.respondWith(
      caches.open(STATIC_CACHE).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached && !(req.mode === 'cors' && cached.type === 'opaque')) return cached;
          return fetch(req).then((res) => {
            if (res && (res.ok || (res.type === 'opaque' && req.mode !== 'cors'))) {
              cache.put(req, res.clone());
            }
            return res;
          });
        })
      )
    );
    return;
  }

  // Network-first with HTTP cache revalidation & offline cache fallback for same-origin app shell (index.html, styles.css, promos-data.js, services-data.js, sow-details.js)
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(RUNTIME_CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Let other external origins (e.g. lazy QR API) go straight to browser network with zero SW overhead
});
