import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumb } from "@/components/Article";
import { SiteShell } from "@/components/SiteShell";
import { fmtSignedPct, pctToneClass } from "@/lib/dashboard/pct";
import { getSilverMovers, isOlderSnapshot } from "@/lib/dashboard/silver-movers";
import { pageShareMeta } from "@/lib/seo/share-meta";

export const Route = createFileRoute("/silver-stocks")({
  loader: async () => ({
    movers: await getSilverMovers().catch(() => null),
    today: new Date().toISOString().slice(0, 10),
  }),
  head: () => ({
    meta: [
      ...pageShareMeta({
        title: "Silver stocks report — GoldSilverHQ",
        description:
          "Leading year-to-date price changes among tracked silver producers, with tickers and data date.",
        path: "/silver-stocks",
      }),
      { name: "robots", content: "noindex, follow" },
    ],
  }),
  component: SilverStocksPage,
});

function SilverStocksPage() {
  const { movers, today } = Route.useLoaderData();
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState("leaders");
  const visible = (movers?.rows ?? []).filter((r) =>
    (r.name + " " + r.ticker).toLowerCase().includes(query.trim().toLowerCase()),
  );
  if (order === "ticker") visible.sort((a, b) => a.ticker.localeCompare(b.ticker));
  if (order === "laggards") visible.reverse();
  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-4 py-12">
        <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "Silver stocks report" }]} />
        <h1 className="mt-2 font-display text-4xl sm:text-5xl">Silver stocks report</h1>
        {movers ? (
          <>
            {isOlderSnapshot(movers.asOf, today) && (
              <p className="mt-6 rounded-lg border border-line bg-surface p-4 text-gold">
                Archived report · {movers.asOf}. New closing prices are pending. All returns below
                end on this date.
              </p>
            )}
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <input
                type="search"
                aria-label="Company or ticker"
                placeholder="Company or ticker"
                className="min-w-0 flex-auto rounded-lg border border-line bg-surface p-3"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <select
                aria-label="Sort producers"
                className="rounded-lg border border-line bg-surface p-3"
                value={order}
                onChange={(e) => setOrder(e.target.value)}
              >
                <option value="leaders">Highest YTD first</option>
                <option value="laggards">Lowest YTD first</option>
                <option value="ticker">Ticker A–Z</option>
              </select>
            </div>
            <table className="my-8 w-full text-left text-sm sm:text-base">
              <caption className="pb-4 text-left text-gold">
                <span aria-live="polite">
                  {visible.length} of {movers.rows.length} tracked producers
                </span>{" "}
                · <time dateTime={movers.asOf}>{movers.asOf}</time>
              </caption>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Ticker</th>
                  <th className="text-right">{movers.asOf.slice(0, 4)} YTD</th>
                </tr>
              </thead>
              <tbody>
                {!visible.length && (
                  <tr>
                    <td className="py-6" colSpan={3}>
                      No matches.{" "}
                      <button className="text-gold" onClick={() => setQuery("")}>
                        Clear search
                      </button>
                    </td>
                  </tr>
                )}
                {visible.map((row) => (
                  <tr className="border-b border-line" key={row.ticker}>
                    <td className="py-4 pr-2">{row.name}</td>
                    <td className="pr-2 text-muted">{row.ticker}</td>
                    <td className={`text-right tabular-nums ${pctToneClass(row.ytdPct)}`}>
                      {fmtSignedPct(row.ytdPct)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        ) : (
          <p className="my-8 text-muted">
            The ranking is temporarily unavailable.{" "}
            <button className="text-gold" onClick={() => window.location.reload()}>
              Retry
            </button>
          </p>
        )}
        <h2 className="font-display text-2xl">How the ranking works</h2>
        <p className="mt-3 leading-relaxed text-muted">
          We compare each tracked producer’s closing price with its previous year-end close. We use
          the most common reporting date among producers with a year-to-date figure and exclude
          other dates. The table includes all producers with a reported return for that date.
        </p>
        <p className="mt-4 text-sm text-muted">
          Share price changes do not measure silver output. This is a market snapshot, not an
          investment recommendation.
        </p>
        <Link className="mt-6 inline-block text-gold" to="/desk">
          Explore gold and silver data →
        </Link>
      </div>
    </SiteShell>
  );
}
