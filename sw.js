// Opens BabyLog at once from this phone, also with no signal, and fetches the newest page for the next time
const NAME = "babylog-1";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(NAME).then(c => c.addAll(["./", "icon.png"]))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const at = e.request.mode === "navigate" ? "./" : e.request;
  e.respondWith(caches.open(NAME).then(async c => {
    const old = await c.match(at), fresh = fetch(e.request, { cache: "no-cache" }).then(r => { if (r.ok) c.put(at, r.clone()); return r; });
    if (!old) return fresh; e.waitUntil(fresh.catch(() => {})); return old;
  }));
});
