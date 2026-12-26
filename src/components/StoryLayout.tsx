import { GoldNav } from "@/components/GoldNav";
import { SilverNav } from "@/components/SilverNav";
import type { ReactNode } from "react";
import type { Section } from "@/lib/content/bodies";
import { ReadingGuide } from "./ReadingGuide";
export function StoryLayout({
  sections,
  path,
  children,
}: {
  sections: Section[];
  path: string;
  children: ReactNode;
}) {
  const headings = sections
    .map((s, i) => ({ name: s.heading, id: "part-" + (i + 1) }))
    .filter((s) => s.name);
  const words = sections
    .flatMap((s) => s.paragraphs)
    .join(" ")
    .trim()
    .split(/\s+/).length;
  const outline =
    headings.length >= 2 ? (
      <ol className="space-y-3 border-l border-line pl-4 text-sm">
        {headings.map((item, i) => (
          <li key={item.id}>
            <a href={"#" + item.id} className="flex items-start gap-3 text-muted hover:text-gold">
              <span className="mt-0.5 text-xs tabular-nums text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              {item.name}
            </a>
          </li>
        ))}
      </ol>
    ) : null;
  return (
    <div id="story" className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-10">
      <div className="min-w-0">
        <p className="mb-4 text-xs font-medium uppercase tracking-widest text-gold">
          {Math.max(1, Math.ceil(words / 220))} min read
        </p>
        {outline && (
          <details className="mb-5 rounded-lg border border-line p-4 lg:hidden">
            <summary className="cursor-pointer text-gold">In this article</summary>
            <div className="pt-4">{outline}</div>
          </details>
        )}
        {children}
        <SilverNav path={path} />
        <GoldNav path={path} />
        <a href="#story" className="mt-7 inline-block text-sm text-gold hover:underline">
          ↑ Back to the article
        </a>
      </div>
      <div className="min-w-0 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto">
        {outline && (
          <nav aria-label="In this article" className="hidden lg:block">
            <h2 className="mb-5 text-xs uppercase tracking-widest text-gold">In this article</h2>
            {outline}
          </nav>
        )}
        <ReadingGuide path={path} />
      </div>
    </div>
  );
}
