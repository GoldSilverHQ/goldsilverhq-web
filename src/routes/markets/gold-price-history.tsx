import { createFileRoute } from "@tanstack/react-router";
import { MetalHistoryPage } from "@/components/MetalHistoryPage";
import { CANONICAL_ORIGIN } from "@/lib/seo/robots-sitemap";
import { pageShareMeta } from "@/lib/seo/share-meta";
const path = "/markets/gold-price-history";

export const Route = createFileRoute("/markets/gold-price-history")({
  head: () => ({
    links: [{ rel: "canonical", href: CANONICAL_ORIGIN + path }],
    meta: pageShareMeta({
      path,
      title: "Gold Price History vs. Silver & Inflation | 1960–2025",
      description:
        "Calculate what your gold could buy from 1960 to 2025. Compare annual gold prices in USD with silver and US inflation using the same starting amount.",
      imagePath: "/og.jpg",
    }),
  }),
  component: () => <MetalHistoryPage metal="gold" />,
});
