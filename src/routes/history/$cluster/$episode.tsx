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
    const cluster = getCluster(params.cluster);
    const episode = getEpisode(params.cluster, params.episode);
    if (!cluster || !episode) throw notFound();
    const path = `/history/${params.cluster}/${params.episode}`;
    return { cluster, episode, path, hero: articleHeroForPath(path) };
  },
  head: ({ loaderData, params }) => {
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
  const { cluster, episode, hero, path } = Route.useLoaderData();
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

          <div className="mt-10">
            <EpisodeBody episode={episode} clusterSlug={cluster.slug} />
          </div>
        </StoryLayout>
      </div>
    </SiteShell>
  );
}
