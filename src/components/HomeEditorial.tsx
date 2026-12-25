import { FEATURED } from "@/lib/content/featured";
import { listBlogPosts } from "@/lib/content/blog";
import { pillars } from "@/lib/content/map";

export function HomeEditorial() {
  const recentNotes = listBlogPosts().slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-8">
      <section id="history" className="scroll-mt-24 border-t border-line pt-8">
        <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">
          Monetary history
        </p>
        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-display text-3xl">When paper money broke</h2>
          <a href="/history#timeline" className="text-sm text-gold hover:underline">
            Explore the interactive timeline →
          </a>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {[FEATURED[2], FEATURED[0], FEATURED[1]].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group overflow-hidden rounded-xl bg-surface shadow-[var(--shadow-border)] hover:shadow-[var(--shadow-border-hover)]"
            >
              <img
                src={`/images/history/${item.cluster}/${item.episode}.jpg`}
                alt=""
                loading="lazy"
                className="aspect-[2/1] w-full object-cover"
              />
              <div className="p-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-gold">{item.kicker}</p>
                <h3 className="mt-2 font-display text-xl group-hover:text-gold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.summary}</p>
              </div>
            </a>
          ))}
        </div>
        <p className="mt-5 text-sm text-muted">
          New to monetary history?{" "}
          <a href={FEATURED[3].href} className="text-gold hover:underline">
            What is sound money? →
          </a>
        </p>
      </section>

      {recentNotes.length > 0 ? (
        <section className="mt-12">
          <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">Notes</p>
          <h2 className="mt-2 font-display text-3xl">From the blog</h2>
          <p className="mt-2 max-w-xl text-muted">
            Stories from the archive and the markets ·{" "}
            <a href="/blog" className="text-gold-soft underline-offset-2 hover:underline">
              all posts
            </a>
            .
          </p>
          <ul className="mt-6 space-y-3">
            {recentNotes.map((post) => (
              <li key={post.slug}>
                <a
                  href={`/blog/${post.slug}`}
                  className="block rounded-lg bg-surface px-4 py-3 shadow-[var(--shadow-border)] hover:shadow-[var(--shadow-border-hover)]"
                >
                  <p className="text-xs text-muted">{post.date}</p>
                  <p className="mt-1 font-medium">{post.title}</p>
                  <p className="mt-1 text-sm text-muted">{post.summary}</p>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mt-12">
        <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">Explore</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <a
              key={p.id}
              href={p.path}
              className="rounded-lg bg-surface px-4 py-3 shadow-[var(--shadow-border)] hover:shadow-[var(--shadow-border-hover)]"
            >
              <p className="text-xs text-gold">{p.kicker}</p>
              <p className="mt-1 font-medium">{p.title}</p>
              <p className="mt-1 text-sm text-muted">{p.question}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
