// Test de nivel adaptativo (Computerized Adaptive Testing).
//
// Cada pregunta tiene una dificultad `b` en una escala continua donde
// A1≈-2.5, A2≈-1.25, B1≈0, B2≈1.25, C1≈2.5, C2≈3.75. La habilidad del estudiante (θ)
// se estima con un modelo de respuesta al ítem de 3 parámetros:
//   P(acierto | θ) = c + (1 - c) / (1 + e^(-a(θ - b)))
// donde `c` es la probabilidad de acertar al azar (1 de 4 opciones).
// Así, acertar una pregunta difícil sube más la estimación que acertar una fácil,
// fallar una fácil la baja mucho, y un acierto sospechoso de azar pesa menos.
// «No lo sé» se trata como fallo sin azar posible: es más informativo que adivinar.
//
// La estimación es bayesiana (EAP sobre una rejilla): se parte de la
// autoevaluación inicial y cada respuesta actualiza la distribución.
// La siguiente pregunta es la que más información aporta en la habilidad
// estimada, alternando destrezas. El test para cuando la estimación es precisa.

export const A = 1.3;            // discriminación
export const C = 0.25;           // azar con 4 opciones
export const MIN_ITEMS = 10;
export const MAX_ITEMS = 20;
export const TARGET_SD = 0.5;    // precisión con la que se da por terminado
export const LEVEL_CUTS = [-1.875, -0.625, 0.625, 1.875, 3.125]; // A1|A2|B1|B2|C1|C2
export const LEVEL_NAMES = ["A1", "A2", "B1", "B2", "C1", "C2"];
export const SKILL_NAMES = { gramatica: "Gramática", vocabulario: "Vocabulario", lectura: "Comprensión lectora" };

const GRID = [];
for (let x = -4; x <= 5.0001; x += 0.05) GRID.push(+x.toFixed(2));

function logistic(z) { return 1 / (1 + Math.exp(-z)); }

/** Probabilidad de acierto según el modelo. */
export function pCorrect(theta, b, c = C) {
  return c + (1 - c) * logistic(A * (theta - b));
}

/** Información de Fisher de una pregunta en θ (cuánto ayuda a precisar). */
export function information(theta, b) {
  const p = pCorrect(theta, b);
  return A * A * ((p - C) ** 2 / (1 - C) ** 2) * ((1 - p) / p);
}

/**
 * Distribución posterior sobre la rejilla.
 * @param {Array<{b:number, result:"ok"|"wrong"|"dontknow"}>} responses
 * @param {number} priorMean
 * @param {number} priorSd
 */
export function posterior(responses, priorMean = 0, priorSd = 1.25) {
  const w = GRID.map((t) => Math.exp(-0.5 * ((t - priorMean) / priorSd) ** 2));
  for (const r of responses) {
    for (let i = 0; i < GRID.length; i++) {
      const t = GRID[i];
      let L;
      if (r.result === "ok") L = pCorrect(t, r.b);
      else if (r.result === "dontknow") L = 1 - logistic(A * (t - r.b)); // sin azar
      else L = 1 - pCorrect(t, r.b);
      w[i] *= L;
    }
  }
  const sum = w.reduce((a, v) => a + v, 0) || 1;
  return w.map((v) => v / sum);
}

/** Media y desviación típica de la posterior. */
export function estimate(responses, priorMean, priorSd) {
  const post = posterior(responses, priorMean, priorSd);
  let mean = 0;
  post.forEach((p, i) => { mean += p * GRID[i]; });
  let v = 0;
  post.forEach((p, i) => { v += p * (GRID[i] - mean) ** 2; });
  return { theta: mean, sd: Math.sqrt(v), post };
}

/** Nivel MCER de una θ, con «+» en el tercio alto de A2, B1, B2 y C1. */
export function levelOf(theta) {
  let i = 0;
  while (i < LEVEL_CUTS.length && theta >= LEVEL_CUTS[i]) i++;
  const name = LEVEL_NAMES[i];
  const lo = i === 0 ? -Infinity : LEVEL_CUTS[i - 1];
  const hi = i === LEVEL_CUTS.length ? Infinity : LEVEL_CUTS[i];
  const plus = isFinite(lo) && isFinite(hi) && theta >= lo + (2 / 3) * (hi - lo);
  return { index: i, base: name, name: name + (plus ? "+" : "") };
}

/** Probabilidad (0–1) de que el nivel real sea el estimado. */
export function confidence(post, levelIndex) {
  const lo = levelIndex === 0 ? -Infinity : LEVEL_CUTS[levelIndex - 1];
  const hi = levelIndex === LEVEL_CUTS.length ? Infinity : LEVEL_CUTS[levelIndex];
  let m = 0;
  post.forEach((p, i) => { if (GRID[i] >= lo && GRID[i] < hi) m += p; });
  return m;
}

/**
 * Elige la siguiente pregunta: máxima información en la θ actual,
 * penalizando repetir destreza o tema, con un poco de azar entre las 3 mejores.
 */
export function nextItem(bank, asked, theta, rnd = Math.random) {
  const used = new Set(asked.map((a) => a.idx));
  const lastSkills = asked.slice(-2).map((a) => bank[a.idx].skill);
  const usedTopics = new Set(asked.map((a) => bank[a.idx].t).filter((t) => t != null));
  const scored = [];
  bank.forEach((it, idx) => {
    if (used.has(idx)) return;
    let s = information(theta, it.b);
    if (lastSkills.length === 2 && lastSkills.every((k) => k === it.skill)) s *= 0.55;
    else if (lastSkills[lastSkills.length - 1] === it.skill) s *= 0.85;
    if (it.t != null && usedTopics.has(it.t)) s *= 0.8;
    scored.push({ idx, s });
  });
  scored.sort((x, y) => y.s - x.s);
  const top = scored.slice(0, 3);
  if (!top.length) return -1;
  return top[Math.floor(rnd() * top.length)].idx;
}

/** ¿Se puede terminar ya? */
export function shouldStop(n, sd, opts = {}) {
  const min = opts.min ?? MIN_ITEMS, max = opts.max ?? MAX_ITEMS, target = opts.target ?? TARGET_SD;
  return n >= max || (n >= min && sd <= target);
}

/** Control semanal: test corto que parte de la última estimación. */
export const WEEKLY = { min: 8, max: 12, target: 0.55, priorSd: 0.8 };

/** Semana del plan en la que conviene empezar según θ. */
export function startWeekFor(theta) {
  const lv = levelOf(theta);
  switch (lv.name) {
    case "A1": case "A2": case "A2+": return 1;
    case "B1": return 3;
    case "B1+": return 5;
    case "B2": return 9;
    case "B2+": return 11;
    case "C1": return 13;
    case "C1+": return 15;
    default: return 16; // C2
  }
}

/**
 * Resultado completo a partir de las respuestas.
 * @param {Array} bank
 * @param {Array<{idx:number, result:string}>} asked
 * @param {{mean:number, sd:number}} prior
 */
export function summarize(bank, asked, prior) {
  const resp = asked.map((a) => ({ b: bank[a.idx].b, result: a.result }));
  const est = estimate(resp, prior.mean, prior.sd);
  const lv = levelOf(est.theta);
  const conf = confidence(est.post, lv.index);

  // Destrezas: estimación por destreza, con la global como punto de partida (pocas preguntas por destreza).
  const skills = {};
  for (const k of Object.keys(SKILL_NAMES)) {
    const r = asked.filter((a) => bank[a.idx].skill === k).map((a) => ({ b: bank[a.idx].b, result: a.result }));
    if (!r.length) continue;
    const e = estimate(r, est.theta, 0.9);
    skills[k] = { level: levelOf(e.theta).name, theta: e.theta, n: r.length, ok: r.filter((x) => x.result === "ok").length };
  }

  // Temas a reforzar: fallos o «no lo sé» en preguntas que, por tu nivel, deberías acertar.
  const weak = [];
  for (const a of asked) {
    const it = bank[a.idx];
    if (it.t == null || a.result === "ok") continue;
    if (pCorrect(est.theta, it.b) >= 0.6 && !weak.includes(it.t)) weak.push(it.t);
  }

  // Coherencia: cuántas respuestas fueron «sorprendentes» para el modelo (posible azar o despiste).
  let surprises = 0;
  for (const a of asked) {
    const p = pCorrect(est.theta, bank[a.idx].b);
    if ((a.result === "ok" && p < 0.35) || (a.result !== "ok" && p > 0.85)) surprises++;
  }

  return {
    theta: +est.theta.toFixed(2),
    sd: +est.sd.toFixed(2),
    level: lv.name,
    levelIndex: lv.index,
    confidence: Math.round(conf * 100),
    startWeek: startWeekFor(est.theta),
    skills,
    weak,
    surprises,
    n: asked.length,
    correct: asked.filter((a) => a.result === "ok").length,
  };
}
