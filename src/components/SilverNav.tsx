import { silverArticles, silverEras, silverPath } from "@/lib/content/silver-trail";
export function SilverNav({ path }: { path: string }) {
  const i = silverArticles.findIndex((a) => a.path.split("#")[0] === path);
  if (i < 0) return null;
  const a = silverArticles[i],
    era = silverEras.find((e) => e.id === a.era)!;
  const next = silverArticles[i + 1];
  return (
    <nav className="my-7 max-w-prose border-y border-line py-5" aria-label="Silver reading path">
      <a className="text-sm text-gold" href={silverPath + "#silver-" + a.era}>
        ← Silver as money · {era.title}
      </a>
      {next && (
        <a href={next.path} className="mt-2 block hover:text-gold">
          Next · {next.title} →
        </a>
      )}
    </nav>
  );
}
