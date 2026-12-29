const CACHE = "sos-content-v27";
// Only this site's own caches are ever removed. Other apps on the same github.io origin keep theirs.
const OWN = /^sos-content-v\d+$/;
const FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon.svg",
  "./css/site.css",
  "./assets/logo.svg",
  "./assets/pat-home.webp",
  "./assets/mark.svg",
  "./assets/icons/icon-192.png",
  "./assets/icons/apple-touch-icon.png",
  "./assets/photos/hero.webp",
  "./assets/photos/hero-960.webp",
  "./assets/photos/checklists.webp",
  "./assets/photos/apartments.webp",
  "./assets/photos/dorm.webp",
  "./assets/photos/seniors.webp",
  "./assets/photos/budget.webp",
  "./assets/photos/storms.webp",
  "./assets/photos/cat-apartments-480.webp",
  "./assets/photos/cat-dorms-480.webp",
  "./assets/photos/cat-55plus-480.webp",
  "./assets/photos/cat-athome-480.webp",
  "./assets/photos/cat-apartments-960.webp",
  "./assets/photos/cat-dorms-960.webp",
  "./assets/photos/cat-55plus-960.webp",
  "./assets/photos/cat-athome-960.webp",
  "./assets/photos/cat-babies-480.webp",
  "./assets/photos/cat-babies-960.webp",
  "./assets/photos/cat-homeowners-480.webp",
  "./assets/photos/cat-homeowners-960.webp",
  "./assets/products/aa-batteries.webp",
  "./assets/products/blankets.webp",
  "./assets/products/bottled-water.webp",
  "./assets/products/canned-food.webp",
  "./assets/products/emergency-blanket.webp",
  "./assets/products/first-aid-kit.webp",
  "./assets/products/flashlight.webp",
  "./assets/products/lantern.webp",
  "./assets/products/multi-tool.webp",
  "./assets/products/radio.webp",
  "./assets/products/pilot/flashlight.webp",
  "./assets/products/pilot/headlamp.webp",
  "./assets/products/pilot/lantern.webp",
  "./assets/products/pilot/power-bank.webp",
  "./assets/fonts/fira-sans-latin-400-normal.woff2",
  "./assets/fonts/fira-sans-latin-500-normal.woff2",
  "./assets/fonts/fira-sans-latin-600-normal.woff2",
  "./assets/fonts/fira-sans-latin-700-normal.woff2",
  "./assets/fonts/fira-sans-latin-800-normal.woff2",
  "./assets/fonts/fira-sans-latin-800-italic.woff2",
  "./js/config.js",
  "./js/products.js",
  "./js/sections.js",
  "./js/master-checklist.js",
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
      return Promise.all(keys.filter(function (key) { return key !== CACHE && OWN.test(key); }).map(function (key) {
        return caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

// A page still controlled by the previous worker can re-create its cache during an update.
// Look up files only in this version's cache, and clear any other cache at each page load.
let cleaned = null;
function removeOldCaches(fresh) {
  if (!cleaned || fresh) {
    cleaned = caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (key) { return key !== CACHE && OWN.test(key); }).map(function (key) { return caches.delete(key); }));
    }).catch(function () {});
  }
  return cleaned;
}

self.addEventListener("fetch", function (event) {
  const request = event.request;
  if (request.method !== "GET") return;
  event.respondWith(
    removeOldCaches(request.mode === "navigate").then(function () { return caches.open(CACHE); }).then(function (cache) { return cache.match(request); }).then(function (cached) {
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
