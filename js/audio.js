// Audio grabado con voz neuronal (tools/gen-audio.py). Si un texto no tiene grabación, se usa la voz del dispositivo.
let SET = null, DIR = "", cur = null;

export async function loadAudio(speech) {
  const lang = String(speech || "").slice(0, 2).toLowerCase();
  try { const m = await import("./audio/" + lang + ".js"); SET = new Set(m.HASHES); DIR = "assets/audio/" + lang + "/"; }
  catch (e) { SET = null; }
}

const norm = t => String(t || "").replace(/\s+/g, " ").trim();
export function hashText(t) {
  let h = 0x811c9dc5;
  for (const b of new TextEncoder().encode(norm(t))) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(36);
}
export function hasAudio(t) { return !!(SET && SET.has(hashText(t))); }

export function stopAudio() { if (cur) { try { cur.pause(); } catch (e) {} cur = null; } }

/** Reproduce una lista de textos grabados, uno detrás de otro. rate: 1 normal, 0.75 lento. */
export function playRecorded(texts, rate, onFail) {
  stopAudio();
  const list = texts.map(norm).filter(Boolean);
  let i = 0;
  const next = () => {
    if (i >= list.length) { cur = null; return; }
    const a = new Audio(DIR + hashText(list[i++]) + ".m4a");
    a.preservesPitch = true; a.playbackRate = rate || 1;
    a.onended = next;
    a.onerror = () => { cur = null; if (onFail) onFail(list.slice(i - 1)); };
    cur = a;
    const p = a.play(); if (p && p.catch) p.catch(() => { if (cur === a && onFail) { cur = null; onFail(list.slice(i - 1)); } });
  };
  next();
}
