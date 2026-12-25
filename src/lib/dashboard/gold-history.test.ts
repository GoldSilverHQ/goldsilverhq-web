import { test } from "node:test";
import assert from "node:assert/strict";
import { goldHistory, prices } from "./gold-history.ts";
test("annual gold history matches price and CPI endpoints", () => {
  assert.equal(prices.size, 66);
  const result = goldHistory(1971, 2025, 2)!;
  assert.equal(result.series.length, 55);
  assert.equal(result.series[0].gold, 82);
  assert.equal(result.last.gold, 6884);
  assert.ok(Math.abs(result.real - (((3442 / 41) * 40.5) / 321.9 - 1) * 100) < 1e-8);
  assert.ok(goldHistory(1980, 2000, 1)!.real < -75);
  assert.equal(result.real, goldHistory(1971, 2025, 1)!.real);
});
test("reject invalid comparison periods or weights", () => {
  for (const [a, b, c] of [
    [1959, 2000, 1],
    [2020, 2020, 1],
    [1971, 2026, 1],
    [2001, 2000, 1],
    [2000, 2001, NaN],
    [2000, 2001, 0],
  ])
    assert.equal(goldHistory(a, b, c), null);
});
