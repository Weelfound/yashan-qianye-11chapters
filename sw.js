var CACHE_NAME = "yashan-v1";
var FILES = [
  "index_崖山前夜.html",
  "manifest.json",
  "崖山前夜_天目山篇.html",
  "崖山前夜_鄂州前线.html",
  "崖山前夜_郢州之战.html",
  "崖山前夜_阳逻堡.html",
  "崖山前夜_贾似道出征.html",
  "崖山前夜_临安陷落.html",
  "崖山前夜_流亡海上.html",
  "崖山前夜_崖山海战.html",
  "崖山前夜_常州屠城.html",
  "崖山前夜_文天祥北上.html",
  "崖山前夜_泉州之变.html"
];

self.addEventListener("install", function(e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function(c) {
      return c.addAll(FILES);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(k) { return k !== CACHE_NAME; })
          .map(function(k) { return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function(e) {
  e.respondWith(
    caches.match(e.request).then(function(r) {
      return r || fetch(e.request);
    })
  );
});
