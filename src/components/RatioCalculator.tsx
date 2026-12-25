import { HistoryChart } from "./HistoryChart";
import { ShareResult } from "./ShareResult";
import { readPositive } from "@/lib/dashboard/history-charts";
import { useState, useEffect } from "react";
import { metalRatio } from "@/lib/dashboard/ratio";
export function RatioCalculator() {
  const [gold, setGold] = useState("3000");
  const [silver, setSilver] = useState("40");
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const g = readPositive(q, "gold"),
      s = readPositive(q, "silver");
    if (g && s) {
      setGold(g);
      setSilver(s);
    }
  }, []);
  const value = metalRatio(gold, silver);
  const display = value?.toLocaleString("en-US", { maximumSignificantDigits: 6 });
  return (
    <>
      <section
        id="calculator"
        aria-labelledby="calcTitle"
        className="my-8 max-w-prose scroll-mt-24 rounded-xl border border-line bg-surface p-5 sm:p-7"
      >
        <p className="text-xs font-semibold tracking-widest text-gold uppercase">
          Interactive tool
        </p>
        <h2 id="calcTitle" className="mt-2 font-display text-3xl">
          Gold–silver ratio calculator
        </h2>
        <p className="mt-2 text-sm text-muted">
          Enter both prices in the same currency per troy ounce. The starting values are examples.
        </p>
        <div className="my-5 grid gap-4 sm:grid-cols-2">
          {(["Gold", "Silver"] as const).map((label) => (
            <label key={label} className="text-sm">
              {label} price per oz
              <input
                className="mt-2 block w-full min-w-0 rounded-lg border border-line bg-bg px-4 py-3 text-lg tabular-nums focus:border-gold"
                inputMode="decimal"
                maxLength={14}
                value={label === "Gold" ? gold : silver}
                onChange={(e) => (label === "Gold" ? setGold : setSilver)(e.target.value)}
              />
            </label>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true" className="border-t border-line pt-4">
          {value !== null ? (
            <>
              <p className="break-all text-3xl tabular-nums text-gold">{display} : 1</p>
              <p className="mt-2">
                One ounce of gold is worth {display} {value === 1 ? "ounce" : "ounces"} of silver at
                these prices.
              </p>
            </>
          ) : (
            <p>Enter two positive prices without thousands separators.</p>
          )}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
          <span>Gold price ÷ silver price</span>
          <button
            className="min-h-11 cursor-pointer text-gold hover:underline"
            onClick={() => {
              setGold("3000");
              setSilver("40");
            }}
          >
            Reset example
          </button>
        </div>
        {value !== null && (
          <ShareResult
            path="/markets/gold-silver-ratio"
            params={{ gold: gold.trim(), silver: silver.trim() }}
            text={`At ${gold.trim()} for gold and ${silver.trim()} for silver per ounce, the gold–silver ratio is ${display}:1. Try your own prices.`}
          />
        )}
        <a className="mt-4 block text-sm text-gold" href="#ratio-history">
          Explore annual ratios since 1960 ↓
        </a>
      </section>
      <HistoryChart type="ratio" />
    </>
  );
}
