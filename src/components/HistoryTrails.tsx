import { getHistoryYear } from "@/lib/content/history-years";

const trails = [
  { title: "How America got its dollar", years: [1785, 1787, 1793, 1794] },
  { title: "The San Francisco Mint", years: [1849, 1852, 1854, 1955] },
  { title: "Silver in your pocket", years: [1942, 1943, 1964, 1965] },
];
export function HistoryTrails() {
  return (
    <section className="my-12" aria-labelledby="trails">
      <p className="text-xs font-semibold tracking-widest text-gold uppercase">From the archive</p>
      <h2 className="mt-2 font-display text-3xl" id="trails">
        Follow a story through four years
      </h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {trails.map((t) => (
          <div key={t.title} className="rounded-xl border border-line bg-surface p-5">
            <h3 className="font-display text-xl">{t.title}</h3>
            <ol className="mt-4 divide-y divide-line">
              {t.years.map((y) => (
                <li key={y}>
                  <a
                    className="flex items-baseline gap-3 py-3 text-sm hover:text-gold"
                    href={"/history/" + y}
                  >
                    <span className="tabular-nums text-gold">{y}</span>
                    {getHistoryYear(String(y))?.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
