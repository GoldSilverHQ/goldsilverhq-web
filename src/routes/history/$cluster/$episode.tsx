import { ogImagePathForRoute } from "@/lib/seo/phase1-sitemap-paths.mjs";
import { archiveStories, archivePath } from "@/lib/content/silver-archive";
import { marketStories, marketPath } from "@/lib/content/silver-markets";
import { SilverArchive } from "@/components/SilverArchive";
import { SilverMarkets } from "@/components/SilverMarkets";
import { changeStories, changePath } from "@/lib/content/silver-change";
import { SilverChange } from "@/components/SilverChange";
import { worldStories, worldPath } from "@/lib/content/silver-world";
import { SilverWorld } from "@/components/SilverWorld";
import { StoryLayout } from "@/components/StoryLayout";
import { getBody } from "@/lib/content/bodies";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArticleLead, Breadcrumb, EpisodeBody } from "@/components/Article";
import { guides } from "@/lib/content/reading";
import { readingHead } from "@/components/ReadingGuide";
import { SiteShell } from "@/components/SiteShell";
import { articleHeroForPath } from "@/lib/content/article-media";
import { getCluster, getEpisode, seoTitle } from "@/lib/content/map";
import { pageShareMeta } from "@/lib/seo/share-meta";

export const Route = createFileRoute("/history/$cluster/$episode")({
  loader: ({ params }) => {
    const archive =
      params.cluster === "silver"
        ? archiveStories.find((a) => a.slug === params.episode)
        : undefined;
    if (archive) return { kind: "archive" as const, archive };
    const market =
      params.cluster === "silver"
        ? marketStories.find((s) => s.slug === params.episode)
        : undefined;
    if (market) return { kind: "market" as const, market };
    const change =
      params.cluster === "silver"
        ? changeStories.find((s) => s.slug === params.episode)
        : undefined;
    if (change) return { kind: "change" as const, change };
    const world =
      params.cluster === "silver" ? worldStories.find((w) => w.slug === params.episode) : undefined;
    if (world) return { kind: "world" as const, world };
    const cluster = getCluster(params.cluster);
    const episode = getEpisode(params.cluster, params.episode);
    if (!cluster || !episode) throw notFound();
    const path = `/history/${params.cluster}/${params.episode}`;
    return { kind: "standard" as const, cluster, episode, path, hero: articleHeroForPath(path) };
  },
  head: ({ loaderData, params }) => {
    if (
      loaderData?.kind === "archive" ||
      loaderData?.kind === "market" ||
      loaderData?.kind === "world" ||
      loaderData?.kind === "change"
    ) {
      const w =
        loaderData.kind === "archive"
          ? loaderData.archive
          : loaderData.kind === "market"
            ? loaderData.market
            : loaderData.kind === "world"
              ? loaderData.world
              : loaderData.change;
      const path =
          loaderData.kind === "archive"
            ? archivePath(loaderData.archive)
            : loaderData.kind === "market"
              ? marketPath(loaderData.market)
              : loaderData.kind === "world"
                ? worldPath(loaderData.world)
                : changePath(loaderData.change),
        title = seoTitle(w.title),
        description = w.summary;
      const imagePath = ogImagePathForRoute(path) || "/og/cards/history-silver.jpg";
      return {
        ...readingHead(path, title, description, imagePath),
        meta: pageShareMeta({ title, description, path, imagePath }),
      };
    }
    const title = seoTitle(
      loaderData?.episode?.seo?.titleTag ?? loaderData?.episode?.title ?? "History",
    );
    const description = loaderData?.episode?.summary ?? "";
    const path = `/history/${params.cluster}/${params.episode}`;
    const hero = loaderData?.hero ?? articleHeroForPath(path);
    return {
      ...readingHead(path, title, description, hero?.ogSrc),
      meta: pageShareMeta({
        title: guides[path] ? seoTitle(guides[path].title) : title,
        description: guides[path]?.answer ?? description,
        path,
        imagePath: hero?.ogSrc,
      }),
    };
  },
  component: EpisodePage,
});

function EpisodePage() {
  const data = Route.useLoaderData();
  if (data.kind === "archive")
    return (
      <SiteShell>
        <SilverArchive story={data.archive} />
      </SiteShell>
    );
  if (data.kind === "market")
    return (
      <SiteShell>
        <SilverMarkets story={data.market} />
      </SiteShell>
    );
  if (data.kind === "change")
    return (
      <SiteShell>
        <SilverChange story={data.change} />
      </SiteShell>
    );
  if (data.kind === "world")
    return (
      <SiteShell>
        <SilverWorld story={data.world} />
      </SiteShell>
    );
  const { cluster, episode, hero, path } = data;
  return (
    <SiteShell>
      <div className="mx-auto max-w-6xl px-4 py-12">
        <Breadcrumb
          items={[
            { href: "/", label: "Home" },
            { href: "/history", label: "History" },
            { href: `/history/${cluster.slug}`, label: cluster.title },
            { label: episode.title },
          ]}
        />
        <StoryLayout path={path} sections={getBody(cluster.slug, episode.slug) ?? []}>
          <ArticleLead
            kicker={cluster.title}
            title={episode.title}
            teaser={guides[path]?.answer ?? episode.summary}
            hero={hero}
          />

          {episode.slug === "bretton-woods-nixon-1971" && (
            <section className="mt-7 max-w-prose rounded-xl border border-line bg-surface p-5">
              <h2 className="font-display text-2xl">Did the US leave gold in 1933 or 1971?</h2>
              <p className="my-3 leading-relaxed">
                Ask who was holding the dollar. An American saver and a foreign central bank lost
                the right to demand gold almost four decades apart.
              </p>
              <a
                className="block border-t border-line py-3 text-gold"
                href="/history/20th-century/1933-gold-recall"
              >
                1933–34 · The domestic break with gold →
              </a>
              <a
                className="block border-t border-line py-3 text-gold"
                href="/blog/france-traded-dollars-for-gold"
              >
                1965 · France still demanded gold for dollars →
              </a>
              <p className="border-t border-line py-3 leading-relaxed">
                In 1971 Washington cut off foreign monetary authorities too. A government that could
                issue dollars had finally removed the obligation to part with gold.
              </p>
              <a
                className="text-sm text-gold"
                href="/sound-money/inflation-purchasing-power?from=1971&to=2025#calculator"
              >
                What happened to the dollar’s purchasing power? →
              </a>
            </section>
          )}
          {["crime-of-1873", "bimetallism"].includes(episode.slug) && (
            <a className="mt-6 block text-gold" href="/history/silver#silver-laws">
              Compare Bland–Allison and Sherman with a silver price slider →
            </a>
          )}
          <div className="mt-10">
            <EpisodeBody episode={episode} clusterSlug={cluster.slug} />
          </div>
        </StoryLayout>
      </div>
    </SiteShell>
  );
}
