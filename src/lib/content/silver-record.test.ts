import { test } from "node:test";
import assert from "node:assert/strict";
import { silverLaws, silverSteps, silverPurchases } from "./silver-record.ts";
import { getHistoryYear } from "./history-years.ts";
test("compare a dollar mandate with an ounce mandate in millions", () => {
  assert.deepEqual(silverPurchases(1), { low: 2, high: 4, cost: 4.5 });
  assert.deepEqual(silverPurchases(0.5), { low: 4, high: 8, cost: 2.25 });
  for (const v of [0, NaN, Infinity, 1.3]) assert.equal(silverPurchases(v), null);
});
test("silver trail links to existing years and the historical sources", () => {
  for (const r of [...silverLaws, ...silverSteps]) {
    assert.ok(getHistoryYear(String(r.year)));
    assert.match(new URL(r.source).hostname, /\.gov$/);
  }
});
