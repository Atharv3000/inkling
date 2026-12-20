/* Inkling offline support.
   Pages, scripts and styles: network first, so updates show up straight away; the cached copy is used offline.
   Fonts, data, maps, icons and libraries: cache first, since they rarely change (bump VERSION when they do). */
const VERSION = "inkling-v1";
const SLOW = /\/assets\/(fonts|data|vendor|brand)\/|\/games\/[^/]+\/[^/]+\.json$/;

self.addEventListener("install", e => { self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return; // accounts and anything off-site go straight to the network
  if (SLOW.test(url.pathname)) {
    e.respondWith(caches.open(VERSION).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) c.put(req, res.clone());
      return res;
    }));
    return;
  }
  e.respondWith(fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, {ignoreSearch: true}).then(hit => hit || caches.match(new URL("index.html", self.registration.scope).href))));
});
