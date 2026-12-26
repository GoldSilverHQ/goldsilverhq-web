import { goldPath, goldArticles } from "@/lib/content/gold-trail";
export function GoldNav({ path }: { path: string }) {
  const i = goldArticles.findIndex((a) => a.path === path);
  if (i < 0) return null;
  const next = goldArticles[i + 1];
  return (
    <nav
      aria-label="Gold standard reading path"
      className="my-7 max-w-prose border-y border-line py-5"
    >
      <a href={goldPath + "#gold-" + goldArticles[i].chapter} className="text-sm text-gold">
        ← History of the gold standard
      </a>
      {next && (
        <a href={next.path} className="mt-2 block hover:text-gold">
          Next · {next.title} →
        </a>
      )}
    </nav>
  );
}
