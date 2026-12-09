// Comprueba el curso de francés: datos completos y corrección de respuestas.
import test from "node:test";
import assert from "node:assert/strict";
import * as fr from "../js/lang/fr.js";
import * as en from "../js/lang/en.js";
import * as X from "../js/practice.js";

test("francés: mismo formato que el inglés y datos completos", () => {
  for (const k of ["PHASES", "G", "V", "V2", "TR", "CATS", "PROMPTS", "SCENES", "BANK", "LANG"]) assert.ok(fr[k], k);
  assert.equal(fr.G.length, 16);
  assert.equal(fr.TR.length, fr.G.length);
  assert.equal(fr.PHASES.flatMap((p) => p.weeks).length, 16);
  for (const w of fr.PHASES.flatMap((p) => p.weeks)) assert.ok(fr.G[w.g], "tema de la unidad " + w.t);
  for (const g of fr.G) for (const q of g.q) { assert.equal(q[1].length, 3, g.t); assert.ok(q[0].includes("___"), q[0]); }
  for (const it of fr.BANK) { assert.equal(it.opts.length, 4, it.q); assert.equal(new Set(it.opts).size, 4, it.q); if (it.t != null) assert.ok(fr.G[it.t]); }
  for (const lv of ["A1", "A2", "B1", "B2", "C1", "C2"]) assert.ok(fr.BANK.filter((i) => i.lvl === lv).length >= 4, lv);
  for (const v of fr.V) assert.ok(fr.CATS.includes(v[0]), v[1]);
  for (const k of Object.keys(en.LANG)) if (typeof en.LANG[k] !== "function") assert.ok(k in fr.LANG, "LANG." + k);
});

test("francés: acepta respuestas sin tildes y avisa", () => {
  X.setLang("fr");
  try {
    assert.ok(X.isAccepted("je suis contente que tu sois la", ["Je suis contente que tu sois là."]));
    assert.equal(X.accentHint("je suis contente que tu sois la", ["Je suis contente que tu sois là."]), "Je suis contente que tu sois là.");
    assert.equal(X.accentHint("Je suis contente que tu sois là", ["Je suis contente que tu sois là."]), null);
    assert.ok(X.isAccepted("Est ce que tu as faim", ["Est-ce que tu as faim ?"]));
    assert.ok(X.isAccepted("Dis moi ce que tu veux", ["Dis-moi ce que tu veux."]));
    assert.ok(!X.isAccepted("Je suis content", ["Je suis contente."]));
    for (const list of fr.TR) for (const t of list) for (const a of t.en) assert.ok(X.isAccepted(a, t.en));
  } finally { X.setLang("en"); }
  assert.ok(X.isAccepted("I've been there", ["I have been there."]));
});
