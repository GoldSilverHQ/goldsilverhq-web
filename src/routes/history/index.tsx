import { HistoryTrails } from "@/components/HistoryTrails";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArticleSections, Breadcrumb, RelatedLinks } from "@/components/Article";
import { HistoryTimeline } from "@/components/HistoryTimeline";
import { CANONICAL_ORIGIN } from "@/lib/seo/phase1-sitemap-paths.mjs";
import { HistorySubnav } from "@/components/HistorySubnav";
import { HistoryYearCards } from "@/components/HistoryYearCards";
import { SiteShell } from "@/components/SiteShell";
import { historyHubBody } from "@/lib/content/bodies";
import { HISTORY_PEOPLE } from "@/lib/content/history-people";
import { historyClusters, historyHub, seoTitle } from "@/lib/content/map";
import { pageShareMeta } from "@/lib/seo/share-meta";

export const Route = createFileRoute("/history/")({
  head: () => ({
    links: [{ rel: "canonical", href: CANONICAL_ORIGIN + "/history" }],
    meta: pageShareMeta({
      title: seoTitle("History of Money | Gold and Silver Timeline"),
      description:
        "Explore 12 turning points in monetary history, from the first coins to Silver Thursday. Browse the people, laws and currencies behind each change.",
      path: "/history",
    }),
  }),
  component: HistoryHub,
});

function HistoryHub() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-6xl px-4 py-12">
        <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "History" }]} />
        <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">History</p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl">A history of sound money</h1>
        <p className="mt-4 max-w-prose text-lg text-muted">
          From the first stamped coins to Silver Thursday. Choose a date to explore how money
          changed hands.
        </p>
        <div className="my-6 grid gap-3 md:grid-cols-2">
          <a
            href="/history/gold-standard"
            className="flex flex-col items-start justify-between gap-2 rounded-xl border border-line bg-surface px-5 py-4 hover:border-gold"
          >
            <span className="font-display text-xl">The rise and fall of the gold standard</span>
            <span className="text-sm text-gold">Who could redeem paper for gold? →</span>
          </a>
          <a
            className="flex flex-col items-start flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-surface px-5 py-4 hover:border-gold"
            href="/history/silver"
          >
            <span className="font-display text-xl">The rise and fall of silver as money</span>
            <span className="text-sm text-gold">Explore the timeline and world map →</span>
          </a>
        </div>
        <HistoryTimeline />
        <a
          className="mb-6 inline-block rounded-full border border-line px-5 py-3 text-sm text-gold hover:bg-surface"
          href="/history/year"
        >
          Search the archive by year or topic →
        </a>
        <HistorySubnav className="mt-6" />
        <HistoryTrails />
        <div className="mt-8">
          <ArticleSections sections={historyHubBody} />
        </div>

        <h2 className="mt-16 font-display text-3xl">Where the story continues</h2>
        <p className="mt-2 max-w-prose text-muted">
          Coinage before paper, paper before fiat, statutes that redefined the dollar, and the
          century that closed the gold window.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {historyClusters.map((cluster) => (
            <Link
              key={cluster.slug}
              to="/history/$cluster"
              params={{ cluster: cluster.slug }}
              className="rounded-xl bg-surface p-6 shadow-[var(--shadow-border)] hover:shadow-[var(--shadow-border-hover)]"
            >
              <h3 className="font-display text-2xl">{cluster.title}</h3>
              <p className="mt-2 text-sm text-muted">{cluster.summary}</p>
              <p className="mt-4 text-sm text-gold">Continue →</p>
            </Link>
          ))}
        </div>

        <h2 className="mt-16 font-display text-3xl">Notable people</h2>
        <p className="mt-2 max-w-prose text-muted">
          Financiers, economists, and the politicians who signed the statutes. One page each.
        </p>
        <p className="mt-6 flex flex-wrap gap-3">
          {HISTORY_PEOPLE.map((person) => (
            <Link
              key={person.slug}
              to="/history/vip/$person"
              params={{ person: person.slug }}
              className="rounded-full bg-surface px-5 py-2.5 text-base text-gold shadow-[var(--shadow-border)] hover:text-gold-soft"
            >
              {person.name}
            </Link>
          ))}
          <Link
            to="/history/vip"
            className="rounded-full px-5 py-2.5 text-base text-muted hover:text-fg"
          >
            All people →
          </Link>
        </p>

        <HistoryYearCards />
        <RelatedLinks links={historyHub.related} />
      </div>
    </SiteShell>
  );
}
