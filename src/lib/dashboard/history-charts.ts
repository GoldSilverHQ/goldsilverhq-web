import { annualCpi, firstYear } from "./cpi.ts";
import { prices, silverPrices } from "./gold-history.ts";
import { CANONICAL_ORIGIN } from "../seo/phase1-sitemap-paths.mjs";

export const ratioPath = "/markets/gold-silver-ratio";
export const dollarSeries = annualCpi.map((cpi, i) => ({
  year: firstYear + i,
  value: (100 * annualCpi[0]) / cpi,
}));
export const ratioSeries = Array.from(prices, ([year, gold]) => ({
  year,
  value: gold / silverPrices.get(year)!,
}));
export function resultLinks(
  path: string,
  params: Record<string, string | number>,
  text: string,
  anchor = "calculator",
) {
  const page = new URL(path, CANONICAL_ORIGIN);
  for (const [key, value] of Object.entries(params)) page.searchParams.set(key, String(value));
  page.hash = anchor;
  const intent = new URL("https://twitter.com/intent/tweet");
  intent.searchParams.set("text", text);
  intent.searchParams.set("url", page.href);
  return { href: page.href, intent: intent.href };
}
export function readPositive(params: URLSearchParams, key: string) {
  const value = params.get(key)?.replace(",", ".") ?? "";
  return value.length <= 14 && /^\d+(?:\.\d+)?$/.test(value) && Number(value) > 0
    ? value
    : undefined;
}
