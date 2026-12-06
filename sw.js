// Minimal, strictly network-first Service Worker for Best Buy BIR Calculator
// Satisfies Chromium PWA installability without caching stale versions of index.html

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Always revalidate navigation requests (index.html) from the network so promo updates appear immediately
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request, { cache: 'no-cache' }));
    return;
  }

  // Pass all other requests straight through to the network without caching
  event.respondWith(fetch(event.request));
});