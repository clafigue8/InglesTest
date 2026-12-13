// Lógica de práctica sin interfaz: comprobar respuestas escritas, comparar palabra a palabra,
// programar el repaso de errores y estimar las horas reales para subir de nivel.

/* ---------- Comprobar frases escritas ---------- */

const CONTRACTIONS = [
  [/\bwon't\b/g, "will not"], [/\bcan't\b/g, "can not"], [/\bcannot\b/g, "can not"], [/\bshan't\b/g, "shall not"],
  [/n't\b/g, " not"], [/'m\b/g, " am"], [/'re\b/g, " are"], [/'ve\b/g, " have"], [/'ll\b/g, " will"],
];

// Ortografía británica → americana. Se aplica a la respuesta y a las aceptadas, así que
// «colour» y «color» cuentan igual. El curso enseña inglés americano, pero no castiga la otra.
const UK_US = {
  colour: "color", colours: "colors", favourite: "favorite", favourites: "favorites", favour: "favor",
  honour: "honor", humour: "humor", labour: "labor", neighbour: "neighbor", neighbours: "neighbors",
  neighbourhood: "neighborhood", neighbourhoods: "neighborhoods", behaviour: "behavior", flavour: "flavor",
  centre: "center", centres: "centers", theatre: "theater", theatres: "theaters", metre: "meter",
  metres: "meters", litre: "liter", litres: "liters", programme: "program", programmes: "programs",
  grey: "gray", jewellery: "jewelry", catalogue: "catalog", dialogue: "dialog", defence: "defense",
  licence: "license", offence: "offense", cheque: "check", tyre: "tire", tyres: "tires", mum: "mom",
  learnt: "learned", dreamt: "dreamed", spelt: "spelled", burnt: "burned", whilst: "while", amongst: "among",
  enrol: "enroll", sceptic: "skeptic", sceptics: "skeptics", sceptical: "skeptical", plough: "plow", aeroplane: "airplane", moustache: "mustache", pyjamas: "pajamas", fulfil: "fulfill", practise: "practice", practised: "practiced", practising: "practicing",
};
for (const [uk, us] of [["travel", "traveled"], ["cancel", "canceled"], ["model", "modeled"], ["label", "labeled"]]) {
  const b = uk + "l";
  UK_US[b + "ed"] = us; UK_US[b + "ing"] = us.replace(/ed$/, "ing"); UK_US[b + "er"] = us.replace(/ed$/, "er"); UK_US[b + "ers"] = us.replace(/ed$/, "ers");
}
for (const root of ["realis", "organis", "recognis", "apologis", "memoris", "criticis", "summaris", "prioritis", "minimis", "maximis", "emphasis", "specialis", "personalis", "familiaris", "socialis", "visualis", "analys", "paralys"]) {
  const us = root.replace(/s$/, "z");
  for (const end of ["e", "es", "ed", "ing", "ation", "ations"]) UK_US[root + end] = us + end;
}
const usSpelling = (t) => t.replace(/[a-z]+/g, (w) => UK_US[w] || w);

let LANG = "en";
/** Idioma de las respuestas: "en" desarrolla contracciones; "fr" acepta respuestas sin tildes. */
export function setLang(code) { LANG = code || "en"; }

const stripAccents = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").replace(/æ/g, "ae");

/** Minúsculas, sin puntuación ni guiones, con contracciones desarrolladas (inglés) o sin tildes (francés). */
export function normalize(s, keepAccents = false) {
  let t = String(s || "").toLowerCase().replace(/[’‘`´]/g, "'");
  if (LANG === "en") { for (const [re, rep] of CONTRACTIONS) t = t.replace(re, rep); t = usSpelling(t); }
  if (LANG !== "en" && !keepAccents) t = stripAccents(t);
  t = t.replace(/[.,!?;:"“”«»()¿¡]/g, " ").replace(/\s-\s|-/g, " ").replace(/\s+/g, " ").trim();
  return t;
}

/** En francés: la respuesta se acepta sin tildes, pero devuelve la versión correcta si faltaba alguna. */
export function accentHint(answer, accepted) {
  if (LANG === "en") return null;
  const got = normalize(answer, true);
  if (accepted.some((a) => normalize(a, true) === got)) return null;
  const m = accepted.find((a) => normalize(a) === normalize(answer));
  return m || null;
}

/** Variantes de una frase para 'd (would/had), que es ambiguo. */
function variants(s) {
  let out = [normalize(s)];
  // Cada 'd puede ser would o had por separado («If I'd known, I'd have told you»). Máximo 4 apariciones.
  for (let k = 0; LANG === "en" && k < 4 && out.some((x) => /'d\b/.test(x)); k++) {
    out = out.flatMap((x) => (/'d\b/.test(x) ? [x.replace(/'d\b/, " would"), x.replace(/'d\b/, " had")] : [x]));
  }
  return out.map((x) => x.replace(/\s+/g, " ").trim());
}

/** ¿La respuesta coincide con alguna de las aceptadas? */
export function isAccepted(answer, accepted) {
  const got = variants(answer);
  return accepted.some((a) => variants(a).some((v) => got.includes(v)));
}

/**
 * Comparación palabra a palabra (subsecuencia común más larga).
 * Devuelve tokens {w, s} con s = "ok" | "missing" (faltó) | "extra" (sobra), y la puntuación 0–1.
 */
export function compareWords(expected, answer) {
  const e = normalize(expected).split(" ").filter(Boolean);
  const a = normalize(answer).split(" ").filter(Boolean);
  const L = Array.from({ length: e.length + 1 }, () => new Array(a.length + 1).fill(0));
  for (let i = e.length - 1; i >= 0; i--)
    for (let j = a.length - 1; j >= 0; j--)
      L[i][j] = e[i] === a[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = [];
  let i = 0, j = 0;
  while (i < e.length && j < a.length) {
    if (e[i] === a[j]) { out.push({ w: e[i], s: "ok" }); i++; j++; }
    else if (L[i + 1][j] >= L[i][j + 1]) { out.push({ w: e[i], s: "missing" }); i++; }
    else { out.push({ w: a[j], s: "extra" }); j++; }
  }
  while (i < e.length) out.push({ w: e[i++], s: "missing" });
  while (j < a.length) out.push({ w: a[j++], s: "extra" });
  const ok = out.filter((t) => t.s === "ok").length;
  const score = e.length ? ok / Math.max(e.length, a.length) : 0;
  return { tokens: out, score };
}

/** Busca la aceptada más parecida, para mostrar la diferencia. */
export function closest(answer, accepted) {
  let best = accepted[0], bestScore = -1;
  for (const a of accepted) {
    const s = compareWords(a, answer).score;
    if (s > bestScore) { best = a; bestScore = s; }
  }
  return best;
}

/* ---------- Repaso espaciado de errores ---------- */

// Días hasta el siguiente repaso tras cada acierto seguido.
export const INTERVALS = [1, 3, 7, 16, 35];

/** Número de día local (para comparar fechas sin horas). */
export function dayNumber(d = new Date()) {
  return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000);
}

/**
 * Añade (o reinicia) un error en la cola de repaso.
 * @param {Array} queue  [{key, kind, ref, step, due}]
 */
export function addMistake(queue, item, today = dayNumber()) {
  const found = queue.find((q) => q.key === item.key);
  if (found) { found.step = 0; found.due = today + INTERVALS[0]; found.lapses = (found.lapses || 0) + 1; return queue; }
  queue.push({ ...item, step: 0, due: today + INTERVALS[0], lapses: 0 });
  return queue;
}

/** Califica un repaso: si acierta, se espacia más; si falla, vuelve a mañana. Tras el último paso, sale de la cola. */
export function gradeReview(queue, key, ok, today = dayNumber()) {
  const i = queue.findIndex((q) => q.key === key);
  if (i < 0) return queue;
  const q = queue[i];
  if (ok) {
    q.step += 1;
    if (q.step >= INTERVALS.length) { queue.splice(i, 1); return queue; }
    q.due = today + INTERVALS[q.step];
  } else {
    q.step = 0; q.lapses = (q.lapses || 0) + 1; q.due = today + INTERVALS[0];
  }
  return queue;
}

export function dueItems(queue, today = dayNumber()) {
  return queue.filter((q) => q.due <= today);
}

/* ---------- Horas realistas ---------- */

// Horas de estudio aproximadas para subir cada nivel (estimaciones habituales de
// «guided learning hours»; el total real depende de la persona y de la exposición fuera del curso).
export const HOURS_PER_STEP = { A1: 100, A2: 180, B1: 200, B2: 200, C1: 250 };
const ORDER = ["A1", "A2", "B1", "B2", "C1", "C2"];
const CUTS = [-3.125, -1.875, -0.625, 0.625, 1.875, 3.125, 4.375]; // límites de cada banda

export const MODES = {
  estandar: { name: "Estándar", hoursPerWeek: 3.75, daily: "45 min, 5 días por semana", unitDays: 7 },
  intensivo: { name: "Intensivo", hoursPerWeek: 15, daily: "2 h 30 min, 6 días por semana", unitDays: 3.5 },
};

/**
 * Horas que faltan para el siguiente nivel según la habilidad estimada θ.
 * @returns {{from:string,to:string|null,hours:number}}
 */
export function hoursToNext(theta) {
  let i = 0;
  while (i < CUTS.length - 2 && theta >= CUTS[i + 1]) i++;
  const from = ORDER[i];
  if (from === "C2") return { from, to: null, hours: 0 };
  const frac = Math.min(0.95, Math.max(0, (theta - CUTS[i]) / (CUTS[i + 1] - CUTS[i])));
  return { from, to: ORDER[i + 1], hours: Math.round(HOURS_PER_STEP[from] * (1 - frac)) };
}

/**
 * Horas que faltan para llegar a un nivel concreto (p. ej. el del examen) desde la habilidad θ.
 * Suma lo que queda del nivel actual y los niveles completos intermedios. 0 si ya lo tienes.
 */
export function hoursToLevel(theta, target) {
  const t = ORDER.indexOf(target);
  let i = 0;
  while (i < CUTS.length - 2 && theta >= CUTS[i + 1]) i++;
  if (t <= i) return 0;
  const frac = Math.min(0.95, Math.max(0, (theta - CUTS[i]) / (CUTS[i + 1] - CUTS[i])));
  let h = HOURS_PER_STEP[ORDER[i]] * (1 - frac);
  for (let k = i + 1; k < t; k++) h += HOURS_PER_STEP[ORDER[k]];
  return Math.round(h);
}

/**
 * Plan hacia un examen: días y semanas que quedan, horas por semana necesarias y qué ritmo basta.
 * verdict: "ok" (basta el estándar) · "intensivo" (hace falta el intensivo) · "dificil" (ni con intensivo) · "pasado".
 */
export function examPlan({ date, today = new Date(), hoursLeft, unitsLeft }) {
  const d0 = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const [y, m, d] = date.split("-").map(Number);
  const days = Math.round((new Date(y, m - 1, d) - d0) / 864e5);
  if (days < 0) return { days, verdict: "pasado" };
  const weeks = Math.max(days / 7, 1 / 7);
  const perWeek = hoursLeft == null ? null : hoursLeft / weeks;
  const verdict = perWeek == null ? null : perWeek <= MODES.estandar.hoursPerWeek ? "ok" : perWeek <= MODES.intensivo.hoursPerWeek ? "intensivo" : "dificil";
  // Se dejan las 2 últimas semanas (si hay más de 4) para simulacros y repaso.
  const studyWeeks = weeks > 4 ? weeks - 2 : weeks;
  const unitsPerWeek = unitsLeft ? Math.ceil((unitsLeft / studyWeeks) * 10) / 10 : 0;
  return { days, weeks: Math.floor(weeks), perWeek: perWeek == null ? null : Math.round(perWeek * 10) / 10, verdict, unitsPerWeek, reviewWeeks: weeks > 4 };
}

/** Semanas necesarias a un ritmo dado, descontando las horas ya registradas. */
export function weeksNeeded(hoursLeft, mode, loggedHours = 0) {
  const left = Math.max(0, hoursLeft - loggedHours);
  return Math.ceil(left / MODES[mode].hoursPerWeek);
}

/**
 * Pronunciación: compara la frase objetivo con lo que entendió el reconocimiento de voz.
 * Devuelve cada palabra original de la frase con ok=true/false y la proporción de palabras entendidas.
 * Las palabras de más que oiga el reconocedor no restan (suele añadir muletillas o ruido).
 */
export function pronounceScore(target, heard) {
  const words = String(target || "").split(/\s+/).filter(Boolean);
  const tgt = [];
  words.forEach((w, wi) => normalize(w).split(" ").filter(Boolean).forEach((t) => tgt.push({ t, wi })));
  const a = normalize(heard).split(" ").filter(Boolean);
  const L = Array.from({ length: tgt.length + 1 }, () => new Array(a.length + 1).fill(0));
  for (let i = tgt.length - 1; i >= 0; i--)
    for (let j = a.length - 1; j >= 0; j--)
      L[i][j] = tgt[i].t === a[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const hit = new Array(tgt.length).fill(false);
  for (let i = 0, j = 0; i < tgt.length && j < a.length;) {
    if (tgt[i].t === a[j]) { hit[i] = true; i++; j++; }
    else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
  }
  const ok = words.map(() => true);
  tgt.forEach((x, i) => { if (!hit[i]) ok[x.wi] = false; });
  const scored = words.map((w, i) => ({ w, ok: ok[i] })).filter((x) => normalize(x.w));
  return { words: words.map((w, i) => ({ w, ok: ok[i] || !normalize(w) })), score: scored.length ? scored.filter((x) => x.ok).length / scored.length : 0 };
}
