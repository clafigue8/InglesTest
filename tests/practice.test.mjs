// Comprueba la lógica de práctica. Ejecuta: node tests/practice.test.mjs
import * as X from "../js/practice.js";

let failed = 0;
function check(name, cond) {
  console.log(`${cond ? "OK " : "ERR"} ${name}`);
  if (!cond) failed++;
}

check("acepta contracciones", X.isAccepted("I've lived here since 2019", ["I have lived here since 2019."]));
check("acepta sin contracción frente a contracción", X.isAccepted("She does not like coffee", ["She doesn't like coffee."]));
check("ignora mayúsculas y puntuación", X.isAccepted("never have i seen such a mess", ["Never have I seen such a mess!"]));
check("'d como would", X.isAccepted("I'd call him if I knew his number", ["I would call him if I knew his number."]));
check("'d como had", X.isAccepted("If I'd known, I'd have told you", ["If I had known, I would have told you."]));
check("rechaza tiempo verbal incorrecto", !X.isAccepted("I live here since 2019", ["I have lived here since 2019."]));

const d = X.compareWords("She has worked here since May", "She worked here since may");
check("detecta palabra que falta", d.tokens.some((t) => t.w === "has" && t.s === "missing"));
check("puntuación parcial", d.score > 0.6 && d.score < 1);
check("frase idéntica puntúa 1", X.compareWords("I enjoy reading.", "i enjoy reading").score === 1);

let q = [];
const today = 1000;
X.addMistake(q, { key: "g:0:1", kind: "g", ref: [0, 1] }, today);
check("error nuevo vence mañana", q[0].due === today + 1);
check("no vence hoy", X.dueItems(q, today).length === 0 && X.dueItems(q, today + 1).length === 1);
X.gradeReview(q, "g:0:1", true, today + 1);
check("acierto espacia a 3 días", q[0].due === today + 1 + 3);
X.gradeReview(q, "g:0:1", false, today + 4);
check("fallo vuelve a mañana", q[0].due === today + 5 && q[0].step === 0);
for (let k = 0; k < X.INTERVALS.length; k++) X.gradeReview(q, "g:0:1", true, today + 10 + k);
check("tras todos los aciertos sale de la cola", q.length === 0);

const h = X.hoursToNext(0);
check("B1 a mitad de banda necesita ~100 h para B2", h.from === "B1" && h.to === "B2" && h.hours === 100);
check("C2 no tiene siguiente nivel", X.hoursToNext(4).to === null);
check("intensivo es 4 veces más rápido", X.weeksNeeded(150, "estandar") === 40 && X.weeksNeeded(150, "intensivo") === 10);
check("descuenta horas registradas", X.weeksNeeded(150, "intensivo", 60) === 6);

process.exit(failed ? 1 : 0);
