import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isOlderSnapshot, rankSilverMovers, type MetricRow } from "./silver-movers.ts";

const row = (ticker: string, as_of_date: string | null, ytd_pct: number | null): MetricRow => ({
  ticker,
  name: `${ticker} Co `,
  as_of_date,
  ytd_pct,
});

describe("rankSilverMovers", () => {
  it("labels snapshots older than a week, including across New Year", () => {
    assert.equal(isOlderSnapshot("2026-12-27", "2027-01-03"), false);
    assert.equal(isOlderSnapshot("2026-12-26", "2027-01-03"), true);
    assert.equal(isOlderSnapshot("invalid", "2027-01-03"), true);
  });
  it("ranks only the dominant session, best year-to-date change first", () => {
    const out = rankSilverMovers([
      row("A", "2026-09-29", 1),
      row("B", "2026-09-29", 3),
      row("C", "2026-09-30", 9),
      row("D", "2026-09-29", null),
      row("E", "2026-09-29", -2),
      row("F", "2026-09-29", 2),
    ]);
    assert.equal(out?.asOf, "2026-09-29");
    assert.deepEqual(
      out?.rows.map((r) => r.ticker),
      ["B", "F", "A", "E"],
    );
    assert.equal(out?.rows[0].name, "B Co");
  });

  it("caps at five and returns null without usable rows", () => {
    const rows = Array.from({ length: 8 }, (_, i) => row(`T${i}`, "2026-09-29", i));
    assert.equal(rankSilverMovers(rows)?.rows.length, 5);
    assert.equal(rankSilverMovers([row("X", null, 1), row("Y", "2026-09-29", null)]), null);
  });
});
it("can return the full universe for the report without mixing sessions", () => {
  const rows = Array.from({ length: 30 }, (_, i) => row("X" + i, "2026-10-23", i));
  assert.equal(rankSilverMovers([...rows, row("Y", "2026-10-22", 123)], 31)?.rows.length, 30);
  assert.equal(isOlderSnapshot("2026-10-23", "2026-12-25"), true);
});
