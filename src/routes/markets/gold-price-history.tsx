import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Breadcrumb } from "@/components/Article";
import { SiteShell } from "@/components/SiteShell";
import { CANONICAL_ORIGIN } from "@/lib/seo/robots-sitemap";
import { pageShareMeta } from "@/lib/seo/share-meta";
import { goldSource, prices, goldHistory } from "@/lib/dashboard/gold-history";
import { calculatorPath, change, cpiSource, money } from "@/lib/dashboard/cpi";
const path = "/markets/gold-price-history";
const years = [...prices.keys()];
export const Route = createFileRoute("/markets/gold-price-history")({
  head: () => ({
    links: [{ rel: "canonical", href: CANONICAL_ORIGIN + path }],
    meta: pageShareMeta({
      path,
      title: "Gold Price History & Inflation Calculator (1960–2025) | GoldSilverHQ",
      description:
        "Compare annual gold prices in US dollars with inflation. Choose a starting year, ending year and weight to see what happened to gold’s purchasing power.",
      imagePath: "/og.jpg",
    }),
  }),
  component: GoldPage,
});
function GoldPage() {
  const [from, setFrom] = useState(1971),
    [to, setTo] = useState(2025),
    [oz, setOz] = useState("1");
  const result = goldHistory(from, to, Number(oz.replace(",", ".")));
  const max = result ? Math.max(...result.series.flatMap((r) => [r.gold, r.basket])) : 1;
  const field =
    "mt-2 block w-full min-w-0 rounded-lg border border-line bg-surface p-3 text-base text-fg";
  return (
    <SiteShell ui="markets">
      <div className="mx-auto max-w-4xl px-4 py-9">
        <Breadcrumb
          items={[
            { href: "/", label: "Home" },
            { href: "/markets", label: "Markets" },
            { label: "Gold price history" },
          ]}
        />
        <h1 className="font-brand text-4xl sm:text-5xl">Gold vs. inflation</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted">
          What could an ounce of gold buy? Compare its annual average price with the cost of the
          same basket of US goods and services.
        </p>
        <section
          className="my-7 rounded-xl border border-line bg-surface p-4 sm:p-7"
          aria-label="Gold calculator"
        >
          <div className="grid grid-cols-2 gap-3 text-sm text-muted sm:grid-cols-3">
            <label>
              From
              <select className={field} value={from} onChange={(e) => setFrom(+e.target.value)}>
                {years.slice(0, -1).map((y) => (
                  <option key={y}>{y}</option>
                ))}
              </select>
            </label>
            <label>
              To
              <select className={field} value={to} onChange={(e) => setTo(+e.target.value)}>
                {years.slice(1).map((y) => (
                  <option key={y}>{y}</option>
                ))}
              </select>
            </label>
            <label className="col-span-2 sm:col-span-1">
              Troy ounces
              <input
                inputMode="decimal"
                maxLength={14}
                className={field}
                value={oz}
                onChange={(e) => setOz(e.target.value)}
              />
            </label>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              [1971, 2025],
              [1980, 2000],
              [2000, 2025],
            ].map(([a, b]) => (
              <button
                type="button"
                className="rounded-full border border-line px-3 py-1 text-xs text-muted hover:text-gold aria-pressed:border-gold aria-pressed:text-gold"
                key={a}
                aria-pressed={from === a && to === b}
                onClick={() => {
                  setFrom(a);
                  setTo(b);
                }}
              >
                {a}–{b}
              </button>
            ))}
          </div>
          {result ? (
            <>
              <div
                aria-live="polite"
                className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-3"
              >
                {[
                  ["Purchasing power", change(result.real)],
                  ["Gold value in " + to, money(result.last.gold)],
                  ["Cost of basket in " + to, money(result.last.basket)],
                ].map(([label, v], i) => (
                  <div key={label}>
                    <p className="text-sm text-muted">{label}</p>
                    <p
                      className={
                        "mt-1 break-words font-display " + (i ? "text-2xl" : "text-3xl text-gold")
                      }
                    >
                      {v}
                    </p>
                  </div>
                ))}
              </div>
              <p className="my-4 text-sm text-muted">
                Both start at {money(result.series[0].gold)} in {from}. Gold’s dollar price changed
                by {change(result.nominal)} before inflation.
              </p>
              <figure>
                <figcaption className="flex flex-wrap gap-5 text-sm">
                  <span className="text-gold">━ Gold value</span>
                  <span className="text-fg">┄ CPI basket</span>
                </figcaption>
                <svg
                  viewBox="0 0 640 192"
                  className="mt-3 w-full"
                  aria-label="Annual values in dollars, starting at zero on the vertical axis"
                  role="img"
                >
                  {[0, 1, 2, 3, 4].map((i) => (
                    <path key={i} d={`M2 ${8 + i * 44}H638`} stroke="currentColor" opacity=".14" />
                  ))}
                  {(["basket", "gold"] as const).map((key) => (
                    <polyline
                      key={key}
                      fill="none"
                      stroke={key === "gold" ? "#dbae50" : "currentColor"}
                      strokeWidth={3}
                      strokeLinejoin="round"
                      strokeDasharray={key === "basket" ? "7 5" : undefined}
                      points={result.series
                        .map((r, i) =>
                          [2 + (636 * i) / (to - from), 184 - (176 * r[key]) / max].join(","),
                        )
                        .join(" ")}
                    />
                  ))}
                </svg>
                <div className="flex justify-between text-xs text-muted">
                  <span>{from}</span>
                  <span>Scale · $0 to {money(max)}</span>
                  <span>{to}</span>
                </div>
              </figure>
              <details className="mt-5 text-sm">
                <summary className="cursor-pointer text-gold">
                  Annual prices and values in USD
                </summary>
                <div className="mt-3 max-h-80 overflow-auto">
                  <table className="w-full text-right tabular-nums">
                    <thead>
                      <tr>
                        {["Year", "$/oz", "Gold", "Basket"].map((n) => (
                          <th className="p-2" key={n}>
                            {n}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {result.series.map((r) => (
                        <tr key={r.year} className="border-t border-line">
                          <td>{r.year}</td>
                          <td>{prices.get(r.year)}</td>
                          <td>{money(r.gold)}</td>
                          <td>{money(r.basket)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            </>
          ) : (
            <p className="mt-5" role="alert">
              {from >= to
                ? "Choose an end year after the start year."
                : "Enter a positive weight up to 1,000,000 troy ounces."}
            </p>
          )}
        </section>
        <h2 className="font-display text-2xl">Why the starting year matters</h2>
        <p className="mt-3 leading-relaxed">
          Gold averaged $608 an ounce in 1980. By 2000 it averaged $279, while US consumer prices
          had more than doubled. Try the two periods on either side of 2000 to see how much the
          starting price changes the result.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          The basket starts at the value of your gold and rises or falls with US CPI-U. Divide the
          final gold value by the final basket cost and subtract one to get the cumulative change in
          purchasing power. Annual averages exclude trading costs, storage and taxes. Historical
          prices may differ from the prices available to private buyers.
        </p>
        <p className="mt-4 text-sm text-muted">
          Sources ·{" "}
          <a className="text-gold hover:underline" href={goldSource}>
            World Bank Pink Sheet (XLSX)
          </a>
          , nominal annual gold prices rounded to whole dollars per troy ounce, and{" "}
          <a className="text-gold hover:underline" href={cpiSource}>
            Minneapolis Fed
          </a>
          , annual CPI-U.
        </p>
        <nav className="mt-7 flex flex-wrap gap-6 text-gold">
          <a href="/history/1971">The gold window closes →</a>
          <a href={calculatorPath + "#calculator"}>US inflation calculator →</a>
        </nav>
      </div>
    </SiteShell>
  );
}
