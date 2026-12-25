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
  return !Number.isFinite(age) || age < 0 || age > 7 * 86400000;
}

const TTL_MS = 15 * 60 * 1000;
let cache: { at: number; value: SilverMovers | null } | null = null;

let pending: Promise<SilverMovers | null> | undefined;
async function loadReport() {
  const { gas, gasConfigured } = await import("../data/rest.ts");
  if (!gasConfigured()) return null;
  const rows = await gas<MetricRow[]>(
    "metrics?category=eq.producers&select=ticker,name,as_of_date,ytd_pct&limit=200",
  );
  const value = rankSilverMovers(rows, rows.length);
  if (value && (!cache?.value || value.asOf >= cache.value.asOf)) cache = { at: Date.now(), value };
  return cache?.value ?? null;
}
export const getSilverMovers = createServerFn({ method: "GET" }).handler(
  async (): Promise<SilverMovers | null> => {
    if (cache && Date.now() - cache.at < TTL_MS) return cache.value;
    // Allow a late response to populate the cache without blocking the homepage.
    if (!pending) {
      const request = loadReport().catch(() => cache?.value ?? null);
      pending = request;
      const expiry = setTimeout(() => {
        if (pending === request) pending = undefined;
      }, 30000);
      expiry.unref?.();
      void request.finally(() => {
        clearTimeout(expiry);
        if (pending === request) pending = undefined;
      });
    }
    if (cache) return cache.value;
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      return await Promise.race([
        pending,
        new Promise<null>((resolve) => {
          timer = setTimeout(() => resolve(null), 4500);
          timer.unref?.();
        }),
      ]);
    } finally {
      clearTimeout(timer);
    }
  },
);
