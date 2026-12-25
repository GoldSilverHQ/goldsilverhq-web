import { useState } from "react";
import { timeline } from "@/lib/content/reading";
import { articleHeroForPath } from "@/lib/content/article-media";

export function HistoryTimeline() {
  const [index, select] = useState(0);
  const item = timeline[index];
  const image =
    item.date === "1933"
      ? {
          src: "/images/history/20th-century/1933-gold-recall/executive-order-6102-poster.jpg",
          alt: "Gold delivery notice under Executive Order 6102, 1933.",
          credit: "Public domain · US government notice.",
        }
      : articleHeroForPath(item.path);
  const dateCard: Record<string, string> = {
    "310s": "Gold solidus",
    "1545": "Cerro Rico · Potosí",
    "1792": "Coinage Act · April 2",
    "1914": "The Great War",
    "1980": "March 27 · Silver Thursday",
  };
  return (
    <section
      id="timeline"
      className="my-8 scroll-mt-24"
      aria-label="Interactive monetary history timeline"
    >
      <div className="grid overflow-hidden rounded-xl border border-line bg-surface lg:grid-cols-[1.25fr_1fr]">
        {dateCard[item.date] ? (
          <div className="flex min-h-48 flex-col items-center justify-center bg-linear-to-br from-stone-800 to-black px-4 py-8 text-center">
            <p className="font-display text-7xl text-gold">{item.date}</p>
            <p className="mt-4 text-sm tracking-widest text-muted">{dateCard[item.date]}</p>
          </div>
        ) : (
          image && (
            <figure className="flex flex-col justify-center bg-black/30">
              <img
                key={image.src}
                src={image.src}
                width="1200"
                height="480"
                alt={image.alt}
                className="max-h-72 w-full object-contain"
              />
              <figcaption className="px-4 py-2 text-xs leading-relaxed text-muted">
                {image.alt} {image.credit}
              </figcaption>
            </figure>
          )
        )}
        <div className="flex flex-col justify-center p-5 sm:p-8">
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm font-semibold tracking-widest text-gold">{item.date}</p>
            <h2 className="my-3 font-display text-3xl">{item.title}</h2>
            <p className="text-muted">{item.text}</p>
            <a className="mt-4 inline-block text-gold hover:underline" href={item.path}>
              Read the story →
            </a>
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-sm">
            <button
              type="button"
              className="min-h-11 cursor-pointer hover:text-gold disabled:opacity-40"
              disabled={!index}
              onClick={() => select(index - 1)}
            >
              ← Earlier
            </button>
            <span className="text-muted">
              {index + 1} / {timeline.length}
            </span>
            <button
              type="button"
              className="min-h-11 cursor-pointer hover:text-gold disabled:opacity-40"
              disabled={index === timeline.length - 1}
              onClick={() => select(index + 1)}
            >
              Later →
            </button>
          </div>
        </div>
      </div>
      <ol className="mt-3 grid grid-cols-3 gap-1 sm:grid-cols-6 lg:grid-cols-12">
        {timeline.map((entry, i) => (
          <li key={entry.path}>
            <button
              type="button"
              aria-label={entry.date + " · " + entry.title}
              aria-pressed={i === index}
              onClick={() => select(i)}
              className="min-h-11 w-full cursor-pointer rounded border-t-2 border-line bg-surface text-xs tabular-nums hover:text-gold aria-pressed:border-gold aria-pressed:text-gold"
            >
              {entry.date}
            </button>
          </li>
        ))}
      </ol>
      <details className="mt-4 text-sm">
        <summary className="cursor-pointer py-2 text-gold">
          All 12 stories in chronological order
        </summary>
        <ol className="grid gap-3 py-4 sm:grid-cols-2">
          {timeline.map((e) => (
            <li key={e.path}>
              <a className="hover:underline" href={e.path}>
                <span className="text-gold">{e.date}</span> · {e.title}
              </a>
            </li>
          ))}
        </ol>
      </details>
    </section>
  );
}
