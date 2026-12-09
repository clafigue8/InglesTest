// Interfaz en otro idioma sin tocar cada texto del código: los textos en español que aparecen en pantalla
// (y en placeholder, title, aria-label, confirm y alert) se sustituyen por su traducción, también los que
// se añaden después. Se aplica por fragmentos, de más largo a más corto, respetando los límites de palabra.
let dict = null, re = null;

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Traduce un texto (o lo devuelve igual si la interfaz está en español). */
export function tr(s) {
  if (!re || !s) return s;
  return s.replace(re, (m) => dict[m]);
}

const ATTRS = ["placeholder", "title", "aria-label"];
function fixNode(n) {
  if (n.nodeType === 3) { const v = tr(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; return; }
  if (n.nodeType !== 1 || n.tagName === "SCRIPT" || n.tagName === "STYLE" || n.tagName === "TEXTAREA") return;
  for (const a of ATTRS) if (n.hasAttribute(a)) { const v = n.getAttribute(a), t = tr(v); if (t !== v) n.setAttribute(a, t); }
  if (n.tagName === "svg") return;
  for (let c = n.firstChild; c; c = c.nextSibling) fixNode(c);
}

/** Activa la interfaz traducida con un diccionario {español: traducción}. */
export function startUI(lang, table) {
  dict = table;
  const keys = Object.keys(table).sort((a, b) => b.length - a.length);
  re = new RegExp(keys.map((k) => (/^\p{L}/u.test(k) ? "(?<!\\p{L})" : "") + esc(k) + (/\p{L}$/u.test(k) ? "(?!\\p{L})" : "")).join("|"), "gu");
  document.documentElement.lang = lang;
  fixNode(document.body);
  document.title = tr(document.title);
  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === "characterData") fixNode(m.target);
      else if (m.type === "attributes") fixNode(m.target);
      else m.addedNodes.forEach(fixNode);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  const c = window.confirm.bind(window), a = window.alert.bind(window);
  window.confirm = (s) => c(tr(s));
  window.alert = (s) => a(tr(s));
}
