import { archiveNotes } from "@/lib/content/archive-notes";
import { Link } from "@tanstack/react-router";
import { ArticleHeroImage, Breadcrumb } from "@/components/Article";
import { sharedPeriod, adjacentHistoryYears, type HistoryYear } from "@/lib/content/history-years";

export function HistoryYearPage({ year }: { year: HistoryYear }) {
  const period = sharedPeriod(year.year);
  const note = archiveNotes.get(year.year);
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
        {note ? (
          <div className="my-7 rounded-xl border border-line bg-surface px-6 py-7">
            <p className="font-display text-4xl text-gold sm:text-6xl">{note.number}</p>
            <p className="mt-3 text-muted">{note.label}</p>
          </div>
        ) : (
          <ArticleHeroImage hero={year.image} />
        )}
      </header>
      <div className="mt-8 max-w-prose">
        {year.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 48)} className="mt-4 text-lg leading-relaxed text-fg/90">
            {paragraph}
          </p>
        ))}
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
