const CACHE = "sos-content-v37";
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
  "./assets/fonts/fira-sans-latin-400-normal.woff2",
  "./assets/fonts/fira-sans-latin-500-normal.woff2",
  "./assets/fonts/fira-sans-latin-600-normal.woff2",
  "./assets/fonts/fira-sans-latin-700-normal.woff2",
  "./assets/fonts/fira-sans-latin-800-normal.woff2",
  "./assets/fonts/fira-sans-latin-800-italic.woff2",
  "./js/config.js",
  "./js/products.js",
  "./js/catalog.js",
  "./js/sections.js",
  "./js/master-checklist.js",
  "./js/app.js",
  "./sw.js"
];
// The product illustrations, one per catalog number. A picture that fails to download never blocks the guide's offline copy.
const PICTURES = [
  "./assets/products/sos-product-001.webp",
  "./assets/products/sos-product-002.webp",
  "./assets/products/sos-product-003.webp",
  "./assets/products/sos-product-004.webp",
  "./assets/products/sos-product-005.webp",
  "./assets/products/sos-product-006.webp",
  "./assets/products/sos-product-007.webp",
  "./assets/products/sos-product-008.webp",
  "./assets/products/sos-product-009.webp",
  "./assets/products/sos-product-010.webp",
  "./assets/products/sos-product-011.webp",
  "./assets/products/sos-product-012.webp",
  "./assets/products/sos-product-013.webp",
  "./assets/products/sos-product-014.webp",
  "./assets/products/sos-product-015.webp",
  "./assets/products/sos-product-016.webp",
  "./assets/products/sos-product-017.webp",
  "./assets/products/sos-product-018.webp",
  "./assets/products/sos-product-019.webp",
  "./assets/products/sos-product-020.webp",
  "./assets/products/sos-product-021.webp",
  "./assets/products/sos-product-022.webp",
  "./assets/products/sos-product-023.webp",
  "./assets/products/sos-product-024.webp",
  "./assets/products/sos-product-025.webp",
  "./assets/products/sos-product-026.webp",
  "./assets/products/sos-product-027.webp",
  "./assets/products/sos-product-028.webp",
  "./assets/products/sos-product-029.webp",
  "./assets/products/sos-product-030.webp",
  "./assets/products/sos-product-031.webp",
  "./assets/products/sos-product-032.webp",
  "./assets/products/sos-product-033.webp",
  "./assets/products/sos-product-034.webp",
  "./assets/products/sos-product-035.webp",
  "./assets/products/sos-product-036.webp",
  "./assets/products/sos-product-037.webp",
  "./assets/products/sos-product-038.webp",
  "./assets/products/sos-product-039.webp",
  "./assets/products/sos-product-040.webp",
  "./assets/products/sos-product-041.webp",
  "./assets/products/sos-product-042.webp",
  "./assets/products/sos-product-043.webp",
  "./assets/products/sos-product-044.webp",
  "./assets/products/sos-product-045.webp",
  "./assets/products/sos-product-046.webp",
  "./assets/products/sos-product-047.webp",
  "./assets/products/sos-product-048.webp",
  "./assets/products/sos-product-049.webp",
  "./assets/products/sos-product-050.webp",
  "./assets/products/sos-product-051.webp",
  "./assets/products/sos-product-052.webp",
  "./assets/products/sos-product-053.webp",
  "./assets/products/sos-product-054.webp",
  "./assets/products/sos-product-055.webp",
  "./assets/products/sos-product-056.webp",
  "./assets/products/sos-product-057.webp",
  "./assets/products/sos-product-058.webp",
  "./assets/products/sos-product-059.webp",
  "./assets/products/sos-product-060.webp",
  "./assets/products/sos-product-061.webp",
  "./assets/products/sos-product-062.webp",
  "./assets/products/sos-product-063.webp",
  "./assets/products/sos-product-064.webp",
  "./assets/products/sos-product-065.webp",
  "./assets/products/sos-product-066.webp",
  "./assets/products/sos-product-067.webp",
  "./assets/products/sos-product-068.webp",
  "./assets/products/sos-product-069.webp",
  "./assets/products/sos-product-070.webp",
  "./assets/products/sos-product-071.webp",
  "./assets/products/sos-product-072.webp",
  "./assets/products/sos-product-073.webp",
  "./assets/products/sos-product-074.webp",
  "./assets/products/sos-product-075.webp",
  "./assets/products/sos-product-076.webp",
  "./assets/products/sos-product-077.webp",
  "./assets/products/sos-product-078.webp",
  "./assets/products/sos-product-079.webp",
  "./assets/products/sos-product-080.webp",
  "./assets/products/sos-product-081.webp",
  "./assets/products/sos-product-082.webp",
  "./assets/products/sos-product-083.webp",
  "./assets/products/sos-product-084.webp",
  "./assets/products/sos-product-085.webp",
  "./assets/products/sos-product-086.webp",
  "./assets/products/sos-product-087.webp",
  "./assets/products/sos-product-088.webp",
  "./assets/products/sos-product-089.webp",
  "./assets/products/sos-product-090.webp",
  "./assets/products/sos-product-091.webp",
  "./assets/products/sos-product-092.webp",
  "./assets/products/sos-product-093.webp",
  "./assets/products/sos-product-094.webp",
  "./assets/products/sos-product-095.webp",
  "./assets/products/sos-product-096.webp",
  "./assets/products/sos-product-097.webp",
  "./assets/products/sos-product-098.webp",
  "./assets/products/sos-product-099.webp",
  "./assets/products/sos-product-100.webp",
  "./assets/products/sos-product-101.webp",
  "./assets/products/sos-product-102.webp",
  "./assets/products/sos-product-103.webp",
  "./assets/products/sos-product-104.webp",
  "./assets/products/sos-product-105.webp",
  "./assets/products/sos-product-106.webp",
  "./assets/products/sos-product-107.webp",
  "./assets/products/sos-product-108.webp",
  "./assets/products/sos-product-109.webp",
  "./assets/products/sos-product-110.webp",
  "./assets/products/sos-product-111.webp",
  "./assets/products/sos-product-112.webp",
  "./assets/products/sos-product-113.webp",
  "./assets/products/sos-product-114.webp",
  "./assets/products/sos-product-115.webp",
  "./assets/products/sos-product-116.webp",
  "./assets/products/sos-product-117.webp",
  "./assets/products/sos-product-118.webp",
  "./assets/products/sos-product-119.webp",
  "./assets/products/sos-product-120.webp",
  "./assets/products/sos-product-121.webp",
  "./assets/products/sos-product-122.webp",
  "./assets/products/sos-product-123.webp",
  "./assets/products/sos-product-124.webp",
  "./assets/products/sos-product-125.webp",
  "./assets/products/sos-product-126.webp",
  "./assets/products/sos-product-127.webp",
  "./assets/products/sos-product-128.webp",
  "./assets/products/sos-product-129.webp",
  "./assets/products/sos-product-130.webp",
  "./assets/products/sos-product-131.webp",
  "./assets/products/sos-product-132.webp",
  "./assets/products/sos-product-133.webp",
  "./assets/products/sos-product-134.webp",
  "./assets/products/sos-product-135.webp",
  "./assets/products/sos-product-136.webp",
  "./assets/products/sos-product-137.webp",
  "./assets/products/sos-product-138.webp",
  "./assets/products/sos-product-139.webp",
  "./assets/products/sos-product-140.webp",
  "./assets/products/sos-product-141.webp",
  "./assets/products/sos-product-142.webp",
  "./assets/products/sos-product-143.webp",
  "./assets/products/sos-product-144.webp",
  "./assets/products/sos-product-145.webp",
  "./assets/products/sos-product-146.webp",
  "./assets/products/sos-product-147.webp",
  "./assets/products/sos-product-148.webp",
  "./assets/products/sos-product-149.webp",
  "./assets/products/sos-product-150.webp",
  "./assets/products/sos-product-151.webp",
  "./assets/products/sos-product-152.webp",
  "./assets/products/sos-product-153.webp",
  "./assets/products/sos-product-154.webp",
  "./assets/products/sos-product-155.webp",
  "./assets/products/sos-product-156.webp",
  "./assets/products/sos-product-157.webp",
  "./assets/products/sos-product-158.webp",
  "./assets/products/sos-product-159.webp",
  "./assets/products/sos-product-160.webp",
  "./assets/products/sos-product-161.webp",
  "./assets/products/sos-product-162.webp",
  "./assets/products/sos-product-163.webp",
  "./assets/products/sos-product-164.webp",
  "./assets/products/sos-product-165.webp",
  "./assets/products/sos-product-166.webp",
  "./assets/products/sos-product-167.webp",
  "./assets/products/sos-product-168.webp",
  "./assets/products/sos-product-169.webp",
  "./assets/products/sos-product-170.webp",
  "./assets/products/sos-product-171.webp",
  "./assets/products/sos-product-172.webp",
  "./assets/products/sos-product-173.webp",
  "./assets/products/sos-product-174.webp",
  "./assets/products/sos-product-175.webp",
  "./assets/products/sos-product-176.webp",
  "./assets/products/sos-product-177.webp",
  "./assets/products/sos-product-178.webp",
  "./assets/products/sos-product-179.webp",
  "./assets/products/sos-product-180.webp"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      // Fetch fresh copies so a browser's stored copy of the previous version is never cached as the new one.
      return cache.addAll(FILES.map(function (url) { return new Request(url, { cache: "reload" }); })).then(function () {
        return Promise.all(PICTURES.map(function (url) { return cache.add(new Request(url, { cache: "reload" })).catch(function () {}); }));
      });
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
