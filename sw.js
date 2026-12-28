const CACHE_NAME = "motocom-v9-clean-battery";
const ASSETS = [
  "/motocom-intercom-pwa/",
  "/motocom-intercom-pwa/index.html",
  "/motocom-intercom-pwa/manifest.webmanifest",
  "/motocom-intercom-pwa/icon-192.png",
  "/motocom-intercom-pwa/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
