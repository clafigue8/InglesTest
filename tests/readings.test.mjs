import { test } from "node:test";
import assert from "node:assert/strict";
import * as EN from "../js/lang/en.js";
import * as FR from "../js/lang/fr.js";
import * as FE from "../js/lang/fe.js";

test("readings: every course has readings and every answer is proven by the text", () => {
  for (const L of [EN, FR, FE]) {
    assert.ok(L.READINGS.length >= 12);
    const ids = new Set();
    for (const r of L.READINGS) {
      assert.ok(!ids.has(r.id), r.id); ids.add(r.id);
      assert.match(r.lvl, /^(A1|A2|B1|B2|C1|C2)$/);
      assert.equal(r.q.length, 4, r.id);
      for (const [stmt, ok, proof] of r.q) {
        assert.equal(typeof stmt, "string"); assert.equal(typeof ok, "boolean");
        assert.ok(r.text.includes(proof), r.id + ": «" + proof + "» is not in the text");
      }
      const t = r.q.filter((q) => q[1]).length;
      assert.ok(t >= 1 && t <= 3, r.id + ": mix true and false");
    }
  }
});
