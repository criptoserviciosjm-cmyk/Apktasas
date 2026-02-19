
const CACHE_NAME = "remesas-tasas-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.webmanifest",
  "./rates.json",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/flag-ve.png",
  "./assets/flag-br.png",
  "./assets/usd.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);
    self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => (k !== CACHE_NAME) ? caches.delete(k) : null));
    self.clients.claim();
  })());
});

// Network-first for rates.json to always get newest after you redeploy.
// Cache-first for everything else (fast).
self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);

  if (url.pathname.endsWith("/rates.json") || url.pathname.endsWith("rates.json")) {
    event.respondWith((async () => {
      try{
        const fresh = await fetch(req, { cache: "no-store" });
        const cache = await caches.open(CACHE_NAME);
        cache.put(req, fresh.clone());
        return fresh;
      }catch(e){
        const cached = await caches.match(req);
        return cached || new Response("{}", { headers: { "Content-Type": "application/json" }});
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(req, { ignoreSearch: true });
    if (cached) return cached;
    try{
      const res = await fetch(req);
      const cache = await caches.open(CACHE_NAME);
      cache.put(req, res.clone());
      return res;
    }catch(e){
      // offline fallback to cached index
      const fallback = await caches.match("./index.html");
      return fallback || new Response("Offline");
    }
  })());
});
