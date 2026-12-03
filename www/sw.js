// 浮图相机 service worker
// 1. Keeps the app and its AI models available offline (models are cached after the first download).
// 2. Adds cross-origin isolation headers so the AI can use several CPU cores.
const CACHE = 'futu-v2';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const heavy = /\/(models|ort)\//.test(url.pathname);
    let res;
    if (heavy) {
      // Large AI files never change for a given cache version: cache first.
      res = await cache.match(req);
      if (!res) {
        res = await fetch(req);
        if (res.ok) cache.put(req, res.clone());
      }
    } else {
      // App shell: network first so updates arrive, cache when offline.
      try {
        res = await fetch(req);
        if (res.ok) cache.put(req, res.clone());
      } catch (err) {
        res = await cache.match(req);
        if (!res) throw err;
      }
    }
    if (res.status === 0) return res;
    const h = new Headers(res.headers);
    h.set('Cross-Origin-Embedder-Policy', 'require-corp');
    h.set('Cross-Origin-Opener-Policy', 'same-origin');
    h.set('Cross-Origin-Resource-Policy', 'same-origin');
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
  })());
});
