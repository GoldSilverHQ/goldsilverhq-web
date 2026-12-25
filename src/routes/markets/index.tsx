import { createFileRoute, Link } from "@tanstack/react-router";
import { ArticleSections, Breadcrumb, RelatedLinks } from "@/components/Article";
import { SiteShell } from "@/components/SiteShell";
import { marketsHubBody } from "@/lib/content/bodies";
import { marketPages, marketsHub, seoTitle } from "@/lib/content/map";
import { pageShareMeta } from "@/lib/seo/share-meta";

export const Route = createFileRoute("/markets/")({
  head: () => ({
    meta: pageShareMeta({
      title: seoTitle("Gold & Silver Prices, Inflation Calculators and Reserves"),
      description:
        "Compare gold and silver with US inflation since 1960. Check the gold–silver ratio and see why the US Treasury still values gold at $42.22 an ounce.",
      path: "/markets",
    }),
  }),
  component: MarketsHub,
});

function MarketsHub() {
  return (
    <SiteShell ui="markets">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <Breadcrumb items={[{ href: "/", label: "Home" }, { label: "Markets" }]} />
        <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">Markets</p>
        <h1 className="mt-2 font-sans text-4xl sm:text-5xl">Gold &amp; silver markets</h1>
        <a
          href="/markets/gold-price-history"
          className="mt-6 block rounded-xl border border-line bg-surface p-5 hover:border-gold"
        >
          <span className="block text-xs text-gold">Calculator · 1960–2025</span>Compare gold prices
          with US inflation →
        </a>
        <a
          className="mt-3 block rounded-xl border border-line bg-surface p-5 hover:border-gold"
          href="/markets/silver-price-history"
        >
          <span className="block text-xs text-gold">Silver calculator · 1960–2025</span>Silver
          nearly doubled in dollars from 1980 to 2025. What happened to its buying power? →
        </a>
        <div className="mt-8">
          <ArticleSections sections={marketsHubBody} face="sans" />
        </div>

        <h2 className="mt-16 font-sans text-3xl">The articles</h2>
        <p className="mt-2 max-w-prose text-muted">
          Each one takes a single number and explains where it comes from.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {marketPages.map((page) => (
            <Link
              key={page.slug}
              to="/markets/$slug"
              params={{ slug: page.slug }}
              className="rounded-xl bg-surface p-6 shadow-[var(--shadow-border)] hover:shadow-[var(--shadow-border-hover)]"
            >
              <h3 className="font-sans text-2xl">{page.title}</h3>
              <p className="mt-2 text-sm text-muted">{page.summary}</p>
              <p className="mt-4 text-sm text-gold">Continue →</p>
            </Link>
          ))}
        </div>
        <RelatedLinks links={marketsHub.related} face="sans" />
      </div>
    </SiteShell>
  );
}
