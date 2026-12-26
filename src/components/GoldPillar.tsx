import { useState } from "react";
import { goldChapters, goldArt, goldWindows, goldSources } from "@/lib/content/gold-trail";
import { goldParity } from "@/lib/content/gold-math";
import { Breadcrumb } from "./Article";
import { BullionPrice } from "./BullionPrice";
const link = "text-sm text-gold hover:underline underline-offset-4";
const heading = "font-display text-3xl sm:text-4xl leading-tight";
function Source({ id }: { id: keyof typeof goldSources }) {
  const [title, url] = goldSources[id];
  return (
    <a className={"block py-1 " + link} href={url}>
      {title} ↗
    </a>
  );
}
function Windows() {
  const [active, select] = useState(3);
  const [date, holder, outcome, detail, source] = goldWindows[active];
  return (
    <section className="my-10 scroll-mt-24" id="gold-windows">
      <h2 className={heading}>Who could claim the gold?</h2>
      <p className="my-4 max-w-prose text-lg leading-relaxed">
        When did America leave the gold standard? An American saver and a foreign central banker
        could give you two different dates. Both would have a case.
      </p>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {goldWindows.map(([year], i) => (
          <button
            type="button"
            key={year}
            aria-pressed={i === active}
            aria-controls="gold-result"
            onClick={() => select(i)}
            className="rounded-lg border border-line py-3 font-display text-xl hover:bg-surface aria-pressed:border-gold aria-pressed:bg-surface aria-pressed:text-gold"
          >
            {year}
          </button>
        ))}
      </div>
      <div
        id="gold-result"
        aria-live="polite"
        className="mt-3 grid gap-5 rounded-xl border border-line bg-surface p-6 sm:grid-cols-[1fr_1.7fr]"
      >
        <div>
          <p className="text-sm text-muted">
            {date} · {holder}
          </p>
          <h3 className="mt-2 font-display text-3xl text-gold">{outcome}</h3>
        </div>
        <div>
          <p className="mb-3 leading-relaxed">{detail}</p>
          <Source id={source} />
        </div>
      </div>
    </section>
  );
}
function Revaluation() {
  const [amount, choose] = useState(100);
  const { before, after, change } = goldParity(amount);
  return (
    <section
      id="gold-weight"
      className="my-7 scroll-mt-24 rounded-xl border border-line bg-surface p-5 sm:p-7"
    >
      <p className="text-xs tracking-widest text-gold uppercase">Official US parities · 1934</p>
      <h3 className="my-3 font-display text-3xl">How much gold did the dollar lose?</h3>
      <label htmlFor="gold-dollars" className="flex justify-between gap-2">
        Dollar amount <strong className="text-gold">${amount.toLocaleString("en-US")}</strong>
      </label>
      <input
        id="gold-dollars"
        type="range"
        min="1"
        max="1000"
        value={amount}
        onChange={(e) => choose(+e.target.value)}
        className="mt-3 w-full accent-gold"
      />
      <div aria-live="polite">
        {(
          [
            ["Old definition", before],
            ["New definition", after],
          ] as const
        ).map(([label, n]) => (
          <div key={label} className="my-4">
            <div className="flex flex-wrap justify-between gap-1">
              <span>{label}</span>
              <strong>{n.toFixed(3)} oz</strong>
            </div>
            <div className="mt-2 h-3 rounded bg-black/25">
              <div
                aria-hidden
                className="h-full rounded bg-gold"
                style={{ width: (100 * n) / before + "%" }}
              />
            </div>
          </div>
        ))}
        <p className="font-medium">
          {change.toFixed(3)} fewer fine troy ounces · {((100 * change) / before).toFixed(1)}% less
          gold per dollar
        </p>
      </div>
      <p className="my-3 text-sm leading-relaxed text-muted">
        The official price of gold rose about {(100 * (before / after - 1)).toFixed(1)}%. The gold
        weight of a dollar fell about {((100 * change) / before).toFixed(1)}%. Divide 23.22 grains
        by 480 for the old weight and 1 by 35 for the new one. These figures compare legal
        definitions. The public could no longer redeem at the new rate.
      </p>
      <Source id="weight" />
      <Source id="reserve" />
    </section>
  );
}
function Plate({ i }: { i: number }) {
  const [src, caption] = goldArt[i];
  return (
    <figure className="my-6">
      <a href={src} target="_blank" rel="noopener noreferrer">
        <img
          src={src}
          alt={caption}
          className="max-h-96 w-full rounded-lg bg-black/25 object-contain"
          loading="lazy"
        />
      </a>
      <figcaption className="mt-2 text-xs text-muted">{caption}</figcaption>
    </figure>
  );
}
export function GoldPillar() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-9 [overflow-wrap:anywhere]">
      <Breadcrumb
        items={[
          { href: "/", label: "Home" },
          { href: "/history", label: "History" },
          { label: "Gold standard" },
        ]}
      />
      <header className="relative isolate overflow-hidden rounded-xl bg-[#100e09]">
        <img
          src={goldArt[0][0]}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-30 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,#090806_0%,#090806ee_35%,#09080633_100%)] max-sm:bg-[linear-gradient(0deg,#090806_0%,#090806ed_50%,#09080622_100%)]" />
        <div className="absolute top-0 right-0 -z-10 h-48 w-full sm:h-full sm:w-[44%]">
          <img
            src={goldArt[1][0]}
            alt="1933 gold delivery notice"
            className="absolute top-[8%] right-[21%] h-[95%] rotate-[7deg] shadow-2xl"
          />
          <img
            src={goldArt[2][0]}
            alt="Series 1928 ten-dollar gold certificate"
            className="absolute right-[9%] bottom-[10%] w-[75%] max-sm:max-w-80 -rotate-[9deg] shadow-2xl sm:bottom-[17%] sm:w-[95%]"
          />
        </div>
        <div className="px-6 pt-56 pb-7 sm:w-[56%] sm:px-8 sm:py-14 lg:p-12">
          <p className="text-xs font-semibold tracking-[.18em] text-gold-soft uppercase">
            Sound money history
          </p>
          <h1 className="mt-4 font-brand text-4xl leading-[1.05] text-[#fff8eb] sm:text-5xl lg:text-6xl">
            The rise and fall of the gold standard
          </h1>
          <p className="mt-5 max-w-md leading-relaxed text-stone-200">
            A gold certificate once gave its holder a claim on metal. In 1933 Washington ordered
            most holders to turn in the certificate itself.
          </p>
        </div>
      </header>
      <details className="mt-3 text-xs leading-relaxed text-muted">
        <summary className="cursor-pointer">
          Explore the original documents and image credits
        </summary>
        {goldArt.slice(0, 3).map(([src, caption]) => (
          <a key={src} href={src} className="mt-2 block underline">
            {caption} ↗
          </a>
        ))}
        <Source id="recall" />
      </details>
      <nav
        aria-label="Gold standard tools"
        className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-y border-line py-4 text-sm text-gold"
      >
        <a href="#gold-windows">Redemption timeline ↓</a>
        <a href="#bullion-price">1925 bar calculator ↓</a>
        <a href="#gold-weight">1934 dollar calculator ↓</a>
        <a href="#gold-index">Reading guide ↓</a>
      </nav>
      <Windows />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <aside
          id="gold-index"
          className="scroll-mt-24 self-start rounded-xl border border-line p-5 lg:sticky lg:top-24 lg:order-last"
        >
          <h2 className="font-display text-xl">Six chapters</h2>
          {goldChapters.map((c) => (
            <a
              key={c.id}
              href={"#gold-" + c.id}
              className="block border-b border-line py-3 text-sm hover:text-gold"
            >
              <span className="mr-2 block text-xs text-muted">{c.period}</span>
              {c.title}
            </a>
          ))}
          <a className={"mt-4 block " + link} href="/history/silver">
            Explore silver as money →
          </a>
          <a className={"mt-3 block " + link} href="/markets/gold-price-history">
            Compare gold and inflation →
          </a>
        </aside>
        <div className="min-w-0">
          {goldChapters.map((c, i) => (
            <section
              id={"gold-" + c.id}
              key={c.id}
              className="mb-12 scroll-mt-24 border-t border-line pt-7"
            >
              <p className="mb-3 text-xs tracking-widest text-gold uppercase">
                0{i + 1} · {c.period}
              </p>
              <h2 className={heading}>{c.title}</h2>
              <p className="my-4 max-w-prose text-lg leading-relaxed">{c.intro}</p>
              {c.id === "recall" && <Plate i={3} />}
              {c.id === "window" && <Plate i={4} />}
              <p className="my-4 max-w-prose text-lg leading-relaxed">{c.detail}</p>
              <Source id={c.source} />
              {c.id === "bullion" && <BullionPrice />}
              {c.id === "recall" && <Revaluation />}
              <div className="mt-5">
                {c.links.map(([date, title, path]) => (
                  <a
                    key={path}
                    href={path}
                    className="grid grid-cols-[5.5rem_1fr_auto] items-baseline gap-2 border-b border-line py-3 hover:text-gold"
                  >
                    <span className="text-sm text-gold">{date}</span>
                    {title}
                    <span>→</span>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
