import { test } from "node:test";
import assert from "node:assert/strict";
import { archiveNotes } from "./archive-notes.ts";
import { groupYears, HISTORY_YEARS, getHistoryYear } from "./history-years.ts";
import { PHASE1_SITEMAP_PATHS } from "../seo/phase1-sitemap-paths.mjs";
test("grouping preserves each URL once and separates gaps", () => {
  const groups = groupYears(HISTORY_YEARS);
  assert.deepEqual(groups.flat(), HISTORY_YEARS);
  for (const g of groups)
    for (const y of g) {
      assert.deepEqual(y.paragraphs, g[0].paragraphs);
      assert.equal(g.at(-1)!.year - g[0].year + 1, g.length);
    }
  assert.equal(groupYears(HISTORY_YEARS.filter((r) => [1838, 1840].includes(r.year))).length, 2);
});
test("documented entries have distinct copy and valid routes", () => {
  assert.equal(archiveNotes.size, 19);
  for (const [year, n] of archiveNotes) {
    assert.equal(getHistoryYear(String(year))?.title, n.title);
    assert.ok(getHistoryYear(String(n.relatedYear)));
    assert.ok(PHASE1_SITEMAP_PATHS.includes(n.href));
    assert.equal(new URL(n.source).protocol, "https:");
    assert.equal(
      HISTORY_YEARS.filter((y) => y.paragraphs.join() === n.paragraphs.join()).length,
      1,
    );
  }
});

import { sharedPeriod } from "./history-years.ts";
test("period navigation reaches a different entry", () => {
  assert.equal(sharedPeriod(1965), null);
  for (const row of HISTORY_YEARS) {
    const period = sharedPeriod(row.year);
    if (period?.following) {
      assert.ok(period.following.year > row.year);
      assert.notDeepEqual(period.following.paragraphs, row.paragraphs);
    }
  }
});
import { priceStories } from "./price-stories.ts";
import { indexAt } from "../dashboard/cpi.ts";
test("each CPI story has a real comparison year and individual text", () => {
  assert.equal(priceStories.size, 41);
  for (const [year, p] of priceStories) {
    assert.ok(p.base < year && indexAt(p.base) && indexAt(year));
    assert.equal(archiveNotes.has(year), false);
    assert.equal(getHistoryYear(String(year))?.title, p.title);
    assert.equal(new Set(p.paragraphs).size, 2);
  }
  const modern = HISTORY_YEARS.filter((r) => r.year >= 1913);
  assert.equal(new Set(modern.map((r) => r.paragraphs.join())).size, modern.length);
});
