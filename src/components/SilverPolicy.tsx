import { useState } from "react";
import { policySources, silverCases, mintComparison } from "@/lib/content/silver-policy";

const panel = "my-6 rounded-xl border border-line bg-surface p-5";
const title = "font-display text-3xl leading-tight";
const link = "text-gold underline underline-offset-4";
const essay = "my-10 scroll-mt-24 space-y-5 border-t border-line pt-8 text-lg leading-relaxed";

export function FreeSilver() {
  const [ratio, setRatio] = useState(32);
  const value = mintComparison(ratio);
  return (
    <section id="free-silver" className={essay}>
      <h2 className={title}>What did “free silver” mean?</h2>
      <p>
        Imagine two men at the Mint. One brings gold. The other brings silver. Who gets to turn his
        metal into dollars on demand?
      </p>
      <p>
        The Democrats wanted both men admitted on equal terms. Their 1896 platform called for
        unlimited coinage at a fixed ratio of <strong>16 to 1</strong>. The owner would supply the
        bullion. “Free” referred to access to coinage without a minting charge. Nobody was handing
        out silver.
      </p>
      <p>
        Compare that with the{" "}
        <a className={link} href="/history/silver#silver-laws">
          purchase laws of 1878 and 1890
        </a>
        . Congress had decided how much the Treasury should buy. Under free coinage, private owners
        would decide how much metal to bring in. That shift in power was the point.
      </p>
      <div className={panel}>
        <h3 className="font-display text-2xl">Take 16 ounces of silver to market</h3>
        <p className="my-3 text-sm text-muted">
          Move the market price while the proposed mint ratio stays fixed. All weights are fine troy
          ounces. These are hypothetical prices.
        </p>
        <label htmlFor="mint-market" className="flex flex-wrap justify-between gap-2 text-base">
          Silver per ounce of gold <strong className="text-gold">{ratio} : 1</strong>
        </label>
        <input
          id="mint-market"
          type="range"
          min="8"
          max="40"
          value={ratio}
          onChange={(e) => setRatio(+e.target.value)}
          className="w-full accent-gold"
        />
        <div className="flex gap-2 text-sm">
          {[12, 16, 32].map((n) => (
            <button
              type="button"
              className="rounded border border-line px-3 py-2 aria-pressed:text-gold"
              key={n}
              aria-pressed={ratio === n}
              onClick={() => setRatio(n)}
            >
              {n}:1
            </button>
          ))}
        </div>
        <div aria-live="polite" className="mt-5 space-y-3 text-base">
          {(
            [
              ["Mint equivalent", 1],
              ["Market value", value],
            ] as const
          ).map(([label, n]) => (
            <div key={label}>
              <div className="flex flex-wrap justify-between">
                <span>{label}</span>
                <strong>{n.toFixed(2)} oz gold</strong>
              </div>
              <div aria-hidden className="mt-1 h-2 rounded bg-black/20">
                <div
                  className={
                    "h-full rounded " + (label === "Market value" ? "bg-slate-400" : "bg-gold")
                  }
                  style={{ width: n * 50 + "%" }}
                />
              </div>
            </div>
          ))}
          <p>
            {ratio === 16
              ? "The two valuations agree. Neither metal has a price advantage at the Mint."
              : ratio > 16
                ? "The Mint gives silver the higher valuation. Owners have a reason to coin silver and keep gold out of circulation."
                : "Silver buys more gold outside the Mint. Owners have a reason to hold back silver and coin gold."}
          </p>
        </div>
        <p className="mt-3 text-sm text-muted">
          Market value = 16 ÷ market ratio. Mint equivalent compares the face values of coins. It
          assumes equal purchasing power and ignores costs. It promises no gold payout.
        </p>
      </div>
      <h3 className={title}>Who had a vote in the dollar?</h3>
      <p>
        In Chicago on July 9, Bryan asked the Democratic convention to count farmers and wage
        earners among the country’s business interests. A farmer with a fixed dollar debt knew
        exactly why the price level mattered. At $1 a bushel, a $100 payment cost him 100 bushels.
        At 50 cents it took 200. The bank could leave every word of the contract untouched and the
        farmer still had to sell twice as much wheat.
      </p>
      <p>
        Turn the example around and the saver with a fixed dollar claim has something to lose if
        prices rise. Neither side could guarantee what wheat would fetch under a different mint law.
        But calling the existing rules neutral gave the people who wrote them a free pass.
      </p>
      <p className="text-sm">
        <a className={link} href={policySources.free}>
          1896 Democratic platform · The Money Plank ↗
        </a>
        <br />
        <a className={link} href={policySources.speech}>
          Library of Congress · Cross of Gold (PDF) ↗
        </a>
      </p>
    </section>
  );
}

export function SilverPurchase() {
  const [index, setIndex] = useState(1);
  const [name, result, why] = silverCases[index];
  return (
    <section className={essay} id="silver-purchase-act">
      <h2 className={title}>The Silver Purchase Act of 1934</h2>
      <p>
        In January Washington changed the price of gold. On June 19 Congress gave the Treasury a new
        reason to buy silver. Seven weeks later, Roosevelt told some private owners they had to
        sell.
      </p>
      <h3 className={title}>A quarter of what?</h3>
      <p>
        Section 3 directed the Treasury to buy silver at home or abroad while silver accounted for
        less than a quarter of the combined monetary value of the government’s gold and silver
        stocks. The Secretary could choose timing and terms within the law’s limits.
      </p>
      <div className={panel}>
        <p className="text-sm uppercase tracking-wide text-muted">Illustrative monetary values</p>
        <div aria-hidden className="my-4 flex h-4 overflow-hidden rounded">
          <span className="w-3/4 bg-gold" />
          <span className="w-1/4 bg-slate-400" />
        </div>
        <div className="flex flex-wrap justify-between text-base">
          <strong className="text-gold">$300 gold</strong>
          <strong>$100 silver</strong>
        </div>
        <p className="mt-4 text-base">
          $100 ÷ $400 = 25%. With gold fixed at $300, the silver target is one third of the gold
          value. Counting bars or weighing ounces would answer a different question.
        </p>
      </div>
      <p>
        The law kept separate accounts for purchases and paper. Section 3 capped purchases of silver
        located in the continental United States on May 1 at 50 cents per fine ounce. Section 5 tied
        certificate issuance to the cost of purchases and required silver backing at monetary value
        for the certificates outstanding. A holder could demand standard silver dollars at the
        Treasury.
      </p>
      <h3 className={title}>Who had to surrender silver?</h3>
      <p>
        Section 7 gave the President power to compel delivery. Roosevelt used it on August 9 in
        Executive Order 6814. The Mint later reported paying 50.01 cents per fine ounce under the
        order. The compulsory delivery terms came from a different provision than the purchase
        ceiling.
      </p>
      <div className={panel}>
        <p className="mb-4 text-sm text-muted">
          Choose a holding in the continental United States. These examples apply the original
          August order on its effective date.
        </p>
        <div className="flex flex-wrap gap-2">
          {silverCases.map(([label], i) => (
            <button
              type="button"
              key={label}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
              className="rounded-lg border border-line px-3 py-2 text-left text-sm aria-pressed:border-gold aria-pressed:text-gold"
            >
              {label}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="mt-5 border-t border-line pt-4">
          <p className="text-sm text-muted">{name}</p>
          <p className="font-display text-2xl text-gold">{result}</p>
          <p className="mt-2 text-base">{why}</p>
        </div>
      </div>
      <p>
        Put two identical bars in the same New York vault. A private saver and a foreign central
        bank each own one. Read the exemptions again. The banker could point straight to §2(e).
        Where was the equivalent exemption for the saver?
      </p>
      <p>
        The Mint dates the order’s revocation to April 28, 1938. Abroad, the consequences of
        Washington’s purchases had already reached the people who used silver as money. Read{" "}
        <a className={link} href="/blog/china-1934-silver-appeal">
          China’s appeal to Washington
        </a>
        .
      </p>
      <p className="text-sm">
        <a className={link} href={policySources.act1934}>
          Congress · 48 Stat. 1178, §§3–7 (PDF) ↗
        </a>
        <br />
        <a className={link} href={policySources.order}>
          Executive Order 6814 · original exceptions ↗
        </a>
        <br />
        <a className={link} href={policySources.mint}>
          U.S. Mint · 1958 annual report (PDF) ↗
        </a>
      </p>
    </section>
  );
}
