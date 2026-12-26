import { test } from "node:test";
import assert from "node:assert/strict";
import { marketStories, marketPath, exposure, margins, shareFlows } from "./silver-markets.ts";
import { sitemapXml } from "../seo/robots-sitemap.ts";
import { silverArticles } from "./silver-trail.ts";
test("each market guide has one route, supporting evidence and live reading destinations in this checkout", () => {
  const xml = sitemapXml();
  assert.equal(new Set(marketStories.map(marketPath)).size, 5);
  for (const s of marketStories) {
    assert.equal(silverArticles.filter((a) => a.path === marketPath(s)).length, 1);
    assert.ok(xml.includes(marketPath(s) + "</loc>"));
    assert.ok(xml.includes(s.extra[1] + "</loc>"));
    for (const id of s.related) assert.ok(marketStories.some((t) => t !== s && t.id === id));
    assert.ok(s.sources.length >= 2);
    for (const [, url] of s.sources) assert.equal(new URL(url).protocol, "https:");
  }
});
test("SI tick and dollar exposure, last two margin steps and net SLV 2025 issuance", () => {
  assert.equal(exposure(0.5), 25);
  assert.equal(exposure(100), 5000);
  assert.equal(margins[2][1] - margins[0][1], 5400);
  assert.equal(shareFlows[2][1] - shareFlows[2][2], 74);
});
