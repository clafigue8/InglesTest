// Hojitas que caen de vez en cuando con un mensaje dentro: al tocarlas se abren y muestran
// un tip o un dato curioso. Nunca hay más de una a la vez y se paran si el sistema pide menos movimiento.
const COLORS = [["#ffb3cf", "#f07aa8"], ["#b9ecd3", "#5cc49a"], ["#d9c8ff", "#9a7cf0"], ["#ffd6b0", "#f2a065"]];
const reduce = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

function leafSvg(i) {
  const [fill, vein] = COLORS[i % COLORS.length];
  return `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4C35 10 42 20 40 31c-2 9-9 13-16 13S10 40 8 31C6 20 13 10 24 4z" fill="${fill}" stroke="${vein}" stroke-width="1.6"/><path d="M24 9v33M24 19l-7-5M24 19l7-5M24 28l-9-6M24 28l9-6" fill="none" stroke="${vein}" stroke-width="1.4" stroke-linecap="round"/><path d="M24 33.5l-2.4-2.2a1.5 1.5 0 0 1 2.4-1.9 1.5 1.5 0 0 1 2.4 1.9z" fill="#fff"/></svg>`;
}

/**
 * opts: {message() → {kind, title, text} | null, canFall() → bool, enabled() → bool, onOpen(msg)}
 */
export function initLeaves(opts) {
  let current = null, timer = null, count = 0;
  const pop = document.createElement("div");
  pop.className = "leafpop"; pop.hidden = true; pop.setAttribute("role", "dialog");
  pop.innerHTML = '<span class="label"></span><p></p><button type="button" class="btn ghost">✕</button>';
  pop.querySelector("button").addEventListener("click", () => { pop.hidden = true; });
  document.body.appendChild(pop);

  function schedule(ms) { clearTimeout(timer); timer = setTimeout(drop, ms); }
  function next() { schedule(45000 + Math.random() * 40000); }

  function drop() {
    if (current || document.hidden || reduce() || !opts.enabled() || !opts.canFall()) return next();
    const b = document.createElement("button");
    b.type = "button"; b.className = "leaf"; b.innerHTML = leafSvg(count++);
    b.setAttribute("aria-label", "Hojita con un mensaje");
    const x0 = 8 + Math.random() * 78;
    b.style.left = x0 + "vw";
    document.body.appendChild(b);
    current = b;
    const sway = 6 + Math.random() * 8, H = innerHeight + 80, dur = 14000 + Math.random() * 5000;
    const frames = [];
    for (let k = 0; k <= 8; k++) frames.push({ transform: `translate(${Math.sin(k * 1.3) * sway}vw, ${(H * k) / 8}px) rotate(${Math.sin(k * 1.1) * 40}deg)` });
    const anim = b.animate(frames, { duration: dur, easing: "linear" });
    anim.onfinish = () => { b.remove(); current = null; next(); };
    b.addEventListener("click", () => {
      anim.pause();
      const msg = opts.message();
      if (!msg) { b.remove(); current = null; next(); return; }
      const r = b.getBoundingClientRect();
      b.classList.add("open");
      setTimeout(() => { b.remove(); current = null; }, 380);
      pop.querySelector(".label").textContent = msg.title;
      pop.querySelector("p").textContent = msg.text;
      pop.hidden = false;
      const w = Math.min(320, innerWidth - 24);
      pop.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2)) + "px";
      pop.style.top = Math.max(12, Math.min(innerHeight - 200, r.top - 20)) + "px";
      if (opts.onOpen) opts.onOpen(msg);
      next();
    });
  }
  document.addEventListener("visibilitychange", () => { if (!document.hidden && !current) schedule(8000); });
  schedule(opts.firstDelay || 15000);
  return { dropNow: () => { clearTimeout(timer); drop(); }, hidePopup: () => { pop.hidden = true; } };
}
