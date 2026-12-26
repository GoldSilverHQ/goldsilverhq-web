import { GoldNav } from "@/components/GoldNav";
import { calculatorPath } from "@/lib/dashboard/cpi";
import { PurchasingPower } from "@/components/PurchasingPower";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArticleLead, Breadcrumb, EpisodeBody } from "@/components/Article";
import { guides } from "@/lib/content/reading";
import { ReadingGuide, readingHead } from "@/components/ReadingGuide";
import { SiteShell } from "@/components/SiteShell";
import { articleHeroForPath } from "@/lib/content/article-media";
import { getIdea, seoTitle } from "@/lib/content/map";
import { pageShareMeta } from "@/lib/seo/share-meta";

export const Route = createFileRoute("/sound-money/$slug")({
  loader: ({ params }) => {
    const page = getIdea(params.slug);
    if (!page) throw notFound();
    const path = `/sound-money/${params.slug}`;
    return { page, path, hero: articleHeroForPath(path) };
  },
  head: ({ loaderData, params }) => {
    const title =
      params.slug === "inflation-purchasing-power"
        ? seoTitle("US Inflation Calculator | Dollar Value 1913–2025")
        : seoTitle(loaderData?.page?.seo?.titleTag ?? loaderData?.page?.title ?? "Sound Money");
    const description =
      params.slug === "inflation-purchasing-power"
        ? "Compare the purchasing power of US dollars in any two years from 1913 to 2025 using annual CPI-U data. See how the cost of the same basket changed."
        : (loaderData?.page?.summary ?? "");
    const path = `/sound-money/${params.slug}`;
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
  component: IdeaPage,
});

function IdeaPage() {
  const { page, hero, path } = Route.useLoaderData();
  return (
    <SiteShell>
      <div
        className={
          path === calculatorPath ? "mx-auto max-w-3xl px-4 py-9" : "mx-auto max-w-6xl px-4 py-12"
        }
      >
        <Breadcrumb
          items={[
            { href: "/", label: "Home" },
            { href: "/sound-money", label: "Sound Money" },
            { label: page.title },
          ]}
        />
        {path === calculatorPath ? (
          <>
            <h1 className="font-brand text-4xl sm:text-5xl">US inflation calculator</h1>
            <PurchasingPower />
            <a
              className="mb-3 block text-gold hover:underline"
              href="/markets/silver-price-history"
            >
              Did silver beat US inflation? →
            </a>
            <a className="mb-6 block text-gold hover:underline" href="/markets/gold-price-history">
              Compare gold with US inflation →
            </a>
            <nav aria-label="Dollar history" className="mb-9 grid gap-2 sm:grid-cols-3">
              {[
                [1920, "When prices doubled"],
                [1947, "The postwar jump"],
                [1979, "The Volcker turn"],
              ].map(([year, label]) => (
                <a
                  href={"/history/" + year}
                  key={year}
                  className="rounded-lg border border-line p-4 text-sm hover:border-gold"
                >
                  <span className="block text-xs text-gold">{year}</span>
                  {label} →
                </a>
              ))}
            </nav>
          </>
        ) : (
          <ArticleLead
            kicker={page.slug === "information-not-advice" ? undefined : "The idea"}
            title={page.title}
            teaser={guides[path]?.answer ?? page.summary}
            hero={hero}
          />
        )}
        <ReadingGuide path={path} />
        <div className="mt-10">
          <EpisodeBody episode={page} clusterSlug="sound-money" />
          <GoldNav path={path} />
        </div>
      </div>
    </SiteShell>
  );
}
