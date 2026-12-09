// Iconos y pegatinas de Learningall.
const S = 'stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
const PINK = "#ffb3cf", LILAC = "#d9ccff", MINT = "#c4eedb", SKY = "#c6e9ff", BUTTER = "#fff0a6", ROSE = "#ff7aa8";

/** Carita: ojos, sonrisa y coloretes. s = escala. */
function face(cx, cy, s = 1) {
  const e = 2.1 * s, b = 3.5 * s;
  return `<circle cx="${cx - e}" cy="${cy}" r="${0.85 * s}" fill="currentColor"/><circle cx="${cx + e}" cy="${cy}" r="${0.85 * s}" fill="currentColor"/>` +
    `<path d="M${cx - 0.9 * s} ${cy + 1.5 * s}q${0.9 * s} ${0.8 * s} ${1.8 * s} 0" fill="none" ${S} stroke-width="${1.2 * s}"/>` +
    `<ellipse cx="${cx - b}" cy="${cy + 1.3 * s}" rx="${s}" ry="${0.6 * s}" fill="${ROSE}" opacity=".55"/><ellipse cx="${cx + b}" cy="${cy + 1.3 * s}" rx="${s}" ry="${0.6 * s}" fill="${ROSE}" opacity=".55"/>`;
}
const heart = (x, y, s = 1, fill = ROSE) =>
  `<path d="M${x} ${y + 2.6 * s}c-${2.6 * s}-${1.7 * s}-${3.4 * s}-${3 * s}-${3.4 * s}-${4.2 * s}a${1.7 * s} ${1.7 * s} 0 0 1 ${3.4 * s} ${-0.6 * s}a${1.7 * s} ${1.7 * s} 0 0 1 ${3.4 * s} ${0.6 * s}c0 ${1.2 * s}-${0.8 * s} ${2.5 * s}-${3.4 * s} ${4.2 * s}z" fill="${fill}" stroke="currentColor" stroke-width="${1.1 * s}" stroke-linejoin="round"/>`;
const svg = (body) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;

// Iconos 3D de cristal: baldosa translúcida con brillo y un dibujo con volumen, cada sección en su color pastel.
function mix(hex, to, t) {
  const n = parseInt(hex.slice(1), 16), a = [n >> 16, (n >> 8) & 255, n & 255];
  return "#" + a.map((c) => Math.round(c + (to - c) * t).toString(16).padStart(2, "0")).join("");
}
function glass(id, hue, shapes, details = "") {
  id = glassId(id);
  const lt = mix(hue, 255, 0.55), dk = mix(hue, 0, 0.28), tint = mix(hue, 255, 0.82);
  return `<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><defs>` +
    `<linearGradient id="${id}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="${tint}" stop-opacity=".9"/></linearGradient>` +
    `<linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="${lt}"/><stop offset="1" stop-color="${hue}"/></linearGradient>` +
    `<linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lt}"/><stop offset=".55" stop-color="${hue}"/><stop offset="1" stop-color="${dk}"/></linearGradient></defs>` +
    `<rect x="2.5" y="3.5" width="43" height="43" rx="12" fill="${hue}" opacity=".22"/>` +
    `<rect x="2.5" y="2" width="43" height="43" rx="12" fill="url(#${id}t)" stroke="url(#${id}b)" stroke-width="1.6"/>` +
    `<path d="M9 7.5h30a5 5 0 0 1 5 5v1.5C30 11 18 11 4 14v-1.5a5 5 0 0 1 5-5z" fill="#fff" opacity=".7"/>` +
    `<g fill="${dk}" opacity=".3" transform="translate(0 1.8)">${shapes}</g>` +
    `<g fill="url(#${id}f)">${shapes}</g>` +
    `<g fill="#fff" opacity=".55">${details}</g></svg>`;
}
const W = (d, w = 2.4) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const C = { pink: "#ff7eb6", gold: "#ffbe3d", mint: "#33c98f", lilac: "#a27cf2", sky: "#4aa8ff", peach: "#ff9466", aqua: "#2fc0d2", orchid: "#de6ad3", peri: "#7d88ff" };
const HEART = "M24 33c-6-3.8-8.2-7-8.2-9.6a4 4 0 0 1 8.2-1.6 4 4 0 0 1 8.2 1.6c0 2.6-2.2 5.8-8.2 9.6z";
const GEAR = (() => { let d = ""; for (let k = 0; k < 8; k++) d += `<rect x="21.2" y="9.5" width="5.6" height="8" rx="2" transform="rotate(${k * 45} 24 24.5)"/>`; return d + `<circle cx="24" cy="24.5" r="10.5"/>`; })();

const SPECS = {
  plan: () => glass("ipl", C.pink, `<rect x="11" y="13" width="26" height="25" rx="6"/><rect x="16" y="9.5" width="3.6" height="8" rx="1.8"/><rect x="28.4" y="9.5" width="3.6" height="8" rx="1.8"/>`,
    `<path d="M24 34c-4.2-2.6-5.6-4.8-5.6-6.6a2.8 2.8 0 0 1 5.6-1.1 2.8 2.8 0 0 1 5.6 1.1c0 1.8-1.4 4-5.6 6.6z"/><rect x="14" y="19" width="20" height="2.2" rx="1.1"/>`),
  test: () => glass("its", C.gold, `<path d="M24 8.5l4.6 9.4 10.3 1.5-7.5 7.3 1.8 10.3L24 32.2l-9.2 4.8 1.8-10.3-7.5-7.3 10.3-1.5z" stroke-linejoin="round"/>`,
    `<ellipse cx="21" cy="17.5" rx="2.6" ry="1.6" transform="rotate(-35 21 17.5)"/>`),
  practica: () => glass("ipr", C.mint, `<path d="M12.5 35.5l2-8.3L31 10.7a3.6 3.6 0 0 1 5.1 0l.7.7a3.6 3.6 0 0 1 0 5.1L20.3 33z"/><path d="M11 38.5l1.5-5.6 4.1 4.1z"/>`,
    `<path d="M29 14.5l3.2-3.2a1.6 1.6 0 0 1 2.2 2.2l-3.2 3.2z"/>`),
  gramatica: () => glass("igr", C.lilac, `<path d="M23 14.5C19 11.6 14.2 11 9 12.8v22.5c5.2-1.8 10-1.2 14 1.7z"/><path d="M25 14.5c4-2.9 8.8-3.5 14-1.7v22.5c-5.2-1.8-10-1.2-14 1.7z"/>`,
    W("M13 19c2.6-.7 4.8-.5 6.6.4M13 24c2.6-.7 4.8-.5 6.6.4M29 19.4c1.8-.9 4-1.1 6.6-.4", 1.8)),
  vocabulario: () => glass("ivo", C.sky, `<rect x="17" y="9" width="21" height="16" rx="4" transform="rotate(10 27.5 17)"/><rect x="10" y="17" width="23" height="21" rx="5"/>`,
    `<rect x="14" y="22" width="9" height="2.4" rx="1.2"/><rect x="14" y="27.5" width="14" height="2.4" rx="1.2"/>`),
  escritura: () => glass("ies", C.peach, `<rect x="9" y="13" width="30" height="23" rx="6"/>`,
    W("M11.5 16.5l12.5 9.5 12.5-9.5", 2.4)),
  conversacion: () => glass("ico", C.aqua, `<path d="M15 11h18a7 7 0 0 1 7 7v7.5a7 7 0 0 1-7 7h-8.2L17 38.5v-6h-2a7 7 0 0 1-7-7V18a7 7 0 0 1 7-7z"/>`,
    `<circle cx="17.5" cy="22" r="2.2"/><circle cx="24" cy="22" r="2.2"/><circle cx="30.5" cy="22" r="2.2"/>`),
  recursos: () => glass("ire", C.orchid, `<path d="M10 28v-4a14 14 0 0 1 28 0v4h-3.4v-4a10.6 10.6 0 0 0-21.2 0v4z"/><rect x="8" y="25" width="9" height="13" rx="4"/><rect x="31" y="25" width="9" height="13" rx="4"/>`,
    `<rect x="10.5" y="27.5" width="2.2" height="6" rx="1.1"/><rect x="33.5" y="27.5" width="2.2" height="6" rx="1.1"/>`),
  ajustes: () => glass("iaj", C.peri, GEAR, `<circle cx="24" cy="24.5" r="4.2"/>`),
  cuenta: () => glass("icu", C.pink, `<ellipse cx="18.5" cy="15" rx="3.6" ry="7.5"/><ellipse cx="29.5" cy="15" rx="3.6" ry="7.5"/><circle cx="24" cy="28" r="10.5"/>`,
    `<circle cx="20" cy="27" r="1.5"/><circle cx="28" cy="27" r="1.5"/><ellipse cx="18.5" cy="15.5" rx="1.3" ry="4"/><ellipse cx="29.5" cy="15.5" rx="1.3" ry="4"/>`),
  admin: () => glass("iad", C.gold, `<path d="M10 34L8.5 16.5l8.3 6.5L24 12l7.2 11 8.3-6.5L38 34z" stroke-linejoin="round"/><rect x="10" y="34.5" width="28" height="4" rx="2"/>`,
    `<circle cx="24" cy="27.5" r="2.2"/><circle cx="16" cy="28.5" r="1.5"/><circle cx="32" cy="28.5" r="1.5"/>`),
  fondo: () => glass("ifo", C.sky, `<rect x="9" y="11" width="30" height="26" rx="6"/>`,
    `<circle cx="31" cy="18.5" r="3"/><path d="M11 33l8-8.5 6 6 4-4 8 7.5V35H11z"/>`),
  book: () => glass("ibk", C.lilac, `<path d="M23 14.5C19 11.6 14.2 11 9 12.8v22.5c5.2-1.8 10-1.2 14 1.7z"/><path d="M25 14.5c4-2.9 8.8-3.5 14-1.7v22.5c-5.2-1.8-10-1.2-14 1.7z"/>`,
    `<path d="M${"24 31.5c-3.4-2.1-4.6-3.9-4.6-5.4a2.3 2.3 0 0 1 4.6-.9 2.3 2.3 0 0 1 4.6.9c0 1.5-1.2 3.3-4.6 5.4z"}" transform="translate(7 -6) scale(.8)"/>`),
};
// Cada lectura crea un SVG con ids únicos: si una copia está oculta, las demás no pierden el degradado.
let seq = 0;
export const ICONS = {};
for (const k of Object.keys(SPECS)) Object.defineProperty(ICONS, k, { enumerable: true, get: () => SPECS[k]() });
function glassId(id) { return id + (++seq).toString(36); }

// Pegatinas decorativas (más grandes, sin trazo de texto)
export const STICKERS = {
  heart: `<svg viewBox="0 0 32 32">${heart(16, 13, 2.6, "#ff9cc2")}</svg>`,
  star: `<svg viewBox="0 0 32 32"><path d="M16 3.5l3.7 7.6 8.3 1.2-6 5.9 1.4 8.3L16 22.6l-7.4 3.9 1.4-8.3-6-5.9 8.3-1.2z" fill="#ffe68a" stroke="#e0a84a" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  cloud: `<svg viewBox="0 0 40 28"><path d="M11 24a7 7 0 0 1-.6-14A9 9 0 0 1 27.6 8 7.5 7.5 0 0 1 30 24z" fill="#fff" stroke="#c9b8e8" stroke-width="1.6" stroke-linejoin="round"/><circle cx="16" cy="17" r="1" fill="#7a6690"/><circle cx="23" cy="17" r="1" fill="#7a6690"/><path d="M18.4 19.2q1.1 1 2.2 0" fill="none" stroke="#7a6690" stroke-width="1.2" stroke-linecap="round"/><ellipse cx="13.6" cy="19" rx="1.3" ry=".8" fill="#ff9cc2"/><ellipse cx="25.4" cy="19" rx="1.3" ry=".8" fill="#ff9cc2"/></svg>`,
  bunny: `<svg viewBox="0 0 40 40"><ellipse cx="14" cy="11" rx="4" ry="9" fill="#fff" stroke="#d6b8cc" stroke-width="1.6"/><ellipse cx="26" cy="11" rx="4" ry="9" fill="#fff" stroke="#d6b8cc" stroke-width="1.6"/><ellipse cx="14" cy="11.5" rx="1.7" ry="5.5" fill="#ffc2d8"/><ellipse cx="26" cy="11.5" rx="1.7" ry="5.5" fill="#ffc2d8"/><ellipse cx="20" cy="27" rx="12" ry="10" fill="#fff" stroke="#d6b8cc" stroke-width="1.6"/><circle cx="15.6" cy="26" r="1.3" fill="#5a4560"/><circle cx="24.4" cy="26" r="1.3" fill="#5a4560"/><path d="M18.6 28.8q1.4 1.2 2.8 0" fill="none" stroke="#5a4560" stroke-width="1.3" stroke-linecap="round"/><ellipse cx="12.4" cy="29.4" rx="2" ry="1.2" fill="#ffb3cf"/><ellipse cx="27.6" cy="29.4" rx="2" ry="1.2" fill="#ffb3cf"/></svg>`,
  strawberry: `<svg viewBox="0 0 32 32"><path d="M16 29c-6-2.6-10.5-8.6-10-14.2C6.3 11 10.6 9.4 16 9.4s9.7 1.6 10 5.4c.5 5.6-4 11.6-10 14.2z" fill="#ff8fa3" stroke="#d9607a" stroke-width="1.5" stroke-linejoin="round"/><path d="M10.5 10c1.6-3 3.6-4.5 5.5-4.5s3.9 1.5 5.5 4.5c-1.8.8-3.6 1.1-5.5 1.1s-3.7-.3-5.5-1.1z" fill="#9ad9a8" stroke="#5fae75" stroke-width="1.4" stroke-linejoin="round"/><g fill="#fff3b0"><circle cx="12" cy="16" r=".9"/><circle cx="20" cy="16" r=".9"/><circle cx="16" cy="19.5" r=".9"/><circle cx="12.6" cy="22.4" r=".9"/><circle cx="19.4" cy="22.4" r=".9"/></g></svg>`,
  sparkle: `<svg viewBox="0 0 24 24"><path d="M12 2c.9 5.2 2.8 7.1 8 8-5.2.9-7.1 2.8-8 8-.9-5.2-2.8-7.1-8-8 5.2-.9 7.1-2.8 8-8z" fill="#c9b8ff" stroke="#9c86e0" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
};
