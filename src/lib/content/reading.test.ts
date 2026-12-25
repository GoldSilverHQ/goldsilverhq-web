import { test } from "node:test";
import assert from "node:assert/strict";
import { guides, timeline } from "./reading.ts";
import { PHASE1_SITEMAP_PATHS as paths } from "../seo/phase1-sitemap-paths.mjs";
import { metalRatio } from "../dashboard/ratio.ts";

test("timeline and further reading use published routes", () => {
  assert.equal(new Set(timeline.map((x) => x.path)).size, 12);
  for (const item of timeline) assert.ok(paths.includes(item.path), item.path);
  assert.equal(Object.keys(guides).length, 10);
  for (const [path, guide] of Object.entries(guides)) {
    assert.ok(paths.includes(path));
    assert.equal(new URL(guide.url).protocol, "https:");
    for (const [href] of guide.next)
      assert.ok(paths.includes(href.split("#")[0]) && href !== path, href);
  }
});
test("ratio accepts decimal commas and rejects invalid prices", () => {
  assert.equal(metalRatio("3000", "40"), 75);
  assert.equal(metalRatio("34,5", "11.5"), 3);
  for (const invalid of ["", "0", "-10", "1..2", "Infinity", "4e8", "$40"]) {
    assert.equal(metalRatio("40", invalid), null);
    assert.equal(metalRatio(invalid, "40"), null);
  }
});

test("the 35-year cash example rounds correctly in both directions", () => {
  const factor = 1.02 ** 35;
  const detail = guides["/sound-money/hard-money-vs-fiat"].detail;
  for (const value of [100 * factor, 100 / factor])
    assert.ok(detail.includes("$" + value.toFixed(2)));
});
