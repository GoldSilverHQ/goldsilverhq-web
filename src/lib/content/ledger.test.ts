import { test } from "node:test";
import assert from "node:assert/strict";
import { ledger } from "./ledger.ts";
import { legacyYears } from "./legacy-years.ts";
import { HISTORY_YEARS, getHistoryYear } from "./history-years.ts";
import { PHASE1_SITEMAP_PATHS } from "../seo/phase1-sitemap-paths.mjs";
test("archive entries have distinct bodies and the fiscal year transition uses comparable dates", () => {
  assert.equal(ledger.size, 73);
  assert.equal(
    new Set(HISTORY_YEARS.map((y) => y.paragraphs.join(" "))).size,
    HISTORY_YEARS.length,
  );
  assert.match(ledger.get(1843)!.paragraphs[0], /January 1, 1842/);
  assert.match(ledger.get(1844)!.paragraphs[0], /July 1, 1843/);
  for (const [year, entry] of ledger)
    assert.equal(getHistoryYear(String(year))?.title, entry.title);
});
test("retired year redirects only target existing canonical pages", () => {
  assert.equal(legacyYears.size, 58);
  assert.equal(legacyYears.has("1550"), false);
  for (const [y, path] of legacyYears) {
    assert.ok(!getHistoryYear(y));
    assert.ok(PHASE1_SITEMAP_PATHS.includes(path), path);
  }
});
