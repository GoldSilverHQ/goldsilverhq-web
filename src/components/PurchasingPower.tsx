import { HistoryChart } from "./HistoryChart";
import { ShareResult } from "./ShareResult";
import { readPositive } from "@/lib/dashboard/history-charts";
import { useEffect, useState } from "react";
import {
  annualCpi,
  firstYear,
  lastYear,
  indexAt,
  convertDollars,
  cpiSource,
  money,
  change,
} from "@/lib/dashboard/cpi";

function PriceChart({ from, to, amount }: { from: number; to: number; amount: number }) {
  const start = Math.min(from, to),
    end = Math.max(from, to);
  if (start === end)
    return <p className="my-4 text-muted">Choose different years to see a price trend.</p>;
  const series = annualCpi.slice(start - firstYear, end - firstYear + 1);
  const high = Math.max(...series),
    low = Math.min(...series);
  const points = series.map((v, i) => [
    6 + (i * 588) / (series.length - 1),
    high === low ? 70 : 130 - (120 * (v - low)) / (high - low),
  ]);
  const line = points.map((p) => p.join(",")).join(" ");
  const label = (year: number) => money(amount * (indexAt(year) / indexAt(from)));
  return (
    <figure className="mt-5">
      <figcaption className="text-sm text-muted">
        Cost of the same basket · annual estimates
      </figcaption>
      <svg
        className="mt-3 w-full"
        viewBox="0 0 600 142"
        role="img"
        aria-label={
          "Estimated cost from " +
          label(start) +
          " in " +
          start +
          " to " +
          label(end) +
          " in " +
          end
        }
      >
        <defs>
          <linearGradient id="cpiGold" x2="0" y2="1">
            <stop stopColor="#c9a227" stopOpacity=".36" />
            <stop offset="1" stopColor="#c9a227" stopOpacity=".01" />
          </linearGradient>
        </defs>
        {[10, 50, 90, 130].map((y) => (
          <path key={y} d={"M6 " + y + "H594"} stroke="#ffffff21" strokeDasharray="4 5" />
        ))}
        <polygon points={"6,138 " + line + " 594,138"} fill="url(#cpiGold)" />
        <polyline
          points={line}
          stroke="#e8c35a"
          strokeWidth="3"
          fill="none"
          strokeLinejoin="round"
        />
        {[points[0], points[points.length - 1]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r={5} fill="#f3dc9a" />
        ))}
      </svg>
      <div className="flex justify-between gap-3 text-xs tabular-nums text-muted [overflow-wrap:anywhere]">
        <span>
          {start} · {label(start)}
        </span>
        <span className="text-right">
          {end} · {label(end)}
        </span>
      </div>
    </figure>
  );
}
export function PurchasingPower() {
  const [raw, setRaw] = useState("100");
  const [from, setFrom] = useState(1971);
  const [to, setTo] = useState(lastYear);
  useEffect(() => {
    const year = Number(new URLSearchParams(location.search).get("from"));
    const end = Number(new URLSearchParams(location.search).get("to"));
    const value = readPositive(new URLSearchParams(location.search), "amount");
    if (value && /^\d+(?:\.\d{1,2})?$/.test(value)) setRaw(value);
    if (indexAt(year)) setFrom(year);
    if (indexAt(end)) setTo(end);
  }, []);
  const amount = /^\d+([.,]\d{1,2})?$/.test(raw.trim()) ? Number(raw.replace(",", ".")) : NaN;
  const result = convertDollars(amount, from, to);
  const field =
    "mt-2 block w-full min-w-0 rounded-lg border border-line bg-bg p-3 text-base tabular-nums text-fg focus:border-gold";
  const options = annualCpi.map((_, i) => <option key={i}>{lastYear - i}</option>);
  return (
    <>
      <section
        id="calculator"
        aria-labelledby="calcTitle"
        className="my-7 max-w-3xl scroll-mt-24 rounded-xl border border-line bg-surface p-5 sm:p-8"
      >
        <div className="flex flex-wrap justify-between gap-2 text-xs font-semibold tracking-widest text-gold uppercase">
          <span>US dollar</span>
          <span>
            {firstYear} – {lastYear}
          </span>
        </div>
        <h2 className="mt-3 text-2xl sm:text-3xl" id="calcTitle">
          Purchasing power calculator
        </h2>
        <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-end gap-3 text-sm text-muted sm:grid-cols-[1.4fr_1fr_auto_1fr]">
          <label className="col-span-3 min-w-0 sm:col-span-1">
            Amount (USD)
            <input
              className={field}
              inputMode="decimal"
              maxLength={14}
              value={raw}
              onChange={(e) => setRaw(e.target.value)}
            />
          </label>
          <label className="min-w-0">
            From
            <select className={field} value={from} onChange={(e) => setFrom(+e.target.value)}>
              {options}
            </select>
          </label>
          <button
            type="button"
            aria-label="Swap years"
            title="Swap years"
            onClick={() => {
              setFrom(to);
              setTo(from);
            }}
            className="size-11 cursor-pointer text-xl text-gold"
          >
            ⇄
          </button>
          <label className="min-w-0">
            To
            <select className={field} value={to} onChange={(e) => setTo(+e.target.value)}>
              {options}
            </select>
          </label>
        </div>
        <div className="my-5 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted">Start in</span>
          {[1913, 1933, 1971, 2000].map((y) => (
            <button
              type="button"
              key={y}
              className="cursor-pointer rounded-full border border-line px-3 py-2 hover:text-gold aria-pressed:border-gold aria-pressed:text-gold"
              aria-pressed={from === y}
              onClick={() => setFrom(y)}
            >
              {y}
            </button>
          ))}
        </div>
        <div className="border-t border-line pt-5" aria-live="polite">
          {result ? (
            <>
              <p className="text-sm text-muted">
                Estimated cost in {to} of a {money(amount)} basket in {from}
              </p>
              <p className="my-2 break-all text-3xl tracking-tight text-gold-soft tabular-nums sm:text-5xl">
                {result.value < 0.005 ? "Under $0.01" : money(result.value)}
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-muted">
                <p>
                  Consumer prices
                  <span className="block text-xl text-fg">{change(result.priceChange)}</span>
                </p>
                <p>
                  Purchasing power of $1
                  <span className="block text-xl text-fg">{change(result.powerChange)}</span>
                </p>
              </div>
            </>
          ) : (
            <p>
              Enter a positive dollar amount with up to two decimals and no thousands separators.
            </p>
          )}
        </div>
        {result && <PriceChart from={from} to={to} amount={amount} />}
        <details className="mt-5 border-t border-line pt-4 text-sm leading-relaxed text-muted">
          <summary className="cursor-pointer text-gold">How the calculation works</summary>
          <p className="my-3">
            Multiply the amount by the destination CPI ({indexAt(to).toFixed(1)}) and divide by the
            starting CPI ({indexAt(from).toFixed(1)}). Buying power moves inversely. When prices
            double, a dollar buys half as much.
          </p>
          Annual averages describe US urban consumers. Your own spending can differ. The index
          values are rounded to one decimal, so results are approximate. The chart scales to the
          selected period.
        </details>
        <p className="mt-4 text-xs text-muted">
          Annual CPI-U ·{" "}
          <a className="underline" href={cpiSource}>
            Federal Reserve Bank of Minneapolis ↗
          </a>
        </p>
        {result && (
          <ShareResult
            path="/sound-money/inflation-purchasing-power"
            params={{ from, to, amount: raw.trim() }}
            text={`A US dollar’s purchasing power changed by ${change(result.powerChange)} from ${from} to ${to} (CPI-U). What happened to your dollars?`}
          />
        )}
        <a className="mt-4 block text-sm text-gold" href="#dollar-history">
          See the dollar’s purchasing power since 1913 ↓
        </a>
      </section>
      <HistoryChart type="dollar" />
    </>
  );
}
