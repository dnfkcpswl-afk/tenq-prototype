/* tenq. service worker — app shell cache.
 *
 * The page is one static file; the only network calls it makes are to the tenq.
 * Worker API (/api/...), which this worker never caches. The shell (page, manifest,
 * icons) is all there is to keep. Navigations go to the network first, so a new
 * deploy is picked up on the next open; if the network is gone the last good shell
 * is served instead. Static files are served from the cache and refreshed in the
 * background. Nothing here touches /api/ — when the page starts talking to the
 * tenq. Worker, those requests must always reach the network.
 */
"use strict";

var VERSION = "v4";
var CACHE = "tenq-shell-" + VERSION;
var SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon-180.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      // Add one by one: a single missing file must not fail the whole install.
      return Promise.all(SHELL.map(function (url) {
        return cache.add(new Request(url, { cache: "reload" })).catch(function () {});
      }));
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== CACHE && key.indexOf("tenq-shell-") === 0) return caches.delete(key);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

function isApi(url) {
  return url.pathname.indexOf("/api/") !== -1;
}

var ASSET_NAMES = [
  "index.html", "manifest.webmanifest", "icon.svg",
  "icon-192.png", "icon-512.png", "apple-touch-icon-180.png"
];

function isShellAsset(url) {
  var name = url.pathname.split("/").pop();
  return ASSET_NAMES.indexOf(name) !== -1;
}

function networkFirst(request) {
  return fetch(request).then(function (response) {
    if (response && response.ok) {
      var copy = response.clone();
      caches.open(CACHE).then(function (cache) { cache.put("./index.html", copy); });
    }
    return response;
  }).catch(function () {
    return caches.match(request, { ignoreSearch: true }).then(function (hit) {
      return hit || caches.match("./index.html", { ignoreSearch: true });
    });
  });
}

function cacheFirst(request) {
  return caches.match(request, { ignoreSearch: true }).then(function (hit) {
    if (hit) {
      // refresh in the background for the next open
      fetch(request).then(function (response) {
        if (response && response.ok) {
          caches.open(CACHE).then(function (cache) { cache.put(request, response.clone()); });
        }
      }).catch(function () {});
      return hit;
    }
    return fetch(request).then(function (response) {
      if (response && response.ok) {
        var copy = response.clone();
        caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
      }
      return response;
    });
  });
}

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;

  var url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;
  if (isApi(url)) return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirst(request));
    return;
  }
  // The page itself always comes from the network when it is reachable, so a
  // deploy (or a removal like the 2026-12-10 demo-mode change) is picked up on
  // the next open even when an older shell is already cached.
  if (isShellAsset(url) && url.pathname.split("/").pop() === "index.html") {
    event.respondWith(networkFirst(request));
    return;
  }
  if (isShellAsset(url)) {
    event.respondWith(cacheFirst(request));
  }
});
