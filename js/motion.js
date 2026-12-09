// Interacciones suaves: números que suben, texto que se enciende, premio que vuela a tus XP
// y una tarjeta de ejemplo que se voltea. Todo se desactiva si el sistema pide menos movimiento.
export const reduceMotion = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Cuenta de 0 hasta el número que hay dentro del texto (p. ej. «12 días», «3.5 h», «40%»). */
export function countUp(node, ms = 900) {
  const m = node.textContent.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/s);
  if (!m || reduceMotion()) return;
  const [, pre, num, post] = m, to = parseFloat(num), dec = (num.split(".")[1] || "").length;
  if (!to) return;
  const t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3);
    node.textContent = pre + (to * e).toFixed(dec) + post;
    if (k < 1) requestAnimationFrame(step);
  };
  node.textContent = pre + (0).toFixed(dec) + post;
  requestAnimationFrame(step);
}

/** Barra que se llena desde 0 hasta su ancho. */
export function fillBar(bar) {
  if (reduceMotion()) return;
  const w = bar.style.width;
  bar.style.transition = "none"; bar.style.width = "0%";
  requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.transition = "width 1.1s cubic-bezier(.2,.8,.2,1)"; bar.style.width = w; }));
}

/** El texto se «enciende» palabra por palabra cuando aparece en pantalla. */
export function lightUp(node) {
  if (!node || node.dataset.lit || reduceMotion()) return;
  node.dataset.lit = "1";
  const words = node.textContent.split(/(\s+)/);
  node.textContent = "";
  words.forEach((w) => {
    if (/^\s+$/.test(w) || !w) { node.appendChild(document.createTextNode(w)); return; }
    const s = document.createElement("span"); s.className = "lw"; s.textContent = w; node.appendChild(s);
  });
  node.classList.add("lighting");
  const spans = node.querySelectorAll(".lw");
  const go = () => spans.forEach((s, i) => setTimeout(() => s.classList.add("on"), 120 + i * 45));
  if (!("IntersectionObserver" in window)) return go();
  const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); go(); } }, { threshold: 0.3 });
  io.observe(node);
}

/** Una estrellita sale de donde acertaste y vuela hasta tu contador de XP, que da un saltito. */
export function flyToXP(from, svg) {
  const to = document.getElementById("xp");
  if (!from || !from.getBoundingClientRect || !to || reduceMotion()) return;
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  if (!b.width) return;
  const p = document.createElement("span");
  p.className = "flyxp"; p.innerHTML = svg;
  p.style.left = a.left + a.width / 2 + "px"; p.style.top = a.top + a.height / 2 + "px";
  document.body.appendChild(p);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const anim = p.animate([
    { transform: "translate(0,0) scale(.6)", opacity: 0 },
    { transform: `translate(${dx * 0.35}px,${dy * 0.35 - 60}px) scale(1.2)`, opacity: 1, offset: 0.35 },
    { transform: `translate(${dx}px,${dy}px) scale(.5)`, opacity: 0.9 },
  ], { duration: 850, easing: "cubic-bezier(.5,0,.3,1)" });
  anim.onfinish = () => { p.remove(); const s = to.closest(".stat") || to; s.classList.remove("pop"); void s.offsetWidth; s.classList.add("pop"); };
}

/** Tarjeta de ejemplo que se voltea al tocarla. */
export function flipCard(front, back, hint, flipLabel) {
  const c = document.createElement("button");
  c.type = "button"; c.className = "flipdemo"; c.setAttribute("aria-label", flipLabel);
  c.innerHTML = '<span class="fd-in"><span class="fd-f"></span><span class="fd-b"></span></span><span class="fd-hint"></span>';
  c.querySelector(".fd-f").textContent = front;
  c.querySelector(".fd-b").textContent = back;
  c.querySelector(".fd-hint").textContent = hint;
  c.addEventListener("click", () => c.classList.toggle("flipped"));
  return c;
}
