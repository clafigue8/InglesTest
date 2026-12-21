// Service worker de Learningall: la web abre sin conexión y el audio ya escuchado no se vuelve a descargar.
// - Páginas, código y estilos: primero la red (siempre la última versión); sin conexión, la copia guardada.
// - Audio, fondos, iconos y fuentes: primero la copia guardada (no cambian).
// No toca las peticiones a Firebase, a la API de Claude ni nada que no sea GET.
const APP = "la-app-v1", MEDIA = "la-media-v1";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== APP && k !== MEDIA) await caches.delete(k);
  await self.clients.claim();
})()));

// La página envía la lista de archivos que cargó, para que la primera visita ya quede guardada.
self.addEventListener("message", (e) => {
  const urls = (e.data && e.data.cache) || [];
  e.waitUntil(Promise.all(urls.map(async (u) => {
    try {
      const url = new URL(u);
      if (url.origin !== location.origin && url.hostname !== "fonts.gstatic.com" && url.hostname !== "fonts.googleapis.com") return;
      const c = await caches.open(isMedia(url) ? MEDIA : APP);
      if (!(await c.match(u, { ignoreSearch: false }))) { const r = await fetch(u); if (r.ok) await c.put(u, r); }
    } catch (err) {}
  })));
});

function isMedia(url) {
  return url.hostname === "fonts.gstatic.com" || /\/assets\/(audio|fondos|icon|anim)\//.test(url.pathname);
}

async function cacheFirst(req) {
  const c = await caches.open(MEDIA), hit = await c.match(req);
  if (hit) return hit;
  const r = await fetch(req);
  if (r.ok) c.put(req, r.clone());
  return r;
}

async function networkFirst(req) {
  const c = await caches.open(APP);
  try {
    const r = await Promise.race([fetch(req), new Promise((_, no) => setTimeout(() => no(new Error("lenta")), 6000))]);
    if (r.ok) c.put(req, r.clone());
    return r;
  } catch (err) {
    const hit = (await c.match(req)) || (req.mode === "navigate" ? (await c.match("./")) || (await c.match("index.html")) : null);
    if (hit) return hit;
    throw err;
  }
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (isMedia(url)) { e.respondWith(cacheFirst(req)); return; }
  if (url.origin === location.origin || url.hostname === "fonts.googleapis.com") e.respondWith(networkFirst(req));
});
