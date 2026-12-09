import { test } from "node:test";
import assert from "node:assert/strict";
import * as FE from "../js/lang/fe.js";
import * as FR from "../js/lang/fr.js";

const spanish = /[ñ¿¡]|\b(el|los|las|del|para|con|una)\b/i;

test("French for English speakers: complete course, explained in English", () => {
  assert.equal(FE.PHASES.length, 4);
  assert.equal(FE.G.length, FR.G.length);
  FE.G.forEach((g, i) => {
    assert.equal(g.q.length, FR.G[i].q.length);
    assert.ok(!spanish.test(g.t + g.rule + g.trap), g.t);
    g.q.forEach((q) => assert.ok(q[2] && !spanish.test(q[2]), q[2]));
  });
  FE.TR.flat().forEach((t) => { assert.ok(t.es && !spanish.test(t.es), t.es); assert.ok(t.en.length); });
  [...FE.V, ...FE.V2].forEach((v) => assert.ok(v[2] && !spanish.test(v[2]), v[1]));
  FE.LANG.quotes.forEach((q) => assert.ok(!spanish.test(q[1]), q[1]));
  FE.SCENES.forEach((s) => assert.ok(!spanish.test(s[0]), s[0]));
  assert.equal(FE.LANG.code, "fe");
});
