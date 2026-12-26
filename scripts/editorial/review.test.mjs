import test from "node:test";
import assert from "node:assert/strict";
import { catalog, verifyQueue } from "./catalog.mjs";
import { reviewer, scan, checkDraft } from "./review.mjs";
const data = catalog(),
  review = reviewer(data);
const asOf = "2026-12-26T04:00:00Z";
const post = {
  authorId: "1744721184623890432",
  id: "100",
  createdAt: asOf,
  kind: "post",
  visibility: "public",
  text: "silver ETF",
};
const draft = {
  slug: "sample",
  title: "Sample title",
  summary: "Sample summary",
  intent: "Sample question",
  links: ["/history/gold-standard"],
  sources: ["https://example.org"],
  action: "NEW",
  target: null,
  postIds: ["100"],
  sections: [{ heading: "Sample heading", paragraphs: ["Sample paragraph"] }],
};
test("specific destinations before annual pages or loosely related plans", () => {
  for (const [q, path] of [
    ["gold standard", "/history/gold-standard"],
    ["Silver Thursday 1980", "/history/silver/silver-thursday"],
    ["gold $42.22", "/blog/us-gold-booked-at-42-22"],
    [
      "silver certificates federal reserve notes",
      "/history/silver/silver-certificate-vs-federal-reserve-note",
    ],
    ["2011 margin hikes", "/history/silver/silver-price-crash-2011"],
    ["silver ETF", "/history/silver/how-silver-etfs-work"],
  ])
    assert.equal(review(q).target, path, q);
  assert.equal(review("silver").action, "REVIEW");
});
test("partial feeds fail closed", () =>
  assert.throws(() => scan({ posts: [], asOf }, [], { articles: [] }, review)));
test("24h window, public authorship, threads and idempotence", () => {
  const posts = [
    {},
    { id: "101", kind: "self_reply", threadId: "100", createdAt: "2026-12-26T03:59:00Z" },
    { id: "102", createdAt: "2026-12-25T04:00:00Z" },
    { id: "103", visibility: "paid" },
    { id: "104", kind: "repost" },
    { id: "105", authorId: "1" },
    { id: "106", articleId: "20" },
    { id: "107" },
    { id: "108" },
    { id: "109", createdAt: "2026-12-26T04:01:00Z" },
    {},
  ].map((x) => ({ ...post, ...x }));
  const run = (seen) =>
    scan({ asOf, complete: true, posts }, seen, { articles: [{ postId: "107" }] }, review);
  const result = run(["108"]);
  assert.deepEqual(
    result.proposals.map((p) => p.ids),
    [["101", "100"]],
  );
  assert.equal(result.autoPublish, false);
  assert.equal(run(result.nextSeen).proposals.length, 0);
});
test("private drafts take precedence for the same post", () =>
  assert.equal(reviewer(data, [draft])("unrelated", ["100"]).target, "sample"));
test("draft constraints", () => {
  checkDraft(draft, data);
  for (const mod of [
    { action: "UPDATE" },
    { slug: "../bad" },
    { title: "<script>" },
    { links: ["/unknown"] },
    { sources: ["javascript:alert()"] },
    { extra: true },
    { title: data.pages[0].title },
  ])
    assert.throws(() => checkDraft({ ...draft, ...mod }, data));
});
test("conflicting queue entries", () => {
  const item = data.items[0];
  for (const bad of [
    [item, item],
    [{ ...item, status: "claimed", owner: null }],
    [{ ...item, target: "/missing" }],
  ])
    assert.throws(() => verifyQueue(bad, data.pages));
});
