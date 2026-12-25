import { allHistoryYearNumbers } from "@/lib/seo/phase1-sitemap-paths.mjs";
import { Link, useLocation } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";

export function NotFound() {
  const path = useLocation().pathname;
  const year = Number(path.match(/^\/history\/(\d{3,4})\/?$/)?.[1]);
  const years = allHistoryYearNumbers();
  const nearby = [
    years.filter((y: number) => y < year).at(-1),
    years.find((y: number) => y > year),
  ].filter(Boolean);
  return (
    <SiteShell>
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <p className="text-xs tracking-[0.16em] text-gold uppercase">Missing page</p>
        <h1 className="mt-3 font-display text-4xl">
          {year ? "No archive entry for " + year : "This page was not found"}
        </h1>
        {year ? (
          <nav className="my-6 grid gap-4 text-gold" aria-label="Monetary history archive">
            {year === 1717 && (
              <a className="underline" href="/blog/newton-1717-guinea">
                Newton’s 1717 Mint report →
              </a>
            )}
            <p className="text-muted">Explore nearby years</p>
            <div className="flex justify-center gap-4">
              {nearby.map((y) => (
                <a
                  key={y}
                  className="rounded-lg border border-line px-5 py-3 hover:underline"
                  href={"/history/" + y}
                >
                  {y}
                </a>
              ))}
            </div>
            <a href="/history/year" className="hover:underline">
              Search the archive →
            </a>
            <a href="/history#timeline" className="hover:underline">
              Browse the timeline →
            </a>
          </nav>
        ) : (
          <p className="mt-4 text-muted">
            Return home, or open Sound Money, History, or Markets from the menu.
          </p>
        )}
        <Link
          to="/"
          className="mt-8 inline-flex min-h-11 items-center rounded-full bg-gold px-5 text-sm font-medium text-bg"
        >
          Home
        </Link>
      </div>
    </SiteShell>
  );
}
