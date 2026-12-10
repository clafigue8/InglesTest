// Lista los textos que se graban con voz neuronal (tools/gen-audio.py).
// Uso: node tools/audio-texts.mjs en > lista.json   (en | fr | fe)
// Debe reproducir lo que la web reproduce: dictados (buildDict en app.js), lecturas y palabras de las tarjetas.
const code = process.argv[2];
const L = await import(new URL("../js/lang/" + code + ".js", import.meta.url));
const out = new Set();
const add = t => { t = String(t || "").replace(/\s+/g, " ").trim(); if (t) out.add(t); };
(L.TR || []).forEach(list => list.forEach(t => add(t.en[0])));
(L.G || []).forEach(g => g.ex.forEach(e => { if (/→|"/.test(e)) return; add(e.replace(/\s*\(.*?\)\s*/g, " ")); }));
for (const arr of [L.V2 || [], L.V || []]) arr.forEach(v => { add(v[1]); if (/^\p{Lu}.*[.!?]$/u.test(v[3])) add(v[3]); });
(L.READINGS || []).forEach(r => add(r.text));
console.log(JSON.stringify([...out]));
