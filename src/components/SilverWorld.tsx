import { GoldNav } from "@/components/GoldNav";
import { Breadcrumb } from "./Article";
import { SilverNav } from "./SilverNav";
import { coins } from "@/lib/content/silver-gallery";
import { worldPath, worldStories, type WorldStory } from "@/lib/content/silver-world";

export function SilverWorld({ story: s }: { story: WorldStory }) {
  const coin = s.id === "latin" ? coins[2] : null;
  return (
    <article className="mx-auto max-w-5xl px-4 py-10">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "History", href: "/history" },
          { label: "Silver", href: "/history/silver" },
          { label: s.place },
        ]}
      />
      <header className="max-w-3xl border-b border-line pb-7">
        <p className="text-sm tracking-widest text-gold uppercase">
          {s.place} · {s.period}
        </p>
        <h1 className="my-4 font-display text-4xl leading-tight sm:text-5xl">{s.title}</h1>
        <p className="text-xl leading-relaxed text-muted">{s.summary}</p>
      </header>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div className="min-w-0 max-w-prose">
          {s.sections.map(([h, ...paragraphs], i) => (
            <section key={h} className="my-8">
              <h2 className="font-display text-3xl">{h}</h2>
              {paragraphs.map((p) => (
                <p key={p} className="mt-4 text-lg leading-relaxed">
                  {p}
                </p>
              ))}
              {i === 0 && coin && (
                <figure className="mt-6">
                  <img className="w-full rounded-lg" src={coin.src} alt={coin.alt} />
                  <figcaption className="mt-2 text-sm text-muted">
                    {coin.title} · {coin.date} · {coin.credit}
                  </figcaption>
                </figure>
              )}
              {i === 1 && (
                <div className="my-6 rounded-xl border border-line bg-surface p-5">
                  <div className="grid grid-cols-2 gap-3 font-display text-xl sm:text-3xl">
                    <span className="text-gold">{s.example[0]}</span>
                    <span className="border-l border-line pl-3">{s.example[1]}</span>
                  </div>
                  <p className="mt-3 text-sm text-muted">{s.example[2]}</p>
                </div>
              )}
            </section>
          ))}
          <details className="my-5 border-y border-line py-5">
            <summary className="cursor-pointer font-medium text-gold">{s.question}</summary>
            <p className="mt-3 leading-relaxed">{s.answer}</p>
          </details>
          <h2 className="mb-3 font-display text-2xl">Read the evidence</h2>
          {s.sources.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="block py-2 text-sm text-gold underline underline-offset-4"
            >
              {label} ↗
            </a>
          ))}
          <a href={s.related} className="mt-6 block font-medium hover:text-gold">
            {s.relatedTitle} →
          </a>
          <SilverNav path={worldPath(s)} />
          <GoldNav path={worldPath(s)} />
        </div>
        <nav
          className="self-start rounded-xl border border-line p-5 lg:sticky lg:top-24 lg:mt-8"
          aria-label="Silver around the world"
        >
          <h2 className="font-display text-xl">Silver around the world</h2>
          {worldStories.map((w) => (
            <a
              key={w.id}
              href={worldPath(w)}
              aria-current={s.id === w.id ? "page" : undefined}
              className="block border-b border-line py-3 hover:text-gold aria-[current=page]:text-gold"
            >
              <span className="block text-xs text-muted">{w.period}</span>
              {w.place}
            </a>
          ))}
          <a className="mt-4 block text-sm text-gold" href="/history/silver#silver-map">
            Explore the map →
          </a>
        </nav>
      </div>
    </article>
  );
}
