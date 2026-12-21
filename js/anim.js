// Animaciones Lottie (archivos de LottieFiles, licencia Lottie Simple License: ver assets/anim/LICENSE.txt).
// El reproductor (lottie-web light, MIT) solo se descarga la primera vez que hace falta una animación.
// Con «reducir movimiento» activado en el sistema, se muestra un fotograma fijo en lugar de la animación.

const BASE = new URL("../", import.meta.url);
let playerP = null;
const dataCache = {};

function reduceMotion() {
  try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; }
}

function player() {
  if (window.lottie) return Promise.resolve(window.lottie);
  if (!playerP) playerP = new Promise((ok, fail) => {
    const s = document.createElement("script");
    s.src = new URL("js/vendor/lottie_light.min.js", BASE).href;
    s.onload = () => ok(window.lottie);
    s.onerror = () => { playerP = null; fail(new Error("lottie")); };
    document.head.appendChild(s);
  });
  return playerP;
}

function data(name) {
  if (!dataCache[name]) dataCache[name] = fetch(new URL("assets/anim/" + name + ".json", BASE)).then((r) => {
    if (!r.ok) throw new Error(name); return r.json();
  }).catch((e) => { delete dataCache[name]; throw e; });
  return dataCache[name];
}

/**
 * Muestra la animación `name` dentro de `box`.
 * opts: loop (true), still (fotograma 0–1 para el modo sin movimiento, 0.5), onDone.
 * Devuelve una promesa con la animación (o null si no se pudo cargar; el contenido previo de `box` se queda).
 */
export async function play(box, name, opts = {}) {
  if (!box) return null;
  try {
    const [lottie, d] = await Promise.all([player(), data(name)]);
    if (!box.isConnected) return null;
    box.innerHTML = "";
    box.classList.add("lottie");
    const still = reduceMotion();
    const a = lottie.loadAnimation({
      container: box, renderer: "svg", animationData: d,
      loop: still ? false : opts.loop !== false, autoplay: !still,
      rendererSettings: { preserveAspectRatio: "xMidYMid meet", progressiveLoad: true },
    });
    if (still) a.goToAndStop(Math.floor((d.op - d.ip) * (opts.still ?? 0.5)), true);
    else if (opts.onDone) a.addEventListener("complete", opts.onDone);
    return a;
  } catch (e) {
    return null;
  }
}

/** Lluvia de confeti a pantalla completa, una vez. No bloquea los toques. */
export function confetti() {
  if (reduceMotion()) return;
  const box = document.createElement("div");
  box.className = "lottie-confetti";
  box.setAttribute("aria-hidden", "true");
  document.body.appendChild(box);
  const done = () => box.remove();
  play(box, "confeti", { loop: false, onDone: done }).then((a) => { if (!a) done(); });
  setTimeout(done, 6000);
}

/** Precarga en segundo plano (sin bloquear) el reproductor y unas animaciones. */
export function preload(names = []) {
  const go = () => player().then(() => names.forEach((n) => data(n).catch(() => {}))).catch(() => {});
  if ("requestIdleCallback" in window) requestIdleCallback(go, { timeout: 4000 }); else setTimeout(go, 2000);
}
