import { test } from "node:test";
import assert from "node:assert/strict";
import {
  dollarSeries,
  ratioSeries,
  readPositive,
  resultLinks,
  ratioPath,
} from "./history-charts.ts";
test("annual charts use inverse CPI and the ratio of matching means", () => {
  assert.equal(dollarSeries.length, 113);
  assert.equal(dollarSeries[0].value, 100);
  assert.equal(dollarSeries.at(-1)?.value.toFixed(2), "3.08");
  assert.equal(ratioSeries.length, 66);
  assert.equal(ratioSeries.find((r) => r.year === 1980)?.value, 608 / 20.8);
  for (const series of [dollarSeries, ratioSeries])
    series.forEach((r, i) => {
      assert.equal(r.year, series[0].year + i);
      assert.ok(r.value > 0 && Number.isFinite(r.value));
    });
});
test("share results round trip with punctuation and decimal commas", () => {
  const { href, intent } = resultLinks(ratioPath, { gold: "3100,50", silver: 31 }, "A & B + 3%");
  const q = new URL(intent).searchParams;
  assert.equal(q.get("text"), "A & B + 3%");
  assert.equal(q.get("url"), href);
  const link = new URL(href);
  assert.equal(link.hash, "#calculator");
  assert.equal(readPositive(link.searchParams, "gold"), "3100.50");
  for (const v of ["", "0", "-1", "1e4", "NaN", "1.2.3", "5555555555555555555"])
    assert.equal(readPositive(new URLSearchParams({ v }), "v"), undefined);
});
