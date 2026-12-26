import { useState, type ReactNode } from "react";
import { chapters, records, trades, fills, payments, total } from "@/lib/content/silver-evidence";
import { marketStories, marketPath, exposure } from "@/lib/content/silver-markets";
import { Breadcrumb } from "./Article";
import { SilverNav } from "./SilverNav";

const currency = (n: number) => "$" + n.toLocaleString("en-US");
const kicker = "text-xs font-semibold tracking-[.15em] uppercase text-[#ebb858]";
const link = "underline decoration-line-gold underline-offset-4 hover:text-gold-soft";
const key =
  "rounded-md border border-line px-3 py-2 text-sm text-silver-bright hover:border-gold aria-pressed:border-[#dfa547] aria-pressed:bg-[#382a16] aria-pressed:text-[#ffdb98]";
const colors = ["#e9b55f", "#a0cde1", "#b2b1d6"];
function Exhibit({
  n,
  title,
  caption,
  children,
}: {
  n: number;
  title: string;
  caption: string;
  children: ReactNode;
}) {
  return (
    <figure className="my-9 rounded-xl border border-[#35444f] bg-[#0e171e] p-4 sm:p-7">
      <p className={kicker}>Exhibit 0{n}</p>
      <h3 className="mt-2 mb-5 text-2xl font-semibold leading-tight">{title}</h3>
      {children}
      <figcaption className="mt-5 border-t border-[#34424c] pt-3 text-sm leading-relaxed text-[#b3c2ca]">
        {caption}
      </figcaption>
    </figure>
  );
}
function Replay() {
  const [choice, choose] = useState(0),
    [step, select] = useState(1);
  const t = trades[choice];
  const labels = ["Entry", "Pressure", "Fill", "Cancel"];
  return (
    <Exhibit
      n={1}
      title="Watch the order disappear"
      caption="Source · JPMorgan statement of facts, Appendix A, ¶¶35 and 37. Times are approximate, US Eastern. Only the trader’s orders are shown. Bar lengths represent original quantities, including hidden size, rather than total visible market depth."
    >
      <div role="group" aria-label="Select trading episode" className="flex flex-wrap gap-2">
        {trades.map((a, i) => (
          <button
            type="button"
            className={key}
            key={a.name}
            aria-pressed={i === choice}
            onClick={() => {
              choose(i);
              select(1);
            }}
          >
            {a.name} · {a.day}
          </button>
        ))}
      </div>
      <div className="my-6 grid gap-5">
        {[
          [t.real, t.qty, t.price, step >= 2 ? "Filled" : "Genuine"],
          [
            t.fake,
            t.size,
            t.level,
            step === 0 ? "Pending" : step === 3 ? "Cancelled" : "Deceptive",
          ],
        ].map(([side, size, level, state], i) => (
          <div key={i}>
            <div className="flex flex-wrap justify-between gap-1 text-sm tabular-nums">
              <span>
                {side} {size} · {level}
              </span>
              <strong style={{ color: colors[i] }}>{state}</strong>
            </div>
            <div className="mt-2 h-4 rounded-sm bg-[#24323b]">
              <div
                className="h-full rounded-sm motion-safe:transition-all"
                style={{
                  width: (100 * Number(size)) / t.size + "%",
                  backgroundColor: colors[i],
                  opacity:
                    i === 1 && (step === 0 || step === 3) ? 0 : i === 0 && step >= 2 ? 0.4 : 1,
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-1 sm:grid-cols-4" role="group" aria-label="Replay stage">
        {labels.map((label, i) => (
          <button
            type="button"
            key={label}
            aria-pressed={step === i}
            className={key}
            onClick={() => select(i)}
          >
            {i + 1} · {label}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-5 min-h-28">
        <div className="mb-1 font-mono text-lg text-[#e9b55f]">{t.steps[step][0]}</div>
        <p className="leading-relaxed">{t.steps[step][1]}</p>
      </div>
      <details>
        <summary className="cursor-pointer text-sm text-silver">
          Read both sequences in full
        </summary>
        {trades.map((a) => (
          <div key={a.name} className="mt-4">
            <strong>
              {a.day} · ¶{a.section}
            </strong>
            {a.steps.map(([time, description]) => (
              <p key={time} className="my-2 text-sm leading-relaxed">
                <span className="font-mono text-gold-soft">{time}</span> {description}
              </p>
            ))}
          </div>
        ))}
      </details>
    </Exhibit>
  );
}
function Ratios() {
  return (
    <Exhibit
      n={2}
      title="How much of each order actually traded?"
      caption="Source · Seventh Circuit opinion, pp. 5–6. Percentage of contracts filled in the trial examples. This was a selected precious-metals sample, not the share of all silver orders that were deceptive."
    >
      {fills.map(([name, real, fake]) => (
        <div key={name} className="my-6">
          <strong>{name}</strong>
          {[real, fake].map((v, i) => (
            <div
              key={i}
              className="mt-2 grid grid-cols-[5.2rem_1fr_4rem] items-center gap-2 text-sm"
            >
              <span>{i ? "Spoof" : "Genuine"}</span>
              <div className="h-3 bg-[#26343e]">
                <div style={{ width: v + "%", backgroundColor: colors[i] }} className="h-full" />
              </div>
              <span className="text-right tabular-nums">{v.toFixed(2)}%</span>
            </div>
          ))}
        </div>
      ))}
    </Exhibit>
  );
}
function Breakdown() {
  return (
    <Exhibit
      n={3}
      title="One resolution, three kinds of payment"
      caption="Source · US Department of Justice. Combined precious metals and Treasury schemes. The agreement credits overlapping payments."
    >
      <p className="text-3xl font-semibold tabular-nums sm:text-4xl">{currency(total)}</p>
      <div className="mt-5 mb-4 flex h-6 gap-px overflow-hidden rounded-sm">
        {payments.map(([name, n], i) => (
          <div key={name} style={{ flex: n, backgroundColor: colors[i] }} />
        ))}
      </div>
      {payments.map(([label, n], i) => (
        <div
          key={label}
          className="flex flex-wrap justify-between gap-1 border-b border-line py-3 text-sm sm:text-base"
        >
          <span>
            <span
              className="mr-2 inline-block size-2.5 rounded-full"
              style={{ backgroundColor: colors[i] }}
            />
            {label}
          </span>
          <span className="tabular-nums">
            {currency(n)} · {((100 * n) / total).toFixed(1)}%
          </span>
        </div>
      ))}
    </Exhibit>
  );
}
function Impact() {
  const [ticks, set] = useState(0);
  const quantity = trades[0].qty - trades[0].initial;
  return (
    <Exhibit
      n={4}
      title="What would one tick have changed?"
      caption="A hypothetical execution difference for the last 14 contracts in the April 2009 example. No claim is made about realized profits or damages."
    >
      <label htmlFor="assumed-ticks" className="flex flex-wrap justify-between gap-1">
        Assumed price gap{" "}
        <b>
          {ticks} {ticks === 1 ? "tick" : "ticks"} · ${(ticks * 0.005).toFixed(3)}/oz
        </b>
      </label>
      <input
        id="assumed-ticks"
        type="range"
        min="0"
        max="6"
        step="1"
        value={ticks}
        onChange={(e) => set(+e.target.value)}
        className="my-2 h-10 w-full accent-[#e9b55f]"
      />
      <div className="flex flex-wrap gap-2">
        {[0, 1, 2, 4, 6].map((n) => (
          <button
            type="button"
            className={key}
            key={n}
            aria-pressed={n === ticks}
            onClick={() => set(n)}
          >
            {n} {n === 1 ? "tick" : "ticks"}
          </button>
        ))}
      </div>
      <output
        className="my-5 block text-5xl font-semibold text-[#e9b55f]"
        htmlFor="assumed-ticks"
        aria-live="polite"
      >
        {currency(quantity * exposure(ticks * 0.5))}
      </output>
      <p>14 contracts × 5,000 ounces × ${(ticks * 0.005).toFixed(3)} per ounce</p>
    </Exhibit>
  );
}
const exhibits: Record<string, [number, () => ReactNode]> = {
  orders: [4, Replay],
  intent: [5, Ratios],
  money: [3, Breakdown],
  scale: [4, Impact],
};
export function SilverInvestigation() {
  const story = marketStories.find((a) => a.id === "cases")!;
  const minutes = Math.ceil(
    chapters
      .flatMap((c) => c.paragraphs)
      .join(" ")
      .split(/\s+/).length / 225,
  );
  return (
    <article className="mx-auto max-w-6xl px-4 py-10 sm:px-7" id="silver-investigation">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "History", href: "/history" },
          { label: "Silver", href: "/history/silver" },
          { label: "Market manipulation" },
        ]}
      />
      <header className="mt-9">
        <p className={kicker}>GoldSilverHQ · Investigation &nbsp; / &nbsp; 2008–2025</p>
        <h1 className="mt-4 max-w-5xl font-brand text-[clamp(2.6rem,6.6vw,5.6rem)] leading-[1.02] tracking-tight">
          Is the silver price manipulated?
        </h1>
        <p className="mt-5 max-w-3xl text-xl leading-relaxed text-silver sm:text-2xl">
          A trader offered to sell 1.39 million ounces of silver. He wanted to buy. JPMorgan signed
          a public account of the trade eleven years later.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm text-muted">
          <span>By GoldSilverHQ</span>
          <span>·</span>
          <span>{minutes} min read</span>
          <span>·</span>
          <a className={link} href="#records">
            {Object.keys(records).length} sources ↓
          </a>
        </div>
        <figure className="mt-6">
          <img
            src="/images/history/silver/disappearing-orders.webp"
            alt="Illustration of a silver bar beside order book entries dissolving into scraps of paper over New York."
            width="1440"
            height="600"
            fetchPriority="high"
            className="w-full rounded-lg"
          />
          <figcaption className="my-2 text-xs text-muted">
            GoldSilverHQ · AI-generated editorial illustration. The trading figures below come from
            public records.
          </figcaption>
        </figure>
      </header>
      <div className="mt-9 grid items-start gap-8 lg:grid-cols-[12rem_minmax(0,44rem)] lg:justify-center lg:gap-16">
        <nav
          className="border-t border-line pt-4 lg:sticky lg:top-24"
          aria-label="Investigation contents"
        >
          <p className={kicker}>In this report</p>
          <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3 sm:grid-cols-3 lg:grid-cols-1">
            {chapters.map((c, i) => (
              <a key={c.id} className="text-sm text-silver hover:text-gold-soft" href={"#" + c.id}>
                <span className="mr-2 text-xs text-muted">0{i + 1}</span>
                {c.label}
              </a>
            ))}
          </div>
        </nav>
        <div className="min-w-0">
          <aside className="border-l-2 border-gold pl-5 text-xl leading-relaxed">
            <strong className="text-gold-soft">Yes.</strong> Traders deliberately distorted silver
            futures orders in both directions. A claim that banks held silver below a permanent
            price ceiling requires different evidence. Here’s what the records let us test.
          </aside>
          {chapters.map((c, i) => {
            const entry = exhibits[c.id],
              Graphic = entry?.[1];
            return (
              <section className="my-14 scroll-mt-24" id={c.id} key={c.id}>
                <p className={kicker}>
                  0{i + 1} &nbsp; / &nbsp; {c.label}
                </p>
                <h2 className="mt-3 mb-6 font-brand text-4xl leading-tight sm:text-5xl">
                  {c.title}
                </h2>
                {c.paragraphs.map((p, j) => (
                  <div key={j}>
                    <p
                      className={
                        p === "The seller knew he wanted to buy."
                          ? "my-8 font-brand text-3xl italic text-gold-soft"
                          : "my-5 text-lg leading-[1.78] text-[#e1ded7]"
                      }
                    >
                      {p}
                    </p>
                    {Graphic && entry[0] === j + 1 && <Graphic />}
                  </div>
                ))}
                <div className="mt-6 border-t border-line pt-3 text-sm text-muted">
                  Evidence ·{" "}
                  {c.refs.map((k) => (
                    <a key={k} className={"mr-4 inline-block py-1 " + link} href={records[k][1]}>
                      {records[k][0].split(" · ")[0]} ↗
                    </a>
                  ))}
                </div>
              </section>
            );
          })}
          <section id="records" className="scroll-mt-24 border-t border-line py-7">
            <h2 className="mb-4 text-2xl font-semibold">Check the record</h2>
            <p className="mb-4 leading-relaxed text-silver">
              Start with Appendix A. The April 2009 example appears in paragraph 37 and the May 2008
              example in paragraph 35. The exhibits use GoldSilverHQ calculations and redraw the
              data from the cited records.
            </p>
            {Object.entries(records).map(([k, [label, url]], i) => (
              <a
                key={k}
                href={url}
                className="flex gap-4 border-b border-line py-3 text-sm hover:text-gold-soft"
              >
                <span className="text-gold">{String(i + 1).padStart(2, "0")}</span>
                {label} ↗
              </a>
            ))}
          </section>
          <nav
            aria-label="Related coverage"
            className="my-6 rounded-lg border border-line bg-surface p-5"
          >
            <h2 className="mb-3 text-xl font-semibold">Follow the evidence</h2>
            {story.related
              .map((id) => marketStories.find((s) => s.id === id)!)
              .map((a) => (
                <a key={a.id} href={marketPath(a)} className="block py-2 text-gold-soft">
                  {a.title} →
                </a>
              ))}
            <a href={story.extra[1]} className="block py-2 text-gold-soft">
              {story.extra[0]} →
            </a>
          </nav>
          <SilverNav path={marketPath(story)} />
          <a href="#silver-investigation" className="text-sm text-muted">
            Back to the top ↑
          </a>
        </div>
      </div>
    </article>
  );
}
