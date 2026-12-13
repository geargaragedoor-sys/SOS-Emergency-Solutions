const CACHE = "sos-content-v2";
const FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon.svg",
  "./css/site.css",
  "./assets/logo.svg",
  "./assets/mark.svg",
  "./assets/hero.svg",
  "./assets/card-checklists.svg",
  "./assets/card-apartments.svg",
  "./assets/card-dorm.svg",
  "./assets/card-seniors.svg",
  "./assets/card-budget.svg",
  "./assets/card-guides.svg",
  "./js/products.js",
  "./js/sections.js",
  "./js/app.js",
  "./sw.js"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      // Fetch fresh copies so a browser's stored copy of the previous version is never cached as the new one.
      return cache.addAll(FILES.map(function (url) { return new Request(url, { cache: "reload" }); }));
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (key) { return key !== CACHE; }).map(function (key) {
        return caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  const request = event.request;
  if (request.method !== "GET") return;
  event.respondWith(
    caches.match(request).then(function (cached) {
      const fetched = fetch(request).then(function (response) {
        if (response && response.ok && new URL(request.url).origin === self.location.origin) {
          const copy = response.clone();
          caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
        }
        return response;
      }).catch(function () { return cached; });
      return cached || fetched;
    })
  );
});
