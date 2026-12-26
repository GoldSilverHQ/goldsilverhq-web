import { useState } from "react";
import { silverLaws, silverSteps, silverPurchases } from "@/lib/content/silver-record";
export function SilverRecord() {
  const [cents, setCents] = useState(100);
  const example = silverPurchases(cents / 100)!;
  return (
    <div className="my-9 max-w-4xl">
      <nav aria-label="Silver as money" className="flex flex-wrap gap-4 text-sm text-gold">
        <a href="#silver-laws">1878 vs. 1890 ↓</a>
        <a href="#silver-certificates">Silver certificates ↓</a>
        <a href="/markets/silver-price-history">Silver vs. inflation →</a>
      </nav>
      <section id="silver-laws" className="mt-8 scroll-mt-24">
        <h2 className="font-display text-3xl">
          Bland–Allison vs. Sherman: Who set the price of silver?
        </h2>
        <p className="my-4 max-w-prose leading-relaxed">
          Neither law let a miner bring unlimited silver to the Mint and demand dollars in return.
          Congress made the Treasury a buyer. The difference between the two laws comes down to what
          Congress counted.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {silverLaws.map((l) => (
            <article key={l.year} className="rounded-xl border border-line bg-surface p-5">
              <a href={"/history/" + l.year} className="text-sm text-gold">
                {l.year} · {l.title} →
              </a>
              <h3 className="mt-2 font-display text-2xl">{l.unit}</h3>
              <p className="mt-2 leading-relaxed text-muted">{l.rule}</p>
              <a className="mt-3 inline-block text-sm underline" href={l.source}>
                Read section 1 (PDF) ↗
              </a>
            </article>
          ))}
        </div>
        <div className="mt-3 rounded-xl border border-line p-5">
          <label className="font-medium" htmlFor="silver-price">
            Test a silver price of ${(cents / 100).toFixed(2)} per ounce
          </label>
          <input
            id="silver-price"
            type="range"
            min="50"
            max="125"
            step="5"
            value={cents}
            onChange={(e) => setCents(+e.target.value)}
            className="h-10 w-full accent-[#deb55d]"
            aria-valuetext={cents + " cents per ounce"}
          />
          <p aria-live="polite" className="leading-relaxed">
            In 1878 the monthly budget would buy{" "}
            <strong className="text-gold">
              {example.low.toFixed(2)}–{example.high.toFixed(2)} million ounces
            </strong>
            . In 1890 the full monthly quantity would cost{" "}
            <strong className="text-gold">${example.cost.toFixed(3)} million</strong>.
          </p>
          <p className="mt-3 text-xs text-muted">
            Hypothetical monthly purchases at one price, assuming enough silver was offered. The
            slider stays below the Sherman Act ceiling.
          </p>
        </div>
        <a className="mt-4 inline-block text-gold" href="/history/america/crime-of-1873">
          Why silver advocates wanted free coinage →
        </a>
      </section>
      <section id="silver-demonetization" className="my-12 scroll-mt-24">
        <h2 className="font-display text-3xl">
          What did silver demonetization actually take away?
        </h2>
        <p className="my-4 max-w-prose leading-relaxed">
          Put a bar, a coin and a certificate on the table. Three people own silver or a claim on
          it. The law could change the position of each owner separately.
        </p>
        {[
          [
            "Bullion owner",
            "India · 1893",
            "Could I turn my silver into new rupees?",
            "Private owners lost free access to the mint. Existing rupees still passed from hand to hand.",
            "/history/silver/india-silver-rupee-1893",
          ],
          [
            "Coin holder",
            "Switzerland · 1971",
            "Could I still pay with the old coin?",
            "The silver pieces were formally withdrawn. Their owners still held the metal.",
            "/history/silver/last-silver-coins-by-country#country-guide",
          ],
          [
            "Note holder",
            "United States · 1968",
            "Could I still demand silver?",
            "The deadline ended the claim to bullion. The certificate retained its dollar face value.",
            "/history/silver/silver-certificate-vs-federal-reserve-note#redemption-dates",
          ],
        ].map(([label, date, q, answer, url]) => (
          <details key={label} className="border-t border-line py-4">
            <summary className="cursor-pointer text-gold">
              {label} · {q}
            </summary>
            <p className="my-3 max-w-prose leading-relaxed">{answer}</p>
            <a className="text-sm underline" href={url}>
              {date} · Read the case →
            </a>
          </details>
        ))}
      </section>
      <section className="mt-10 scroll-mt-24" id="silver-certificates">
        <h2 className="font-display text-3xl">
          When did the US stop redeeming silver certificates?
        </h2>
        <p className="my-4 max-w-prose text-lg">
          June 24, 1968 was the last day to claim bullion. The Mint had already removed silver from
          new dimes and quarters. The half dollar still contained it.
        </p>
        <div className="my-5 grid gap-3 sm:grid-cols-2">
          <a
            className="rounded-xl border border-line bg-surface p-5 hover:border-gold"
            href="/history/silver/last-silver-coins-by-country"
          >
            <span className="text-xs tracking-widest text-gold uppercase">
              Coins · Six countries
            </span>
            <span className="mt-2 block font-display text-xl">
              When did silver leave your change? →
            </span>
          </a>
          <a
            className="rounded-xl border border-line bg-surface p-5 hover:border-gold"
            href="/history/silver/silver-certificate-vs-federal-reserve-note"
          >
            <span className="text-xs tracking-widest text-gold uppercase">Notes · Five dates</span>
            <span className="mt-2 block font-display text-xl">
              Which dollar could you trade for metal? →
            </span>
          </a>
        </div>
        {silverSteps.map((s) => (
          <div
            key={s.year}
            id={"deadline-" + s.year}
            className="scroll-mt-24 grid gap-2 border-t border-line py-5 sm:grid-cols-[6rem_1fr]"
          >
            <span className="font-display text-2xl text-gold">{s.year}</span>
            <div>
              <h3 className="font-medium">{s.heading}</h3>
              <p className="my-2 max-w-prose leading-relaxed text-muted">{s.text}</p>
              <a className="text-sm underline" href={s.source}>
                US Mint archive ↗
              </a>
            </div>
          </div>
        ))}
        <nav className="flex flex-wrap gap-5 text-sm text-gold">
          <a href="/history/1965">Inside the 1965 half dollar →</a>
          <a href="/history/20th-century/bretton-woods-nixon-1971">
            Who could still redeem dollars for gold? →
          </a>
        </nav>
      </section>
    </div>
  );
}
