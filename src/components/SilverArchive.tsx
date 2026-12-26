import { useState } from "react";
import {
  archiveStories,
  archivePath,
  oldMoney,
  type ArchiveStory,
} from "@/lib/content/silver-archive";
import { Breadcrumb } from "./Article";
import { SilverNav } from "./SilverNav";

function Reckoning() {
  const [amount, setAmount] = useState(240);
  const v = oldMoney(amount);
  return (
    <section className="my-8 rounded-xl border border-line p-5">
      <h2 className="font-display text-2xl">Count a purse of old pennies</h2>
      <label htmlFor="pence" className="my-3 block">
        Old pence · {amount}d
      </label>
      <input
        id="pence"
        type="range"
        min="0"
        max="720"
        step="1"
        value={amount}
        onChange={(e) => setAmount(+e.target.value)}
        className="w-full accent-[#deb55d]"
      />
      <div className="my-3 flex flex-wrap gap-2">
        {[11, 12, 239, 240, 365].map((n) => (
          <button
            type="button"
            className="rounded border border-line px-3 py-2 hover:border-gold aria-pressed:text-gold"
            key={n}
            aria-pressed={n === amount}
            onClick={() => setAmount(n)}
          >
            {n}d
          </button>
        ))}
      </div>
      <output htmlFor="pence" aria-live="polite" className="font-display text-3xl text-gold">
        £{v.pounds} {v.shillings}s {v.pence}d
      </output>
      <p className="mt-2 text-sm text-muted">
        Twelve pence per shilling, twenty shillings per pound. This converts units of account only.
      </p>
    </section>
  );
}
export function SilverArchive({ story: s }: { story: ArchiveStory }) {
  const links: Record<string, string> = {
    shekel: "sterling",
    penny: "shekel",
    sterling: "penny",
    galleons: "thaler",
    thaler: "galleons",
    recoinage: "sterling",
  };
  const other = archiveStories.find((a) => a.id === links[s.id])!;
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <Breadcrumb
        items={[
          { href: "/", label: "Home" },
          { href: "/history", label: "History" },
          { href: "/history/silver", label: "Silver" },
          { label: s.period },
        ]}
      />
      <header className="my-8 border-b border-line pb-7">
        <p className="text-xs tracking-widest text-gold uppercase">Silver as money · {s.period}</p>
        <h1 className="my-4 font-display text-4xl leading-tight sm:text-5xl">{s.title}</h1>
        <p className="text-xl leading-relaxed text-muted">{s.summary}</p>
      </header>
      {s.sections.map(([title, a, b], i) => (
        <section className="my-9" key={title}>
          <h2 className="font-display text-3xl leading-tight">{title}</h2>
          {[a, b].map((p) => (
            <p key={p} className="my-4 text-lg leading-relaxed">
              {p}
            </p>
          ))}
          {i === 0 && (
            <figure className="my-8 rounded-xl border border-line bg-surface p-5 sm:p-7">
              <figcaption className="mb-5 font-display text-2xl">{s.exhibit.title}</figcaption>
              <dl>
                {s.exhibit.rows.map(([key, value, note]) => (
                  <div
                    key={key}
                    className="grid gap-1 border-t border-line py-4 sm:grid-cols-[1fr_2fr] sm:gap-4"
                  >
                    <dt className="text-sm text-muted">{key}</dt>
                    <dd>
                      <span className="block font-display text-2xl text-gold">{value}</span>
                      {note}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 text-sm text-muted">{s.exhibit.note}</p>
            </figure>
          )}
          {i === 1 && s.id === "sterling" && <Reckoning />}
        </section>
      ))}
      <section className="border-t border-line py-5">
        <h2 className="mb-3 font-display text-2xl">Read the evidence</h2>
        {s.sources.map(([label, href]) => (
          <a
            href={href}
            key={href}
            className="block py-2 text-sm text-gold underline underline-offset-4"
          >
            {label} ↗
          </a>
        ))}
      </section>
      <nav aria-label="Related history" className="rounded-xl border border-line bg-surface p-5">
        <a href={s.further[1]} className="block py-2 hover:text-gold">
          {s.further[0]} →
        </a>
        <a href={archivePath(other)} className="block py-2 hover:text-gold">
          {other.title} →
        </a>
      </nav>
      <SilverNav path={archivePath(s)} />
    </article>
  );
}
