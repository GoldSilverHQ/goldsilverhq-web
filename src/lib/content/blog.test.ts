import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { articleHeroForPath } from "./article-media.ts";
import {
  BLOG_TAGS,
  activeBlogTags,
  blogPostSitemapPaths,
  blogPosts,
  getBlogPost,
  listBlogPosts,
  listBlogPostsByTag,
} from "./blog.ts";
import { getBody } from "./bodies.ts";
import { ogImagePathForRoute, PHASE1_SITEMAP_PATHS } from "../seo/phase1-sitemap-paths.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const publicRoot = join(root, "../../../public");

function bodyWordCount(slug: string) {
  const body = getBody("blog", slug);
  assert.ok(body, `missing body for blog/${slug}`);
  return body
    .flatMap((s) => [
      ...(s.callout?.paragraphs ?? []),
      ...s.paragraphs,
      ...(s.list ?? []),
      s.table?.caption,
      ...(s.table?.headers ?? []),
      ...(s.table?.rows.flat() ?? []),
    ])
    .filter(Boolean)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
}

describe("blog section", () => {
  it("ships ready posts including the 1980 rules note, LTCM, and Newton with tags and source ids", () => {
    assert.equal(blogPosts.length, 28);
    assert.equal(listBlogPosts().length, 28);
    const greenspan = getBlogPost("greenspan-1966-print-money");
    assert.ok(greenspan);
    assert.equal(
      greenspan.title,
      "How Alan Greenspan Went from His 1966 Gold Essay to “We Can Always Print Money”",
    );
    assert.deepEqual(greenspan.tags, ["History", "Ideas"]);
    assert.equal(greenspan.date, "2026-09-30");
    assert.equal(greenspan.sourceXId, "2105187582904500224");
    assert.match(greenspan.xArticleUrl ?? "", /x\.com\/i\/article\/2105187582904500224/);
    assert.ok(
      greenspan.summary.length >= 140 && greenspan.summary.length <= 160,
      `summary length ${greenspan.summary.length}`,
    );
    const mises = getBlogPost("mises-inflation-as-policy");
    assert.ok(mises);
    assert.equal(mises.title, "Ludwig von Mises and the Policy Behind Inflation");
    assert.deepEqual(mises.tags, ["History", "Ideas"]);
    assert.equal(mises.date, "2026-09-29");
    assert.equal(mises.sourceXId, "2104952749670481920");
    assert.match(mises.xArticleUrl ?? "", /x\.com\/i\/article\/2104952749670481920/);
    assert.ok(
      mises.summary.length >= 140 && mises.summary.length <= 160,
      `summary length ${mises.summary.length}`,
    );
    const spanish = getBlogPost("spanish-silver-first-global-money");
    assert.ok(spanish);
    assert.equal(
      spanish.title,
      "How Spanish Silver Became the World's First Global Money",
    );
    assert.deepEqual(spanish.tags, ["History", "Metals"]);
    assert.equal(spanish.date, "2026-09-28");
    assert.equal(spanish.sourceXId, "2104667282366402560");
    assert.match(spanish.xArticleUrl ?? "", /x\.com\/i\/article\/2104667282366402560/);
    assert.ok(
      spanish.summary.length >= 140 && spanish.summary.length <= 160,
      `summary length ${spanish.summary.length}`,
    );
    const sweden = getBlogPost("sweden-1931-left-gold");
    assert.ok(sweden);
    assert.equal(sweden.title, "The Night Sweden Left Gold and Aimed at Prices Instead");
    assert.deepEqual(sweden.tags, ["History", "Metals"]);
    assert.equal(sweden.date, "2026-09-27");
    assert.equal(sweden.sourceXId, "2104261329636712450");
    assert.match(sweden.xArticleUrl ?? "", /x\.com\/i\/article\/2104261329636712450/);
    assert.ok(
      sweden.summary.length >= 140 && sweden.summary.length <= 160,
      `summary length ${sweden.summary.length}`,
    );
    const interest = getBlogPost("interest-costs-vs-us-gold");
    assert.ok(interest);
    assert.equal(
      interest.title,
      "When One Year of Interest Costs More Than All of America's Gold",
    );
    assert.deepEqual(interest.tags, ["Markets", "Metals"]);
    assert.equal(interest.date, "2026-09-26");
    assert.equal(interest.sourceXId, "2103742623928156160");
    assert.match(interest.xArticleUrl ?? "", /x\.com\/i\/article\/2103742623928156160/);
    assert.ok(
      interest.summary.length >= 140 && interest.summary.length <= 160,
      `summary length ${interest.summary.length}`,
    );
    const g10 = getBlogPost("september-1971-official-gold-price");
    assert.ok(g10);
    assert.equal(
      g10.title,
      "How a September Meeting in 1971 Led to Raising the Official Gold Price",
    );
    assert.deepEqual(g10.tags, ["History", "Metals"]);
    assert.equal(g10.date, "2026-09-26");
    assert.equal(g10.sourceXId, "2103888968727060480");
    assert.match(g10.xArticleUrl ?? "", /x\.com\/i\/article\/2103888968727060480/);
    assert.ok(
      g10.summary.length >= 140 && g10.summary.length <= 160,
      `summary length ${g10.summary.length}`,
    );
    const china = getBlogPost("china-1934-silver-appeal");
    assert.ok(china);
    assert.equal(china.title, "The Day China Asked America to Stop Buying Silver");
    assert.deepEqual(china.tags, ["History", "Metals"]);
    assert.equal(china.date, "2026-09-24");
    assert.equal(china.sourceXId, "2103038843947466754");
    assert.match(china.xArticleUrl ?? "", /x\.com\/i\/article\/2103038843947466754/);
    assert.ok(
      china.summary.length >= 140 && china.summary.length <= 160,
      `summary length ${china.summary.length}`,
    );
    const rules = getBlogPost("when-exchanges-change-the-silver-rules");
    assert.ok(rules);
    assert.equal(rules.title, "When Exchanges Change the Silver Rules");
    assert.deepEqual(rules.tags, ["History", "Markets"]);
    assert.equal(rules.date, "2026-09-24");
    assert.equal(rules.sourceXId, "2103033593492537345");
    assert.match(rules.xArticleUrl ?? "", /x\.com\/i\/article\/2103033593492537345/);
    assert.ok(
      rules.summary.length >= 140 && rules.summary.length <= 160,
      `summary length ${rules.summary.length}`,
    );
    const ltcm = getBlogPost("ltcm-1998-consortium");
    assert.ok(ltcm);
    assert.deepEqual(ltcm.tags, ["History", "Markets"]);
    assert.equal(ltcm.sourceXId, "2102821638521688064");
    assert.match(ltcm.xArticleUrl ?? "", /x\.com\/i\/article\/2102821638521688064/);
    const newton = getBlogPost("newton-1717-guinea");
    assert.ok(newton);
    assert.deepEqual(newton.tags, ["History", "Metals"]);
    assert.equal(newton.sourceXId, "2102003835015155712");
    assert.match(newton.xArticleUrl ?? "", /x\.com\/i\/article\/2102003835015155712/);
    assert.ok(getBlogPost("gold-silver-ratio-what-it-counts")?.tags.includes("Markets"));
    assert.ok(getBlogPost("weimar-purchasing-power-note")?.tags.includes("Ideas"));
    assert.deepEqual(
      blogPostSitemapPaths(),
      [
        "/blog/soviet-gold-reserves-1991-collapse",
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
  });

  it("filters by tag and exposes the closed tag set", () => {
    assert.deepEqual([...BLOG_TAGS], ["History", "Metals", "Markets", "Ideas"]);
    assert.deepEqual(activeBlogTags(), ["History", "Metals", "Markets", "Ideas"]);
    assert.equal(listBlogPostsByTag("History").length, 26);
    assert.equal(listBlogPostsByTag("Metals").length, 20);
    assert.equal(listBlogPostsByTag("Markets").length, 6);
    assert.equal(listBlogPostsByTag("Ideas").length, 3);
  });

  it("lists the blog hub and posts on the Phase-1 sitemap", () => {
    assert.ok(PHASE1_SITEMAP_PATHS.includes("/blog"));
    for (const path of blogPostSitemapPaths()) {
      assert.ok(PHASE1_SITEMAP_PATHS.includes(path), path);
    }
  });

  it("keeps mirrored site essays longer than their X Articles", () => {
    for (const slug of [
      "peseta-born-as-real-silver",
      "collected-gold-1933-revalued",
      "john-law-banque-royale-1720",
      "1933-double-eagle",
      "france-traded-dollars-for-gold",
      "idaho-city-1862-gold-dust",
      "coinage-act-1792-section-19",
      "gold-futures-same-day-1974",
      "edward-vi-1551-silver",
      "foreign-silver-legal-tender-1857",
      "philadelphia-mint-1792",
      "government-only-money-printer-1877",
      "us-gold-booked-at-42-22",
      "australia-1813-holey-dollar",
      "greenspan-1966-print-money",
      "mises-inflation-as-policy",
      "spanish-silver-first-global-money",
      "sweden-1931-left-gold",
      "interest-costs-vs-us-gold",
      "september-1971-official-gold-price",
      "china-1934-silver-appeal",
      "when-exchanges-change-the-silver-rules",
      "newton-1717-guinea",
      "ltcm-1998-consortium",
    ]) {
      const words = bodyWordCount(slug);
      assert.ok(words > 1200, `expected site essay >1200 words for ${slug}, got ${words}`);
    }
  });

  it("interlinks the Mises inflation note lightly and credits the X Article once", () => {
    const body = getBody("blog", "mises-inflation-as-policy")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.list ?? []), ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.match(text, /\[Ludwig von Mises\]\(\/history\/vip\/ludwig-von-mises\)/);
    assert.match(text, /\[purchasing power\]\(\/sound-money\/inflation-purchasing-power\)/);
    assert.equal((text.match(/\]\(\/history\//g) ?? []).length, 1);
    assert.equal((text.match(/\]\(\/sound-money\//g) ?? []).length, 1);
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.equal(
      (text.match(/x\.com\/i\/article\/2104952749670481920/g) ?? []).length,
      1,
    );
    const words = bodyWordCount("mises-inflation-as-policy");
    assert.ok(words <= 1800, `expected site essay ≤1800 words, got ${words}`);
    assert.ok(words > 1200, `expected site essay >1200 words, got ${words}`);
  });

  it("embeds the Greenspan inline quote card and credits the X Article once", () => {
    const body = getBody("blog", "greenspan-1966-print-money")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.list ?? []), ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.match(text, /\[gold window\]\(\/history\/20th-century\/bretton-woods-nixon-1971\)/);
    assert.match(text, /\[purchasing power\]\(\/sound-money\/inflation-purchasing-power\)/);
    assert.equal((text.match(/\]\(\/history\//g) ?? []).length, 1);
    assert.equal((text.match(/\]\(\/sound-money\//g) ?? []).length, 1);
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.equal(
      (text.match(/x\.com\/i\/article\/2105187582904500224/g) ?? []).length,
      1,
    );
    const words = bodyWordCount("greenspan-1966-print-money");
    assert.ok(words <= 1800, `expected site essay ≤1800 words, got ${words}`);
    assert.ok(words > 1200, `expected site essay >1200 words, got ${words}`);
    const figures = body.map((s) => s.figure).filter(Boolean);
    assert.equal(figures.length, 1, `expected 1 inline figure, got ${figures.length}`);
    assert.equal(
      figures[0]!.src,
      "/images/blog/greenspan-1966-print-money-quote-confiscation.jpg",
    );
    assert.match(figures[0]!.credit ?? "", /GoldSilverHQ X Article/);
    assert.ok(existsSync(join(publicRoot, figures[0]!.src.replace(/^\//, ""))));
  });

  it("embeds the holey-dollar coin and credits the X Article once", () => {
    const post = getBlogPost("australia-1813-holey-dollar");
    assert.ok(post);
    assert.equal(post.title, "When Australia Punched Holes in Spanish Silver Dollars");
    assert.equal(post.date, "2026-09-30");
    assert.deepEqual(post.tags, ["History", "Metals"]);
    assert.equal(post.sourceXId, "2105337579369627661");
    assert.ok(
      post.summary.length >= 140 && post.summary.length <= 160,
      `summary length ${post.summary.length}`,
    );
    const body = getBody("blog", "australia-1813-holey-dollar")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.list ?? []), ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.match(text, /\[pieces of eight\]\(\/history\/silver\/piece-of-eight\)/);
    assert.equal((text.match(/\]\(\/history\//g) ?? []).length, 1);
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.equal(
      (text.match(/x\.com\/i\/article\/2105337579369627661/g) ?? []).length,
      1,
    );
    const words = bodyWordCount("australia-1813-holey-dollar");
    assert.ok(words <= 1800, `expected site essay ≤1800 words, got ${words}`);
    assert.ok(words > 1200, `expected site essay >1200 words, got ${words}`);
    const figures = body.map((s) => s.figure).filter(Boolean);
    assert.equal(figures.length, 1, `expected 1 inline figure, got ${figures.length}`);
    assert.equal(
      figures[0]!.src,
      "/images/blog/australia-1813-holey-dollar-ring-and-dump.jpg",
    );
    assert.match(figures[0]!.credit ?? "", /GoldSilverHQ X Article/);
    assert.ok(existsSync(join(publicRoot, figures[0]!.src.replace(/^\//, ""))));
  });

  it("embeds the 1877 printer figures and credits the X Article once", () => {
    const post = getBlogPost("government-only-money-printer-1877");
    assert.ok(post);
    assert.equal(
      post.title,
      "The Day the Government Became America's Only Money Printer",
    );
    assert.equal(post.date, "2026-10-01");
    assert.deepEqual(post.tags, ["History"]);
    assert.equal(post.sourceXId, "2105579156780052480");
    assert.ok(
      post.summary.length >= 140 && post.summary.length <= 160,
      `summary length ${post.summary.length}`,
    );
    const body = getBody("blog", "government-only-money-printer-1877")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.list ?? []), ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.match(text, /\[greenbacks and the Civil War\]\(\/history\/america\/greenbacks-civil-war\)/);
    assert.equal((text.match(/\]\(\/history\//g) ?? []).length, 1);
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.equal(
      (text.match(/x\.com\/i\/article\/2105579156780052480/g) ?? []).length,
      1,
    );
    const words = bodyWordCount("government-only-money-printer-1877");
    assert.ok(words <= 1800, `expected site essay ≤1800 words, got ${words}`);
    assert.ok(words > 1200, `expected site essay >1200 words, got ${words}`);
    const figures = body.map((s) => s.figure).filter(Boolean);
    assert.equal(figures.length, 3, `expected 3 inline figures, got ${figures.length}`);
    assert.deepEqual(
      figures.map((f) => f!.src),
      [
        "/images/blog/government-only-money-printer-1877-bep-facade.jpg",
        "/images/blog/government-only-money-printer-1877-national-bank-note-1875.jpg",
        "/images/blog/government-only-money-printer-1877-john-sherman.jpg",
      ],
    );
    for (const f of figures) {
      assert.match(f!.credit ?? "", /GoldSilverHQ X Article/);
      assert.ok(existsSync(join(publicRoot, f!.src.replace(/^\//, ""))));
    }
  });

  it("embeds both $42.22 charts and credits the X Article once", () => {
    const post = getBlogPost("us-gold-booked-at-42-22");
    assert.ok(post);
    assert.equal(post.title, "Why the U.S. Still Books Its Gold at $42.22 an Ounce");
    assert.equal(post.date, "2026-10-01");
    assert.deepEqual(post.tags, ["History", "Markets"]);
    assert.equal(post.sourceXId, "2105592919012810752");
    assert.ok(
      post.summary.length >= 140 && post.summary.length <= 160,
      `summary length ${post.summary.length}`,
    );
    const body = getBody("blog", "us-gold-booked-at-42-22")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.list ?? []), ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.match(text, /\[official gold book value\]\(\/markets\/official-gold-book-value\)/);
    assert.match(text, /\[gold window\]\(\/history\/20th-century\/bretton-woods-nixon-1971\)/);
    assert.equal((text.match(/\]\(\/markets\//g) ?? []).length, 1);
    assert.equal((text.match(/\]\(\/history\//g) ?? []).length, 1);
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.equal(
      (text.match(/x\.com\/i\/article\/2105592919012810752/g) ?? []).length,
      1,
    );
    const words = bodyWordCount("us-gold-booked-at-42-22");
    assert.ok(words <= 1800, `expected site essay ≤1800 words, got ${words}`);
    assert.ok(words > 1200, `expected site essay >1200 words, got ${words}`);
    const figures = body.map((s) => s.figure).filter(Boolean);
    assert.equal(figures.length, 2, `expected 2 inline figures, got ${figures.length}`);
    assert.deepEqual(
      figures.map((f) => f!.src),
      [
        "/images/blog/us-gold-booked-at-42-22-book-vs-market.jpg",
        "/images/blog/us-gold-booked-at-42-22-debt-per-ounce.jpg",
      ],
    );
    for (const f of figures) {
      assert.match(f!.credit ?? "", /GoldSilverHQ X Article/);
      assert.ok(existsSync(join(publicRoot, f!.src.replace(/^\//, ""))));
    }
  });

  it("embeds the 1974 gold-futures figures and credits the X Article once", () => {
    const post = getBlogPost("gold-futures-same-day-1974");
    assert.ok(post);
    assert.equal(
      post.title,
      "How Gold Futures Opened the Same Day Americans Got Their Gold Back",
    );
    assert.equal(post.date, "2026-10-06");
    assert.deepEqual(post.tags, ["History", "Markets"]);
    assert.equal(post.sourceXId, "2107386819281084416");
    assert.ok(
      post.summary.length >= 140 && post.summary.length <= 160,
      `summary length ${post.summary.length}`,
    );
    assert.ok(articleHeroForPath("/blog/gold-futures-same-day-1974"));
    const body = getBody("blog", "gold-futures-same-day-1974")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.list ?? []), ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.match(text, /\[1933 gold recall\]\(\/history\/20th-century\/1933-gold-recall\)/);
    assert.match(text, /\[Nixon shock\]\(\/history\/20th-century\/bretton-woods-nixon-1971\)/);
    assert.equal(
      (text.match(/x\.com\/i\/article\/2107386819281084416/g) ?? []).length,
      1,
    );
    const words = bodyWordCount("gold-futures-same-day-1974");
    assert.ok(words <= 1800, `expected site essay ≤1800 words, got ${words}`);
    assert.ok(words > 1200, `expected site essay >1200 words, got ${words}`);
    const figures = body.map((s) => s.figure).filter(Boolean);
    assert.equal(figures.length, 3, `expected 3 inline figures, got ${figures.length}`);
    assert.deepEqual(
      figures.map((f) => f!.src),
      [
        "/images/blog/gold-futures-same-day-1974-ownership-card.jpg",
        "/images/blog/gold-futures-same-day-1974-ford-portrait.jpg",
        "/images/blog/gold-futures-same-day-1974-state-cable.jpg",
      ],
    );
    for (const f of figures) {
      assert.match(f!.credit ?? "", /GoldSilverHQ X Article/);
      assert.ok(f!.alt.length > 20);
      assert.ok(f!.caption.length > 10);
      assert.ok(existsSync(join(publicRoot, f!.src.replace(/^\//, ""))));
    }
  });

  it("embeds the peseta figures and credits the X Article once", () => {
    const post = getBlogPost("peseta-born-as-real-silver");
    assert.ok(post);
    assert.equal(
      post.title,
      "The Peseta Was Born as Real Silver. It Ended at 166 to the Euro",
    );
    assert.equal(post.date, "2026-10-19");
    assert.deepEqual(post.tags, ["History", "Metals"]);
    assert.equal(post.sourceXId, "2112258595009994752");
    assert.ok(
      post.summary.length >= 140 && post.summary.length <= 160,
      `summary length ${post.summary.length}`,
    );
    assert.ok(articleHeroForPath("/blog/peseta-born-as-real-silver"));
    const body = getBody("blog", "peseta-born-as-real-silver")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.list ?? []), ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.match(text, /\[bimetallism\]\(\/history\/silver\/bimetallism\)/);
    assert.match(
      text,
      /\[how Spanish silver became the world's first global money\]\(\/blog\/spanish-silver-first-global-money\)/,
    );
    assert.equal((text.match(/\]\(\/history\//g) ?? []).length, 1);
    assert.equal(
      (text.match(/x\.com\/i\/article\/2112258595009994752/g) ?? []).length,
      1,
    );
    const words = bodyWordCount("peseta-born-as-real-silver");
    assert.ok(words <= 1800, `expected site essay ≤1800 words, got ${words}`);
    assert.ok(words > 1200, `expected site essay >1200 words, got ${words}`);
    const figures = body.map((s) => s.figure).filter(Boolean);
    assert.equal(figures.length, 4, `expected 4 inline figures, got ${figures.length}`);
    assert.deepEqual(
      figures.map((f) => f!.src),
      [
        "/images/blog/peseta-born-as-real-silver-provisional-cabinet.jpg",
        "/images/blog/peseta-born-as-real-silver-latin-union-map.jpg",
        "/images/blog/peseta-born-as-real-silver-gaceta-decree.jpg",
        "/images/blog/peseta-born-as-real-silver-five-pesetas-1870.jpg",
      ],
    );
    for (const f of figures) {
      assert.match(f!.credit ?? "", /GoldSilverHQ X Article/);
      assert.ok(f!.alt.length > 20);
      assert.ok(f!.caption.length > 10);
      assert.ok(existsSync(join(publicRoot, f!.src.replace(/^\//, ""))));
    }
  });

  it("embeds the 1933 gold-revaluation figures and credits the X Article once", () => {
    const post = getBlogPost("collected-gold-1933-revalued");
    assert.ok(post);
    assert.equal(post.title, "How America Collected Gold in 1933, Then Revalued It");
    assert.equal(post.date, "2026-10-17");
    assert.deepEqual(post.tags, ["History", "Metals"]);
    assert.equal(post.sourceXId, "2111435694715338752");
    assert.ok(
      post.summary.length >= 140 && post.summary.length <= 160,
      `summary length ${post.summary.length}`,
    );
    assert.ok(articleHeroForPath("/blog/collected-gold-1933-revalued"));
    const body = getBody("blog", "collected-gold-1933-revalued")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.list ?? []), ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.match(text, /\[1933 gold recall\]\(\/history\/20th-century\/1933-gold-recall\)/);
    assert.match(text, /\[the \$20 gold coin America melted, then hunted for decades\]\(\/blog\/1933-double-eagle\)/);
    assert.equal((text.match(/\]\(\/history\//g) ?? []).length, 1);
    assert.equal(
      (text.match(/x\.com\/i\/article\/2111435694715338752/g) ?? []).length,
      1,
    );
    const words = bodyWordCount("collected-gold-1933-revalued");
    assert.ok(words <= 1800, `expected site essay ≤1800 words, got ${words}`);
    assert.ok(words > 1200, `expected site essay >1200 words, got ${words}`);
    const figures = body.map((s) => s.figure).filter(Boolean);
    assert.equal(figures.length, 3, `expected 3 inline figures, got ${figures.length}`);
    assert.deepEqual(
      figures.map((f) => f!.src),
      [
        "/images/blog/collected-gold-1933-revalued-turn-in-notice.jpg",
        "/images/blog/collected-gold-1933-revalued-gold-certificate.jpg",
        "/images/blog/collected-gold-1933-revalued-double-eagle.jpg",
      ],
    );
    for (const f of figures) {
      assert.match(f!.credit ?? "", /GoldSilverHQ X Article/);
      assert.ok(f!.alt.length > 20);
      assert.ok(f!.caption.length > 10);
      assert.ok(existsSync(join(publicRoot, f!.src.replace(/^\//, ""))));
    }
  });

  it("embeds the John Law Banque Royale figures and credits the X Article once", () => {
    const post = getBlogPost("john-law-banque-royale-1720");
    assert.ok(post);
    assert.equal(
      post.title,
      "The Scottish Gambler Who Tried to Replace France's Gold With Paper",
    );
    assert.equal(post.date, "2026-10-11");
    assert.deepEqual(post.tags, ["History", "Metals"]);
    assert.equal(post.sourceXId, "2108961807880867840");
    assert.ok(
      post.summary.length >= 140 && post.summary.length <= 160,
      `summary length ${post.summary.length}`,
    );
    assert.ok(articleHeroForPath("/blog/john-law-banque-royale-1720"));
    const body = getBody("blog", "john-law-banque-royale-1720")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.list ?? []), ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.match(text, /\[John Law and the Mississippi Bubble\]\(\/history\/banks-paper\/john-law\)/);
    assert.equal((text.match(/\]\(\/history\//g) ?? []).length, 1);
    assert.equal(
      (text.match(/x\.com\/i\/article\/2108961807880867840/g) ?? []).length,
      1,
    );
    const words = bodyWordCount("john-law-banque-royale-1720");
    assert.ok(words <= 1800, `expected site essay ≤1800 words, got ${words}`);
    assert.ok(words > 1200, `expected site essay >1200 words, got ${words}`);
    const figures = body.map((s) => s.figure).filter(Boolean);
    assert.equal(figures.length, 5, `expected 5 inline figures, got ${figures.length}`);
    assert.deepEqual(
      figures.map((f) => f!.src),
      [
        "/images/blog/john-law-banque-royale-1720-opening-portrait.jpg",
        "/images/blog/john-law-banque-royale-1720-banque-note.jpg",
        "/images/blog/john-law-banque-royale-1720-rue-quincampoix.jpg",
        "/images/blog/john-law-banque-royale-1720-notes-vs-silver.jpg",
        "/images/blog/john-law-banque-royale-1720-wind-trade.jpg",
      ],
    );
    for (const f of figures) {
      assert.match(f!.credit ?? "", /GoldSilverHQ X Article/);
      assert.ok(f!.alt.length > 20);
      assert.ok(f!.caption.length > 10);
      assert.ok(existsSync(join(publicRoot, f!.src.replace(/^\//, ""))));
    }
  });

  it("embeds the 1933 double eagle figures and credits the X Article once", () => {
    const post = getBlogPost("1933-double-eagle");
    assert.ok(post);
    assert.equal(post.title, "The $20 Gold Coin America Melted, Then Hunted for Decades");
    assert.equal(post.date, "2026-10-09");
    assert.deepEqual(post.tags, ["History", "Metals"]);
    assert.equal(post.sourceXId, "2108617063258308608");
    assert.ok(
      post.summary.length >= 140 && post.summary.length <= 160,
      `summary length ${post.summary.length}`,
    );
    assert.ok(articleHeroForPath("/blog/1933-double-eagle"));
    const body = getBody("blog", "1933-double-eagle")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.list ?? []), ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.match(text, /\[1933 gold recall\]\(\/history\/20th-century\/1933-gold-recall\)/);
    assert.equal((text.match(/\]\(\/history\//g) ?? []).length, 1);
    assert.equal(
      (text.match(/x\.com\/i\/article\/2108617063258308608/g) ?? []).length,
      1,
    );
    const words = bodyWordCount("1933-double-eagle");
    assert.ok(words <= 1800, `expected site essay ≤1800 words, got ${words}`);
    assert.ok(words > 1200, `expected site essay >1200 words, got ${words}`);
    const figures = body.map((s) => s.figure).filter(Boolean);
    assert.equal(figures.length, 5, `expected 5 inline figures, got ${figures.length}`);
    assert.deepEqual(
      figures.map((f) => f!.src),
      [
        "/images/blog/1933-double-eagle-price-ladder.jpg",
        "/images/blog/1933-double-eagle-gold-notice.jpg",
        "/images/blog/1933-double-eagle-nellie-tayloe-ross.jpg",
        "/images/blog/1933-double-eagle-smithsonian-coin.jpg",
        "/images/blog/1933-double-eagle-roosevelt-farouk.jpg",
      ],
    );
    for (const f of figures) {
      assert.match(f!.credit ?? "", /GoldSilverHQ X Article/);
      assert.ok(f!.alt.length > 20);
      assert.ok(f!.caption.length > 10);
      assert.ok(existsSync(join(publicRoot, f!.src.replace(/^\//, ""))));
    }
  });

  it("embeds the French dollar-for-gold figures and credits the X Article once", () => {
    const post = getBlogPost("france-traded-dollars-for-gold");
    assert.ok(post);
    assert.equal(post.title, "When France Traded Its Dollars for Gold");
    assert.equal(post.date, "2026-10-08");
    assert.deepEqual(post.tags, ["History", "Metals"]);
    assert.equal(post.sourceXId, "2108101796191236096");
    assert.ok(
      post.summary.length >= 140 && post.summary.length <= 160,
      `summary length ${post.summary.length}`,
    );
    assert.ok(articleHeroForPath("/blog/france-traded-dollars-for-gold"));
    const body = getBody("blog", "france-traded-dollars-for-gold")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.list ?? []), ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.match(text, /\[Nixon shock\]\(\/history\/20th-century\/bretton-woods-nixon-1971\)/);
    assert.equal((text.match(/\]\(\/history\//g) ?? []).length, 1);
    assert.equal(
      (text.match(/x\.com\/i\/article\/2108101796191236096/g) ?? []).length,
      1,
    );
    const words = bodyWordCount("france-traded-dollars-for-gold");
    assert.ok(words <= 1800, `expected site essay ≤1800 words, got ${words}`);
    assert.ok(words > 1200, `expected site essay >1200 words, got ${words}`);
    const figures = body.map((s) => s.figure).filter(Boolean);
    assert.equal(figures.length, 5, `expected 5 inline figures, got ${figures.length}`);
    assert.deepEqual(
      figures.map((f) => f!.src),
      [
        "/images/blog/france-traded-dollars-for-gold-de-gaulle.jpg",
        "/images/blog/france-traded-dollars-for-gold-giscard.jpg",
        "/images/blog/france-traded-dollars-for-gold-gold-routes.jpg",
        "/images/blog/france-traded-dollars-for-gold-banque-de-france.jpg",
        "/images/blog/france-traded-dollars-for-gold-nixon-congress.jpg",
      ],
    );
    for (const f of figures) {
      assert.match(f!.credit ?? "", /GoldSilverHQ X Article/);
      assert.ok(f!.alt.length > 20);
      assert.ok(f!.caption.length > 10);
      assert.ok(existsSync(join(publicRoot, f!.src.replace(/^\//, ""))));
    }
  });

  it("embeds the Idaho gold-dust figures and credits the X Article once", () => {
    const post = getBlogPost("idaho-city-1862-gold-dust");
    assert.ok(post);
    assert.equal(
      post.title,
      "The Idaho Boomtown That Ran on Gold Dust — How a Gold Camp Grew Bigger Than Portland in a Year",
    );
    assert.equal(post.date, "2026-10-07");
    assert.deepEqual(post.tags, ["History", "Metals"]);
    assert.equal(post.sourceXId, "2107770779764961280");
    assert.ok(
      post.summary.length >= 140 && post.summary.length <= 160,
      `summary length ${post.summary.length}`,
    );
    assert.ok(articleHeroForPath("/blog/idaho-city-1862-gold-dust"));
    const body = getBody("blog", "idaho-city-1862-gold-dust")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.list ?? []), ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.match(text, /\[greenbacks and the Civil War\]\(\/history\/america\/greenbacks-civil-war\)/);
    assert.equal((text.match(/\]\(\/history\//g) ?? []).length, 1);
    assert.equal(
      (text.match(/x\.com\/i\/article\/2107770779764961280/g) ?? []).length,
      1,
    );
    const words = bodyWordCount("idaho-city-1862-gold-dust");
    assert.ok(words <= 1800, `expected site essay ≤1800 words, got ${words}`);
    assert.ok(words > 1200, `expected site essay >1200 words, got ${words}`);
    const figures = body.map((s) => s.figure).filter(Boolean);
    assert.equal(figures.length, 6, `expected 6 inline figures, got ${figures.length}`);
    assert.deepEqual(
      figures.map((f) => f!.src),
      [
        "/images/blog/idaho-city-1862-gold-dust-rockers-1862.jpg",
        "/images/blog/idaho-city-1862-gold-dust-main-street-1920.jpg",
        "/images/blog/idaho-city-1862-gold-dust-dust-on-scale.jpg",
        "/images/blog/idaho-city-1862-gold-dust-dawson-gold-dust.jpg",
        "/images/blog/idaho-city-1862-gold-dust-hydraulic-1920.jpg",
        "/images/blog/idaho-city-1862-gold-dust-assay-office.jpg",
      ],
    );
    for (const f of figures) {
      assert.match(f!.credit ?? "", /GoldSilverHQ X Article/);
      assert.ok(f!.alt.length > 20);
      assert.ok(f!.caption.length > 10);
      assert.ok(existsSync(join(publicRoot, f!.src.replace(/^\//, ""))));
    }
  });

  it("embeds the 1792 debasement figures and credits the X Article once", () => {
    const post = getBlogPost("coinage-act-1792-section-19");
    assert.ok(post);
    assert.equal(
      post.title,
      "When Cheating on Silver Coins Could Get You Hanged. And How Coins Lost Their Silver Anyway",
    );
    assert.equal(post.date, "2026-10-07");
    assert.deepEqual(post.tags, ["History", "Metals"]);
    assert.equal(post.sourceXId, "2107766694064111616");
    assert.ok(
      post.summary.length >= 140 && post.summary.length <= 160,
      `summary length ${post.summary.length}`,
    );
    assert.ok(articleHeroForPath("/blog/coinage-act-1792-section-19"));
    const body = getBody("blog", "coinage-act-1792-section-19")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.list ?? []), ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.match(text, /\[Roman denarius\]\(\/history\/ancient\/rome-denarius-aureus\)/);
    assert.match(text, /\[early U\.S\. coinage\]\(\/history\/america\/early-us-coinage\)/);
    assert.equal((text.match(/\]\(\/history\//g) ?? []).length, 2);
    assert.equal(
      (text.match(/x\.com\/i\/article\/2107766694064111616/g) ?? []).length,
      1,
    );
    const words = bodyWordCount("coinage-act-1792-section-19");
    assert.ok(words <= 1800, `expected site essay ≤1800 words, got ${words}`);
    assert.ok(words > 1200, `expected site essay >1200 words, got ${words}`);
    const figures = body.map((s) => s.figure).filter(Boolean);
    assert.equal(figures.length, 6, `expected 6 inline figures, got ${figures.length}`);
    assert.deepEqual(
      figures.map((f) => f!.src),
      [
        "/images/blog/coinage-act-1792-section-19-denarius-octavian.jpg",
        "/images/blog/coinage-act-1792-section-19-denarius-warning.jpg",
        "/images/blog/coinage-act-1792-section-19-antoninianus-gallienus.jpg",
        "/images/blog/coinage-act-1792-section-19-section-19.jpg",
        "/images/blog/coinage-act-1792-section-19-philadelphia-mint.jpg",
        "/images/blog/coinage-act-1792-section-19-coinage-act-1965.jpg",
      ],
    );
    for (const f of figures) {
      assert.match(f!.credit ?? "", /GoldSilverHQ X Article/);
      assert.ok(f!.alt.length > 20);
      assert.ok(f!.caption.length > 10);
      assert.ok(existsSync(join(publicRoot, f!.src.replace(/^\//, ""))));
    }
  });

  it("embeds the 1551 Edward VI figures and credits the X Article once", () => {
    const post = getBlogPost("edward-vi-1551-silver");
    assert.ok(post);
    assert.equal(post.title, "How a Teenage King Put Real Silver Back in England's Money");
    assert.equal(post.date, "2026-10-05");
    assert.deepEqual(post.tags, ["History", "Metals"]);
    assert.equal(post.sourceXId, "2107028037153804288");
    assert.ok(
      post.summary.length >= 140 && post.summary.length <= 160,
      `summary length ${post.summary.length}`,
    );
    assert.ok(articleHeroForPath("/blog/edward-vi-1551-silver"));
    const body = getBody("blog", "edward-vi-1551-silver")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.list ?? []), ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.equal(
      (text.match(/x\.com\/i\/article\/2107028037153804288/g) ?? []).length,
      1,
    );
    const words = bodyWordCount("edward-vi-1551-silver");
    assert.ok(words <= 1800, `expected site essay ≤1800 words, got ${words}`);
    assert.ok(words > 1200, `expected site essay >1200 words, got ${words}`);
    const figures = body.map((s) => s.figure).filter(Boolean);
    assert.equal(figures.length, 4, `expected 4 inline figures, got ${figures.length}`);
    assert.deepEqual(
      figures.map((f) => f!.src),
      [
        "/images/blog/edward-vi-1551-silver-edward-portrait.jpg",
        "/images/blog/edward-vi-1551-silver-testoon.jpg",
        "/images/blog/edward-vi-1551-silver-half-sovereign.jpg",
        "/images/blog/edward-vi-1551-silver-silver-crown.jpg",
      ],
    );
    for (const f of figures) {
      assert.match(f!.credit ?? "", /GoldSilverHQ X Article/);
      assert.ok(f!.alt.length > 20);
      assert.ok(f!.caption.length > 10);
      assert.ok(existsSync(join(publicRoot, f!.src.replace(/^\//, ""))));
    }
  });

  it("embeds the 1857 foreign-silver figures and credits the X Article once", () => {
    const post = getBlogPost("foreign-silver-legal-tender-1857");
    assert.ok(post);
    assert.equal(post.title, "When America Stopped Taking Foreign Silver as Money");
    assert.equal(post.date, "2026-10-04");
    assert.deepEqual(post.tags, ["History", "Metals"]);
    assert.equal(post.sourceXId, "2106666104315695104");
    assert.ok(
      post.summary.length >= 140 && post.summary.length <= 160,
      `summary length ${post.summary.length}`,
    );
    assert.ok(articleHeroForPath("/blog/foreign-silver-legal-tender-1857"));
    const body = getBody("blog", "foreign-silver-legal-tender-1857")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.list ?? []), ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.match(text, /\[piece of eight\]\(\/history\/silver\/piece-of-eight\)/);
    assert.equal((text.match(/\]\(\/history\//g) ?? []).length, 1);
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.equal(
      (text.match(/x\.com\/i\/article\/2106666104315695104/g) ?? []).length,
      1,
    );
    const words = bodyWordCount("foreign-silver-legal-tender-1857");
    assert.ok(words <= 1800, `expected site essay ≤1800 words, got ${words}`);
    assert.ok(words > 1200, `expected site essay >1200 words, got ${words}`);
    const figures = body.map((s) => s.figure).filter(Boolean);
    assert.equal(figures.length, 3, `expected 3 inline figures, got ${figures.length}`);
    assert.deepEqual(
      figures.map((f) => f!.src),
      [
        "/images/blog/foreign-silver-legal-tender-1857-aug-8-1786.jpg",
        "/images/blog/foreign-silver-legal-tender-1857-flowing-hair.jpg",
        "/images/blog/foreign-silver-legal-tender-1857-coinage-act-1857.jpg",
      ],
    );
    for (const f of figures) {
      assert.match(f!.credit ?? "", /GoldSilverHQ X Article/);
      assert.ok(existsSync(join(publicRoot, f!.src.replace(/^\//, ""))));
    }
  });

  it("embeds the 1792 mint figures and credits the X Article once", () => {
    const post = getBlogPost("philadelphia-mint-1792");
    assert.ok(post);
    assert.equal(post.title, "How America Started Minting Its Own Coins");
    assert.equal(post.date, "2026-10-04");
    assert.deepEqual(post.tags, ["History", "Metals"]);
    assert.equal(post.sourceXId, "2106665525073854464");
    assert.ok(
      post.summary.length >= 140 && post.summary.length <= 160,
      `summary length ${post.summary.length}`,
    );
    assert.ok(articleHeroForPath("/blog/philadelphia-mint-1792"));
    const body = getBody("blog", "philadelphia-mint-1792")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.list ?? []), ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.match(text, /\[piece of eight\]\(\/history\/silver\/piece-of-eight\)/);
    assert.equal((text.match(/\]\(\/history\//g) ?? []).length, 1);
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.equal(
      (text.match(/x\.com\/i\/article\/2106665525073854464/g) ?? []).length,
      1,
    );
    const words = bodyWordCount("philadelphia-mint-1792");
    assert.ok(words <= 1800, `expected site essay ≤1800 words, got ${words}`);
    assert.ok(words > 1200, `expected site essay >1200 words, got ${words}`);
    const figures = body.map((s) => s.figure).filter(Boolean);
    assert.equal(figures.length, 6, `expected 6 inline figures, got ${figures.length}`);
    assert.deepEqual(
      figures.map((f) => f!.src),
      [
        "/images/blog/philadelphia-mint-1792-mint-philadelphia.jpg",
        "/images/blog/philadelphia-mint-1792-rittenhouse-1.jpg",
        "/images/blog/philadelphia-mint-1792-rittenhouse-2.jpg",
        "/images/blog/philadelphia-mint-1792-scot-1.jpg",
        "/images/blog/philadelphia-mint-1792-flowing-hair-1794-1.jpg",
        "/images/blog/philadelphia-mint-1792-flowing-hair-1794-2.jpg",
      ],
    );
    for (const f of figures) {
      assert.match(f!.credit ?? "", /GoldSilverHQ X Article/);
      assert.ok(f!.alt.length > 20);
      assert.ok(f!.caption.length > 10);
      assert.ok(existsSync(join(publicRoot, f!.src.replace(/^\//, ""))));
    }
  });

  it("embeds every inline X Article figure for the Mises note (not cover-only)", () => {
    const body = getBody("blog", "mises-inflation-as-policy")!;
    const figures = body.map((s) => s.figure).filter(Boolean);
    assert.equal(figures.length, 4, `expected 4 inline figures, got ${figures.length}`);
    const srcs = figures.map((f) => f!.src).sort();
    assert.deepEqual(srcs, [
      "/images/blog/mises-inflation-as-policy-portrait.jpg",
      "/images/blog/mises-inflation-as-policy-quote-inflation.jpg",
      "/images/blog/mises-inflation-as-policy-quote-interference.jpg",
      "/images/blog/mises-inflation-as-policy-quote-state.jpg",
    ]);
    for (const f of figures) {
      assert.match(f!.credit ?? "", /GoldSilverHQ X Article/);
      assert.ok(f!.alt.length > 20);
      assert.ok(f!.caption.length > 10);
    }
  });

  it("interlinks the Spanish silver note lightly and credits the X Article once", () => {
    const body = getBody("blog", "spanish-silver-first-global-money")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.list ?? []), ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.match(text, /\[Potosí\]\(\/history\/silver\/potosi\)/);
    assert.match(text, /\[piece of eight\]\(\/history\/silver\/piece-of-eight\)/);
    assert.equal((text.match(/\]\(\/history\//g) ?? []).length, 2);
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.equal(
      (text.match(/x\.com\/i\/article\/2104667282366402560/g) ?? []).length,
      1,
    );
    const words = bodyWordCount("spanish-silver-first-global-money");
    assert.ok(words <= 1800, `expected site essay ≤1800 words, got ${words}`);
  });

  it("pilots WebHispania-like figure layouts + lightbox on Spanish silver", () => {
    const body = getBody("blog", "spanish-silver-first-global-money")!;
    const figures = body.map((s) => s.figure).filter(Boolean);
    assert.equal(figures.length, 4, `expected 4 inline figures, got ${figures.length}`);
    const layouts = figures.map((f) => f!.layout).sort();
    assert.deepEqual(layouts, ["breakout", "float-end", "float-start", "inset"]);
    for (const f of figures) {
      assert.equal(f!.lightbox, true);
      assert.ok(f!.alt.length > 20);
      assert.ok(f!.caption.length > 10);
      assert.ok(existsSync(join(publicRoot, f!.src.replace(/^\//, ""))), f!.src);
    }
  });

  it("keeps Spanish silver body figures at native aspect (not 5:2 hero crops)", () => {
    const body = getBody("blog", "spanish-silver-first-global-money")!;
    const figures = body.map((s) => s.figure).filter(Boolean);
    for (const f of figures) {
      const w = f!.width!;
      const h = f!.height!;
      assert.ok(w > 0 && h > 0, `${f!.src} missing width/height`);
      const ratio = w / h;
      // Hero titlebilds are ~5:2 (2.5). Coin plates ~2:1; Potosí painting ~4:3.
      assert.ok(
        ratio < 2.35,
        `${f!.src} looks like a 5:2 hero crop (w/h=${ratio.toFixed(3)}); use natural aspect`,
      );
      const file = join(publicRoot, f!.src.replace(/^\//, ""));
      const dims = execFileSync(
        "ffprobe",
        ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", file],
        { encoding: "utf8" },
      ).trim();
      assert.equal(dims, `${w},${h}`, `${f!.src} metadata must match file pixels`);
    }
  });

  it("interlinks Newton lightly and credits the X Article once", () => {
    const body = getBody("blog", "newton-1717-guinea")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.match(text, /\[bimetallic\]\(\/history\/silver\/bimetallism\)/);
    assert.match(text, /\[piece of eight\]\(\/history\/silver\/piece-of-eight\)/);
    assert.equal((text.match(/\]\(\/history\//g) ?? []).length, 2);
    assert.doesNotMatch(text, /\/markets\/gold-silver-ratio|\/sound-money\/hard-money-vs-fiat|\/history\/banks-paper\/bank-of-england/);
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|names the statute|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?/i,
    );
    assert.equal(
      (text.match(/x\.com\/i\/article\/2102003835015155712/g) ?? []).length,
      1,
    );
  });

  it("interlinks the 1931 Sweden note lightly and credits the X Article once", () => {
    const body = getBody("blog", "sweden-1931-left-gold")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.list ?? []), ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.match(text, /\[purchasing power\]\(\/sound-money\/inflation-purchasing-power\)/);
    assert.equal((text.match(/\]\(\/sound-money\//g) ?? []).length, 1);
    assert.equal((text.match(/\]\(\/history\//g) ?? []).length, 0);
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.equal(
      (text.match(/x\.com\/i\/article\/2104261329636712450/g) ?? []).length,
      1,
    );
    const words = bodyWordCount("sweden-1931-left-gold");
    assert.ok(words <= 1800, `expected site essay ≤1800 words, got ${words}`);
  });

  it("interlinks the interest-vs-gold note lightly and credits the X Article once", () => {
    const body = getBody("blog", "interest-costs-vs-us-gold")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.list ?? []), ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.match(text, /\[official gold book value\]\(\/markets\/official-gold-book-value\)/);
    assert.match(text, /\[central-bank gold reserves\]\(\/markets\/central-bank-gold-reserves\)/);
    assert.equal((text.match(/\]\(\/markets\//g) ?? []).length, 2);
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.equal(
      (text.match(/x\.com\/i\/article\/2103742623928156160/g) ?? []).length,
      1,
    );
    const words = bodyWordCount("interest-costs-vs-us-gold");
    assert.ok(words <= 1800, `expected site essay ≤1800 words, got ${words}`);
  });

  it("interlinks the September 1971 note lightly and credits the X Article once", () => {
    const body = getBody("blog", "september-1971-official-gold-price")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.list ?? []), ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.match(text, /\[gold window\]\(\/history\/20th-century\/bretton-woods-nixon-1971\)/);
    assert.equal((text.match(/\]\(\/history\//g) ?? []).length, 1);
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.equal(
      (text.match(/x\.com\/i\/article\/2103888968727060480/g) ?? []).length,
      1,
    );
    const words = bodyWordCount("september-1971-official-gold-price");
    assert.ok(words <= 1800, `expected site essay ≤1800 words, got ${words}`);
  });

  it("interlinks the 1934 China note lightly and credits the X Article once", () => {
    const body = getBody("blog", "china-1934-silver-appeal")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.list ?? []), ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.match(text, /\[bimetallism\]\(\/history\/silver\/bimetallism\)/);
    assert.match(text, /\[monetary history and industry\]\(\/history\/silver\/monetary-and-industry\)/);
    assert.equal((text.match(/\]\(\/history\//g) ?? []).length, 2);
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.equal(
      (text.match(/x\.com\/i\/article\/2103038843947466754/g) ?? []).length,
      1,
    );
    const words = bodyWordCount("china-1934-silver-appeal");
    assert.ok(words <= 1800, `expected site essay ≤1800 words, got ${words}`);
  });

  it("interlinks the 1980 rules note lightly and credits the X Article once", () => {
    const body = getBody("blog", "when-exchanges-change-the-silver-rules")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.match(text, /\[Silver Thursday\]\(\/history\/silver\/silver-thursday\)/);
    assert.match(text, /\[monetary history and industry\]\(\/history\/silver\/monetary-and-industry\)/);
    assert.equal((text.match(/\]\(\/history\//g) ?? []).length, 2);
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.equal(
      (text.match(/x\.com\/i\/article\/2103033593492537345/g) ?? []).length,
      1,
    );
    const words = bodyWordCount("when-exchanges-change-the-silver-rules");
    assert.ok(words <= 1800, `expected site essay ≤1800 words, got ${words}`);
  });

  it("interlinks LTCM lightly and credits the X Article once", () => {
    const body = getBody("blog", "ltcm-1998-consortium")!;
    const text = body
      .flatMap((s) => [...s.paragraphs, ...(s.callout?.paragraphs ?? [])])
      .join("\n");
    assert.match(text, /\[Panic of 1907\]\(\/history\/20th-century\/panic-1907-fed\)/);
    assert.match(text, /\[fiat\]\(\/sound-money\/hard-money-vs-fiat\)/);
    assert.doesNotMatch(
      text,
      /page carries|fact page|sits under|if you arrived|we do not sell|buy (gold|silver)|hinges?|pillars?|stock tip|should buy/i,
    );
    assert.equal(
      (text.match(/x\.com\/i\/article\/2102821638521688064/g) ?? []).length,
      1,
    );
  });

  it("exposes /blog index grid + /blog/$slug hero wiring", () => {
    const indexSrc = readFileSync(join(root, "../../routes/blog/index.tsx"), "utf8");
    const slugSrc = readFileSync(join(root, "../../routes/blog/$slug.tsx"), "utf8");
    const gridSrc = readFileSync(join(root, "../../components/BlogIndexGrid.tsx"), "utf8");
    assert.match(indexSrc, /createFileRoute\("\/blog\/"\)/);
    assert.match(indexSrc, /BlogIndexGrid/);
    assert.match(gridSrc, /lg:grid-cols-3/);
    assert.match(gridSrc, /Filter notes by topic/);
    assert.match(slugSrc, /articleHeroForPath/);
    assert.match(slugSrc, /hero=\{hero\}/);
  });

  it("keeps Blog in the site chrome nav", () => {
    const shell = readFileSync(join(root, "../../components/SiteShell.tsx"), "utf8");
    assert.match(shell, /href:\s*"\/blog"/);
    assert.match(shell, /label:\s*"Blog"/);
  });

  it("surfaces recent notes on the home editorial and reverse-links from related pages", () => {
    const home = readFileSync(join(root, "../../components/HomeEditorial.tsx"), "utf8");
    assert.match(home, /listBlogPosts/);
    assert.match(home, /From the blog/);
    assert.match(home, /href=\{`\/blog\/\$\{post\.slug\}`\}/);

    const mapSrc = readFileSync(join(root, "map.ts"), "utf8");
    for (const path of [
      "/blog/government-only-money-printer-1877",
      "/blog/us-gold-booked-at-42-22",
      "/blog/australia-1813-holey-dollar",
      "/blog/greenspan-1966-print-money",
      "/blog/mises-inflation-as-policy",
      "/blog/spanish-silver-first-global-money",
      "/blog/sweden-1931-left-gold",
      "/blog/newton-1717-guinea",
      "/blog/september-1971-official-gold-price",
      "/blog/ltcm-1998-consortium",
      "/blog/interest-costs-vs-us-gold",
      "/blog/when-exchanges-change-the-silver-rules",
      "/blog/china-1934-silver-appeal",
      "/blog/gold-silver-ratio-what-it-counts",
      "/blog/weimar-purchasing-power-note",
    ]) {
      assert.ok(mapSrc.includes(`href: "${path}"`), `missing reverse related link ${path}`);
    }
  });

  it("registers titlebild heroes for every ready blog post", () => {
    for (const post of listBlogPosts()) {
      const path = `/blog/${post.slug}`;
      const hero = articleHeroForPath(path);
      assert.ok(hero, `missing hero for ${path}`);
      assert.equal(hero.ogSrc, ogImagePathForRoute(path));
      assert.ok(existsSync(join(publicRoot, hero.src.replace(/^\//, ""))));
      assert.ok(existsSync(join(publicRoot, hero.ogSrc.replace(/^\//, ""))));
    }
    assert.match(
      articleHeroForPath("/blog/newton-1717-guinea")?.credit ?? "",
      /X Article/i,
    );
    assert.match(
      articleHeroForPath("/blog/ltcm-1998-consortium")?.credit ?? "",
      /X Article/i,
    );
  });
});
