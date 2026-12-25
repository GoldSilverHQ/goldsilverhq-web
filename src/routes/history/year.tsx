import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumb } from "@/components/Article";
import { SiteShell } from "@/components/SiteShell";
import { groupYears, HISTORY_YEARS } from "@/lib/content/history-years";
import { seoTitle } from "@/lib/content/map";
import { pageShareMeta } from "@/lib/seo/share-meta";

const DESCRIPTION =
  "Search the history of money from 312 to 1980. Every year from 1776 has an entry. Years that share a story appear together.";

export const Route = createFileRoute("/history/year")({
  head: () => ({
    meta: pageShareMeta({
      title: seoTitle("Sound money by year"),
      description: DESCRIPTION,
      path: "/history/year",
    }),
  }),
  component: YearIndex,
});

function YearIndex() {
  const [era, setEra] = useState(0);
  const [query, setQuery] = useState("");
  const term = query.toLowerCase().trim();
  const eras = [
    [0, 1980, "All years"],
    [0, 1775, "Before 1776"],
    [1776, 1860, "1776–1860"],
    [1861, 1913, "1861–1913"],
    [1914, 1944, "1914–1944"],
    [1945, 1980, "1945–1980"],
  ] as const;
  const years = HISTORY_YEARS.filter(
    (y) => y.year >= eras[era][0] && y.year <= eras[era][1],
  ).filter((row) =>
    /^\d+$/.test(term)
      ? String(row.year).startsWith(term)
      : [row.title, row.summary].join(" ").toLowerCase().includes(term),
  );
  return (
    <SiteShell>
      <div className="mx-auto max-w-6xl px-4 py-12">
        <Breadcrumb
          items={[
            { href: "/", label: "Home" },
            { href: "/history", label: "History" },
            { label: "Years" },
          ]}
        />
        <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">History</p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl">Sound money by year</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted">{DESCRIPTION}</p>
        <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Filter by period">
          {eras.map((e, i) => (
            <button
              type="button"
              className="min-h-11 cursor-pointer rounded-full border border-line px-4 text-sm hover:text-gold aria-pressed:border-gold aria-pressed:text-gold"
              key={e[2]}
              aria-pressed={i === era}
              onClick={() => setEra(i)}
            >
              {e[2]}
            </button>
          ))}
        </div>
        <div className="my-7 flex flex-wrap items-end gap-4">
          <label className="w-full max-w-md text-sm text-muted">
            Find a year or topic
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try 1933, silver or Weimar"
              className="mt-2 block w-full rounded-lg border border-line bg-surface px-4 py-3 text-base text-fg focus:border-gold"
            />
          </label>
          <span className="py-3 text-sm text-muted" role="status">
            {years.length} of {HISTORY_YEARS.length} years
          </span>
          {(query || era !== 0) && (
            <button
              type="button"
              className="cursor-pointer py-3 text-sm text-gold"
              onClick={() => {
                setQuery("");
                setEra(0);
              }}
            >
              Reset filters
            </button>
          )}
        </div>
        {!years.length && <p>No matching years. Try another period or a shorter keyword.</p>}
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {groupYears(years).map((group) => {
            const year = group[0];
            if (group.length > 1)
              return (
                <li key={year.year} className="rounded-lg border border-line bg-surface p-4">
                  <p className="text-sm font-semibold text-gold">
                    {year.year}–{group[group.length - 1].year}
                  </p>
                  <p className="my-2 font-medium">{year.title}</p>
                  <div className="flex flex-wrap gap-1">
                    {group.map((y) => (
                      <a
                        href={"/history/" + y.year}
                        key={y.year}
                        className="rounded bg-bg px-3 py-2 text-sm text-muted hover:text-gold"
                      >
                        {y.year}
                      </a>
                    ))}
                  </div>
                </li>
              );
            return (
              <li key={year.year}>
                <Link
                  to="/history/$cluster"
                  params={{ cluster: String(year.year) }}
                  className="flex gap-4 rounded-lg bg-surface px-4 py-4 shadow-[var(--shadow-border)] hover:shadow-[var(--shadow-border-hover)]"
                >
                  <span className="w-14 shrink-0 font-sans text-sm font-semibold tabular-nums text-gold">
                    {year.year}
                  </span>
                  <span>
                    <span className="block font-medium">{year.title}</span>
                    <span className="text-sm text-muted">{year.summary}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
        <p className="mt-10 text-sm">
          <Link to="/history" className="text-gold hover:text-gold-soft">
            ← Sound Money History
          </Link>
        </p>
      </div>
    </SiteShell>
  );
}
