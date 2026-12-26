import { ledger } from "./ledger.ts";
import { priceStories } from "./price-stories.ts";
import { archiveNotes } from "./archive-notes.ts";
import { articleHeroForPath } from "./article-media.ts";
import { historyYearFill } from "./history-year-fill.ts";
import { allHistoryYearNumbers } from "../seo/phase1-sitemap-paths.mjs";

/**
 * One calendar year, one picture, a short sound-money note.
 * URL is `/history/1776` — not `/history/year/1776` — because cluster slugs are words.
 * `/history/year` is only the index. Unknown years 404. No forecasts, no advice.
 */

export type HistoryYearImage = {
  path: string;
  src: string;
  ogSrc: string;
  alt: string;
  caption: string;
  credit: string;
};

export type HistoryYear = {
  year: number;
  title: string;
  summary: string;
  paragraphs: readonly string[];
  /** Longer episode already on the site. Omitted when this year has no episode. */
  more?: { href: string; title: string };
  image: HistoryYearImage;
};

function fromEpisode(
  year: number,
  episodePath: string,
  page: Omit<HistoryYear, "year" | "image" | "more"> & { more: { href: string; title: string } },
): HistoryYear {
  const hero = articleHeroForPath(episodePath);
  if (!hero?.caption || !hero.credit) {
    throw new Error(`history year ${year} needs a captioned hero at ${episodePath}`);
  }
  return {
    year,
    ...page,
    image: {
      path: `/history/${year}`,
      src: hero.src,
      ogSrc: `/og/cards/history-${year}.jpg`,
      alt: hero.alt,
      caption: hero.caption,
      credit: hero.credit,
    },
  };
}

/** A year whose picture is its own public-domain or CC0 file, not an episode hero. */
function photoYear(
  year: number,
  image: Pick<HistoryYearImage, "alt" | "caption" | "credit">,
  page: Omit<HistoryYear, "year" | "image">,
): HistoryYear {
  return {
    year,
    ...page,
    image: {
      path: `/history/${year}`,
      src: `/images/history/years/${year}.jpg`,
      ogSrc: `/og/cards/history-${year}.jpg`,
      alt: image.alt,
      caption: image.caption,
      credit: image.credit,
    },
  };
}

const EXPLICIT_YEARS: readonly HistoryYear[] = [
  fromEpisode(312, "/history/ancient/solidus-continuity", {
    title: "Solidus",
    summary:
      "In the 310s Constantine’s mint settles on a gold solidus of tightly held weight. Silver had already been washed thin.",
    paragraphs: [
      "After silver had been washed thin in the third century, pay tables still needed a piece strangers would trust. In the 310s Constantine’s minting settled on a gold solidus of tightly held weight and fineness — roughly one seventy-second of a Roman pound.",
      "The solidus outlasted the western empire as the Byzantine nomisma. The weight held; the romance of empire is beside the point. The longer page is that gold unit.",
    ],
    more: {
      href: "/history/ancient/solidus-continuity",
      title: "Constantine’s solidus: gold that kept its weight",
    },
  }),
  fromEpisode(1545, "/history/silver/potosi", {
    title: "Potosí",
    summary: "Cerro Rico starts feeding silver into Atlantic and Pacific trade.",
    paragraphs: [
      "In 1545 Spanish miners opened Cerro Rico at Potosí. The mountain’s silver did not stay in the Andes. It moved into coin, into European prices, and across the Pacific on the Manila trade.",
      "This is a mine and a money flow, not a forecast of the metal’s price. The longer page is the silver mountain itself.",
    ],
    more: { href: "/history/silver/potosi", title: "Potosí — the silver mountain" },
  }),
  fromEpisode(1609, "/history/banks-paper/bank-of-amsterdam", {
    title: "Bank of Amsterdam",
    summary: "The Wisselbank takes mixed coin and credits a bank guilder merchants can transfer.",
    paragraphs: [
      "In 1609 Amsterdam opened a public deposit bank. Mixed street coin went in. A standard bank guilder came out, transferable on the city’s books. That bank money often traded at a premium, the agio, over worn coin.",
      "The reputation was that a bank florin was a claim on metal. Concealed lending later broke that reputation. 1609 is the opening, not the later breach.",
    ],
    more: { href: "/history/banks-paper/bank-of-amsterdam", title: "Bank of Amsterdam" },
  }),
  photoYear(
    1640,
    {
      alt: "1771 Mexican pillar dollar of eight reales, obverse and reverse.",
      caption:
        "Pillar dollar of eight reales, Mexico, 1771. The 1640 fact is the seizure of bullion at the Tower mint, not this coin.",
      credit: "Public domain.",
    },
    {
      title: "Mint deposits seized",
      summary:
        "Charles I seizes merchants’ bullion stored in the Tower mint. A royal warehouse is not a safe warehouse.",
      paragraphs: [
        "In 1640 the Crown took merchants’ bullion from the Tower mint. The stated need was cash for war. Depositors who thought the royal warehouse was safe learned that a sovereign can close a window.",
        "These pages place London’s later shift toward goldsmith running-cash notes after the Restoration. The Stop of the Exchequer is 1672. Amsterdam’s Wisselbank is already open.",
      ],
      more: {
        href: "/history/banks-paper/warehouses-to-public-banks",
        title: "Warehouses to public banks",
      },
    },
  ),
  photoYear(
    1672,
    {
      alt: "1771 Mexican pillar dollar of eight reales, obverse and reverse.",
      caption:
        "Pillar dollar of eight reales, Mexico, 1771. The 1672 fact is the Stop of the Exchequer, not this coin.",
      credit: "Public domain.",
    },
    {
      title: "Stop of the Exchequer",
      summary:
        "Payments stop on much of the royal debt that goldsmith-bankers had treated as a safe asset.",
      paragraphs: [
        "In 1672 the Stop of the Exchequer suspended payments on much of that debt. Goldsmith-bankers who had funded the Crown discovered that a sovereign borrower can close a window too.",
        "Their notes had been claims on metal left with a private keeper, and also a loan book. The Bank of England’s charter is 1694. This page is the Stop.",
      ],
      more: {
        href: "/history/banks-paper/warehouses-to-public-banks",
        title: "Warehouses to public banks",
      },
    },
  ),
  fromEpisode(1694, "/history/banks-paper/bank-of-england", {
    title: "Bank of England",
    summary: "A war loan and a note issue. Not a copy of Amsterdam’s giro.",
    paragraphs: [
      "In 1694 a private corporation was chartered as the Bank of England. The bargain was war finance: a loan to the Crown, and notes attached to that charter. Those notes became ordinary paper in London.",
      "England’s later stop on gold payout (1797) and the return of gold in the 1820s are a different chapter. This year is the charter.",
    ],
    more: { href: "/history/banks-paper/bank-of-england", title: "Bank of England" },
  }),
  photoYear(
    1716,
    {
      alt: "Portrait of John Law.",
      caption:
        "Portrait of John Law. The Banque Générale is 1716. The collapse is 1720. This is not a picture of the bust.",
      credit: "Public domain.",
    },
    {
      title: "Banque Générale",
      summary:
        "Law founds a bank whose notes are payable in coin under stated rules. The Mississippi collapse is 1720.",
      paragraphs: [
        "In 1716 John Law founded the Banque Générale. The notes were a convenient claim on metal, not metal itself. The crown later takes a closer grip, and the bank is reorganized as the Banque Royale.",
        "The share mania and the break belong to 1719 and 1720, not to this founding year.",
      ],
      more: { href: "/history/banks-paper/john-law", title: "John Law and the Mississippi Bubble" },
    },
  ),
  fromEpisode(1720, "/history/banks-paper/john-law", {
    title: "Mississippi Bubble",
    summary: "John Law’s notes and Mississippi shares break in the same year.",
    paragraphs: [
      "John Law’s System tied a note-issuing bank to the Mississippi Company. In 1720 the paper and the shares came down together. Paris had treated the notes as money until it did not.",
      "That is one regency’s paper-and-shares collapse — notes and Mississippi equity breaking in the same year.",
    ],
    more: { href: "/history/banks-paper/john-law", title: "John Law and the Mississippi Bubble" },
  }),
  photoYear(
    1775,
    {
      alt: "Obverse of a two-dollar Continental currency note dated February 17, 1776.",
      caption:
        "Two-dollar Continental note, emission of 17 February 1776. Authorization is 1775. This note is not a 1775 printing.",
      credit: "Public domain.",
    },
    {
      title: "Continental paper authorized",
      summary:
        "Continental currency is first authorized this year. The two-dollar note that promises Spanish milled dollars, or gold or silver, is dated 17 February 1776.",
      paragraphs: [
        "The war is already being paid in part with Continental paper. Authorization is this year. The printed promise on the two-dollar note — two Spanish milled dollars, or the value in gold or silver — is the emission of 17 February 1776.",
        "Spanish dollars are still the familiar silver piece of Atlantic trade. The United States coinage statute is 1792. England has not stopped gold payout. That stop is 1797.",
      ],
      more: { href: "/history/silver/piece-of-eight", title: "The piece of eight" },
    },
  ),
  {
    year: 1776,
    title: "Continental paper",
    summary:
      "Independence, new Continental notes, and a book that still treated gold and silver as money.",
    paragraphs: [
      "On 4 July 1776 the Continental Congress declared independence. The war was already being paid in part with Continental currency, first authorized in 1775. The two-dollar note of 17 February 1776 promises the bearer two Spanish milled dollars, or the value in gold or silver. The promise is printed. The metal is not the paper.",
      "Silver and gold coin, including the Spanish dollar, remained the metal people could test. The later saying “not worth a continental” names the paper’s collapse in the years after this one. It is not a 1776 price. The same year, Adam Smith’s Wealth of Nations (9 March) still described gold and silver as the money trade had selected.",
    ],
    image: {
      path: "/history/1776",
      src: "/images/history/years/1776.jpg",
      ogSrc: "/og/cards/history-1776.jpg",
      alt: "Obverse of a two-dollar Continental currency note dated February 17, 1776.",
      caption: "Two-dollar Continental note, emission of 17 February 1776.",
      credit: "Public domain. Colonial Currency collection, University of Notre Dame.",
    },
  },
  photoYear(
    1790,
    {
      alt: "Assignat of 100 livres dated 29 September 1790.",
      caption: "Assignat of 100 livres, 29 September 1790.",
      credit: "CC0.",
    },
    {
      title: "Assignats",
      summary:
        "Revolutionary France recasts land-tied paper as everyday money. A September issue is called a ceiling. It does not hold.",
      paragraphs: [
        "In April 1790 the assignats were recast as circulating money. Interest was cut, then removed. Smaller notes followed, until the paper could pay wages and buy bread. What had been a fiscal instrument became the everyday unit.",
        "In September 1790 the Assembly added a large new issue and called the total a ceiling. The ceiling did not hold. Later years added more paper against the same land story, then against war.",
      ],
      more: { href: "/history/banks-paper/assignats", title: "Assignats" },
    },
  ),
  fromEpisode(1792, "/history/america/early-us-coinage", {
    title: "Coinage Act",
    summary: "Congress writes gold and silver into the dollar at a fixed mint ratio.",
    paragraphs: [
      "The Coinage Act of 1792 made both gold and silver legal tender at an official exchange, the mint ratio. The law could fix that ratio. The market did not have to keep it.",
      "When world prices drifted, the metal that was cheaper at the mint stayed in the till and the other left. That is bimetallism as a statute, not a forecast of which metal wins.",
    ],
    more: { href: "/history/america/early-us-coinage", title: "Early U.S. coinage" },
  }),
  photoYear(
    1797,
    {
      alt: "Print of 1797 showing the Bank turning metal into paper.",
      caption: "Print of 1797: the Bank turns gold into paper.",
      credit: "CC0.",
    },
    {
      title: "Bank Restriction",
      summary: "The Bank of England stops paying gold for its notes. The pound keeps its name.",
      paragraphs: [
        "In February 1797 an Order in Council told the Bank of England to stop paying gold for its notes. The Bank Restriction Act made that suspension statute. Notes stayed in London’s tills. Holders could no longer test the pound in coin at Threadneedle Street.",
        "Gold went to a premium against paper. Full gold payout resumed in 1821, after Peel’s Act of 1819. England suspended the window and later brought it back.",
      ],
      more: { href: "/history/banks-paper/bank-of-england", title: "Bank of England" },
    },
  ),
  photoYear(
    1821,
    {
      alt: "Gold sovereign of George IV.",
      caption: "Gold sovereign of George IV, the reign in which the Bank resumed gold payout.",
      credit: "CC0.",
    },
    {
      title: "Gold payout resumes",
      summary: "The Bank of England pays gold for its notes again. Restriction ends.",
      paragraphs: [
        "Peel’s Act of 1819 set a path back to convertibility. In 1821 the Bank of England resumed full gold payout on its notes. The wartime stop of 1797 was over.",
        "The pound could be tested in coin again. That is resumption of a window, not a new kind of money. Britain’s later return in 1925, and the exit in 1931, are a different century.",
      ],
      more: { href: "/history/banks-paper/bank-of-england", title: "Bank of England" },
    },
  ),
  fromEpisode(1832, "/history/america/jackson-and-the-bank", {
    title: "Jackson vetoes the Bank",
    summary: "The President blocks a new charter for the Second Bank of the United States.",
    paragraphs: [
      "In 1832 Andrew Jackson vetoed the recharter of the Second Bank. The fight was over who held the government’s balances and who issued the country’s paper. There was no Federal Reserve. That statute is 1913.",
      "The cartoon on this page is from 1836, after the veto, during the Bank War. The year of the veto is 1832.",
    ],
    more: { href: "/history/america/jackson-and-the-bank", title: "Jackson and the Bank" },
  }),
  photoYear(
    1862,
    {
      alt: "United States Note of 1862, a greenback.",
      caption: "United States Note, 1862.",
      credit: "Public domain.",
    },
    {
      title: "Legal Tender Act",
      summary: "Congress authorizes United States Notes. The paper dollar floats below gold.",
      paragraphs: [
        "In February 1862 the Legal Tender Act authorized United States Notes — greenbacks — as legal tender. The Union paid for the war in paper the Treasury would not redeem in gold on demand.",
        "In New York that paper traded at a gold premium: the market’s measure of notes against metal. The date set to close that gap was 1 January 1879. This page is the authorization, not the resumption.",
      ],
      more: {
        href: "/history/america/greenbacks-civil-war",
        title: "Greenbacks and the Civil War",
      },
    },
  ),
  fromEpisode(1873, "/history/america/crime-of-1873", {
    title: "Coinage Act",
    summary: "The standard silver dollar is dropped from the coinage list.",
    paragraphs: [
      "The Coinage Act of 1873 left the standard silver dollar off the list of coins the Mint would strike. Silver advocates later called that the Crime of 1873. Others called it a clarification toward gold.",
      "Both readings of the Act still circulate. The statute is the fact; the name is the argument.",
    ],
    more: { href: "/history/america/crime-of-1873", title: "The Crime of 1873" },
  }),
  photoYear(
    1879,
    {
      alt: "Ten-dollar refunding certificate, series of 1879.",
      caption:
        "Ten-dollar refunding certificate, series of 1879. Paper of the resumption year, not the gold paid against United States Notes.",
      credit: "Public domain.",
    },
    {
      title: "Specie resumption",
      summary: "On 1 January, United States Notes are again treated as gold at par in practice.",
      paragraphs: [
        "The Specie Payment Resumption Act of 1875 set the date: 1 January 1879. On that day the United States resumed specie payments. The wartime greenback premium had closed in practice.",
        "Defining the dollar as a gold unit in statute waited until the Gold Standard Act of 1900. Resumption was the operational fact. The 1900 Act was the label.",
      ],
      more: { href: "/history/america/road-back-gold", title: "The road back to gold" },
    },
  ),
  photoYear(
    1900,
    {
      alt: "Ten-thousand-dollar gold certificate, series of 1900.",
      caption: "Ten-thousand-dollar gold certificate, series of 1900.",
      credit: "Public domain.",
    },
    {
      title: "Gold Standard Act",
      summary: "Statute defines the dollar in gold: 25.8 grains, nine-tenths fine.",
      paragraphs: [
        "The Gold Standard Act of 1900 defined the dollar in gold in statute: 25.8 grains, nine-tenths fine. Specie payments had already resumed on 1 January 1879. This Act was the legal label.",
        "The country entered the twentieth century as a gold-standard country in law. The next American liquidity crisis, and the Federal Reserve, open with 1907.",
      ],
      more: { href: "/history/america/road-back-gold", title: "The road back to gold" },
    },
  ),
  fromEpisode(1907, "/history/20th-century/panic-1907-fed", {
    title: "Panic of 1907",
    summary: "A New York scramble, a private rescue, and no public central bank yet.",
    paragraphs: [
      "In 1907 New York trust companies ran short of cash. Private bankers, led by J. Pierpont Morgan’s group, organized emergency support. The United States had no central bank to do that job.",
      "The Federal Reserve Act is 1913, after this panic. The Fed did not cause 1907.",
    ],
    more: { href: "/history/20th-century/panic-1907-fed", title: "Panic of 1907 and the Fed" },
  }),
  photoYear(
    1913,
    {
      alt: "Twenty-dollar Federal Reserve note, series of 1914.",
      caption:
        "Twenty-dollar Federal Reserve note, series of 1914. The Act is 23 December 1913. The note is not dated 1913.",
      credit: "Public domain.",
    },
    {
      title: "Federal Reserve Act",
      summary:
        "Wilson signs the act on 23 December. A public central bank, after the 1907 scramble.",
      paragraphs: [
        "On 23 December 1913 Woodrow Wilson signed the Federal Reserve Act. It created regional Federal Reserve Banks and a federal board. Member banks could discount commercial paper and receive Reserve notes.",
        "The public brief was elastic currency and a lender of last resort, so a scramble like 1907 would not depend on one private rescue. This statute is not the 1914 suspension of gold convertibility.",
      ],
      more: { href: "/history/20th-century/panic-1907-fed", title: "Panic of 1907 and the Fed" },
    },
  ),
  fromEpisode(1914, "/history/20th-century/classical-gold-standard-end", {
    title: "Gold standard breaks",
    summary: "War finance stops the peacetime rules: convertibility and gold shipment.",
    paragraphs: [
      "The classical gold standard was a set of practices, not a single treaty: convertibility, gold points, and London settlement. In 1914 war finance suspended that peacetime order.",
      "What followed was not the same system on pause. The longer page is that break.",
    ],
    more: {
      href: "/history/20th-century/classical-gold-standard-end",
      title: "Classical gold standard’s wartime end",
    },
  }),
  fromEpisode(1923, "/history/20th-century/weimar-1923", {
    title: "Weimar",
    summary: "The paper mark stops working. The Rentenmark of November restores a usable unit.",
    paragraphs: [
      "In 1923 the German mark lost practical use as a unit. War finance, the Ruhr, and a Reichsbank that created marks against Treasury bills drove the spiral.",
      "Mid-November the Rentenmark stopped it: one trillion paper marks equaled one Rentenmark, and the press stopped financing the Treasury as before.",
    ],
    more: { href: "/history/20th-century/weimar-1923", title: "Weimar hyperinflation" },
  }),
  photoYear(
    1925,
    {
      alt: "Gold sovereign of George V.",
      caption:
        "Gold sovereign of George V, the reign in which Britain restored a gold parity in 1925.",
      credit: "CC0.",
    },
    {
      title: "Britain’s return to gold bullion",
      summary: "In 1925 sterling returned to its pre-war gold parity. Could a person with a pound note still demand a sovereign?",
      paragraphs: [
        "Section 1 of the Gold Standard Act gave two answers to two different customers. The first arrived with banknotes and asked for gold coin. The Bank of England could turn that customer away. The second wanted to buy a bar of bullion at the Bank’s head office during business hours. Given payment in legal tender for the full bar, the Bank had to sell.",
        "The size of that bar put a price on access. The law specified approximately 400 fine troy ounces, while quoting the price per ounce of standard gold. A fine ounce measures pure metal. An ounce at the British coinage standard included alloy. Mixing up those weights makes a bar look cheaper than it was.",
        "The statute left the bullion counter open to any person with enough cash. A small saver had to find someone else willing to trade. The Bank could keep gold on its books and still decline to give that saver even one sovereign."
      ],
      more: {
        href: "/history/20th-century/classical-gold-standard-end",
        title: "Classical gold standard’s wartime end",
      },
    },
  ),
  photoYear(
    1931,
    {
      alt: "Bank of England five-pound note, 1931.",
      caption: "Bank of England five-pound note, 1931.",
      credit: "Public domain.",
    },
    {
      title: "Why Britain left the gold standard in 1931",
      summary: "A run on sterling put the Bank of England’s gold reserves under pressure. Parliament removed the obligation to sell gold bars in September 1931.",
      paragraphs: [
        "A fixed price gives the holder of a currency a choice when confidence breaks. Sell the currency to somebody else, or take it to the institution promising gold. In Britain the second option required enough cash for a whole bar. A relatively small number of large buyers could put the Bank of England’s reserves under pressure.",
        "Read the 1931 amendment beside the 1925 Act. Parliament suspended the subsection that required the Bank to sell bullion. It explicitly kept the preceding subsection in force. That earlier provision had already relieved the Bank of its duty to pay out gold coin for notes.",
        "The distinction mattered to anyone who thought the old coin standard might return when the bullion arrangement ended. A small note holder still could not insist on a sovereign. The large holder had just lost the right to insist on a bar. The Bank gained room to protect its reserves by withdrawing the very promise that made them accessible."
      ],
      more: {
        href: "/history/20th-century/classical-gold-standard-end",
        title: "Classical gold standard’s wartime end",
      },
    },
  ),
  fromEpisode(1933, "/history/20th-century/1933-gold-recall", {
    title: "Gold recall",
    summary:
      "Order 6102 calls in most private monetary gold. The official price is reset the next year.",
    paragraphs: [
      "In 1933 the United States required most domestic gold coin, bullion, and gold certificates to be turned in. Executive Order 6102 is that order. The public claim on gold at the old mint price was removed.",
      "The Gold Reserve Act of 1934 then set the official price at $35, up from $20.67. Official gold became a Treasury asset, not circulating money the public could claim at a mint window.",
    ],
    more: { href: "/history/20th-century/1933-gold-recall", title: "1933 U.S. gold recall" },
  }),
  photoYear(
    1934,
    {
      alt: "One-hundred-dollar gold certificate, series of 1934.",
      caption:
        "One-hundred-dollar gold certificate, series of 1934. Official paper after the Act. Not a note the public could redeem in gold.",
      credit: "Public domain.",
    },
    {
      title: "The Gold Reserve Act and the $35 ounce",
      summary:
        "The Gold Reserve Act put monetary gold in Treasury hands. The Silver Purchase Act gave Roosevelt power to compel delivery of silver. Who was exempt?",
      paragraphs: [
        "The Gold Reserve Act of 30 January 1934 vested title to monetary gold in the United States. Federal Reserve Banks transferred their gold to the Treasury and received gold certificates. The Treasury was forbidden to redeem currency in gold for the public.",
        "The following day, Proclamation 2072 cut the gold weight of a dollar to about 59% of its old weight. The new official price worked out to $35 per fine troy ounce, up from about $20.67. The previous year’s surrender order had already put much of the metal beyond the reach of private holders.",
      ],
      more: { href: "/history/20th-century/1933-gold-recall", title: "1933 U.S. gold recall" },
    },
  ),
  photoYear(
    1944,
    {
      alt: "Opening of the Bretton Woods conference, 1944.",
      caption: "Opening of the Bretton Woods conference, 1944.",
      credit: "Public domain.",
    },
    {
      title: "Bretton Woods",
      summary:
        "The post-war dollar is defined against gold at $35 for official holders. Citizens do not get that window.",
      paragraphs: [
        "Bretton Woods was negotiated in 1944 at Bretton Woods, New Hampshire. Member currencies were pegged to the US dollar. The dollar was defined against gold at $35 a troy ounce for official convertibility.",
        "Ordinary people in the United States did not redeem paper at the Treasury. The official window that remained was closed on 15 August 1971.",
      ],
      more: { href: "/history/20th-century/bretton-woods-nixon-1971", title: "Nixon shock 1971" },
    },
  ),
  fromEpisode(1971, "/history/20th-century/bretton-woods-nixon-1971", {
    title: "Gold window closes",
    summary:
      "15 August: the Nixon shock suspends dollar–gold convertibility for foreign officials.",
    paragraphs: [
      "On 15 August 1971 — the Nixon shock — the United States stopped converting dollars into gold for foreign official holders. That closed the last official gold window on the postwar dollar.",
      "Private Americans had already been barred from monetary gold since the 1933 recall. Official dollar claims had outgrown the U.S. gold stock at $35 an ounce; that Sunday ended the remaining convertibility link.",
    ],
    more: { href: "/history/20th-century/bretton-woods-nixon-1971", title: "Nixon shock 1971" },
  }),
  photoYear(
    1974,
    {
      alt: "United States double eagle of 1907.",
      caption:
        "United States double eagle, 1907. A pre-1933 gold coin of the kind private holders could keep again after 1974. The coin is not from 1974.",
      credit: "Public domain.",
    },
    {
      title: "Private gold holding returns",
      summary:
        "Statute again allows Americans to hold gold bullion. Convertibility does not return.",
      paragraphs: [
        "Americans had been barred from holding monetary gold since the 1933 recall. Licenses covered industry, dentistry, and art. At the end of 1974, statute again allowed citizens to hold gold bullion.",
        "That restored a private holding right. It did not restore a public convertibility contract. The official window for foreign treasuries had already closed in 1971.",
      ],
      more: { href: "/history/20th-century/1933-gold-recall", title: "1933 U.S. gold recall" },
    },
  ),
  fromEpisode(1980, "/history/silver/silver-thursday", {
    title: "Silver Thursday",
    summary:
      "A concentrated silver position, a rule change, a March break. The record, not a lesson in what to hold.",
    paragraphs: [
      "In March 1980 a large silver position met exchange rule changes. The price break that followed is called Silver Thursday. The page states that sequence.",
      "It is not a view on silver now, and it is not a reason to buy or sell.",
    ],
    more: { href: "/history/silver/silver-thursday", title: "Silver Thursday" },
  }),
];

function buildHistoryYears(): readonly HistoryYear[] {
  const explicit = new Map(EXPLICIT_YEARS.map((row) => [row.year, row]));
  const pages: HistoryYear[] = [];
  for (const year of allHistoryYearNumbers()) {
    const known = explicit.get(year);
    if (known) {
      pages.push(known);
      explicit.delete(year);
      continue;
    }
    const filled = historyYearFill(year);
    if (!filled) throw new Error(`history year ${year} has no page`);
    pages.push(
      photoYear(year, filled.image, {
        title: filled.title,
        summary: filled.summary,
        paragraphs: filled.paragraphs,
        ...(filled.more ? { more: filled.more } : {}),
      }),
    );
  }
  if (explicit.size > 0) {
    throw new Error(
      `explicit history years missing from the year list: ${[...explicit.keys()].join(", ")}`,
    );
  }
  return pages.map((row) => {
    const price = priceStories.get(row.year) ?? ledger.get(row.year);
    if (price)
      return { ...row, title: price.title, summary: price.summary, paragraphs: price.paragraphs };
    const note = archiveNotes.get(row.year);
    if (!note) return row;
    return {
      ...row,
      title: note.title,
      summary: note.summary,
      paragraphs: note.paragraphs,
      more: {
        href: note.href,
        title: note.href.includes("early-us")
          ? "Early US coinage"
          : note.href.includes("1857")
            ? "The 1857 law on foreign silver"
            : note.href.includes("silver/")
              ? "Silver in money and industry"
              : "Bretton Woods and the dollar",
      },
    };
  });
}

export const HISTORY_YEARS: readonly HistoryYear[] = buildHistoryYears();

const BY_YEAR = new Map(HISTORY_YEARS.map((row) => [row.year, row]));

export function historyYearPaths(): string[] {
  return HISTORY_YEARS.map((row) => `/history/${row.year}`);
}

/** `/history/1776` — the param is the year digits. Cluster words are not years. */
export function getHistoryYear(slug: string): HistoryYear | undefined {
  if (!/^\d{3,4}$/.test(slug)) return undefined;
  return BY_YEAR.get(Number(slug));
}

export function adjacentHistoryYears(year: number): { prev?: HistoryYear; next?: HistoryYear } {
  const i = HISTORY_YEARS.findIndex((row) => row.year === year);
  if (i < 0) return {};
  return {
    prev: i > 0 ? HISTORY_YEARS[i - 1] : undefined,
    next: i < HISTORY_YEARS.length - 1 ? HISTORY_YEARS[i + 1] : undefined,
  };
}

// Keep links to every individual year even when adjacent entries share an essay.
export function groupYears(rows: readonly HistoryYear[]) {
  const groups: HistoryYear[][] = [];
  for (const row of rows) {
    const last = groups.at(-1)?.at(-1);
    if (
      last &&
      last.year + 1 === row.year &&
      last.paragraphs.join("\n") === row.paragraphs.join("\n")
    )
      groups[groups.length - 1].push(row);
    else groups.push([row]);
  }
  return groups;
}

export function sharedPeriod(year: number) {
  const group = groupYears(HISTORY_YEARS).find((g) => g.some((r) => r.year === year));
  if (!group || group.length < 2) return null;
  const first = group[0].year;
  const last = group[group.length - 1].year;
  return { first, last, following: adjacentHistoryYears(last).next };
}
