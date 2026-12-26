import { archiveStories, archivePath } from "./silver-archive.ts";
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
        ...archiveStories.map(archivePath),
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
import { oldMoney } from "./silver-archive.ts";
test("six silver histories have independent sources, related pages and archive links", () => {
  assert.equal(new Set(archiveStories.map(archivePath)).size, 6);
  const paths = new Set([
    ...PHASE1_SITEMAP_PATHS,
    ...archiveStories.map(archivePath),
    ...worldStories.map(worldPath),
  ]);
  for (const story of archiveStories) {
    assert.ok(silverArticles.some((a) => a.path === archivePath(story) && a.id === story.id));
    assert.ok(paths.has(story.further[1]), story.further[1]);
    assert.ok(new Set(story.sources.map((x) => x[1])).size >= 2);
    for (const [, url] of story.sources) assert.equal(new URL(url).protocol, "https:");
  }
});
test("sterling carries pennies into shillings and shillings into pounds", () => {
  assert.deepEqual(oldMoney(239), { pounds: 0, shillings: 19, pence: 11 });
  assert.deepEqual(oldMoney(240), { pounds: 1, shillings: 0, pence: 0 });
  for (let i = 0; i <= 720; i++) {
    const m = oldMoney(i);
    assert.equal(240 * m.pounds + 12 * m.shillings + m.pence, i);
    assert.ok(m.shillings < 20 && m.pence < 12);
  }
  assert.throws(() => oldMoney(-1));
});
