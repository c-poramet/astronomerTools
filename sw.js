const CACHE = "sky-lab-v1.0.6";
const FILES = [
  "./",
  "./index.html",
  "./styles.css?v=1.0.6",
  "./app.js?v=1.0.6",
  "./vendor/astronomy.browser.min.js",
  "./vendor/ASTRONOMY-LICENSE.txt",
  "./data/stars.csv",
  "./data/messier.csv",
  "./data/HYG-CREDITS.md",
  "./data/licenses/OPENNGC-CC-BY-SA-4.0.txt",
  "./data/licenses/HYG-CC-BY-SA-4.0.txt",
  "./tests.html",
  "./tests.js?v=1.0.6"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", event => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.match(request).then(cached => cached || fetch(request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(request, copy));
      }
      return response;
    }).catch(() => caches.match("./index.html")))
  );
});
