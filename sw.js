const CACHE_NAME = "prime-os-v4.0";

const STATIC_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./motor-biomecanico.js",
  "./app.js",
  "./evidence-ui.js",
  "./manifest.json",
  "./vendor/xlsx.full.min.js",
  "./data/evidencia-resumenes.json",
  "./bot/ia-bot-bundle.js",
  "./bot/ayudaAiPro.js",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/apple-touch-icon.png",
  "./assets/backgrounds/theme-main-1.png",
  "./assets/backgrounds/theme-main-2.png",
  "./assets/backgrounds/theme-main-3.png",
  "./assets/backgrounds/theme-main-4.png"
];

const STATIC_PATH_SET = new Set(
  STATIC_ASSETS.map((asset) => new URL(asset, self.location.href).pathname)
);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      // "reload": la instalación pide cada archivo al servidor, sin copias viejas de la caché HTTP.
      .then((cache) => cache.addAll(STATIC_ASSETS.map((asset) => new Request(asset, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes("/api/")) return;

  const isImmutableAsset = /\.(?:png|jpg|jpeg|webp|ico|woff2)$/i.test(url.pathname) || url.pathname.endsWith("/vendor/xlsx.full.min.js");

  if (isImmutableAsset) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((response) => {
          if (response && response.ok && response.type === "basic") {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return response;
        });
      })
    );
    return;
  }

  // HTML, JS, CSS y JSON: siempre se revalidan con el servidor (cache "no-cache"), así un cambio publicado
  // se ve con solo recargar. Sin conexión se usa la copia guardada.
  const fresh = new Request(req.url, { cache: "no-cache", credentials: "same-origin" });
  event.respondWith(
    fetch(fresh)
      .then((response) => {
        if (response && response.ok && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return response;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
