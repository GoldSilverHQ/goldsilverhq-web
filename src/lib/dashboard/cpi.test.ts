import { test } from "node:test";
import assert from "node:assert/strict";
import { annualCpi, indexAt, lastYear, convertDollars, money } from "./cpi.ts";
test("published CPI series and historical comparisons", () => {
  assert.equal(lastYear, 2025);
  assert.equal(annualCpi.length, 113);
  assert.equal(indexAt(1913), 9.9);
  assert.equal(money(convertDollars(100, 1971, 2025)!.value), "$794.81");
  assert.equal(convertDollars(100, 1920, 1921)!.priceChange < 0, true);
  assert.deepEqual(convertDollars(1, 1971, 1971), { value: 1, priceChange: 0, powerChange: 0 });
  for (const y of [1912, 2026, NaN]) assert.equal(convertDollars(1, y, 2025), null);
  for (const n of [0, -5, Infinity, NaN]) assert.equal(convertDollars(n, 1913, 2025), null);
});
test("conversions reverse across the entire range", () => {
  annualCpi.forEach((v, i) => {
    assert.ok(v > 0);
    const r = convertDollars(100, i + 1913, 2025)!;
    assert.ok(Math.abs(convertDollars(r.value, 2025, i + 1913)!.value - 100) < 1e-8);
  });
});
