import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { trades, payments, total, fills, chapters, records } from "./silver-evidence.ts";
import { marketStories, exposure } from "./silver-markets.ts";
test("transcripts keep gross and remaining size distinct and cover opposing sides", () => {
  assert.equal(trades[0].size * 5000, 1390000);
  assert.equal(trades[1].size, 13 * 7);
  assert.equal(trades[0].qty - trades[0].initial, 14);
  assert.equal(14 * exposure(0.5), 350);
  assert.deepEqual(
    trades.map((t) => t.fake),
    ["Sell", "Buy"],
  );
  for (const t of trades) assert.equal(t.steps.length, 4);
});
test("resolution and selected trial figures", () => {
  assert.equal(total, 920203609);
  assert.equal(payments[1][1], 311737008);
  assert.deepEqual(
    fills.map((x) => x.slice(1)),
    [
      [79.11, 0.18],
      [90.11, 0.22],
    ],
  );
});
test("one investigation with a cover and complete references", () => {
  assert.deepEqual(
    marketStories.filter((x) => x.feature).map((x) => x.slug),
    ["silver-price-manipulation"],
  );
  assert.ok(existsSync("public/images/history/silver/disappearing-orders.webp"));
  assert.equal(new Set(chapters.map((c) => c.id)).size, chapters.length);
  assert.deepEqual(new Set(chapters.flatMap((c) => c.refs)), new Set(Object.keys(records)));
  for (const [, url] of Object.values(records)) assert.equal(new URL(url).protocol, "https:");
});
