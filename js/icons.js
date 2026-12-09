// Iconos cute dibujados a mano: trazo redondeado del color del texto y rellenos pastel.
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

export const ICONS = {
  plan: svg(`<rect x="3.5" y="5" width="17" height="15.5" rx="3.5" fill="${PINK}" ${S}/><path d="M3.5 9.5h17" ${S}/><path d="M8 3v4M16 3v4" ${S}/>${face(12, 14.6)}`),
  test: svg(`<path d="M12 2.8l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.1 6.4 20l1.1-6.2L3 9.4l6.2-.9z" fill="${BUTTER}" ${S}/>${face(12, 12.6, 0.75)}`),
  practica: svg(`<path d="M4.2 19.8l1.1-4.5L15.6 5a2.2 2.2 0 0 1 3.1 0l.3.3a2.2 2.2 0 0 1 0 3.1L8.7 18.7z" fill="${MINT}" ${S}/><path d="M14 6.6l3.4 3.4" ${S}/><path d="M5.3 15.3l3.4 3.4" ${S}/>${heart(6.5, 4.2, 0.7)}`),
  gramatica: svg(`<path d="M12 6.8C9.3 5 6.3 4.8 3 6v12.6c3.3-1.2 6.3-1 9 .8z" fill="${LILAC}" ${S}/><path d="M12 6.8c2.7-1.8 5.7-2 9-.8v12.6c-3.3-1.2-6.3-1-9 .8z" fill="${PINK}" ${S}/>${heart(16.5, 10, 0.75)}`),
  vocabulario: svg(`<rect x="7" y="3" width="13" height="10" rx="2.5" fill="${SKY}" ${S} transform="rotate(8 13.5 8)"/><rect x="3.5" y="8" width="14" height="12" rx="2.8" fill="${BUTTER}" ${S}/>${face(10.5, 13.6, 0.85)}`),
  escritura: svg(`<rect x="3" y="6" width="18" height="13.5" rx="3" fill="${PINK}" ${S}/><path d="M3.8 7.3l8.2 6.3 8.2-6.3" fill="none" ${S}/>${heart(12, 14.6, 0.75)}`),
  conversacion: svg(`<path d="M4 7a3.4 3.4 0 0 1 3.4-3.4h9.2A3.4 3.4 0 0 1 20 7v6.4a3.4 3.4 0 0 1-3.4 3.4h-5.4l-4.6 3.6v-3.6h-.2A3.4 3.4 0 0 1 4 13.4z" fill="${MINT}" ${S}/>${face(12, 9.8)}`),
  recursos: svg(`<path d="M4.6 14.5V12a7.4 7.4 0 0 1 14.8 0v2.5" fill="none" ${S}/><rect x="2.8" y="13" width="4.6" height="7" rx="2.2" fill="${LILAC}" ${S}/><rect x="16.6" y="13" width="4.6" height="7" rx="2.2" fill="${LILAC}" ${S}/>${heart(12, 14, 0.75)}`),
  ajustes: svg(`<circle cx="12" cy="12" r="8.1" fill="none" stroke="currentColor" stroke-width="2.6" stroke-dasharray="2.6 3.7"/><circle cx="12" cy="12" r="6.6" fill="${BUTTER}" ${S}/>${face(12, 11.6, 0.8)}`),
  cuenta: svg(`<ellipse cx="8.6" cy="6.6" rx="2.2" ry="4.6" fill="#fff" ${S}/><ellipse cx="15.4" cy="6.6" rx="2.2" ry="4.6" fill="#fff" ${S}/><ellipse cx="8.6" cy="6.9" rx=".9" ry="2.7" fill="${PINK}"/><ellipse cx="15.4" cy="6.9" rx=".9" ry="2.7" fill="${PINK}"/><circle cx="12" cy="14.6" r="6.8" fill="#fff" ${S}/>${face(12, 14.6)}`),
  admin: svg(`<path d="M3.6 18.5L2.8 8.2l5 3.8L12 5.5l4.2 6.5 5-3.8-.8 10.3z" fill="${BUTTER}" ${S}/><circle cx="12" cy="14.6" r="1.3" fill="${ROSE}"/><circle cx="7.4" cy="15.2" r="1" fill="${LILAC}"/><circle cx="16.6" cy="15.2" r="1" fill="${MINT}"/>`),
  fondo: svg(`<rect x="3" y="4.5" width="18" height="15" rx="3.2" fill="${SKY}" ${S}/><circle cx="16.4" cy="9" r="1.9" fill="${BUTTER}" ${S}/><path d="M3.4 17l5-5.2 4 4 2.4-2.4 5.8 5.4" fill="${MINT}" ${S}/>`),
  book: svg(`<path d="M2.5 6.2c2.6-1.3 5.6-1.3 8.5.4v12.6c-2.9-1.7-5.9-1.7-8.5-.4z" fill="${PINK}" ${S}/><path d="M11 6.6c1-.6 2-.9 3-1.1" ${S}/><path d="M19.5 12.3v6.5c-2.9-1.3-5.8-1.3-8.5.4" fill="${LILAC}" ${S}/><path d="M20.3 2.6l1.6 1.6-6.4 6.4-2.3.7.7-2.3z" fill="${BUTTER}" ${S}/>`),
};

// Pegatinas decorativas (más grandes, sin trazo de texto)
export const STICKERS = {
  heart: `<svg viewBox="0 0 32 32">${heart(16, 13, 2.6, "#ff9cc2")}</svg>`,
  star: `<svg viewBox="0 0 32 32"><path d="M16 3.5l3.7 7.6 8.3 1.2-6 5.9 1.4 8.3L16 22.6l-7.4 3.9 1.4-8.3-6-5.9 8.3-1.2z" fill="#ffe68a" stroke="#e0a84a" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  cloud: `<svg viewBox="0 0 40 28"><path d="M11 24a7 7 0 0 1-.6-14A9 9 0 0 1 27.6 8 7.5 7.5 0 0 1 30 24z" fill="#fff" stroke="#c9b8e8" stroke-width="1.6" stroke-linejoin="round"/><circle cx="16" cy="17" r="1" fill="#7a6690"/><circle cx="23" cy="17" r="1" fill="#7a6690"/><path d="M18.4 19.2q1.1 1 2.2 0" fill="none" stroke="#7a6690" stroke-width="1.2" stroke-linecap="round"/><ellipse cx="13.6" cy="19" rx="1.3" ry=".8" fill="#ff9cc2"/><ellipse cx="25.4" cy="19" rx="1.3" ry=".8" fill="#ff9cc2"/></svg>`,
  bunny: `<svg viewBox="0 0 40 40"><ellipse cx="14" cy="11" rx="4" ry="9" fill="#fff" stroke="#d6b8cc" stroke-width="1.6"/><ellipse cx="26" cy="11" rx="4" ry="9" fill="#fff" stroke="#d6b8cc" stroke-width="1.6"/><ellipse cx="14" cy="11.5" rx="1.7" ry="5.5" fill="#ffc2d8"/><ellipse cx="26" cy="11.5" rx="1.7" ry="5.5" fill="#ffc2d8"/><ellipse cx="20" cy="27" rx="12" ry="10" fill="#fff" stroke="#d6b8cc" stroke-width="1.6"/><circle cx="15.6" cy="26" r="1.3" fill="#5a4560"/><circle cx="24.4" cy="26" r="1.3" fill="#5a4560"/><path d="M18.6 28.8q1.4 1.2 2.8 0" fill="none" stroke="#5a4560" stroke-width="1.3" stroke-linecap="round"/><ellipse cx="12.4" cy="29.4" rx="2" ry="1.2" fill="#ffb3cf"/><ellipse cx="27.6" cy="29.4" rx="2" ry="1.2" fill="#ffb3cf"/></svg>`,
  strawberry: `<svg viewBox="0 0 32 32"><path d="M16 29c-6-2.6-10.5-8.6-10-14.2C6.3 11 10.6 9.4 16 9.4s9.7 1.6 10 5.4c.5 5.6-4 11.6-10 14.2z" fill="#ff8fa3" stroke="#d9607a" stroke-width="1.5" stroke-linejoin="round"/><path d="M10.5 10c1.6-3 3.6-4.5 5.5-4.5s3.9 1.5 5.5 4.5c-1.8.8-3.6 1.1-5.5 1.1s-3.7-.3-5.5-1.1z" fill="#9ad9a8" stroke="#5fae75" stroke-width="1.4" stroke-linejoin="round"/><g fill="#fff3b0"><circle cx="12" cy="16" r=".9"/><circle cx="20" cy="16" r=".9"/><circle cx="16" cy="19.5" r=".9"/><circle cx="12.6" cy="22.4" r=".9"/><circle cx="19.4" cy="22.4" r=".9"/></g></svg>`,
  sparkle: `<svg viewBox="0 0 24 24"><path d="M12 2c.9 5.2 2.8 7.1 8 8-5.2.9-7.1 2.8-8 8-.9-5.2-2.8-7.1-8-8 5.2-.9 7.1-2.8 8-8z" fill="#c9b8ff" stroke="#9c86e0" stroke-width="1.2" stroke-linejoin="round"/></svg>`,
};
