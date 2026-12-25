import { createServerFn } from "@tanstack/react-start";

export type MetricRow = {
  ticker: string;
  name: string | null;
  as_of_date: string | null;
  ytd_pct: number | null;
};

export type SilverMover = { ticker: string; name: string; ytdPct: number };
export type SilverMovers = { asOf: string; rows: SilverMover[] };

/**
 * The series date is the most common as_of_date among producers with a YTD
 * figure, so a ticker whose feed lagged does not mix two sessions into one
 * ranking. ytd_pct is the percent change from the prior year-end close.
 */
export function rankSilverMovers(rows: MetricRow[], limit = 5): SilverMovers | null {
  const counts = new Map<string, number>();
  for (const r of rows) {
    if (r.as_of_date && Number.isFinite(r.ytd_pct))
      counts.set(r.as_of_date, (counts.get(r.as_of_date) ?? 0) + 1);
  }
  let asOf = "";
  let best = 0;
  for (const [date, n] of counts) {
    if (n > best || (n === best && date > asOf)) {
      asOf = date;
      best = n;
    }
  }
  if (!asOf) return null;
  const ranked = rows
    .filter((r) => r.as_of_date === asOf && Number.isFinite(r.ytd_pct))
    .map((r) => ({
      ticker: r.ticker,
      name: (r.name ?? r.ticker).trim(),
      ytdPct: Number(r.ytd_pct),
    }))
    .sort((a, b) => b.ytdPct - a.ytdPct || a.ticker.localeCompare(b.ticker))
    .slice(0, limit);
  return ranked.length ? { asOf, rows: ranked } : null;
}

export function isOlderSnapshot(asOf: string, today: string): boolean {
  const age = Date.parse(today.slice(0, 10)) - Date.parse(asOf.slice(0, 10));
  return !Number.isFinite(age) || age > 7 * 86400000;
}

const TTL_MS = 15 * 60 * 1000;
let cache: { at: number; value: SilverMovers | null } | null = null;

export const getSilverMovers = createServerFn({ method: "GET" }).handler(
  async (): Promise<SilverMovers | null> => {
    if (cache && Date.now() - cache.at < TTL_MS) return cache.value;
    const { gas, gasConfigured } = await import("../data/rest.ts");
    if (!gasConfigured()) return null;
    try {
      const rows = await Promise.race([
        gas<MetricRow[]>(
          "metrics?category=eq.producers&select=ticker,name,as_of_date,ytd_pct&limit=200",
        ),
        new Promise<null>((resolve) => {
          const timer = setTimeout(() => resolve(null), 4500);
          timer.unref?.();
        }),
      ]);
      if (!rows) return cache?.value ?? null;
      const value = rankSilverMovers(rows);
      cache = { at: Date.now(), value };
      return value;
    } catch {
      return cache?.value ?? null;
    }
  },
);
