import { guides, timeline } from "@/lib/content/reading";
import { CANONICAL_ORIGIN } from "@/lib/seo/phase1-sitemap-paths.mjs";

export function readingHead(path: string, title: string, description: string, imagePath?: string) {
  const guide = guides[path];
  const headline = guide?.title ?? title;
  const summary = guide?.answer ?? description;
  return {
    links: [{ rel: "canonical", href: CANONICAL_ORIGIN + path }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": path === "/sound-money" ? "CollectionPage" : "Article",
          headline,
          description: summary,
          url: CANONICAL_ORIGIN + path,
          ...(imagePath ? { image: CANONICAL_ORIGIN + imagePath } : {}),
          publisher: { "@type": "Organization", name: "GoldSilverHQ", url: CANONICAL_ORIGIN },
        }).replace(/</g, "\\u003c"),
      },
    ],
  };
}

export function ReadingGuide({ path }: { path: string }) {
  const guide = guides[path];
  const i = timeline.findIndex((item) => item.path === path);
  if (!guide && i < 0) return null;
  const links =
    guide?.next ??
    [timeline[i - 1], timeline[i + 1]]
      .filter(Boolean)
      .map((e) => [e.path, e.date + " · " + e.title]);
  return (
    <aside
      className="mt-7 max-w-prose rounded-xl border border-line bg-surface p-5 sm:p-6"
      aria-label="Reading guide"
    >
      {guide && (
        <>
          <h2 className="font-display text-2xl">{guide.question}</h2>
          <p className="my-3 leading-relaxed">{guide.detail}</p>
          <a className="text-sm text-gold underline underline-offset-4" href={guide.url}>
            {guide.source} ↗
          </a>
        </>
      )}
      <nav
        aria-label="Explore related topics"
        className={guide ? "mt-5 border-t border-line pt-4" : ""}
      >
        <p className="mb-3 text-xs font-semibold tracking-widest text-muted uppercase">
          {guide ? "Related topics" : "Before and after"}
        </p>
        {links.map(([href, title]) => (
          <a href={href} key={href} className="block py-1 text-gold hover:underline">
            {title} →
          </a>
        ))}
        <a
          className="mt-2 inline-block text-sm text-muted hover:text-gold"
          href="/history#timeline"
        >
          Explore the full timeline
        </a>
      </nav>
    </aside>
  );
}
