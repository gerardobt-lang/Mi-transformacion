const CACHE = "disciplina-total-v31";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg"];
self.addEventListener("install", event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", event => event.waitUntil((async () => {
 const keys = await caches.keys();
 await Promise.all(keys.filter(key => (key.startsWith("mi-transformacion-") || key.startsWith("disciplina-total-")) && key !== CACHE).map(key => caches.delete(key)));
 await self.clients.claim();
})()));
self.addEventListener("fetch", event => {
 if (event.request.method !== "GET") return;
 event.respondWith((async () => {
  const cached = await caches.match(event.request);
  if (cached) return cached;
  try {
   const response = await fetch(event.request);
   if (response && response.ok && new URL(event.request.url).origin === self.location.origin) {
    const cache = await caches.open(CACHE); cache.put(event.request, response.clone());
   }
   return response;
  } catch { return caches.match("./index.html"); }
 })());
});
