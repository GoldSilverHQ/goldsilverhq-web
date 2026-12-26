import assert from "node:assert/strict";
const skip = new Set(
  "a an and are as at be by can did do does for from had has have how i in into is it its of on or our that the their this to was were what when where which who why will with would you your".split(
    " ",
  ),
);
const aliases = {
  etfs: "etf",
  funds: "fund",
  dollars: "dollar",
  certificates: "certificate",
  notes: "note",
  quarters: "quarter",
  coins: "coin",
  reserves: "reserve",
  prices: "price",
  exchanges: "exchange",
  hikes: "hike",
  margins: "margin",
  futures: "future",
  manipulated: "manipulation",
  manipulating: "manipulation",
  fed: "federal",
  revalued: "revaluation",
};
function terms(text) {
  return new Set(
    (
      text
        .toLowerCase()
        .replace(/https?:\/\/\S+/g, " ")
        .replace(/\$?42\.22\b/g, " bookvalue4222 ")
        .replace(/\bexchange.traded funds?\b/g, " etf ")
        .match(/[a-z0-9]+/g) ?? []
    )
      .filter((t) => t.length > 1 && !skip.has(t))
      .map((t) => (Object.hasOwn(aliases, t) ? aliases[t] : t)),
  );
}
export function reviewer({ pages, items }, drafts = []) {
  const docs = [
    ...pages.map((p) => ({
      kind: "page",
      priority: p.kind === "year" ? -1 : p.kind === "pillar" ? 2 : 1,
      id: p.path,
      title: p.title,
      head: p.title + " " + p.intent + " " + p.path,
      more: [p.summary, ...p.topics].join(" "),
    })),
    ...items
      .filter((t) => t.status !== "done")
      .map((t) => ({
        kind: "backlog",
        id: t.id,
        title: t.topic,
        head: t.topic,
        more: "",
        owner: t.owner,
        use: t.use,
        target: t.target,
      })),
    ...drafts.map((t) => ({
      kind: "draft",
      id: t.slug,
      title: t.title,
      head: t.title + " " + t.intent,
      more: t.summary,
    })),
  ].map(({ head, more, ...d }) => ({ ...d, head: terms(head), all: terms(head + " " + more) }));
  const frequency = new Map();
  for (const d of docs) for (const t of d.all) frequency.set(t, (frequency.get(t) ?? 0) + 1);
  const weight = (t) => Math.log((docs.length + 1) / (1 + (frequency.get(t) ?? 0))) + 0.5;
  return (query, ids = []) => {
    const assigned = drafts.find((d) => d.postIds.some((id) => ids.includes(id)));
    const keys = [...terms(query)];
    const matches = [];
    for (const { head, all, ...d } of docs) {
      const hits = keys.filter((t) => all.has(t));
      if (!hits.length) continue;
      const points = hits.reduce((s, t) => s + weight(t) * (head.has(t) ? 1 : 0.53), 0);
      const score = Math.round((100 * points) / (keys.reduce((s, t) => s + weight(t), 0) || 1));
      matches.push({ ...d, hits, score });
    }
    matches.sort(
      (a, b) =>
        b.score - a.score ||
        b.hits.length - a.hits.length ||
        (b.priority ?? 0) - (a.priority ?? 0) ||
        a.id.localeCompare(b.id),
    );
    const top = matches.filter((m) => m.hits.length >= 2 && m.score >= 40);
    const plan = top.find((m) => m.kind !== "page" && m.score >= top[0].score - 10);
    const best =
      top.find((m) => m.kind === "page" && m.score === 100 && m.priority > 0) ?? plan ?? top[0];
    const action = !best
      ? "REVIEW"
      : best.kind === "page"
        ? "UPDATE"
        : best.kind === "draft"
          ? "MERGE"
          : "BACKLOG";
    return {
      action: assigned ? "MERGE" : action,
      target: assigned?.slug ?? best?.id ?? null,
      autoPublish: false,
      matches: ["page", "backlog", "draft"].flatMap((kind) =>
        matches.filter((m) => m.kind === kind).slice(0, kind === "page" ? 3 : 2),
      ),
    };
  };
}
const validId = (s) => typeof s === "string" && /^\d{1,24}$/.test(s);
export function scan({ posts, asOf, complete }, seen, mirror, review) {
  assert(complete === true, "Partial input. Fetch the complete window before scanning.");
  assert(Array.isArray(posts) && Array.isArray(seen) && seen.every(validId));
  assert(
    typeof asOf === "string" && asOf.endsWith("Z") && Number.isFinite(Date.parse(asOf)),
    "UTC asOf required",
  );
  const end = Date.parse(asOf),
    start = end - 86400000;
  const used = new Set([
    ...seen,
    ...mirror.articles.flatMap((a) => [a.articleId, a.postId]).filter(Boolean),
  ]);
  const groups = new Map(),
    ignored = {},
    processed = [];
  const ignore = (k) => {
    ignored[k] = (ignored[k] ?? 0) + 1;
  };
  for (const p of posts) {
    if (
      !p ||
      p.authorId !== "1744721184623890432" ||
      p.visibility !== "public" ||
      !["post", "self_reply", "quote"].includes(p.kind) ||
      p.articleId ||
      /x\.com\/i\/article\//i.test(p.text)
    ) {
      ignore("excluded");
      continue;
    }
    if (
      !validId(p.id) ||
      typeof p.createdAt !== "string" ||
      !p.createdAt.endsWith("Z") ||
      !Number.isFinite(Date.parse(p.createdAt)) ||
      typeof p.text !== "string" ||
      !p.text.trim()
    ) {
      ignore("invalid");
      continue;
    }
    if (Date.parse(p.createdAt) <= start || Date.parse(p.createdAt) > end) {
      ignore("outsideWindow");
      continue;
    }
    if (used.has(p.id)) {
      ignore("alreadySeen");
      continue;
    }
    if (p.kind === "self_reply" && !validId(p.threadId)) {
      ignore("invalid");
      continue;
    }
    used.add(p.id);
    processed.push(p.id);
    const key = validId(p.threadId) ? p.threadId : p.id;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(p);
  }
  const proposals = [];
  for (const [threadId, group] of groups) {
    group.sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt));
    const ids = group.map((p) => p.id);
    const result = review(group.map((p) => p.text).join(" "), ids);
    proposals.push({ threadId, ids, ...result });
  }
  return {
    asOf,
    fromExclusive: new Date(start).toISOString(),
    ignored,
    proposals,
    nextSeen: [...new Set([...seen, ...processed])],
    autoPublish: false,
  };
}
export function checkDraft(d, catalog) {
  assert.deepEqual(Object.keys(d).sort(), [
    "action",
    "intent",
    "links",
    "postIds",
    "sections",
    "slug",
    "sources",
    "summary",
    "target",
    "title",
  ]);
  assert(typeof d.slug === "string" && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(d.slug));
  const paths = new Set(catalog.pages.map((p) => p.path));
  assert(["NEW", "UPDATE"].includes(d.action));
  if (d.action === "UPDATE") assert(paths.has(d.target), "Update needs a known target");
  else {
    assert.equal(d.target, null);
    assert(!paths.has("/blog/" + d.slug), "Existing slug");
    assert(
      !catalog.pages.some((p) => p.title.toLowerCase().trim() === d.title.toLowerCase().trim()),
      "Existing title",
    );
  }
  const prose = (s) =>
    typeof s === "string" && s.trim().length > 0 && !/[<>]|!\[|\]\(|https?:\/\//i.test(s);
  assert([d.title, d.summary, d.intent].every(prose));
  assert(Array.isArray(d.postIds) && d.postIds.every(validId));
  assert(
    Array.isArray(d.links) &&
      d.links.length &&
      d.links.every((p) => paths.has(p) && p !== d.target),
  );
  assert(
    Array.isArray(d.sources) &&
      d.sources.length &&
      d.sources.every((s) => {
        const u = new URL(s);
        return u.protocol === "https:" && !u.username && !u.password;
      }),
  );
  assert(Array.isArray(d.sections) && d.sections.length);
  for (const s of d.sections) {
    assert.deepEqual(Object.keys(s).sort(), ["heading", "paragraphs"]);
    assert(
      prose(s.heading) &&
        Array.isArray(s.paragraphs) &&
        s.paragraphs.length &&
        s.paragraphs.every(prose),
    );
  }
}
