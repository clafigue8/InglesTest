// Decoración cute: fondo ilustrado con paralaje, pegatinas que reaccionan al tocarlas,
// corazones para celebrar aciertos y un botón para cambiar de fondo.
import { ICONS, STICKERS } from "./icons.js";

export const WALLS = [
  { id: "recortes", name: "Recortes" },
  { id: "acuarela", name: "Acuarela azul" },
  { id: "lavanda", name: "Lavanda" },
  { id: "mar", name: "Mar" },
  { id: "vintage", name: "Vintage" },
  { id: "liso", name: "Rosa liso" },
]
const KEY = "learningall:fondo";
const reduceMotion = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
function getWall() { try { const v = localStorage.getItem(KEY); if (WALLS.some((w) => w.id === v)) return v; } catch (e) { /* sin almacenamiento */ } return WALLS[0].id; }
function setWall(id) { try { localStorage.setItem(KEY, id); } catch (e) { /* sin almacenamiento */ } }

let scene, art, blur;

function applyWall(id) {
  const liso = id === "liso";
  scene.classList.toggle("liso", liso);
  if (!liso) { const src = "assets/fondos/" + id + ".webp"; art.src = src; blur.src = src; }
}

/** Corazones y destellos que salen de un elemento (o de un punto x, y). */
export function celebrate(target, n = 7) {
  if (reduceMotion()) return;
  let x, y;
  if (target && target.getBoundingClientRect) { const r = target.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
  else if (target) { x = target.x; y = target.y; } else { x = innerWidth / 2; y = innerHeight * 0.4; }
  const kinds = ["heart", "heart", "sparkle", "star"];
  for (let i = 0; i < n; i++) {
    const p = document.createElement("span");
    p.className = "burst";
    p.innerHTML = STICKERS[kinds[i % kinds.length]];
    const ang = (Math.PI * 2 * i) / n + Math.random() * 0.6, dist = 40 + Math.random() * 40;
    p.style.left = x + "px"; p.style.top = y + "px";
    p.style.setProperty("--dx", Math.cos(ang) * dist + "px");
    p.style.setProperty("--dy", Math.sin(ang) * dist - 30 + "px");
    p.style.setProperty("--rot", (Math.random() * 60 - 30) + "deg");
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1000);
  }
}

function sticker(kind, cls, label) {
  const b = document.createElement("button");
  b.type = "button"; b.className = "sticker " + cls; b.innerHTML = STICKERS[kind];
  b.setAttribute("aria-label", label);
  b.addEventListener("click", () => {
    b.classList.remove("hop"); void b.offsetWidth; b.classList.add("hop");
    celebrate(b, 6);
  });
  return b;
}

function toast(text) {
  let t = document.getElementById("toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.textContent = text; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 1800);
}

/** Añade el icono cute a cada pestaña según su destino. */
export function decorateTabs() {
  document.querySelectorAll("#tabs a").forEach((a) => {
    if (a.querySelector(".ic")) return;
    const key = (a.getAttribute("href") || "").slice(1);
    if (!ICONS[key]) return;
    const i = document.createElement("span"); i.className = "ic"; i.innerHTML = ICONS[key];
    a.prepend(i);
  });
}

export function initDecor() {
  // Fondo ilustrado: una capa difuminada que llena la pantalla y la ilustración nítida encima.
  scene = document.createElement("div");
  scene.id = "scene"; scene.setAttribute("aria-hidden", "true");
  blur = new Image(); blur.className = "bg-blur"; blur.alt = ""; blur.decoding = "async";
  art = new Image(); art.className = "bg-art"; art.alt = ""; art.decoding = "async";
  const wash = document.createElement("div"); wash.className = "wash";
  scene.append(blur, art, wash);
  document.body.prepend(scene);
  applyWall(getWall());

  // Pegatinas: un conejito que se asoma por la cabecera, una estrella y un corazón.
  const hero = document.querySelector(".hero");
  if (hero) {
    hero.append(sticker("bunny", "peek", "Conejito: tócalo"), sticker("star", "s-star", "Estrella: tócala"), sticker("heart", "s-heart", "Corazón: tócalo"));
    // Botón para cambiar el fondo
    const wb = document.createElement("button");
    wb.type = "button"; wb.className = "wallbtn"; wb.innerHTML = ICONS.fondo;
    wb.setAttribute("aria-label", "Cambiar el fondo"); wb.title = "Cambiar el fondo";
    wb.addEventListener("click", () => {
      const cur = WALLS.findIndex((w) => w.id === getWall());
      const next = WALLS[(cur + 1) % WALLS.length];
      setWall(next.id); applyWall(next.id); toast("Fondo: " + next.name); celebrate(wb, 5);
    });
    hero.append(wb);
  }
  // En pantallas anchas, pegatinas flotando en los márgenes.
  const side = document.createElement("div"); side.className = "side-stickers";
  side.append(sticker("cloud", "f1", "Nube: tócala"), sticker("strawberry", "f2", "Fresa: tócala"), sticker("sparkle", "f3", "Destello: tócalo"), sticker("heart", "f4", "Corazón: tócalo"));
  document.body.append(side);

  decorateTabs();

  // Paralaje suave: la ilustración se mueve un poco con el ratón y al desplazarse.
  if (!reduceMotion()) {
    let px = 0, py = 0, sy = 0, raf = 0;
    const draw = () => { raf = 0; art.style.transform = `translate3d(${px}px, ${py - sy}px, 0) scale(1.08)`; };
    const ask = () => { if (!raf) raf = requestAnimationFrame(draw); };
    window.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      px = (e.clientX / innerWidth - 0.5) * -16; py = (e.clientY / innerHeight - 0.5) * -12; ask();
    }, { passive: true });
    window.addEventListener("scroll", () => { sy = Math.min(40, scrollY * 0.04); ask(); }, { passive: true });
    draw();
  }
}
