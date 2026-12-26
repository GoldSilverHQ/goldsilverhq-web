import { test } from "node:test";
import assert from "node:assert/strict";
import {
  changeStories,
  changePath,
  coinChanges,
  halfWeights,
  claimDates,
} from "./silver-change.ts";
import { silverArticles } from "./silver-trail.ts";
import { sitemapXml } from "../seo/robots-sitemap.ts";
test("country comparison preserves ambiguous Canadian dates and the Swiss exception", () => {
  assert.equal(new Set(coinChanges.map((c) => c.country)).size, 6);
  assert.equal(coinChanges.filter((c) => c.country === "United States").length, 2);
  assert.match(coinChanges.find((c) => c.country === "Canada")!.detail, /99.9% nickel/);
  assert.match(coinChanges.find((c) => c.country === "Switzerland")!.detail, /April 1, 1971/);
});
test("two halves have the same face value but different fine silver weights", () => {
  assert.deepEqual(halfWeights(1), [22.5, 9.2, 0]);
  assert.ok(Math.abs(halfWeights(100)![1] - 920) < 1e-8);
  for (const x of [0, 1.2, -1, 101, NaN]) assert.equal(halfWeights(x), null);
});
test("silver redemption remains possible on June 24 but ends before the next day", () => {
  assert.equal(claimDates.find((d) => d[0] === "June 24, 1968")?.[1], "Final day for bullion");
  assert.equal(claimDates.find((d) => d[0] === "June 25, 1968")?.[1], "No silver");
});
test("each change article has a distinct sitemap entry, source list and reading link", () => {
  for (const story of changeStories) {
    const path = changePath(story);
    assert.equal(sitemapXml().split(path + "</loc>").length, 2);
    assert.equal(silverArticles.filter((a) => a.path === path && a.era === "redemption").length, 1);
    for (const url of story.sources) assert.equal(new URL(url).protocol, "https:");
  }
});
