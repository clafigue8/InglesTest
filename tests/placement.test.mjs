// Simula estudiantes con un nivel real conocido y comprueba que el test adaptativo lo detecta.
// Ejecuta: node tests/placement.test.mjs
import { BANK } from "../js/lang/en.js";
import * as P from "../js/placement.js";

function simulate(trueTheta, priorMean, answerFn) {
  const asked = [];
  let est = { theta: priorMean, sd: 1.25 };
  for (;;) {
    const idx = P.nextItem(BANK, asked, est.theta);
    if (idx < 0) break;
    asked.push({ idx, result: answerFn(trueTheta, BANK[idx]) });
    est = P.estimate(asked.map((a) => ({ b: BANK[a.idx].b, result: a.result })), priorMean, 1.25);
    if (P.shouldStop(asked.length, est.sd)) break;
  }
  return P.summarize(BANK, asked, { mean: priorMean, sd: 1.25 });
}
const modelAnswer = (t, it) => (Math.random() < P.pCorrect(t, it.b) ? "ok" : "wrong");
const guesser = () => (Math.random() < 0.25 ? "ok" : "wrong");

let failed = 0;
const N = 300;
for (const t of [-2.5, -1.2, 0, 1.2, 2.4, 3.7]) {
  let within1 = 0, items = 0;
  for (let k = 0; k < N; k++) {
    const r = simulate(t, [-2, -1, 0, 1, 2, 3][k % 6], modelAnswer);
    items += r.n;
    if (Math.abs(r.levelIndex - P.levelOf(t).index) <= 1) within1++;
  }
  const pct = (within1 / N) * 100;
  const ok = pct >= 90;
  if (!ok) failed++;
  console.log(`${ok ? "OK " : "ERR"} nivel real ${P.levelOf(t).base}: ±1 nivel en ${pct.toFixed(0)}% · ${(items / N).toFixed(1)} preguntas de media`);
}
let low = 0;
for (let k = 0; k < N; k++) if (simulate(0, 1, guesser).levelIndex <= 1) low++;
const gOk = low / N >= 0.9;
if (!gOk) failed++;
console.log(`${gOk ? "OK " : "ERR"} quien responde al azar queda en A1–A2 en ${((low / N) * 100).toFixed(0)}% de los casos`);
process.exit(failed ? 1 : 0);
