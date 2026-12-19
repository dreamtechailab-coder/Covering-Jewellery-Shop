/* ZAYNORA service worker.
 *
 * Scope of responsibility (deliberately narrow):
 *  - Only same-origin GET requests are ever handled.
 *  - The backend API lives on another origin, so API traffic (cart, checkout,
 *    orders, admin login/session) is NEVER intercepted or cached here.
 *  - /admin pages and any /api path are explicitly passed straight to the network.
 *
 * To ship a new version, bump VERSION (or just redeploy: the browser byte-compares
 * this file). Old caches are deleted on activate.
 */
const VERSION = "v1";
const STATIC_CACHE = `zaynora-static-${VERSION}`;
const PAGE_CACHE = `zaynora-pages-${VERSION}`;
const OFFLINE_URL = "/offline.html";
const PRECACHE = [
  OFFLINE_URL,
  "/zaynora-logo.png",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(STATIC_CACHE).then((c) => c.addAll(PRECACHE)));
  // No automatic skipWaiting: the page asks the user before swapping versions.
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keep = new Set([STATIC_CACHE, PAGE_CACHE]);
      for (const key of await caches.keys()) {
        if (key.startsWith("zaynora-") && !keep.has(key)) await caches.delete(key);
      }
      await self.clients.claim();
    })()
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

const isPrivatePath = (p) => p.startsWith("/admin") || p.startsWith("/api");

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (isPrivatePath(url.pathname)) return;
  if (url.pathname === "/sw.js") return;

  // Page navigations: network first, fall back to the last good copy, then the offline page.
  if (req.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const res = await fetch(req);
          if (res.ok && res.type === "basic") {
            const copy = res.clone();
            event.waitUntil(caches.open(PAGE_CACHE).then((c) => c.put(url.pathname, copy)));
          }
          return res;
        } catch {
          return (
            (await caches.match(url.pathname, { cacheName: PAGE_CACHE })) ||
            (await caches.match(OFFLINE_URL)) ||
            Response.error()
          );
        }
      })()
    );
    return;
  }

  // Next.js hashed build assets (JS, CSS, fonts): immutable, cache first.
  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(
      caches.open(STATIC_CACHE).then(async (cache) => {
        const hit = await cache.match(req);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) cache.put(req, res.clone());
        return res;
      })
    );
    return;
  }

  // Icons, logo and other public images: stale-while-revalidate.
  if (/\.(?:png|jpg|jpeg|svg|webp|ico|woff2?)$/i.test(url.pathname)) {
    event.respondWith(
      caches.open(STATIC_CACHE).then(async (cache) => {
        const hit = await cache.match(req);
        const refresh = fetch(req)
          .then((res) => { if (res.ok) cache.put(req, res.clone()); return res; })
          .catch(() => hit);
        return hit || refresh;
      })
    );
  }
});
