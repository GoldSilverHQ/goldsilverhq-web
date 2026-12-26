import { useState } from "react";
import { Breadcrumb } from "./Article";
import { SilverNav } from "./SilverNav";
import {
  changeStories,
  changePath,
  coinChanges,
  halfSources,
  halfWeights,
  claimDates,
  noteSources,
  type ChangeStory,
} from "@/lib/content/silver-change";
const link = "text-gold underline underline-offset-4";
const h = "font-display text-3xl leading-tight";
const text = "my-4 max-w-prose text-lg leading-relaxed";
const panel = "my-7 rounded-xl border border-line bg-surface p-5 sm:p-7";
const button =
  "rounded-lg border border-line px-3 py-2 text-sm hover:border-gold aria-pressed:border-gold aria-pressed:text-gold";
function Evidence({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return (
    <section className="my-8 border-t border-line pt-5">
      <h2 className="mb-3 font-display text-2xl">Read the evidence</h2>
      {rows.map(([label, url]) => (
        <a href={url} key={url} className={"block py-2 text-sm " + link}>
          {label} ↗
        </a>
      ))}
    </section>
  );
}
function CoinTable() {
  const [filter, set] = useState("All");
  const countries = ["All", ...new Set(coinChanges.map((c) => c.country))];
  const rows = coinChanges.filter((c) => filter === "All" || filter === c.country);
  return (
    <section id="country-guide" className="my-10 scroll-mt-24">
      <h2 className={h}>The last silver issues by country</h2>
      <p className={text}>
        Start with the denomination. The dates below describe selected coins made for circulation.
        The percentages give the share of silver by weight before the change. Collector editions and
        bullion coins are outside this comparison.
      </p>
      <div role="group" aria-label="Filter by country" className="my-5 flex flex-wrap gap-2">
        {countries.map((c) => (
          <button
            type="button"
            className={button}
            aria-pressed={filter === c}
            onClick={() => set(c)}
            key={c}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="mb-2 text-sm text-muted" aria-live="polite">
        {rows.length} {rows.length === 1 ? "entry" : "entries"} ·{" "}
        {filter === "All" ? "All six countries" : filter}
      </p>
      <div className="hidden grid-cols-[1fr_1fr_1.6fr] gap-5 py-3 text-xs tracking-wider text-muted uppercase md:grid">
        <span>Country and coin</span>
        <span>Dates and silver share</span>
        <span>What changed</span>
      </div>
      {rows.map((c) => (
        <article
          key={c.coin}
          className="grid gap-3 border-t border-line py-6 md:grid-cols-[1fr_1fr_1.6fr] md:gap-5"
        >
          <div>
            <h3 className="font-display text-2xl">{c.country}</h3>
            <p className="mt-1 text-muted">{c.coin}</p>
          </div>
          <div>
            <p className="font-medium text-gold">{c.date}</p>
            <p className="mt-1 text-sm">{c.mark} silver</p>
            <p className="mt-1 text-sm text-muted">{c.event}</p>
          </div>
          <div>
            <p className="mb-3 leading-relaxed">{c.detail}</p>
            <a className={"text-sm " + link} href={c.url}>
              {c.credit} ↗
            </a>
          </div>
        </article>
      ))}
    </section>
  );
}
function Halves() {
  const [pairs, set] = useState(1);
  const grams = halfWeights(pairs)!;
  return (
    <section id="half-dollar-weight" className={panel + " scroll-mt-24"}>
      <h2 className={h}>How much silver was in a dollar of change?</h2>
      <p className="my-4 leading-relaxed">
        Put two Kennedy halves on the counter. Repeat with the next design. The till records a
        dollar each time. The scale tells a different story.
      </p>
      <label htmlFor="pairs" className="flex flex-wrap justify-between gap-2 font-medium">
        Face value{" "}
        <span className="text-gold">
          ${pairs} · {pairs * 2} half dollars
        </span>
      </label>
      <input
        id="pairs"
        type="range"
        min="1"
        max="100"
        value={pairs}
        onChange={(e) => set(+e.target.value)}
        className="h-10 w-full accent-[#deb55d]"
      />
      <div aria-live="polite">
        {[
          "1964 · 90% silver",
          "1965 design · 40% silver",
          "1971 circulation issue · Copper-nickel",
        ].map((caption, i) => (
          <div className="my-4" key={caption}>
            <div className="flex flex-wrap justify-between gap-1">
              <span>{caption}</span>
              <strong>{grams[i].toFixed(2)} g</strong>
            </div>
            <div aria-hidden className="my-2 h-3 rounded bg-black/30">
              <div
                style={{ width: (100 * grams[i]) / grams[0] + "%" }}
                className="h-full rounded bg-slate-300"
              />
            </div>
          </div>
        ))}
        <p className="font-medium text-gold">
          {(grams[0] - grams[1]).toFixed(2)} g less fine silver in the first redesign.
        </p>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        Each 1964 half weighed 12.5 g, including 11.25 g of silver. The 1965 law specified 4.6 g in
        an 11.5 g coin. These are mint specifications before wear. The bars compare equal face
        values.
      </p>
    </section>
  );
}
function LastCoins() {
  return (
    <>
      <p className={text}>
        A 1968 Canadian quarter could be half silver or almost pure nickel. A Swiss five-franc piece
        from 1969 could contain silver even though the 1968 issue had already switched to
        copper-nickel. For a US quarter the familiar dividing line is 1964. Apply it to a Kennedy
        half dollar and you will miss an entire generation of silver coins.
      </p>
      <a href="#half-dollar-weight" className={link}>
        Compare the silver in two US half dollars ↓
      </a>
      <CoinTable />
      <h2 className={h}>Three dates can belong to one coin</h2>
      <p className={text}>
        The date stamped on a coin, the day the press struck it and the day it ceased to be accepted
        can all differ. In December 1965 the US Mint reported that roughly 390 million Kennedy
        halves made during 1964 and 1965 bore the date 1964. A calendar year of production and a
        date on a coin answer different questions.
      </p>
      <p className={text}>
        Switzerland tells the other half of the story. Swissmint says the metal in several smaller
        coins became worth more than their face value. Holders had a reason to take those coins out
        of circulation before the authorities formally withdrew them. No decree records the last
        time a shopkeeper handed one back in change.
      </p>
      <Halves />
      <h2 className={h}>Did removing silver demonetize the coin?</h2>
      <p className={text}>
        Changing what goes into tomorrow’s coins does nothing by itself to cancel the ones already
        in your pocket. A formal withdrawal goes further. Closing a mint to private silver is
        another change again. In{" "}
        <a href="/history/silver/india-silver-rupee-1893" className={link}>
          India in 1893
        </a>
        , owners of bullion lost the right to have it coined freely while silver rupees continued to
        circulate.
      </p>
      <p className={text}>
        Ask who controlled the next step. A mint could stop adding silver to a quarter. It could not
        reach into your pocket and take the silver out of an old one. A holder of a paper claim was
        in a different position. Washington could set a date after which the Treasury would keep the
        metal.
      </p>
      <Evidence rows={halfSources} />
    </>
  );
}
function Notes() {
  const [i, choose] = useState(2);
  const [date, claim, detail] = claimDates[i];
  return (
    <>
      <p className={text}>
        In December 1963 a cashier could hand you a one-dollar silver certificate or a one-dollar
        Federal Reserve note. Either settled a dollar of change. Only the certificate gave you a
        direct claim on Treasury silver. On June 25, 1968, you could still spend either note. The
        extra right on the certificate had expired overnight.
      </p>
      <section className={panel + " scroll-mt-24"} id="redemption-dates">
        <h2 className={h}>Take two dollars to the counter</h2>
        <p className="my-4">
          Pick a date. Each example assumes one dollar of each type. What metal could you claim from
          the government?
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Redemption date">
          {claimDates.map(([d], j) => (
            <button
              type="button"
              key={d}
              className={button}
              aria-pressed={i === j}
              onClick={() => choose(j)}
            >
              {d}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <p className="mt-5 text-sm text-muted">{date} · Silver redemption</p>
          <div className="my-4 grid gap-3 sm:grid-cols-2">
            {[
              ["Silver certificate", claim],
              ["Federal Reserve note", "No silver"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-line p-4">
                <h3 className="text-sm">{label}</h3>
                <p className="mt-2 font-display text-2xl text-gold">{value}</p>
                <p className="mt-2 text-sm text-muted">$1 face value</p>
              </div>
            ))}
          </div>
          <p className="leading-relaxed">{detail}</p>
        </div>
      </section>
      <h2 className={h}>Read the heading on the bill</h2>
      <p className={text}>
        Look for the words “Silver Certificate” or “Federal Reserve Note” across the face. The
        denomination tells you how many dollars the paper represents. The heading identifies the
        kind of obligation.
      </p>
      <p className={text}>
        The Richmond Fed recorded the change in its 1963 annual report. On November 26 it began
        issuing one-dollar Federal Reserve notes alongside the other Reserve Banks. Its reason for
        retiring silver certificates was remarkably specific. The government wanted to save silver
        for coinage. Less than two years later Congress removed silver from new dimes and quarters.
      </p>
      <p className={text}>
        Follow the metal through those two decisions. First, fewer paper dollars needed a silver
        reserve. Then the Mint needed less silver for each dollar of change. The face value stayed
        put both times.
      </p>
      <p className={text}>
        Federal Reserve notes carry a provision for redemption in lawful money. The Federal Reserve
        explains that this language gives the holder no right to demand a commodity. Another dollar
        can settle the claim. Try that answer on somebody who came to collect an ounce of metal.
      </p>
      <h2 className={h}>What the final exchange actually required</h2>
      <p className={text}>
        Congress set the clock running on June 24, 1967. The law allowed one more year. By then the
        Treasury had already spent more than three years offering bullion in place of silver
        dollars. Someone who remembered getting a coin for a certificate could be right about the
        past and still ask for the wrong thing in 1968.
      </p>
      <p className={text}>
        The Treasury’s May 1968 instructions named two cities, New York and San Francisco. Holders
        could present certificates in person at the assay office in either city. The Federal Reserve
        banks there could take the certificates too, but handed out receipts. To collect metal you
        still had to take the receipt to the assay office.
      </p>
      <p className={text}>
        For someone living a train ride away, an exchange right worth exercising on a large bundle
        of notes might have been uneconomic on a single dollar. Even a holder at the door on the
        final day faced a warning from the Treasury that the offices might be unable to serve
        everyone in time.
      </p>
      <h2 className={h}>What is a silver certificate worth today?</h2>
      <p className={text}>
        The currency retains its face value. Any collector premium depends on the particular note
        and what someone will pay for it. Multiplying the printed dollar amount by the current
        silver price would put a value on a right that ended in 1968.
      </p>
      <p className={text}>
        The date matters for gold history too. In 1968 some foreign monetary authorities could still
        obtain US gold. A private holder’s last route to Treasury silver closed three years before{" "}
        <a className={link} href="/history/gold-standard#gold-window">
          Nixon closed the gold window
        </a>
        .
      </p>
      <Evidence rows={noteSources} />
    </>
  );
}
export function SilverChange({ story }: { story: ChangeStory }) {
  const coins = story.id === "last";
  const other = changeStories[coins ? 1 : 0];
  return (
    <article
      className={
        "mx-auto px-4 py-10 [overflow-wrap:anywhere] " + (coins ? "max-w-5xl" : "max-w-3xl")
      }
    >
      <Breadcrumb
        items={[
          { href: "/", label: "Home" },
          { href: "/history", label: "History" },
          { href: "/history/silver", label: "Silver" },
          { label: coins ? "Circulation coins" : "Paper dollars" },
        ]}
      />
      <header className="mb-6 max-w-3xl border-b border-line pb-6">
        <p className="text-xs tracking-widest text-gold uppercase">
          Silver as money · {story.period}
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl">{story.title}</h1>
      </header>
      {coins ? <LastCoins /> : <Notes />}
      <a
        className="block rounded-xl border border-line p-5 text-gold hover:border-gold"
        href={changePath(other)}
      >
        {other.title} →
      </a>
      <SilverNav path={changePath(story)} />
    </article>
  );
}
