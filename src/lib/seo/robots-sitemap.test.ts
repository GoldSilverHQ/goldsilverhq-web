import { archiveStories, archivePath } from "../content/silver-archive.ts";
import { marketStories, marketPath } from "../content/silver-markets.ts";
import { changeStories, changePath } from "../content/silver-change.ts";
import { worldStories, worldPath } from "../content/silver-world.ts";
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  CANONICAL_ORIGIN,
  GOOGLE_SITE_VERIFICATION_BODY,
  GOOGLE_SITE_VERIFICATION_PATH,
  PHASE1_SITEMAP_PATHS,
  ROBOTS_TXT,
  googleSiteVerificationResponse,
  sitemapXml,
} from "./robots-sitemap.ts";

function expectedHistoryYearPaths() {
  const early = [312, 1545, 1609, 1640, 1672, 1694, 1716, 1720, 1775];
  const years = [...early];
  for (let year = 1776; year <= 1980; year += 1) years.push(year);
  return years.map((year) => `/history/${year}`);
}

describe("phase-1 robots and sitemap", () => {
  it("points crawlers at the www sitemap and allows the site", () => {
    assert.match(
      ROBOTS_TXT,
      /^User-agent: \*\nAllow: \/\nSitemap: https:\/\/www\.goldsilverhq\.com\/sitemap\.xml\n$/,
    );
  });

  it("lists the thick www URLs, including one page per sound-money year", () => {
    assert.deepEqual(
      [...PHASE1_SITEMAP_PATHS],
      [
        "/history",
        "/history/year",
        ...expectedHistoryYearPaths(),
        "/history/vip",
        "/history/vip/john-law",
        "/history/vip/adam-smith",
        "/history/vip/alexander-hamilton",
        "/history/vip/andrew-jackson",
        "/history/vip/woodrow-wilson",
        "/history/vip/ludwig-von-mises",
        "/history/ancient",
        "/history/ancient/why-markets-chose-gold-silver",
        "/history/ancient/lydia-first-coins",
        "/history/ancient/greece-silver-trade",
        "/history/ancient/rome-denarius-aureus",
        "/history/ancient/solidus-continuity",
        "/history/banks-paper",
        "/history/banks-paper/warehouses-to-public-banks",
        "/history/banks-paper/bank-of-amsterdam",
        "/history/banks-paper/bank-of-england",
        "/history/banks-paper/john-law",
        "/history/banks-paper/assignats",
        "/history/america",
        "/history/america/early-us-coinage",
        "/history/america/jackson-and-the-bank",
        "/history/america/greenbacks-civil-war",
        "/history/america/crime-of-1873",
        "/history/america/road-back-gold",
        "/history/20th-century",
        "/history/20th-century/panic-1907-fed",
        "/history/20th-century/classical-gold-standard-end",
        "/history/20th-century/weimar-1923",
        "/history/20th-century/1933-gold-recall",
        "/history/20th-century/bretton-woods-nixon-1971",
        "/history/silver",
        "/history/silver/potosi",
        "/history/silver/piece-of-eight",
        "/history/silver/bimetallism",
        "/history/silver/silver-thursday",
        "/history/silver/monetary-and-industry",
        "/sound-money",
        "/sound-money/what-is-sound-money",
        "/sound-money/hard-money-vs-fiat",
        "/sound-money/inflation-purchasing-power",
        "/sound-money/backed-money",
        "/gold-silver",
        "/gold-silver/bars-vs-coins",
        "/gold-silver/premium-over-spot",
        "/gold-silver/storage",
        "/gold-silver/spotting-fakes",
        "/gold-silver/beginner-checklist",
        "/gold-silver/buying-online",
        "/markets",
        "/markets/official-gold-book-value",
        "/markets/central-bank-gold-reserves",
        "/markets/gold-silver-ratio",
        "/markets/physical-silver-demand-by-country",
        "/blog",
        "/blog/france-1945-franc-devaluation-gold-revaluation",
        "/blog/peseta-born-as-real-silver",
        "/blog/collected-gold-1933-revalued",
        "/blog/john-law-banque-royale-1720",
        "/blog/1933-double-eagle",
        "/blog/france-traded-dollars-for-gold",
        "/blog/idaho-city-1862-gold-dust",
        "/blog/coinage-act-1792-section-19",
        "/blog/gold-futures-same-day-1974",
        "/blog/edward-vi-1551-silver",
        "/blog/foreign-silver-legal-tender-1857",
        "/blog/philadelphia-mint-1792",
        "/blog/government-only-money-printer-1877",
        "/blog/us-gold-booked-at-42-22",
        "/blog/australia-1813-holey-dollar",
        "/blog/greenspan-1966-print-money",
        "/blog/mises-inflation-as-policy",
        "/blog/spanish-silver-first-global-money",
        "/blog/sweden-1931-left-gold",
        "/blog/interest-costs-vs-us-gold",
        "/blog/september-1971-official-gold-price",
        "/blog/china-1934-silver-appeal",
        "/blog/when-exchanges-change-the-silver-rules",
        "/blog/ltcm-1998-consortium",
        "/blog/newton-1717-guinea",
        "/blog/gold-silver-ratio-what-it-counts",
        "/blog/weimar-purchasing-power-note",
      ],
    );

    const xml = sitemapXml();
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    assert.deepEqual(
      locs,
      [
        "/",
        "/markets/gold-price-history",
        "/markets/silver-price-history",
        "/history/gold-standard",
        ...worldStories.map(worldPath),
        ...changeStories.map(changePath),
        ...marketStories.map(marketPath),
        ...archiveStories.map(archivePath),
        ...PHASE1_SITEMAP_PATHS,
      ].map((path) => `${CANONICAL_ORIGIN}${path}`),
    );
    assert.equal(locs.length, 320);
    assert.match(xml, /^<\?xml version="1.0" encoding="UTF-8"\?>/);
    assert.match(xml, /xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"/);
    assert.deepEqual(
      PHASE1_SITEMAP_PATHS.filter((path) => path.startsWith("/gold-silver")),
      [
        "/gold-silver",
        "/gold-silver/bars-vs-coins",
        "/gold-silver/premium-over-spot",
        "/gold-silver/storage",
        "/gold-silver/spotting-fakes",
        "/gold-silver/beginner-checklist",
        "/gold-silver/buying-online",
      ],
    );
    assert.match(xml, /\/gold-silver\/bars-vs-coins/);
    assert.match(xml, /\/gold-silver\/premium-over-spot/);
    assert.match(xml, /\/gold-silver\/storage/);
    assert.match(xml, /\/gold-silver\/spotting-fakes/);
    assert.match(xml, /\/gold-silver\/beginner-checklist/);
    assert.match(xml, /\/gold-silver\/buying-online/);
    const guide = CANONICAL_ORIGIN + "/history/silver/comex-silver-futures";
    assert.ok(locs.includes(guide));
    assert.doesNotMatch(
      xml.replace(guide, ""),
      /\/gold-silver\/(?!bars-vs-coins|premium-over-spot|storage|spotting-fakes|beginner-checklist|buying-online)|information-not-advice|comex|physical-by-country|\/maps/,
    );
    assert.ok(!PHASE1_SITEMAP_PATHS.includes("/maps" as (typeof PHASE1_SITEMAP_PATHS)[number]));
  });

  it("serves the Google Search Console HTML verification body", async () => {
    assert.equal(GOOGLE_SITE_VERIFICATION_PATH, "/googleb53ee24d705afe09.html");
    assert.equal(
      GOOGLE_SITE_VERIFICATION_BODY,
      "google-site-verification: googleb53ee24d705afe09.html",
    );

    const response = googleSiteVerificationResponse();
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "text/html; charset=utf-8");
    assert.equal(await response.text(), GOOGLE_SITE_VERIFICATION_BODY);
  });
});
