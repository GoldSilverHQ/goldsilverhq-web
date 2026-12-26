import { SilverInvestigation } from "./SilverInvestigation";
import { useState } from "react";
import {
  marketStories,
  marketPath,
  exposure,
  margins,
  shareFlows,
  type MarketStory,
} from "@/lib/content/silver-markets";
import { Breadcrumb } from "./Article";
import { SilverNav } from "./SilverNav";
const panel = "my-8 rounded-xl border border-line bg-surface p-5 sm:p-7";
const h = "font-display text-3xl leading-tight";
const money = (n: number) => "$" + n.toLocaleString("en-US");
function MarketFigure({ id }: { id: string }) {
  const [cents, set] = useState(100);
  if (id === "comex")
    return (
      <section className={panel}>
        <h2 className={h}>One contract, one price move</h2>
        <label htmlFor="cents" className="mt-5 flex flex-wrap justify-between gap-2">
          Silver rises by <strong>${(cents / 100).toFixed(3)} / oz</strong>
        </label>
        <input
          id="cents"
          min="0.5"
          max="500"
          step="0.5"
          type="range"
          className="my-2 h-10 w-full accent-[#deb55d]"
          value={cents}
          onChange={(e) => set(+e.target.value)}
          aria-valuetext={(cents / 100).toFixed(3) + " dollars per ounce"}
        />
        <div className="grid grid-cols-2 gap-3 text-gold" aria-live="polite">
          {["Long", "Short"].map((k, i) => (
            <div key={k}>
              <span className="text-sm text-muted">{k} SI</span>
              <div className="font-display text-2xl sm:text-4xl">
                {i ? "−" : "+"}
                {money(exposure(cents))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">
          5,000 oz × price change. One outright tick of $0.005 is $25. A fall reverses the signs.
          Before fees and financing.
        </p>
      </section>
    );
  if (id !== "silver2011" && id !== "funds") return null;
  const funds = id === "funds";
  const rows = funds
    ? shareFlows.map(([label, issued, redeemed]) => ({ label, values: [issued, redeemed] }))
    : margins.map(([label, value]) => ({ label, values: [value] }));
  const max = Math.max(...rows.flatMap((r) => r.values));
  return (
    <figure className={panel}>
      <figcaption className={h}>
        {funds ? "SLV shares created and redeemed" : "The last two margin increases"}
      </figcaption>
      <p className="my-4 text-sm text-muted">
        {funds
          ? "Millions of shares per calendar year. Gold bars show issuance and blue bars show redemptions."
          : "May 2011 · Initial speculative margin per standard SI contract, Tier 1"}
      </p>
      {rows.map((r) => (
        <div key={r.label} className="my-4">
          <div className="mb-1 text-sm font-medium">{r.label}</div>
          {r.values.map((v, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="flex-1">
                <div
                  className={"h-2.5 rounded-r-sm " + (i ? "bg-[#94c9ed]" : "bg-[#dbb260]")}
                  style={{ width: (100 * v) / max + "%" }}
                />
              </div>
              <span className="w-20 text-right text-sm tabular-nums">
                <span className="sr-only">{funds ? (i ? "Redeemed " : "Issued ") : "Margin "}</span>
                {funds ? v.toFixed(2) : money(v)}
              </span>
            </div>
          ))}
        </div>
      ))}
      <p className="text-sm text-muted">
        {funds
          ? "Source · SLV 2025 Form 10-K, share activities. Secondary trading is excluded."
          : "Source · CME Clearing 11-159. The final two steps raised required collateral by one third."}
      </p>
    </figure>
  );
}
export function SilverMarkets({ story: s }: { story: MarketStory }) {
  if (s.feature === "investigation") return <SilverInvestigation />;
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <Breadcrumb
        items={[
          { href: "/", label: "Home" },
          { href: "/history", label: "History" },
          { href: "/history/silver", label: "Silver" },
          { label: s.period },
        ]}
      />
      <header className="my-8 border-b border-line pb-7">
        <p className="text-xs tracking-widest text-gold uppercase">Silver markets · {s.period}</p>
        <h1 className="my-4 font-display text-4xl leading-tight sm:text-5xl">{s.title}</h1>
        <p className="text-xl leading-relaxed text-muted">{s.summary}</p>
      </header>
      {s.sections.map(([title, a, b], i) => (
        <section key={title} className="my-9">
          <h2 className={h}>{title}</h2>
          {[a, b].map((p) => (
            <p className="my-4 text-lg leading-relaxed" key={p}>
              {p}
            </p>
          ))}
          {i === 0 && <MarketFigure id={s.id} />}
          {i === 1 && (
            <table className="my-8 w-full table-fixed text-left text-sm sm:text-base">
              <caption className="sr-only">{s.question}</caption>
              <thead>
                <tr>
                  {s.columns.map((t) => (
                    <th
                      key={t}
                      scope="col"
                      className="border-b border-line py-3 pr-2 text-gold wrap-anywhere"
                    >
                      {t}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.rows.map(([key, ...cells]) => (
                  <tr className="border-b border-line align-top wrap-anywhere" key={key}>
                    <th scope="row" className="py-3 pr-2 font-medium">
                      {key}
                    </th>
                    {cells.map((c) => (
                      <td key={c} className="py-3 pr-2">
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      ))}
      <section className="border-t border-line pt-5">
        <h2 className="mb-3 font-display text-2xl">Read the evidence</h2>
        {s.sources.map(([label, url]) => (
          <a
            key={url}
            href={url}
            className="block py-2 text-sm text-gold underline underline-offset-4"
          >
            {label} ↗
          </a>
        ))}
      </section>
      <nav aria-label="Related silver research" className={panel}>
        <h2 className="mb-3 font-display text-2xl">Follow the silver</h2>
        {s.related.map((id) => {
          const t = marketStories.find((a) => a.id === id)!;
          return (
            <a key={id} className="block py-2 hover:text-gold" href={marketPath(t)}>
              {t.title} →
            </a>
          );
        })}
        <a className="block py-2 hover:text-gold" href={s.extra[1]}>
          {s.extra[0]} →
        </a>
        <a
          className="block py-2 text-gold"
          href="/markets/silver-price-history?from=2011&to=2025&oz=1#calculator"
        >
          Compare silver with inflation since 2011 →
        </a>
      </nav>
      <SilverNav path={marketPath(s)} />
    </article>
  );
}
