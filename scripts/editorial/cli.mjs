import { catalog, read } from "./catalog.mjs";
import { reviewer, scan, checkDraft } from "./review.mjs";
import { existsSync, readdirSync, lstatSync } from "node:fs";
import assert from "node:assert/strict";
const [cmd, ...args] = process.argv.slice(2);
const data = catalog(cmd === "index");
const privateDir = ".editorial-private";
const draftsDir = privateDir + "/drafts";
function local(file) {
  assert(!lstatSync(privateDir).isSymbolicLink() && !lstatSync(file).isSymbolicLink());
  return read(file);
}
const drafts = [];
if (existsSync(draftsDir)) {
  assert(!lstatSync(draftsDir).isSymbolicLink());
  const ids = new Set();
  for (const f of readdirSync(draftsDir).filter((f) => f.endsWith(".json"))) {
    const d = local(draftsDir + "/" + f);
    checkDraft(d, data);
    assert.equal(f, d.slug + ".json");
    for (const id of d.postIds) {
      assert(!ids.has(id), "Post assigned twice");
      ids.add(id);
    }
    drafts.push(d);
  }
}
const review = reviewer(data, drafts);
let out;
if (cmd === "query") {
  assert(args.join(" ").trim(), "Supply an English search question");
  out = review(args.join(" "));
} else if (cmd === "scan") {
  const feed = local(privateDir + "/posts.json");
  const seenFile = privateDir + "/seen.json";
  const seen = existsSync(seenFile) ? local(seenFile) : [];
  out = scan(feed, seen, read("data/x-articles-seen.json"), review);
} else if (cmd === "drafts") {
  out = drafts.map((d) => ({
    slug: d.slug,
    ...reviewer(
      data,
      drafts.filter((o) => o.slug !== d.slug),
    )(d.title + " " + d.intent),
  }));
} else if (["index", "check"].includes(cmd)) {
  out = { pages: data.pages.length, topics: data.items.length, drafts: drafts.length };
} else throw Error("Use index, check, query, scan or drafts");
console.log(JSON.stringify(out, null, 2));
