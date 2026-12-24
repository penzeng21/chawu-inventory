// ChaWu Inventory PWA Service Worker (network-only for API & business data)
self.addEventListener('install', event => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  // Always pass through to network; never cache API calls, tokens, or live inventory data.
  event.respondWith(fetch(event.request));
});
