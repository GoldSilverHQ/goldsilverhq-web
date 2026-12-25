import { createFileRoute } from "@tanstack/react-router";
import { HomeDashboard } from "@/components/HomeDashboard";
import { HomeEditorial } from "@/components/HomeEditorial";
import { HomeSidebar } from "@/components/HomeSidebar";
import { SiteShell } from "@/components/SiteShell";
import { CANONICAL_ORIGIN } from "@/lib/seo/phase1-sitemap-paths.mjs";
import { onThisDay } from "@/lib/content/on-this-day";
import { getSilverMovers } from "@/lib/dashboard/silver-movers";
import { getSpotPerformance } from "@/lib/dashboard/spot-performance";
import { pageShareMeta } from "@/lib/seo/share-meta";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: CANONICAL_ORIGIN + "/" }],
    meta: pageShareMeta({
      title: "Gold & Silver Prices and Monetary History | GoldSilverHQ",
      description:
        "Track gold and silver prices, the gold-to-silver ratio and mine production. Explore monetary history from the Mississippi Bubble to the end of dollar convertibility.",
      path: "/",
      imagePath: "/og.jpg",
    }),
  }),
  loader: async () => {
    const [movers, performance] = await Promise.all([
      getSilverMovers().catch(() => null),
      getSpotPerformance().catch(() => null),
    ]);
    const now = new Date();
    return { day: onThisDay(now), today: now.toISOString().slice(0, 10), movers, performance };
  },
  staleTime: 5 * 60 * 1000,
  component: Home,
});

function Home() {
  const { day, today, movers, performance } = Route.useLoaderData();
  return (
    <SiteShell>
      <header className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 pt-7">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
            GoldSilverHQ
          </p>
          <h1 className="mt-2 font-display text-3xl leading-tight sm:text-4xl">
            Gold &amp; silver prices
          </h1>
        </div>
        <nav
          aria-label="Explore GoldSilverHQ"
          className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gold"
        >
          <a className="hover:underline" href="/history#timeline">
            History timeline →
          </a>
          <a className="hover:underline" href="/silver-stocks">
            Silver stocks →
          </a>
          <a className="hover:underline" href="/blog">
            Latest articles →
          </a>
        </nav>
      </header>
      <HomeDashboard
        performance={performance}
        sidebar={
          <HomeSidebar today={today} dayLabel={day.label} events={day.events} movers={movers} />
        }
      />
      <HomeEditorial />
    </SiteShell>
  );
}
