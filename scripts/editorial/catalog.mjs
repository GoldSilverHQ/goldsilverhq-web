import { chapters } from "../../src/lib/content/silver-evidence.ts";
import { archiveStories, archivePath } from "../../src/lib/content/silver-archive.ts";
import { marketStories, marketPath } from "../../src/lib/content/silver-markets.ts";
import { readFileSync, writeFileSync } from "node:fs";
import { sitemapXml } from "../../src/lib/seo/robots-sitemap.ts";
import { sharePageForPath } from "../../src/lib/seo/og-cards.ts";
import { guides } from "../../src/lib/content/reading.ts";
import { getBody } from "../../src/lib/content/bodies.ts";
import { getEpisode, getMarket, getIdea, getPractice } from "../../src/lib/content/map.ts";
import {
  goldPath,
  goldTitle,
  goldSummary,
  goldArticles,
} from "../../src/lib/content/gold-trail.ts";
import { silverPath, silverArticles } from "../../src/lib/content/silver-trail.ts";
import { changeStories, changePath } from "../../src/lib/content/silver-change.ts";
import { worldStories, worldPath } from "../../src/lib/content/silver-world.ts";
import { getBlogPost } from "../../src/lib/content/blog.ts";
import assert from "node:assert/strict";

export const read = (file) => JSON.parse(readFileSync(file, "utf8"));
export const indexFile = "editorial/CONTENT_INDEX.json";
export const backlogFile = "editorial/CONTENT_BACKLOG.json";
const custom = new Map([
  [goldPath, { title: goldTitle, summary: goldSummary }],
  ...worldStories.map((w) => [worldPath(w), w]),
  ...archiveStories.map((w) => [archivePath(w), w]),
  ...marketStories.map((w) => [marketPath(w), w]),
  ...changeStories.map((w) => [changePath(w), w]),
  ...["gold", "silver"].map((m) => [
    "/markets/" + m + "-price-history",
    {
      title: m[0].toUpperCase() + m.slice(1) + " price history",
      summary:
        "Annual US dollar prices and purchasing power since 1960. Compare ounces, gold, silver and inflation.",
    },
  ]),
]);
const calc = new Set([
  "/markets/gold-price-history",
  "/markets/silver-price-history",
  "/markets/gold-silver-ratio",
  "/sound-money/inflation-purchasing-power",
]);
function record(path) {
  const [, area, part, slug] = path.split("/");
  const episode =
    area === "history" && slug
      ? getEpisode(part, slug)
      : area === "markets"
        ? getMarket(part)
        : area === "sound-money"
          ? getIdea(part)
          : area === "gold-silver"
            ? getPractice(part)
            : null;
  const meta = sharePageForPath(path),
    extra = custom.get(path),
    guide = guides[path];
  const silver = silverArticles.filter((a) => a.path.split("#")[0] === path);
  const gold = goldArticles.find((a) => a.path === path);
  const body = (area === "history" ? slug : part)
    ? getBody(area === "history" ? part : area, slug ?? part)
    : null;
  const year = area === "history" && /^\d+$/.test(part);
  const kind = calc.has(path)
    ? "calculator"
    : year
      ? "year"
      : path === goldPath || path === silverPath
        ? "pillar"
        : area === "blog" && part
          ? "blog"
          : part === "vip" && slug
            ? "biography"
            : extra || episode
              ? "article"
              : "overview";
  const title = guide?.title ?? extra?.title ?? meta?.cardTitle;
  const summary = guide?.answer ?? extra?.summary ?? meta?.description;
  assert(title && summary, "Missing content metadata for " + path);
  const topics = [
    ...new Set(
      [
        guide?.question,
        episode?.seo?.primary,
        ...(episode?.seo?.secondary ?? []),
        ...silver.map((a) => a.keyword),
        gold?.title,
        extra?.question,
        ...(extra?.feature === "investigation" ? chapters.map((c) => c.title) : []),
        ...(body ?? []).map((s) => s.heading),
      ].filter(Boolean),
    ),
  ];
  const clusters = [
    ...(silver.length || path === silverPath ? ["silver"] : []),
    ...(gold || path === goldPath ? ["gold"] : []),
  ];
  return {
    path,
    title,
    summary,
    kind,
    clusters: clusters.length ? clusters : [area || "home"],
    intent:
      kind === "calculator"
        ? "Calculate and compare historical values"
        : (guide?.question ??
          extra?.question ??
          silver[0]?.keyword ??
          episode?.seo?.primary ??
          title),
    topics,
    ...(kind === "blog" && getBlogPost(part)?.sourceXId
      ? { sourceXId: getBlogPost(part).sourceXId }
      : {}),
  };
}
export function generate() {
  const pages = Array.from(sitemapXml().matchAll(/<loc>(.*?)<\/loc>/g), (m) =>
    record(new URL(m[1]).pathname),
  );
  assert.equal(new Set(pages.map((r) => r.path)).size, pages.length);
  return {
    version: 1,
    scope: "Current checkout, including changes awaiting release. Verify live URLs separately.",
    pages,
  };
}
export function verifyQueue(items, pages) {
  const ids = new Set(),
    titles = new Set(),
    paths = new Set(pages.map((p) => p.path));
  for (const item of items) {
    const { id, topic, status, target, use, owner } = item;
    assert(/^[a-z0-9-]+$/.test(id) && !ids.has(id), "Duplicate or invalid ID " + id);
    ids.add(id);
    const title = topic.toLowerCase().trim();
    assert(title && !titles.has(title), "Duplicate topic " + topic);
    titles.add(title);
    assert(["planned", "claimed", "review", "done"].includes(status));
    assert(["research_only", "website_draft"].includes(use));
    assert(["gold", "silver", "markets", "history", "ideas"].includes(item.cluster));
    assert(owner === null || ["codex", "grok", "editor"].includes(owner));
    if (["claimed", "review"].includes(status)) assert(owner, "A claim needs an owner");
    if (target !== null || status === "done") assert(paths.has(target), "Unknown target " + target);
    assert.deepEqual(Object.keys(item).sort(), [
      "cluster",
      "id",
      "owner",
      "status",
      "target",
      "topic",
      "use",
    ]);
  }
}
export function catalog(write = false) {
  const index = generate(),
    items = read(backlogFile).items;
  verifyQueue(items, index.pages);
  const content = JSON.stringify(index, null, 2) + "\n";
  if (write) writeFileSync(indexFile, content);
  else
    assert(
      readFileSync(indexFile, "utf8") === content,
      "Content index out of date. Run npm run editorial:index.",
    );
  return { pages: index.pages, items };
}
