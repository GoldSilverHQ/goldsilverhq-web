import { silverSteps } from "./silver-record.ts";

export const coinChanges = [
  {
    country: "United Kingdom",
    coin: "Shilling and other ordinary silver issues",
    date: "1946 → 1947",
    mark: "50%",
    event: "New alloy",
    detail:
      "The last regular silver issues were dated 1946. The Royal Mint dated the new copper-nickel coins 1947 and began sending them to banks on January 2. That tells us when the banks got new stock. It tells us very little about the contents of a particular till.",
    credit: "Royal Mint Museum",
    url: "https://www.royalmintmuseum.org.uk/journal/history/second-world-war/consequences/",
  },
  {
    country: "United States",
    coin: "Quarter",
    date: "1964 → 1965",
    mark: "90%",
    event: "New alloy",
    detail:
      "The familiar Washington portrait stayed. The 1965 circulating quarter used copper and nickel. The dime made the same transition. A shopkeeper could take both the older and newer quarters for 25 cents.",
    credit: "US Mint · Quarter",
    url: "https://www.usmint.gov/learn/coins-and-medals/circulating-coins/quarter",
  },
  {
    country: "Australia",
    coin: "Round 50 cents",
    date: "1966 → 1969",
    mark: "80%",
    event: "New alloy",
    detail:
      "The first decimal fifty was round. Rising silver costs and confusion with the twenty-cent coin worked against it. Its replacement arrived in September 1969 with a different shape and alloy. The gap between those dates matters.",
    credit: "Royal Australian Mint",
    url: "https://www.ramint.gov.au/collect/national-coin-collection/circulating-coins/fifty-cents",
  },
  {
    country: "Canada",
    coin: "25 cents",
    date: "1967–1968",
    mark: "80% / 50%",
    event: "Overlapping dates",
    detail:
      "A 1967 quarter may contain 80% or 50% silver. A 1968 quarter may be 50% silver or 99.9% nickel. The Royal Canadian Mint lists both compositions for each transition year. A date alone cannot identify your coin.",
    credit: "Royal Canadian Mint",
    url: "https://www.mint.ca/en/discover/canadian-circulation/25-cents",
  },
  {
    country: "Switzerland",
    coin: "½, 1, 2 and 5 francs",
    date: "1967 / 1969",
    mark: "83.5%",
    event: "Withdrawal",
    detail:
      "The smaller silver denominations ended with 1967. The five-franc coin returned in silver for 1969 after a copper-nickel issue in 1968. Swissmint records April 1, 1971 as the withdrawal date for these silver pieces.",
    credit: "Swissmint · Coinage and withdrawal dates",
    url: "https://www.swissmint.ch/dam/en/sd-web/T7o5plAw3eZ9/2-kursguelitg-ausserkurs-chmuenzen-ab2022-dfie.pdf#page=1",
  },
  {
    country: "United States",
    coin: "Kennedy half dollar",
    date: "1964 → 1965 → 1971",
    mark: "90% / 40%",
    event: "New alloy",
    detail:
      "Silver fell to 40% in the 1965 design. The Mint reported no new production for circulation between December 1969 and February 1971, when Denver started the copper-nickel halves. A collector issue can carry a different date from the last production run for change.",
    credit: "US Mint · Production resumes",
    url: "https://www.usmint.gov/content/usmint/us/en/learn/history/historical-documents/mint-resumes-production-of-half-dollars.html",
  },
  {
    country: "West Germany",
    coin: "5 Deutsche Mark",
    date: "August 1, 1975",
    mark: "62.5%",
    event: "Withdrawal",
    detail:
      "The Bundesbank gives this date for the withdrawal of the silver circulation piece. It lists a replacement in circulation from 1975. This is a withdrawal date for the old type, not a claim that the last silver piece was struck that day. Commemoratives follow a separate history.",
    credit: "Deutsche Bundesbank",
    url: "https://www.bundesbank.de/en/tasks/cash-management/dem-banknotes-and-dem-coins/-/dem-coins-intended-for-circulation-623716",
  },
] as const;
export const halfSources = [
  ["US Mint · First striking of the new halves", silverSteps[1].source],
  ["PCGS · 1964 specifications", "https://www.pcgs.com/coinfacts/coin/1964-50c/6706/63"],
  [
    "Coinage Act of 1965 · §101",
    "https://www.govinfo.gov/content/pkg/STATUTE-79/pdf/STATUTE-79-Pg254.pdf",
  ],
  ["Swissmint · The 1969 exception", "https://www.swissmint.ch/de/haeufige-fragen"],
  [
    "Royal Mint · Silver content before 1947",
    "https://www.royalmint.com/globalassets/kids/activity-packs/mintlings_science_p1.pdf#page=4",
  ],
] as const;
export const noteSources = [
  ["Treasury · May 1968 exchange instructions", silverSteps[2].source],
  [
    "Federal Reserve Bank of Richmond · Annual report, 1963",
    "https://fraser.stlouisfed.org/files/docs/historical/frbrich/1963_frb_richmond.pdf#page=35",
  ],
  [
    "Congress · Public Law 90-29, June 24, 1967",
    "https://www.govinfo.gov/app/details/STATUTE-81/STATUTE-81-Pg77",
  ],
  [
    "Federal Reserve · What backs a note?",
    "https://www.federalreserve.gov/faqs/currency_12770.htm",
  ],
  [
    "US Currency Education Program · The first $1 Federal Reserve note",
    "https://www.uscurrency.gov/denominations",
  ],
  [
    "US Currency Education Program · Older notes and legal tender",
    "https://www.uscurrency.gov/about-us/frequently-asked-questions/",
  ],
] as const;
export const claimDates = [
  [
    "December 1963",
    "Silver dollars",
    "The Treasury still exchanged certificates for silver dollars. The new $1 Federal Reserve note was already entering circulation.",
  ],
  [
    "April 1964",
    "Silver bullion",
    "In March the Treasury switched to bullion. The certificate still carried a claim on metal, but the holder could no longer insist on receiving a silver dollar.",
  ],
  [
    "June 24, 1968",
    "Final day for bullion",
    "A holder had to present the certificates during working hours at a designated office. Treasury warned that a last-minute crowd could overwhelm the counters.",
  ],
  [
    "June 25, 1968",
    "No silver",
    "The same paper still spent at face value. A day earlier a holder could also have asked the Treasury for metal.",
  ],
  [
    "Today",
    "No silver",
    "The certificate remains US currency at face value. A collector may offer more, which is a separate transaction.",
  ],
] as const;
export const changeStories = [
  {
    id: "last",
    slug: "last-silver-coins-by-country",
    title: "When did countries stop using silver coins?",
    summary:
      "Compare six countries by denomination, silver content and date. See why a coin’s last silver issue and its withdrawal can be years apart.",
    keyword: "last circulating silver coins by country",
    period: "1946–1975",
    sources: [...coinChanges.map((c) => c.url), ...halfSources.map((s) => s[1])],
  },
  {
    id: "notes",
    slug: "silver-certificate-vs-federal-reserve-note",
    title: "Silver certificate vs. Federal Reserve note",
    summary:
      "Both one-dollar notes could buy the same lunch. Only one carried a silver claim. Follow that claim from silver dollars to bullion and its final day in 1968.",
    keyword: "silver certificate vs Federal Reserve note",
    period: "1963–1968",
    sources: noteSources.map((s) => s[1]),
  },
] as const;
export type ChangeStory = (typeof changeStories)[number];
export const changePath = (s: ChangeStory) => "/history/silver/" + s.slug;
export function halfWeights(pairs: number) {
  if (!Number.isInteger(pairs) || pairs < 1 || pairs > 100) return null;
  return [pairs * 2 * 12.5 * 0.9, pairs * 2 * 4.6, 0] as const;
}
