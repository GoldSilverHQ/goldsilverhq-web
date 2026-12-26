import { GoldNav } from "@/components/GoldNav";
import { SilverNav } from "@/components/SilverNav";
import { RatioCalculator } from "@/components/RatioCalculator";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArticleLead, Breadcrumb, EpisodeBody } from "@/components/Article";

import { readingHead } from "@/components/ReadingGuide";
import { SiteShell } from "@/components/SiteShell";
import { articleHeroForPath } from "@/lib/content/article-media";
import { getMarket, seoTitle } from "@/lib/content/map";
import { pageShareMeta } from "@/lib/seo/share-meta";

export const Route = createFileRoute("/markets/$slug")({
  loader: ({ params }) => {
    const page = getMarket(params.slug);
    if (!page) throw notFound();
    const path = `/markets/${params.slug}`;
    return { page, path, hero: articleHeroForPath(path) };
  },
  head: ({ loaderData, params }) => {
    const title =
      params.slug === "gold-silver-ratio"
        ? seoTitle("Gold–Silver Ratio Calculator and Formula")
        : seoTitle(loaderData?.page?.seo?.titleTag ?? loaderData?.page?.title ?? "Markets");
    const description =
      params.slug === "gold-silver-ratio"
        ? "Enter two prices to calculate how many ounces of silver equal one ounce of gold. Compare the price ratio with mining output and vault stocks."
        : (loaderData?.page?.summary ?? "");
    const path = `/markets/${params.slug}`;
    const hero = loaderData?.hero ?? articleHeroForPath(path);
    return {
      ...readingHead(path, title, description, hero?.ogSrc),
      meta: pageShareMeta({
        title,
        description,
        path,
        imagePath: hero?.ogSrc,
      }),
    };
  },
  component: MarketPage,
});

function MarketPage() {
  const { page, hero, path } = Route.useLoaderData();
  return (
    <SiteShell ui="markets">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <Breadcrumb
          items={[
            { href: "/", label: "Home" },
            { href: "/markets", label: "Markets" },
            { label: page.title },
          ]}
        />
        <ArticleLead
          kicker="Markets"
          title={page.title}
          teaser={
            page.slug === "gold-silver-ratio"
              ? "Divide the gold price by the silver price to find how many ounces of silver equal one ounce of gold. Try your own prices below."
              : page.summary
          }
          hero={hero}
          face="sans"
        />
        {page.slug === "gold-silver-ratio" && <RatioCalculator />}
        {page.slug === "official-gold-book-value" && (
          <a className="mt-5 block text-gold hover:underline" href="/markets/gold-price-history">
            Explore annual gold prices and purchasing power since 1960 →
          </a>
        )}
        <div className="mt-10">
          <EpisodeBody episode={page} clusterSlug="markets" />
          <SilverNav path={path} />
          <GoldNav path={path} />
        </div>
      </div>
    </SiteShell>
  );
}
