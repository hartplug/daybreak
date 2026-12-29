/* Keeps the planner on the phone so it opens without internet. It never sees what is typed. */
const NAME = "daybreak-cc16269d", FILES = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-180.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith("daybreak-") && x !== NAME).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => { if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return; e.respondWith(caches.open(NAME).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request))); });
