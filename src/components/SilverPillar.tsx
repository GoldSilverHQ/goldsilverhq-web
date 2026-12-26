import { archiveStories, archivePath } from "@/lib/content/silver-archive";
import { marketStories, marketPath } from "@/lib/content/silver-markets";
import { worldStories, worldPath } from "@/lib/content/silver-world";
import { coins } from "@/lib/content/silver-gallery";
import { useState } from "react";
import { ArticleSections, Breadcrumb } from "./Article";
import { HistoryChart } from "./HistoryChart";
import { SilverRecord } from "./SilverRecord";
import { silverHubBody } from "@/lib/content/bodies";
import { silverArticles, silverEras, standards } from "@/lib/content/silver-trail";

function SilverTimeline() {
  const [active, setActive] = useState(0);
  const current = silverEras[active];
  return (
    <section id="silver-timeline" className="my-12 scroll-mt-24">
      <h2 className="font-display text-3xl">Six chapters in the life of silver</h2>
      <div className="mt-5 grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
        {silverEras.map((era, i) => (
          <button
            type="button"
            className="flex items-center gap-3 rounded-lg border border-line p-3 text-left hover:bg-surface aria-pressed:border-gold aria-pressed:bg-surface"
            key={era.id}
            aria-pressed={i === active}
            aria-controls="era-summary"
            onClick={() => setActive(i)}
          >
            <span className="font-display text-2xl text-gold">0{i + 1}</span>
            <span>
              <span className="block text-xs text-muted">{era.period}</span>
              {era.title}
            </span>
          </button>
        ))}
      </div>
      <div
        id="era-summary"
        aria-live="polite"
        className="mt-5 grid gap-4 rounded-xl border border-line bg-surface p-5 sm:grid-cols-[1.3fr_1fr] sm:p-7"
      >
        <div>
          <h3 className="mb-2 font-display text-2xl">{current.title}</h3>
          <p className="mb-4 leading-relaxed">{current.intro}</p>
          <a href={current.source} className="text-sm text-muted underline underline-offset-4">
            {current.credit} ↗
          </a>
        </div>
        <div>
          {silverArticles
            .filter((r) => r.era === current.id)
            .map((a) => (
              <a
                href={a.path}
                key={a.id}
                className="block border-b border-line py-2 hover:text-gold"
              >
                <span className="block text-xs text-gold">{a.period}</span>
                {a.title} →
              </a>
            ))}
        </div>
      </div>
      <a className="mt-4 inline-block text-sm text-gold" href="#silver-library">
        Browse all {silverArticles.length} reading links ↓
      </a>
    </section>
  );
}
function SilverMap() {
  const [selected, choose] = useState(0);
  const point = standards[selected];
  const story = worldStories.find((s) => s.place === point.place);
  return (
    <section id="silver-map" className="my-12 scroll-mt-24">
      <h2 className="font-display text-3xl">How countries broke with silver</h2>
      <p className="mt-3 max-w-prose leading-relaxed text-muted">
        Closing a mint to private bullion, changing a currency’s standard and banning payments in
        silver were three different ways to strip the metal of monetary power. Explore five
        decisions.
      </p>
      <div className="mt-5 overflow-hidden rounded-xl border border-line bg-surface lg:grid lg:grid-cols-[1.65fr_1fr]">
        <div className="relative my-auto aspect-[2/1] bg-[#11191f]">
          <img
            src="/images/history/silver/world-land.svg"
            alt=""
            width="800"
            height="400"
            loading="lazy"
            className="w-full"
          />
          {standards.map((p, i) => (
            <button
              type="button"
              key={p.place}
              aria-label={p.place + " " + p.date}
              aria-pressed={i === selected}
              title={p.place}
              onClick={() => choose(i)}
              style={{ left: (p.lon + 180) / 3.6 + "%", top: (90 - p.lat) / 1.8 + "%" }}
              className="absolute grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/50 bg-black text-xs text-white shadow-lg aria-pressed:z-10 aria-pressed:border-gold aria-pressed:bg-gold aria-pressed:text-black sm:size-8"
            >
              {i + 1}
            </button>
          ))}
        </div>
        <div className="p-5 sm:p-7" aria-live="polite">
          <p className="text-sm text-gold">
            {point.place} · {point.date}
          </p>
          <h3 className="my-3 font-display text-2xl">{point.label}</h3>
          <p className="mb-4 leading-relaxed">{point.detail}</p>
          <a
            className="mb-3 block text-sm text-gold hover:underline"
            href={story ? worldPath(story) : "/history/america/crime-of-1873"}
          >
            {story?.title ?? "The Crime of 1873"} →
          </a>
          <a className="text-sm text-muted underline" href={point.source}>
            {point.credit} ↗
          </a>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {standards.map((p, i) => (
          <button
            key={p.place}
            type="button"
            className="rounded-full border border-line px-3 py-2 text-sm aria-pressed:border-gold aria-pressed:text-gold"
            aria-pressed={i === selected}
            onClick={() => choose(i)}
          >
            {i + 1} · {p.place}
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs text-muted">
        Markers identify examples, not historical borders. Map data · Natural Earth.
      </p>
    </section>
  );
}
export function SilverPillar() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-9 [overflow-wrap:anywhere]">
      <Breadcrumb
        items={[
          { href: "/", label: "Home" },
          { href: "/history", label: "History" },
          { label: "Silver as money" },
        ]}
      />
      <header className="relative isolate overflow-hidden rounded-xl border border-line bg-[#100f0e]">
        <img
          src="/images/history/silver/potosi.jpg"
          alt="Potosí and Cerro Rico in 1758"
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#090908_0%,#090908d9_32%,#09090822_90%)] max-sm:bg-[linear-gradient(0deg,#090908_0%,#090908ed_47%,transparent_100%)]" />
        <div className="absolute top-0 right-0 -z-10 h-40 w-full sm:h-full sm:w-[46%]">
          <img
            src="/images/history/silver/silver-thursday.jpg"
            alt="An 1886 US one-dollar silver certificate"
            className="absolute top-[22%] right-[-4%] w-[67%] rotate-[9deg] shadow-2xl sm:top-[40%] sm:w-[90%]"
          />
          <img
            src="/images/history/silver/piece-of-eight/chopmarked-eight-reales.jpg"
            alt="An eight-real piece stamped by merchants"
            className="absolute top-[26%] right-[49%] aspect-square w-[31%] -rotate-12 rounded-full object-cover shadow-2xl sm:top-[23%] sm:w-[45%]"
          />
        </div>
        <div className="px-5 pt-40 pb-7 sm:max-w-[56%] sm:px-8 sm:py-14 lg:p-12">
          <p className="text-xs font-semibold tracking-[.18em] text-gold-soft uppercase">
            Sound money history
          </p>
          <h1 className="mt-4 font-brand text-4xl leading-[1.05] text-[#fff8eb] sm:text-5xl lg:text-6xl">
            The rise and fall of silver as money
          </h1>
          <p className="mt-5 max-w-md leading-relaxed text-stone-200">
            A silver coin put the metal in your hand. A silver certificate put a promise in its
            place. On June 24, 1968, Washington let that promise expire.
          </p>
        </div>
      </header>
      <details className="mt-2 text-xs leading-relaxed text-muted">
        <summary className="cursor-pointer">
          Image credits · Potosí, eight reales and a US silver certificate
        </summary>
        Gaspar Miguel de Berrío, Potosí panorama (1758), CC0 reproduction via Wikimedia Commons.
        Chopmarked eight reales (1821), Bode-Museum, Berlin, CC0 via Wikimedia Commons. US silver
        certificate, series of 1886, public domain.
      </details>
      <nav
        aria-label="Silver chapter index"
        className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-y border-line py-4 text-sm text-gold"
      >
        {[
          ["silver-timeline", "Timeline"],
          ["silver-archive", "Money in practice"],
          ["silver-world", "World"],
          ["silver-coins", "Coins"],
          ["silver-map", "World map"],
          ["silver-laws", "Purchase laws"],
          ["silver-certificates", "Redemption"],
          ["ratio-history", "Gold–silver ratio"],
          ["silver-demonetization", "Demonetization"],
          ["market-guide", "How silver trades"],
          ["silver-library", "Reading list"],
        ].map(([id, t]) => (
          <a key={id} href={"#" + id} className="hover:underline">
            {t} ↓
          </a>
        ))}
      </nav>
      <SilverTimeline />
      <section id="silver-archive" className="my-12 scroll-mt-24">
        <h2 className="font-display text-3xl">How silver worked in everyday life</h2>
        <p className="my-4 max-w-prose leading-relaxed text-muted">
          Read a merchant’s loan, count a medieval purse or follow silver across the Pacific. Each
          record asks who could set the terms of a payment.
        </p>
        <div className="grid gap-x-7 sm:grid-cols-2">
          {archiveStories.map((s) => (
            <a
              key={s.slug}
              className="border-t border-line py-5 hover:text-gold"
              href={archivePath(s)}
            >
              <span className="text-sm text-gold">{s.period} ↗</span>
              <h3 className="mt-1 font-display text-2xl">{s.title}</h3>
            </a>
          ))}
        </div>
      </section>
      <section id="silver-world" className="my-10 scroll-mt-24">
        <h2 className="font-display text-3xl">Silver around the world</h2>
        <p className="mt-3 mb-5 text-muted">
          Follow a tax payment in China, a handful of francs in Europe and the changing rules at
          three national mints.
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {worldStories.map((w) => (
            <a
              key={w.id}
              href={worldPath(w)}
              className="rounded-lg border border-line bg-surface p-4 hover:border-gold"
            >
              <span className="text-xs text-gold">{w.period}</span>
              <span className="mt-2 block font-display text-xl">{w.place} →</span>
              <span className="mt-3 block text-sm text-muted">{w.question}</span>
            </a>
          ))}
        </div>
      </section>
      <section id="silver-coins" className="my-12 scroll-mt-24">
        <h2 className="font-display text-3xl">Three coins, three guarantees</h2>
        <p className="my-3 text-muted">Open a photograph to inspect the marks on the metal.</p>
        <div className="grid gap-5 md:grid-cols-3">
          {coins.map((c) => (
            <figure key={c.src} className="min-w-0">
              <a
                href={c.src}
                target="_blank"
                rel="noopener noreferrer"
                className="block cursor-zoom-in overflow-hidden rounded-lg bg-black"
              >
                <img
                  alt={c.alt}
                  src={c.src}
                  loading="lazy"
                  className="aspect-[2/1] w-full object-contain"
                />
              </a>
              <figcaption className="mt-3">
                <span className="text-xs text-muted">{c.date}</span>
                <a
                  className="mt-1 block font-medium text-gold"
                  href={silverArticles.find((a) => a.id === c.article)!.path}
                >
                  {c.title} →
                </a>
                <p className="my-2 text-sm leading-relaxed">{c.note}</p>
                <small className="text-xs text-muted">{c.credit}</small>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-10">
        <div className="min-w-0">
          <ArticleSections sections={silverHubBody.slice(0, 4)} />
          <SilverMap />
          <SilverRecord />
          <ArticleSections sections={silverHubBody.slice(4)} startIndex={4} />
          <HistoryChart type="ratio" />
        </div>
        <aside className="mb-8 self-start rounded-xl border border-line p-5 lg:sticky lg:top-24">
          <h2 className="font-display text-xl">Measure it yourself</h2>
          <p className="my-3 text-sm leading-relaxed text-muted">
            A rising silver price can still leave you with less buying power. Start in 1980. Then
            try 2000.
          </p>
          <a
            className="block py-2 text-sm text-gold"
            href="/markets/silver-price-history?from=1980&to=2025&oz=1#calculator"
          >
            Silver vs. inflation →
          </a>
          <a className="block py-2 text-sm text-gold" href="/markets/gold-silver-ratio#calculator">
            Convert gold into silver →
          </a>
          <a
            className="block py-2 text-sm text-gold"
            href="/sound-money/inflation-purchasing-power#dollar-history"
          >
            The dollar since 1913 →
          </a>
        </aside>
      </div>
      <a href="/history/gold-standard" className="my-6 block text-gold">
        Who could exchange a banknote for gold? Explore the gold standard →
      </a>
      <section id="market-guide" className="my-12 scroll-mt-24">
        <h2 className="font-display text-3xl">Who sets the price of silver?</h2>
        <p className="my-4 max-w-prose leading-relaxed text-muted">
          Follow an ounce from a London auction to a New York trading desk. See who can demand
          delivery, who can change the collateral rules and what prosecutors found in the order
          book.
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          {marketStories.map((s, i) => (
            <a
              key={s.id}
              href={marketPath(s)}
              className={
                "rounded-xl border border-line bg-surface p-5 hover:border-gold " +
                (i === 0 ? "md:col-span-2" : "")
              }
            >
              <span className="text-sm text-gold">{s.period} ↗</span>
              <h3 className="my-2 font-display text-2xl">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{s.summary}</p>
            </a>
          ))}
        </div>
      </section>
      <section id="silver-library" className="scroll-mt-24 border-t border-line pt-9">
        <h2 className="font-display text-3xl">Explore the silver archive</h2>
        <div className="mt-6 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {silverEras.map((era, i) => (
            <div id={"silver-" + era.id} className="scroll-mt-24" key={era.id}>
              <h3 className="mb-2 text-lg text-gold">
                0{i + 1} · {era.title}
              </h3>
              {silverArticles
                .filter((r) => r.era === era.id)
                .map((r) => (
                  <a
                    key={r.id}
                    className="block border-b border-line py-3 text-sm hover:text-gold"
                    href={r.path}
                  >
                    {r.title} →
                  </a>
                ))}
            </div>
          ))}
        </div>
      </section>
      <details className="my-8 rounded-xl border border-line p-5">
        <summary className="cursor-pointer text-gold">
          Museum records, historical documents and research
        </summary>
        {[...silverEras, ...standards].map((r) => (
          <a
            className="mt-3 block text-sm underline"
            key={"place" in r ? r.place : r.id}
            href={r.source}
          >
            {"place" in r ? r.place : r.title} · {r.credit} ↗
          </a>
        ))}
      </details>
      <a className="text-gold" href="/history">
        ← Sound money history
      </a>
    </div>
  );
}
