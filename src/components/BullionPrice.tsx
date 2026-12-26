import { useState } from "react";
import { barPrice, finePrice, standardPrice } from "@/lib/content/gold-math";
import { goldSources } from "@/lib/content/gold-trail";
const money = (n: number) =>
  "£" + n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export function BullionPrice() {
  const [amount, choose] = useState(100);
  return (
    <section
      id="bullion-price"
      className="my-8 scroll-mt-24 rounded-xl border border-line bg-surface p-5 sm:p-7"
    >
      <p className="text-xs tracking-widest text-gold uppercase">Bank of England · 1925</p>
      <h2 className="mt-3 font-display text-3xl">Could you afford a gold bar?</h2>
      <p className="my-3 leading-relaxed">
        The Bank sold bars of roughly 400 fine troy ounces. At the statutory rate, a bar containing
        exactly 400 cost about <strong>{money(barPrice)}</strong> in decimal pounds.
      </p>
      <label htmlFor="pounds-1925" className="flex flex-wrap justify-between gap-2 py-2">
        Your cash in 1925 <strong className="text-gold">{money(amount)}</strong>
      </label>
      <input
        id="pounds-1925"
        type="range"
        min="1"
        max="2000"
        value={amount}
        onChange={(e) => choose(+e.target.value)}
        className="w-full accent-gold"
      />
      <div className="my-3 flex flex-wrap gap-2">
        {[1, 100, 1000, 1700].map((n) => (
          <button
            type="button"
            key={n}
            aria-pressed={amount === n}
            onClick={() => choose(n)}
            className="rounded border border-line px-3 py-2 text-sm aria-pressed:border-gold aria-pressed:text-gold"
          >
            £{n}
          </button>
        ))}
      </div>
      <div className="mt-5 h-3 overflow-hidden rounded bg-black/30" aria-hidden>
        <div
          style={{ width: Math.min(100, (100 * amount) / barPrice) + "%" }}
          className="h-full bg-gold"
        />
      </div>
      <output htmlFor="pounds-1925" className="mt-4 block font-medium">
        {amount < barPrice
          ? money(barPrice - amount) + " short of this bar."
          : money(amount - barPrice) + " left after buying this bar."}
      </output>
      <p className="mt-2 text-sm text-muted">
        Actual weights varied. The Bank had no obligation to cut off a smaller piece.
      </p>
      <details className="mt-4 text-sm leading-relaxed">
        <summary className="cursor-pointer text-gold">Check the calculation</summary>
        <p className="my-3">
          £3 17s 10½d = £{standardPrice} per standard ounce. The coinage standard was 11/12 fine.
          Multiply by 12/11 to get {money(finePrice)} per fine ounce, then by 400 using the
          unrounded rate.
        </p>
      </details>
      {(["bars", "coinage"] as const).map((k) => (
        <a key={k} className="mt-3 block text-sm text-gold underline" href={goldSources[k][1]}>
          {goldSources[k][0]} ↗
        </a>
      ))}
    </section>
  );
}
