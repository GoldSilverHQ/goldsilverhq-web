import { createFileRoute } from "@tanstack/react-router";
import { MetalHistoryPage } from "@/components/MetalHistoryPage";
import { CANONICAL_ORIGIN } from "@/lib/seo/robots-sitemap";
import { pageShareMeta } from "@/lib/seo/share-meta";
const path = "/markets/silver-price-history";

export const Route = createFileRoute("/markets/silver-price-history")({
  head: () => ({
    links: [{ rel: "canonical", href: CANONICAL_ORIGIN + path }],
    meta: pageShareMeta({
      path,
      title: "Silver Price History vs. Gold & Inflation | 1960–2025",
      description:
        "What did an ounce of silver buy in 1980? Explore silver prices per troy ounce from 1960 to 2025 and compare purchasing power with gold and the US dollar.",
      imagePath: "/og.jpg",
    }),
  }),
  component: () => <MetalHistoryPage metal="silver" />,
});
