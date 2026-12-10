import test from "node:test";
import assert from "node:assert/strict";
import { hashText } from "../js/audio.js";

test("el hash del audio coincide con el de tools/gen-audio.py", () => {
  assert.equal(hashText("I have been to London three times."), "1do3m73");
  assert.equal(hashText("  I lost my keys   yesterday. "), "1itmoju");
});
