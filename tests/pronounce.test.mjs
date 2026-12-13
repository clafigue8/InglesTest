import test from "node:test";
import assert from "node:assert/strict";
import { pronounceScore, setLang } from "../js/practice.js";

test("pronunciación: marca las palabras que no se entendieron", () => {
  setLang("en");
  const r = pronounceScore("I'm tired, so I went home.", "I am tired so I want home");
  assert.deepEqual(r.words.map((x) => x.ok), [true, true, true, true, false, true]);
  assert.equal(Math.round(r.score * 100), 83);
});
test("pronunciación: las palabras de más no restan", () => {
  setLang("en");
  assert.equal(pronounceScore("Good morning.", "uh good morning everyone").score, 1);
});
test("pronunciación en francés: sin tildes ni mayúsculas", () => {
  setLang("fr");
  assert.equal(pronounceScore("J'ai déjà mangé.", "j'ai deja mange").score, 1);
  setLang("en");
});
