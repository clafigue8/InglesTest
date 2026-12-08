// ¿Basta con dedicar tiempo? Mide cuánto contenido NUEVO ofrece el sitio y simula a un
// estudiante que sigue la rutina día a día hasta acumular las horas de un nivel.
// Uso: node tools/audit-content.mjs [es-modulo-de-datos] [estandar|intensivo]
const dataPath = process.argv[2] || "../js/lang/en.js";
const mode = process.argv[3] || "intensivo";
const D = await import(new URL(dataPath, import.meta.url));

// Minutos que lleva hacer bien cada tipo de ítem la primera vez (estimación prudente).
const MIN = { explicacion: 6, opcion: 0.5, frase: 1.5, dictado: 1.5, tarjeta: 1.5 /* 5 repasos Leitner */ };

// Inventario de contenido nuevo dentro del sitio
const dict = new Set();
D.TR.forEach((l) => l.forEach((t) => dict.add(t.en[0])));
D.G.forEach((g) => g.ex.forEach((e) => { if (!/→|"/.test(e)) dict.add(e.replace(/\s*\(.*?\)\s*/g, " ").trim()); }));
[...D.V, ...(D.V2 || [])].forEach((v) => { if (/^[A-ZÀ-Ý].*[.!?]$/.test(v[3])) dict.add(v[3]); });
const pools = {
  gramatica: D.G.length * MIN.explicacion + D.G.reduce((a, g) => a + g.q.length, 0) * MIN.opcion + D.TR.reduce((a, l) => a + l.length, 0) * MIN.frase,
  dictado: dict.size * MIN.dictado,
  tarjetas: (D.V.length + (D.V2 || []).length) * MIN.tarjeta,
};
const inside = Object.values(pools).reduce((a, b) => a + b, 0) / 60;

// Rutina diaria (minutos) según el modo
const R = mode === "intensivo"
  ? { repaso_tarjetas: 20, gramatica: 30, dictado: 20, escuchar_fuera: 30, leer_fuera: 30, escribir_conversar: 20, dias: 6 }
  : { repaso_tarjetas: 10, gramatica: 10, dictado: 10, escuchar_fuera: 0, leer_fuera: 0, escribir_conversar: 15, dias: 5 };

const left = { ...pools }, agotado = {};
const horas = { "contenido nuevo del sitio": 0, "repetir lo ya visto": 0, "fuera del sitio (escuchar/leer)": 0, "escribir/conversar (Claude)": 0 };
let dia = 0, total = 0;
const META = 200 * 60; // ~200 h para subir un nivel
while (total < META) {
  dia++;
  if (dia % 7 >= R.dias) continue; // días de descanso
  const use = (pool, m) => { const nuevo = Math.min(left[pool], m); left[pool] -= nuevo; if (left[pool] <= 0 && !agotado[pool]) agotado[pool] = dia;
    horas["contenido nuevo del sitio"] += nuevo; horas["repetir lo ya visto"] += m - nuevo; };
  use("gramatica", R.gramatica); use("dictado", R.dictado); use("tarjetas", R.repaso_tarjetas);
  horas["fuera del sitio (escuchar/leer)"] += R.escuchar_fuera + R.leer_fuera;
  horas["escribir/conversar (Claude)"] += R.escribir_conversar;
  total = Object.values(horas).reduce((a, b) => a + b, 0);
}
const sem = (d) => (d / 7).toFixed(1) + " semanas";
console.log(`Modo ${mode}: ${R.dias} días/semana, ${Object.values(R).slice(0, 6).reduce((a, b) => a + b, 0)} min/día`);
console.log(`Contenido nuevo dentro del sitio: ${inside.toFixed(1)} h (gramática ${(pools.gramatica / 60).toFixed(1)} h, dictado ${(pools.dictado / 60).toFixed(1)} h con ${dict.size} frases, tarjetas ${(pools.tarjetas / 60).toFixed(1)} h)`);
for (const [k, d] of Object.entries(agotado)) console.log(`  ${k}: se agota el día ${d} (${sem(d)})`);
console.log(`Para acumular 200 h: ${dia} días (${sem(dia)})`);
for (const [k, m] of Object.entries(horas)) console.log(`  ${k}: ${(m / 60).toFixed(0)} h (${Math.round((m / total) * 100)} %)`);
