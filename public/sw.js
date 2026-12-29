// Service Worker: bypasses GitHub Pages' 10-minute Cache-Control limit.
// - Static assets (/fonts/, /engravings/, /favicon.svg): Cache-First
// - Same-origin HTML navigations: Stale-While-Revalidate (instant paint + background refresh)
// - Idle precache message from the page warms sibling HTML routes for 0ms navigations
const CACHE = 'houwens-v4';
const IMMUTABLE_RE = /\/(?:fonts|engravings)\/|\/favicon\.svg$/;

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || data.type !== 'precache' || !Array.isArray(data.urls)) return;

  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      Promise.all(
        data.urls.map(async (rawUrl) => {
          try {
            const url = new URL(rawUrl, self.location.origin);
            if (url.origin !== self.location.origin) return;
            const req = new Request(url.href, { credentials: 'same-origin' });
            if (await cache.match(req)) return;
            const res = await fetch(req);
            if (res.ok) await cache.put(req, res.clone());
          } catch {}
        })
      )
    )
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Cache-First for fonts and woodcuts
  if (IMMUTABLE_RE.test(url.pathname)) {
    event.respondWith(
      caches.open(CACHE).then((cache) =>
        cache.match(request).then(
          (hit) =>
            hit ||
            fetch(request).then((res) => {
              if (res.ok) cache.put(request, res.clone());
              return res;
            })
        )
      )
    );
    return;
  }

  // Stale-While-Revalidate for HTML navigations
  if (request.mode === 'navigate' || (request.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      caches.open(CACHE).then((cache) =>
        cache.match(request).then((hit) => {
          const network = fetch(request)
            .then((res) => {
              if (res.ok) cache.put(request, res.clone());
              return res;
            })
            .catch(() => hit);
          return hit || network;
        })
      )
    );
  }
});
