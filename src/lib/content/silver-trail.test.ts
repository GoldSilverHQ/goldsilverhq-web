import { marketStories, marketPath } from "./silver-markets.ts";
import { changeStories, changePath } from "./silver-change.ts";
import { worldStories, worldPath } from "./silver-world.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { silverPath, silverEras, silverArticles, standards } from "./silver-trail.ts";
import { coins } from "./silver-gallery.ts";
import { PHASE1_SITEMAP_PATHS } from "../seo/phase1-sitemap-paths.mjs";
test("six silver chapters expose distinct reading targets with source records", () => {
  assert.equal(silverEras.length, 6);
  assert.equal(new Set(silverArticles.map((a) => a.id)).size, silverArticles.length);
  assert.equal(new Set(silverArticles.map((a) => a.path)).size, silverArticles.length);
  for (const era of silverEras) assert.ok(silverArticles.some((a) => a.era === era.id));
  for (const a of silverArticles) {
    assert.ok(
      [
        ...PHASE1_SITEMAP_PATHS,
        ...worldStories.map(worldPath),
        ...changeStories.map(changePath),
        ...marketStories.map(marketPath),
      ].includes(a.path.split("#")[0]),
      a.path,
    );
    assert.ok(silverEras.some((e) => e.id === a.era));
    assert.equal(new URL(a.source).protocol, "https:");
  }
  for (const slug of [
    "potosi",
    "piece-of-eight",
    "bimetallism",
    "silver-thursday",
    "monetary-and-industry",
  ])
    assert.ok(silverArticles.some((a) => a.path === silverPath + "/" + slug));
});
test("silver map and coin gallery have documented sources and valid assets", () => {
  assert.equal(standards.length, 5);
  for (const p of standards) {
    assert.ok(Math.abs(p.lat) <= 90 && Math.abs(p.lon) <= 180);
    assert.equal(new URL(p.source).protocol, "https:");
  }
  for (const c of coins) {
    assert.ok(silverArticles.some((a) => a.id === c.article));
    assert.match(c.credit, /CC0/);
    assert.ok(existsSync(new URL("../../../public" + c.src, import.meta.url)));
  }
});
test("international stories have one trail entry, evidence and a related archive destination", () => {
  assert.equal(new Set(worldStories.map(worldPath)).size, 5);
  for (const story of worldStories) {
    assert.equal(
      silverArticles.filter((s) => s.path === worldPath(story) && s.id === story.id).length,
      1,
    );
    assert(PHASE1_SITEMAP_PATHS.includes(story.related.split("#")[0]));
    for (const [, url] of story.sources) assert.equal(new URL(url).protocol, "https:");
  }
});
