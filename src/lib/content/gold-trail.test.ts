import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import {
  goldPath,
  goldArticles,
  goldArt,
  goldChapters,
  goldWindows,
  goldSources,
} from "./gold-trail.ts";
import { barPrice, goldParity } from "./gold-math.ts";
import { sitemapXml } from "../seo/robots-sitemap.ts";
test("gold trail covers six chapters and unique sitemap destinations", () => {
  const xml = sitemapXml();
  assert.equal(goldChapters.length, 6);
  assert.equal(new Set(goldArticles.map((a) => a.path)).size, goldArticles.length);
  for (const path of [goldPath, ...goldArticles.map((a) => a.path)])
    assert.equal(xml.split(path + "</loc>").length, 2, path);
  for (const c of goldChapters) assert(goldArticles.some((a) => a.chapter === c.id));
});
test("gold history documents and published photographs exist", () => {
  for (const [path, caption] of goldArt) {
    assert(existsSync("public" + path));
    assert.match(caption, /NARA|Library of Congress|US government/);
  }
  for (const [, url] of Object.values(goldSources)) assert.equal(new URL(url).protocol, "https:");
  for (const w of goldWindows) assert(goldSources[w[4]]);
});
test("1925 bullion counter distinguishes a fine ounce from a standard ounce", () => {
  assert.equal(barPrice.toFixed(2), "1699.09");
  assert.equal((1700 - barPrice).toFixed(2), "0.91");
});
test("new dollar weight and the price change are reciprocal", () => {
  for (const amount of [1, 35, 100, 1000]) {
    const { before, after, change } = goldParity(amount);
    assert.equal(((100 * change) / before).toFixed(1), "40.9");
    assert.equal((100 * (before / after - 1)).toFixed(1), "69.3");
  }
  assert.equal(goldParity(35).after, 1);
});
