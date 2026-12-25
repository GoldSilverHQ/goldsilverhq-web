import { useState } from "react";
import { resultLinks } from "@/lib/dashboard/history-charts";
export function ShareResult({
  path,
  params,
  text,
  anchor,
}: {
  path: string;
  params: Record<string, string | number>;
  text: string;
  anchor?: string;
}) {
  const { href, intent } = resultLinks(path, params, text, anchor);
  const [copied, setCopied] = useState("");
  const [fallback, setFallback] = useState("");
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
      <a
        href={intent}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border border-line px-4 py-2 hover:border-gold"
      >
        Share on X ↗
      </a>
      <button
        type="button"
        className="min-h-10 cursor-pointer text-gold hover:underline"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(href);
            setCopied(href);
            setTimeout(() => setCopied(""), 2500);
          } catch {
            setFallback(href);
          }
        }}
      >
        <span aria-live="polite">{copied === href ? "Link copied" : "Copy result link"}</span>
      </button>
      {fallback === href && (
        <input
          aria-label="Result link"
          className="w-full bg-surface p-2"
          readOnly
          value={href}
          onFocus={(e) => e.target.select()}
        />
      )}
    </div>
  );
}
