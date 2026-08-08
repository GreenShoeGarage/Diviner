/* DIVINER :: sw.js :: offline service worker for hosted deploys (GPL-3.0)
 * DIVINER is a single self-contained HTML file, so "offline" is mostly free.
 * This worker precaches the app shell and serves it cache-first so the
 * installed PWA opens with no network. From file:// this worker never runs.
 */
const CACHE = "diviner-v1.6.0";
const SHELL = [ "./", "./index.html", "./manifest.json", "./icon.svg" ];

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // add what exists; ignore any that 404 on a given deploy layout
    await Promise.all(SHELL.map((u) => c.add(u).catch(() => {})));
    self.skipWaiting();
  })());
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    self.clients.claim();
  })());
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  // Navigations: serve the cached shell first, fall back to network then cache.
  if (req.mode === "navigate") {
    e.respondWith((async () => {
      const cached = await caches.match("./index.html") || await caches.match("./diviner.html") || await caches.match("./");
      if (cached) return cached;
      try { return await fetch(req); } catch { return caches.match("./"); }
    })());
    return;
  }
  // Same-origin assets: cache-first, then populate the cache.
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    e.respondWith((async () => {
      const hit = await caches.match(req);
      if (hit) return hit;
      try {
        const res = await fetch(req);
        const c = await caches.open(CACHE);
        c.put(req, res.clone());
        return res;
      } catch {
        return hit || Response.error();
      }
    })());
  }
});
