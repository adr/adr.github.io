// The former Jekyll Chirpy homepage installed a service worker at /sw.js that served pages from its offline cache.
// Browsers check /sw.js for updates; this version replaces the old one, deletes its caches, unregisters itself,
// and reloads the open pages, so they come from the server again.
self.addEventListener("install", function () {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    (async function () {
      const keys = await caches.keys();
      await Promise.all(keys.map(function (key) { return caches.delete(key); }));
      await self.registration.unregister();
      const windows = await self.clients.matchAll({ type: "window" });
      windows.forEach(function (client) { client.navigate(client.url); });
    })()
  );
});
