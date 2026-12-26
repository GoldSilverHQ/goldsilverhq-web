import { ShareResult } from "./ShareResult";
import { readPositive } from "@/lib/dashboard/history-charts";
import { useState, useEffect } from "react";
import { Breadcrumb } from "@/components/Article";
import { SiteShell } from "@/components/SiteShell";
import {
  goldSource,
  prices,
  silverPrices,
  metalHistory,
  type Metal,
} from "@/lib/dashboard/gold-history";
import { calculatorPath, change, cpiSource, money } from "@/lib/dashboard/cpi";
const years = [...prices.keys()];
export function MetalHistoryPage({ metal }: { metal: Metal }) {
  const silver = metal === "silver";
  const name = silver ? "Silver" : "Gold";
  const other = silver ? "gold" : "silver";
  const quote = silver ? silverPrices : prices;
  const [from, setFrom] = useState(silver ? 1980 : 1971),
    [to, setTo] = useState(2025),
    [oz, setOz] = useState("1");
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const start = Number(q.get("from")),
      end = Number(q.get("to")),
      weight = readPositive(q, "oz");
    if (prices.has(start) && prices.has(end) && start < end) {
      setFrom(start);
      setTo(end);
    }
    if (weight && Number(weight) <= 1000000) setOz(weight);
  }, []);
  const result = metalHistory(
    from,
    to,
    /^\d+([.,]\d+)?$/.test(oz.trim()) ? Number(oz.replace(",", ".")) : NaN,
    metal,
  );
  const max = result ? Math.max(...result.series.flatMap((r) => [r.gold, r.silver, r.basket])) : 1;
  const field =
    "mt-2 block w-full min-w-0 rounded-lg border border-line bg-surface p-3 text-base text-fg";
  return (
    <SiteShell ui="markets">
      <div className="mx-auto max-w-4xl px-4 py-9">
        <Breadcrumb
          items={[
            { href: "/", label: "Home" },
            { href: "/markets", label: "Markets" },
            { label: name + " price history" },
          ]}
        />
        <h1 className="font-brand text-4xl sm:text-5xl">{name} vs. inflation</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted">
          What could an ounce of {metal} buy? Compare its annual average price with the cost of the
          same basket of US goods and services.
        </p>
        <section
          id="calculator"
          className="my-7 scroll-mt-24 rounded-xl border border-line bg-surface p-4 sm:p-7"
          aria-label={name + " calculator"}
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
              {name} (troy oz)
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
              [1980, 2025],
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
                  [name + " value in " + to, money(result.last[metal])],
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
                In {from}, {money(result.series[0].gold)} bought {Number(oz.replace(",", "."))} troy
                oz of {metal}. Its dollar price changed by {change(result.nominal)} before
                inflation.
              </p>
              <h2 className="font-display text-xl">Same starting dollars, different outcomes</h2>
              <p className="mt-1 mb-4 text-sm text-muted">
                Each line starts at {money(result.series[0].gold)}. The dashed line shows how much
                you needed to keep up with US prices.
              </p>
              <figure>
                <figcaption className="flex flex-wrap gap-5 text-sm">
                  <span className="text-gold">━ Gold · {money(result.last.gold)}</span>
                  <span className="text-[#94c9ed]">━ Silver · {money(result.last.silver)}</span>
                  <span className="text-fg">┄ Basket · {money(result.last.basket)}</span>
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
                  {(["gold", "silver", "basket"] as const).map((key) => (
                    <polyline
                      key={key}
                      fill="none"
                      stroke={
                        key === "gold" ? "#dbae50" : key === "silver" ? "#94c9ed" : "currentColor"
                      }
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
                  Annual {metal} prices and comparison in USD
                </summary>
                <div className="mt-3 max-h-80 overflow-auto">
                  <table className="w-full text-right tabular-nums">
                    <thead>
                      <tr>
                        {["Year", name + " $/oz", "Gold", "Silver", "Basket"].map((n) => (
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
                          <td>{money(quote.get(r.year)!)}</td>
                          <td>{money(r.gold)}</td>
                          <td>{money(r.silver)}</td>
                          <td>{money(r.basket)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
              <ShareResult
                path={"/markets/" + metal + "-price-history"}
                params={{ from, to, oz: oz.trim() }}
                text={`${name} in dollars, ${from}–${to}: ${change(result.nominal)}. After US inflation: ${change(result.real)}. Compare gold, silver and the dollar.`}
              />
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
          {silver ? (
            <>
              Silver averaged $20.80 an ounce in 1980 and $39.80 in 2025. A higher dollar price
              makes a great headline. But the same basket of goods and services cost nearly four
              times as much. Change the start year to 2000, when silver averaged $5, and watch the
              verdict flip.
            </>
          ) : (
            <>
              Gold averaged $608 an ounce in 1980. By 2000 it averaged $279, while US consumer
              prices had more than doubled. Try the two periods on either side of 2000 to see how
              much the starting price changes the result.
            </>
          )}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          The basket starts at the value of your {metal} and rises or falls with US CPI-U. Divide
          the final {metal} value by the final basket cost and subtract one to get the cumulative
          change in purchasing power. Annual averages exclude trading costs, storage and taxes.
          Historical prices may differ from the prices available to private buyers.
        </p>
        <p className="mt-4 text-sm text-muted">
          Sources ·{" "}
          <a className="text-gold hover:underline" href={goldSource}>
            World Bank Pink Sheet (XLSX)
          </a>
          , annual averages in USD per troy ounce (gold rounded to $1, silver to $0.10), and{" "}
          <a className="text-gold hover:underline" href={cpiSource}>
            Minneapolis Fed
          </a>
          , annual CPI-U.
        </p>
        <nav className="mt-7 flex flex-wrap gap-6 text-gold">
          <a href={"/markets/" + other + "-price-history"}>Calculate by ounces of {other} →</a>
          <a href="/history/gold-standard">How the gold standard worked →</a>
          {silver && (
            <a href="/history/silver/silver-price-crash-2011">
              Why silver approached $50 in 2011 →
            </a>
          )}
          <a href="/history/silver">Silver as money →</a>
          <a href="/history/silver/silver-thursday">Silver Thursday in 1980 →</a>
          <a href="/markets/gold-silver-ratio#ratio-history">Historical gold–silver ratio →</a>
          <a href="/history/1971">The gold window closes →</a>
          <a href={calculatorPath + "#calculator"}>US inflation calculator →</a>
        </nav>
      </div>
    </SiteShell>
  );
}
