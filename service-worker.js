const cacheName = "canto-offline-v1";
const assets = ["/", "/app.js", "/repertorio.js", "/style.css"];
const assetPaths = new Set([...assets, "/index.html"]);

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(assets)));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((key) => key.startsWith("canto-offline-") && key !== cacheName)
      .map((key) => caches.delete(key))
  )));
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin || event.request.method !== "GET" || !assetPaths.has(url.pathname)) return;

  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const key = url.pathname === "/index.html" ? "/" : url.pathname;
    try {
      const response = await fetch(event.request);
      if (response.ok) {
        await cache.put(key, response.clone()).catch(() => {});
        return response;
      }
    } catch {
      // The cached shell can still operate with the last catalog in IndexedDB.
    }
    return await cache.match(key) || Response.error();
  })());
});
