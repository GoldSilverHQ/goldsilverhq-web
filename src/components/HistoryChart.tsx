import { useState, useEffect } from "react";
import { dollarSeries, ratioSeries, ratioPath } from "@/lib/dashboard/history-charts";
import { calculatorPath, cpiSource } from "@/lib/dashboard/cpi";
import { goldSource, prices, silverPrices } from "@/lib/dashboard/gold-history";
import { ShareResult } from "./ShareResult";

export function HistoryChart({ type }: { type: "ratio" | "dollar" }) {
  const ratio = type === "ratio";
  const rows = ratio ? ratioSeries : dollarSeries;
  const first = rows[0].year,
    last = rows.at(-1)!.year;
  const [year, setYear] = useState(last);
  useEffect(() => {
    const y = Number(new URLSearchParams(location.search).get("year"));
    if (Number.isInteger(y) && y >= first && y <= last) setYear(y);
  }, [first, last]);
  const value = rows[year - first].value;
  const fmt = (v: number) => (ratio ? v.toFixed(2) + " : 1" : v.toFixed(2) + "¢");
  const max = Math.ceil(Math.max(...rows.map((r) => r.value)) / 20) * 20;
  const x = (y: number) => 52 + (536 * (y - first)) / (last - first);
  const height = (v: number) => 202 - (184 * v) / max;
  const title = ratio ? "Gold–silver ratio since 1960" : "What’s left of a 1913 dollar?";
  const anchor = type + "-history";
  const text = ratio
    ? `In ${year}, one ounce of gold was worth ${value.toFixed(2)} ounces of silver at annual average prices. Explore the gold–silver ratio since 1960.`
    : `In ${year}, one US dollar bought what ${value.toFixed(2)} cents bought in 1913 (US CPI-U). Track the dollar’s purchasing power year by year.`;
  return (
    <section
      id={anchor}
      aria-labelledby={anchor + "-title"}
      className="my-8 max-w-3xl scroll-mt-24 rounded-xl border border-line bg-surface p-4 sm:p-7"
    >
      <p className="text-xs tracking-widest text-gold uppercase">
        Annual data · {first}–{last}
      </p>
      <h2 className="mt-2 font-display text-3xl" id={anchor + "-title"}>
        {title}
      </h2>
      <p className="mt-3 text-muted">
        {ratio
          ? "Price gold in silver and the dollar drops out. A rising line means it took more silver to buy the same ounce of gold."
          : "The Fed talks about price stability. Track what a dollar in your pocket could actually buy, measured in 1913 cents."}
      </p>
      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2 border-t border-line pt-4">
        <label htmlFor={anchor + "-year"} className="text-lg">
          Year · {year}
        </label>
        <output className="font-display text-3xl tabular-nums text-gold">{fmt(value)}</output>
      </div>
      <p className="mt-2 text-sm text-muted">
        {ratio
          ? `Gold $${prices.get(year)} ÷ silver $${silverPrices.get(year)!.toFixed(2)} per troy ounce`
          : `$1 in ${year} bought what ${fmt(value)} bought in 1913.`}
      </p>
      <svg
        role="img"
        aria-label={title + " " + year + " · " + fmt(value)}
        viewBox="0 0 604 242"
        className="mt-4 w-full cursor-crosshair"
        onClick={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          setYear(
            Math.max(
              first,
              Math.min(
                last,
                first +
                  Math.round(
                    ((((e.clientX - box.left) * 604) / box.width - 52) / 536) * (last - first),
                  ),
              ),
            ),
          );
        }}
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <line
              x1="52"
              x2="588"
              y1={height((i * max) / 4)}
              y2={height((i * max) / 4)}
              stroke="currentColor"
              opacity=".14"
            />
            <text
              x="44"
              y={height((i * max) / 4) + 6}
              textAnchor="end"
              fontSize="17"
              fill="currentColor"
            >
              {(i * max) / 4}
            </text>
          </g>
        ))}
        <polyline
          stroke={ratio ? "#c1d9ee" : "#e6bb60"}
          strokeWidth="3"
          strokeLinejoin="round"
          fill="none"
          points={rows.map((r) => x(r.year) + "," + height(r.value)).join(" ")}
        />
        <line
          x1={x(year)}
          x2={x(year)}
          y1="12"
          y2="202"
          stroke="currentColor"
          strokeDasharray="4 4"
        />
        <circle
          cx={x(year)}
          cy={height(value)}
          r="6"
          fill="#edc573"
          stroke="#181714"
          strokeWidth="2"
        />
        {[first, ...(ratio ? [1980, 2000] : [1940, 1971, 2000]), last].map((y) => (
          <text
            key={y}
            x={x(y)}
            y="231"
            textAnchor={y === last ? "end" : y === first ? "start" : "middle"}
            fontSize="18"
            fill="currentColor"
          >
            {y}
          </text>
        ))}
      </svg>
      <input
        type="range"
        id={anchor + "-year"}
        min={first}
        max={last}
        value={year}
        aria-valuetext={year + " · " + fmt(value)}
        onChange={(e) => setYear(+e.target.value)}
        className="h-9 w-full cursor-pointer accent-[#e6bb60]"
      />
      <div className="flex flex-wrap gap-2">
        {[first, 1971, 1980, 2000, last].map((y) => (
          <button
            type="button"
            className="rounded-full border border-line px-3 py-1 text-sm aria-pressed:border-gold aria-pressed:text-gold"
            key={y}
            aria-pressed={year === y}
            onClick={() => setYear(y)}
          >
            {y}
          </button>
        ))}
      </div>
      <ShareResult
        path={ratio ? ratioPath : calculatorPath}
        params={{ year }}
        text={text}
        anchor={anchor}
      />
      <p className="mt-4 text-xs leading-relaxed text-muted">
        {ratio
          ? "Ratio of rounded annual average prices. Daily ratios can differ. "
          : "100 × 1913 CPI-U divided by the selected year’s CPI-U. Cash earns no interest in this example. "}
        <a className="underline" href={ratio ? goldSource : cpiSource}>
          {ratio ? "World Bank Pink Sheet (XLSX)" : "Minneapolis Fed"} ↗
        </a>
      </p>
      <nav className="mt-4 flex flex-wrap gap-4 text-sm text-gold">
        {ratio && <a href="/history/silver#silver-map">Silver standards by country →</a>}
        <a href={ratio ? "/history/silver/silver-thursday" : "/history/1971"}>
          {ratio ? "Silver Thursday, 1980" : "Nixon closes the gold window"} →
        </a>
        <a href={ratio ? calculatorPath + "#dollar-history" : ratioPath + "#ratio-history"}>
          {ratio ? "Track the dollar" : "Track the gold–silver ratio"} →
        </a>
      </nav>
    </section>
  );
}
