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
  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-4 py-12">
        <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "Silver stocks report" }]} />
        <h1 className="mt-2 font-display text-4xl sm:text-5xl">Silver stocks report</h1>
        {movers ? (
          <table className="my-8 w-full text-left text-sm sm:text-base">
            <caption className="pb-4 text-left text-gold">
              {isOlderSnapshot(movers.asOf, today) && (
                <span className="block font-semibold">Archived snapshot</span>
              )}
              Leading silver producers by price change ·{" "}
              <time dateTime={movers.asOf}>{movers.asOf}</time>
            </caption>
            <thead>
              <tr>
                <th>Company</th>
                <th>Ticker</th>
                <th className="text-right">YTD</th>
              </tr>
            </thead>
            <tbody>
              {movers.rows.map((row) => (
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
        ) : (
          <p className="my-8 text-muted">
            The ranking is temporarily unavailable. Please check back later.
          </p>
        )}
        <h2 className="font-display text-2xl">How the ranking works</h2>
        <p className="mt-3 leading-relaxed text-muted">
          We compare each tracked producer’s closing price with its previous year-end close. We use
          the most common reporting date among producers with a year-to-date figure and exclude
          other dates. The table shows up to five producers with the highest percentage changes.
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
