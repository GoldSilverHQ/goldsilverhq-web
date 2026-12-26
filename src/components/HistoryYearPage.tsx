import { BullionPrice } from "./BullionPrice";
import { goldSources } from "@/lib/content/gold-trail";
import { GoldNav } from "@/components/GoldNav";
import { worldStories, worldPath } from "@/lib/content/silver-world";
import { FreeSilver, SilverPurchase } from "./SilverPolicy";
import { SilverNav } from "@/components/SilverNav";
import { silverLaws } from "@/lib/content/silver-record";
import { ledger } from "@/lib/content/ledger";
import { priceStories } from "@/lib/content/price-stories";
import { calculatorPath, cpiSource } from "@/lib/dashboard/cpi";
import { archiveNotes } from "@/lib/content/archive-notes";
import { Link } from "@tanstack/react-router";
import { ArticleHeroImage, Breadcrumb } from "@/components/Article";
import { sharedPeriod, adjacentHistoryYears, type HistoryYear } from "@/lib/content/history-years";

export function HistoryYearPage({ year }: { year: HistoryYear }) {
  const world = worldStories.find(
    (s) =>
      s.id ===
      (
        {
          1865: "latin",
          1871: "germany",
          1873: "germany",
          1893: "india",
          1905: "mexico",
        } as Record<number, string>
      )[year.year],
  );
  const law = silverLaws.find((l) => l.year === year.year);
  const period = sharedPeriod(year.year);
  const note = archiveNotes.get(year.year);
  const price = priceStories.get(year.year);
  const entry = ledger.get(year.year);
  const display = price ?? note ?? entry;
  const { prev, next } = adjacentHistoryYears(year.year);
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Breadcrumb
        items={[
          { href: "/", label: "Home" },
          { href: "/history", label: "History" },
          { href: "/history/year", label: "Years" },
          { label: String(year.year) },
        ]}
      />
      {period && (
        <aside className="mb-6 max-w-prose rounded-lg border border-line bg-surface px-4 py-3 text-sm text-muted">
          This overview covers {period.first}–{period.last}.
          {period.following && (
            <a
              className="mt-1 block text-gold hover:underline"
              href={"/history/" + period.following.year}
            >
              Next story · {period.following.year} · {period.following.title} →
            </a>
          )}
        </aside>
      )}
      <header className="max-w-prose">
        <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">{year.year}</p>
        <h1 className="mt-2 font-display text-4xl text-fg sm:text-5xl">{year.title}</h1>
        <p className="mt-3 text-lg text-muted">{year.summary}</p>
        {display ? (
          <div className="my-7 rounded-xl border border-line bg-surface px-6 py-7">
            <p className="font-display text-4xl text-gold sm:text-6xl">{display.number}</p>
            <p className="mt-3 text-muted">{display.label}</p>
            {price && (
              <div className="mt-5 border-t border-line pt-4 text-sm">
                <p>
                  Purchasing power of $1{" "}
                  <span className="ml-1 text-gold-soft">{price.percent}</span>
                </p>
                <a
                  className="mt-4 inline-block text-gold hover:underline"
                  href={calculatorPath + "?from=" + price.base + "&to=" + year.year + "#calculator"}
                >
                  Try another amount →
                </a>
              </div>
            )}
          </div>
        ) : (
          <ArticleHeroImage hero={year.image} />
        )}
      </header>
      <div className="mt-8 max-w-prose">
        {[1971, 1980].includes(year.year) && (
          <a
            className="block text-gold hover:underline"
            href={
              year.year === 1971 ? "/markets/gold-price-history" : "/markets/silver-price-history"
            }
          >
            Compare gold, silver and the dollar from {year.year} →
          </a>
        )}
        {[1913, 1933, 1971].includes(year.year) && (
          <a
            className="mt-3 block text-gold hover:underline"
            href={calculatorPath + "?year=" + year.year + "#dollar-history"}
          >
            See what a dollar bought in {year.year} →
          </a>
        )}
        {[1965, 1980].includes(year.year) && (
          <a
            className="mt-3 block text-gold hover:underline"
            href={"/markets/gold-silver-ratio?year=" + year.year + "#ratio-history"}
          >
            How much silver bought an ounce of gold in {year.year}? →
          </a>
        )}
        {[1878, 1890, 1893].includes(year.year) && (
          <a className="mt-4 block text-gold" href="/history/silver#silver-laws">
            Compare the 1878 and 1890 laws at different silver prices →
          </a>
        )}
        {[1963, 1967, 1968].includes(year.year) && (
          <a
            className="mt-4 block text-gold"
            href="/history/silver/silver-certificate-vs-federal-reserve-note#redemption-dates"
          >
            Compare the two paper dollars at the redemption counter →
          </a>
        )}
        {[1964, 1965, 1971].includes(year.year) && (
          <a
            className="mt-4 block text-gold"
            href="/history/silver/last-silver-coins-by-country#half-dollar-weight"
          >
            Compare the silver weight of Kennedy half dollars →
          </a>
        )}
        {[1964, 1965, 1968].includes(year.year) && (
          <a className="mt-4 block text-gold" href="/history/silver#silver-certificates">
            When did a silver certificate stop buying silver at the Treasury? →
          </a>
        )}
        {year.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 48)} className="mt-4 text-lg leading-relaxed text-fg/90">
            {paragraph}
          </p>
        ))}
        {world && (
          <a
            href={worldPath(world)}
            className="my-6 block border-l-2 border-gold pl-4 text-gold hover:underline"
          >
            Elsewhere in {year.year} · {world.title} →
          </a>
        )}
        {law && (
          <a href={law.source} className="mt-5 block text-sm text-gold">
            Original statute · {law.title} (PDF) ↗
          </a>
        )}
        {year.year === 1934 && (
          <a
            href="https://www.presidency.ucsb.edu/documents/white-house-statement-proclamation-2072"
            className="mt-5 block text-sm text-gold"
          >
            White House statement on Proclamation 2072 ↗
          </a>
        )}
        {year.year === 1925 && <BullionPrice />}
        {year.year === 1931 && (
          <div className="mt-5">
            <a className="block text-gold" href="/history/1925#bullion-price">
              Calculate what a bar cost under the 1925 rule →
            </a>
            {(["exit", "sterling"] as const).map((k) => (
              <a key={k} className="mt-3 block text-sm text-gold" href={goldSources[k][1]}>
                {goldSources[k][0]} ↗
              </a>
            ))}
          </div>
        )}
        {year.year === 1896 && <FreeSilver />}
        {year.year === 1934 && <SilverPurchase />}
        {entry && (
          <aside className="mt-6 border-y border-line py-5 text-sm">
            {year.year >= 1812 && (
              <p className="mb-2 text-muted">
                Amounts are in nominal US dollars. Each figure is rounded independently. The balance
                measures outstanding debt on the date shown, not annual spending or the money
                supply.
              </p>
            )}
            <a className="text-gold hover:underline" href={entry.source}>
              {entry.credit} ↗
            </a>
          </aside>
        )}
        {price && (
          <aside className="mt-6 border-y border-line py-5 text-sm">
            <h2 className="mb-3 text-xs tracking-widest text-muted uppercase">
              Sources and method
            </h2>
            <p className="mb-3 text-muted">
              Estimated from annual CPI-U averages rounded to one decimal. The basket represents
              typical US urban spending.
            </p>
            <a className="block text-gold hover:underline" href={cpiSource}>
              Minneapolis Fed · Annual US price index ↗
            </a>
            {price.background && (
              <a className="mt-2 block text-gold hover:underline" href={price.background}>
                Federal Reserve History · Historical context ↗
              </a>
            )}
            {year.year === 1966 && (
              <a
                className="mt-2 block text-gold hover:underline"
                href="https://www.usmint.gov/learn/history/timeline"
              >
                US Mint · Coinage timeline ↗
              </a>
            )}
          </aside>
        )}
        {note && (
          <aside className="mt-7 border-y border-line py-5 text-sm">
            <p className="mb-2 text-xs uppercase tracking-widest text-muted">Source</p>
            <a className="text-gold underline underline-offset-4" href={note.source}>
              {note.source.includes("federalreserve")
                ? "Federal Reserve History · Treasury–Fed Accord"
                : note.source.endsWith("timeline")
                  ? "US Mint · Historical timeline"
                  : note.source.includes("half-dollar")
                    ? "US Mint · First striking of the new half dollar"
                    : note.source.includes("francisco")
                      ? "US Mint · San Francisco"
                      : note.source.includes("kids.usmint")
                        ? "US Mint · Dollar coins"
                        : "US Mint · Gold Dollar and Double Eagle Act"}{" "}
              ↗
            </a>
            <p className="mt-5">
              <a className="text-gold hover:underline" href={"/history/" + note.relatedYear}>
                Related year · {note.relatedYear} →
              </a>
            </p>
          </aside>
        )}
        {year.more ? (
          <p className="mt-8 text-sm">
            <a href={year.more.href} className="text-gold hover:text-gold-soft">
              {year.more.title} →
            </a>
          </p>
        ) : null}
      </div>
      <SilverNav path={"/history/" + year.year} />
      <GoldNav path={"/history/" + year.year} />
      <nav className="mt-12 flex flex-wrap gap-4 text-sm" aria-label="Other years">
        {prev ? (
          <Link
            to="/history/$cluster"
            params={{ cluster: String(prev.year) }}
            className="text-gold hover:text-gold-soft"
          >
            ← {prev.year}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            to="/history/$cluster"
            params={{ cluster: String(next.year) }}
            className="text-gold hover:text-gold-soft"
          >
            {next.year} →
          </Link>
        ) : null}
        <Link to="/history/year" className="text-muted hover:text-fg">
          All years
        </Link>
      </nav>
    </div>
  );
}
