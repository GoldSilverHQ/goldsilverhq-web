import { HomeFront } from "@/components/HomeFront";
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
        "Track gold and silver prices, the gold-to-silver ratio and mine production. Who controls the dollar? Follow the money from the US gold recall to the Fed’s inflation target.",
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
      <HomeFront />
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
