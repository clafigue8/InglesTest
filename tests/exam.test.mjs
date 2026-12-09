import { test } from "node:test";
import assert from "node:assert/strict";
import { hoursToLevel, examPlan } from "../js/practice.js";

test("hoursToLevel adds the rest of the current level and the full levels in between", () => {
  assert.equal(hoursToLevel(0, "B2"), 100);   // middle of B1 → half of 200 h
  assert.equal(hoursToLevel(0, "C1"), 300);   // + all of B2
  assert.equal(hoursToLevel(2, "B2"), 0);     // already B2
});

test("examPlan picks the pace that is enough and flags impossible dates", () => {
  const today = new Date(2026, 11, 9);
  const ok = examPlan({ date: "2027-06-12", today, hoursLeft: 90, unitsLeft: 8 });
  assert.equal(ok.days, 185); assert.equal(ok.verdict, "ok"); assert.ok(ok.reviewWeeks);
  assert.equal(examPlan({ date: "2027-03-10", today, hoursLeft: 98, unitsLeft: 8 }).verdict, "intensivo");
  assert.equal(examPlan({ date: "2027-01-10", today, hoursLeft: 450, unitsLeft: 8 }).verdict, "dificil");
  assert.equal(examPlan({ date: "2026-12-01", today, hoursLeft: 10, unitsLeft: 8 }).verdict, "pasado");
  assert.equal(examPlan({ date: "2027-06-12", today, hoursLeft: null, unitsLeft: 8 }).verdict, null);
});
