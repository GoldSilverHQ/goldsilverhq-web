import { archiveStories, archivePath } from "./silver-archive.ts";
import { marketStories, marketPath } from "./silver-markets.ts";
import { changeStories, changePath } from "./silver-change.ts";
import { worldStories, worldPath } from "./silver-world.ts";
import { policySources } from "./silver-policy.ts";
import { silverLaws, silverSteps } from "./silver-record.ts";
export const silverPath = "/history/silver";
const refs = {
  p0: "https://www.metmuseum.org/art/collection/search/325858",
  n1: "https://www.metmuseum.org/art/collection/search/330160",
  p3: "https://www.metmuseum.org/art/collection/search/248032",
  p1: "https://whc.unesco.org/en/activities/747",
  n7: "https://blogs.loc.gov/international-collections/2021/10/negotiating-empire-part-i-from-magellan-to-the-founding-of-manila-16th-18th-centuries/",
  o4: "https://www.usmint.gov/learn/coins-and-medals/circulating-coins/dollar-coins",
  o5: "https://www.usmint.gov/news/inside-the-mint/mint-history-crime-of-1873",
  o0: "https://api.parliament.uk/historic-hansard/commons/1898/mar/29/indian-currency",
  o1: "https://www.elibrary.imf.org/view/journals/001/2003/041/article-A001-en.xml",
  o2: "https://www.elibrary.imf.org/view/journals/001/2019/032/article-A001-en.xml",
  n4: "https://history.state.gov/historicaldocuments/frus1935v03/d613",
  n8: "https://www.cftc.gov/PressRoom/SpeechesTestimony/opaberkovitz4",
  p2: "https://www.usgs.gov/centers/national-minerals-information-center/silver-statistics-and-information",
};
export const silverEras = [
  {
    id: "origins",
    title: "Before the dollar",
    period: "Antiquity to the Middle Ages",
    intro:
      "A debt could be measured in silver long before a ruler stamped a face on it. A clay tablet from Kanesh records six minas owed to a merchant, with one third due by the next harvest. The document names the witnesses. The unit of account was a weight.",
    source: refs.p0,
    credit: "The Met · Loan of silver",
  },
  {
    id: "trade",
    title: "A global currency",
    period: "1545–1800s",
    intro:
      "A Spanish American coin could pick up a second, third or twentieth stamp on its way through Asia. Each merchant who marked the piece put a local judgment alongside the king’s guarantee.",
    source: refs.n7,
    credit: "Library of Congress · The Manila trade",
  },
  {
    id: "ratio",
    title: "Gold against silver",
    period: "1717–1873",
    intro:
      "A mint could put a legal price on both metals. It could not make the next port accept that price. When silver fetched more abroad, the owner of a full-weight coin had a reason to take it there.",
    source: refs.o2,
    credit: "IMF research · Monetary regimes",
  },
  {
    id: "politics",
    title: "The fight over free silver",
    period: "1873–1935",
    intro:
      "The fight in Washington came down to who could turn metal into money. A miner with a bar of silver wanted the right to bring it to the Mint. Congress preferred to decide how much the Treasury would buy.",
    source: refs.o5,
    credit: "US Mint · The 1873 law",
  },
  {
    id: "redemption",
    title: "The last claim on metal",
    period: "1946–1975",
    intro:
      "Picture two dollars on a counter. One is four old silver quarters. The other is a silver certificate. Washington could set a deadline on the paper promise. The silver in the quarters was already in your hand.",
    source: silverSteps[0].source,
    credit: "Treasury · Redemption terms",
  },
  {
    id: "markets",
    title: "From money to markets",
    period: "1980–today",
    intro:
      "The Hunts discovered how different it was to own silver outright and to finance a position that needed fresh cash when prices fell. A bar has no margin call. A leveraged contract does.",
    source: refs.n8,
    credit: "CFTC · The Hunt position",
  },
] as const;
type Era = (typeof silverEras)[number]["id"];
type Entry = {
  id: string;
  era: Era;
  period: string;
  title: string;
  path: string;
  keyword: string;
  intent: string;
  source: string;
};
function item(
  id: string,
  era: Era,
  period: string,
  title: string,
  path: string,
  keyword: string,
  intent: string,
  source: string,
): Entry {
  return { id, era, period, title, path, keyword, intent, source };
}
function international(id: (typeof worldStories)[number]["id"]) {
  const s = worldStories.find((x) => x.id === id)!;
  return item(
    s.id,
    s.era,
    s.period,
    s.title,
    worldPath(s),
    s.keyword,
    "case study",
    s.sources[0][1],
  );
}
function changeEntry(id: (typeof changeStories)[number]["id"]) {
  const s = changeStories.find((s) => s.id === id)!;
  return item(
    s.id,
    "redemption",
    s.period,
    s.title,
    changePath(s),
    s.keyword,
    "comparison",
    s.sources[0],
  );
}
function historic(id: string) {
  const s = archiveStories.find((a) => a.id === id)!;
  return item(
    s.id,
    s.era,
    s.period,
    s.title,
    archivePath(s),
    s.question,
    "historical explanation",
    s.sources[0][1],
  );
}
export const silverArticles = [
  historic("shekel"),
  item(
    "weight",
    "origins",
    "Antiquity",
    "Why merchants accepted silver",
    "/history/ancient/why-markets-chose-gold-silver",
    "why was silver money",
    "explanation",
    refs.p0,
  ),
  item(
    "owl",
    "origins",
    "6th–5th c. BCE",
    "Athens puts an owl on silver",
    "/history/ancient/greece-silver-trade",
    "Athenian silver owl",
    "coin history",
    refs.n1,
  ),
  item(
    "denarius",
    "origins",
    "Ancient Rome",
    "The Roman denarius",
    "/history/ancient/rome-denarius-aureus",
    "Roman silver denarius",
    "coin history",
    refs.p3,
  ),
  historic("penny"),
  historic("sterling"),
  item(
    "potosi",
    "trade",
    "1545",
    "The mountain at Potosí",
    "/history/silver/potosi",
    "Potosi silver history",
    "place history",
    refs.p1,
  ),
  item(
    "peso",
    "trade",
    "16th–19th c.",
    "The piece of eight",
    "/history/silver/piece-of-eight",
    "Spanish piece of eight",
    "coin history",
    refs.o4,
  ),
  historic("galleons"),
  item(
    "manila",
    "trade",
    "Pacific trade",
    "How Spanish silver went global",
    "/blog/spanish-silver-first-global-money",
    "Spanish silver global trade",
    "trade history",
    refs.n7,
  ),
  international("china-demand"),
  historic("thaler"),
  item(
    "newton",
    "ratio",
    "1717",
    "Newton and England’s silver drain",
    "/blog/newton-1717-guinea",
    "Newton guinea 1717",
    "case study",
    "https://newtonproject.ox.ac.uk/view/texts/diplomatic/MINT00186",
  ),
  item(
    "dollar",
    "ratio",
    "1792",
    "The US adopts the dollar",
    "/history/america/early-us-coinage",
    "early US coinage",
    "coin history",
    refs.o4,
  ),
  historic("recoinage"),
  item(
    "mint",
    "ratio",
    "19th c.",
    "When mint and market disagree",
    "/history/silver/bimetallism",
    "bimetallism explained",
    "explanation",
    refs.o2,
  ),
  international("latin"),
  international("germany"),
  item(
    "crime",
    "politics",
    "1873",
    "The Crime of 1873",
    "/history/america/crime-of-1873",
    "crime of 1873",
    "legislation",
    refs.o5,
  ),
  item(
    "bland",
    "politics",
    "1878",
    "Bland–Allison sets a budget",
    "/history/1878",
    "Bland Allison Act",
    "legislation",
    silverLaws[0].source,
  ),
  item(
    "sherman",
    "politics",
    "1890",
    "Sherman counts ounces",
    "/history/1890",
    "Sherman Silver Purchase Act",
    "legislation",
    silverLaws[1].source,
  ),
  international("india"),
  item(
    "free",
    "politics",
    "1896",
    "Free silver and the 16 to 1 fight",
    "/history/1896",
    "Free Silver movement",
    "mint comparison",
    policySources.free,
  ),
  international("mexico"),
  item(
    "act1934",
    "politics",
    "1934",
    "The Silver Purchase Act and its exemptions",
    "/history/1934#silver-purchase-act",
    "Silver Purchase Act 1934",
    "legislation",
    policySources.act1934,
  ),
  item(
    "china",
    "politics",
    "1934",
    "China’s appeal to Washington",
    "/blog/china-1934-silver-appeal",
    "China silver crisis 1934",
    "case study",
    refs.n4,
  ),
  changeEntry("last"),
  item(
    "bullion",
    "redemption",
    "1964",
    "From silver dollars to bullion",
    silverPath + "#silver-certificates",
    "silver dollar redemption",
    "redemption",
    silverSteps[0].source,
  ),
  item(
    "clad",
    "redemption",
    "1965",
    "Inside the new half dollar",
    "/history/1965",
    "when did US coins stop using silver",
    "coin history",
    silverSteps[1].source,
  ),
  changeEntry("notes"),
  item(
    "expiry",
    "redemption",
    "1968",
    "The final redemption deadline",
    silverPath + "#deadline-1968",
    "when did silver certificate redemption end",
    "redemption",
    silverSteps[2].source,
  ),
  item(
    "hunts",
    "markets",
    "1980",
    "Silver Thursday",
    "/history/silver/silver-thursday",
    "Hunt brothers Silver Thursday",
    "case study",
    refs.n8,
  ),
  ...marketStories.map((s) =>
    item(
      s.id,
      "markets",
      s.period,
      s.title,
      marketPath(s),
      s.id === "silver2011" ? "silver 2011 margin hikes" : s.question,
      "market guide",
      s.sources[0][1],
    ),
  ),
  item(
    "industry",
    "markets",
    "Modern era",
    "From coins to industry",
    "/history/silver/monetary-and-industry",
    "industrial uses of silver",
    "explanation",
    refs.p2,
  ),
  item(
    "demand",
    "markets",
    "Modern era",
    "Physical demand by country",
    "/markets/physical-silver-demand-by-country",
    "silver demand by country",
    "data",
    refs.p2,
  ),
];
export const standards = [
  {
    place: "Germany",
    date: "1871–73",
    lon: 13.4,
    lat: 52.5,
    label: "Gold replaces silver-based currencies",
    detail:
      "The new empire adopted a gold standard. Most German states had used silver-based currencies. Unification changed both the national unit and the metal behind it.",
    source: refs.o2,
    credit: "IMF working paper",
  },
  {
    place: "United States",
    date: "1873",
    lon: -77,
    lat: 38.9,
    label: "A silver dollar disappears from the law",
    detail:
      "The new coinage law omitted the standard silver dollar while providing for a trade dollar. The decision restricted silver’s route into US money. Silver change still circulated.",
    source: refs.o5,
    credit: "US Mint",
  },
  {
    place: "British India",
    date: "1893",
    lon: 88.36,
    lat: 22.57,
    label: "The mints close to private silver",
    detail:
      "India ended the free coinage of silver for private holders. Silver rupees remained in use. The change concerned who could turn bullion into additional rupees.",
    source: refs.o0,
    credit: "Hansard · Indian currency",
  },
  {
    place: "Mexico",
    date: "1905",
    lon: -99.1,
    lat: 19.4,
    label: "The peso changes its anchor",
    detail:
      "Mexico left the silver standard for gold. A change in the standard meant the peso’s external value no longer had to follow the price of silver in the same way.",
    source: refs.o1,
    credit: "IMF working paper",
  },
  {
    place: "China",
    date: "1935",
    lon: 118.8,
    lat: 32.06,
    label: "Banknotes replace silver payments",
    detail:
      "From November 4, the government required payments in legal tender notes. Using silver dollars or bullion as currency exposed the holder to confiscation. The decree shows exactly how much force stood behind the new paper.",
    source: refs.n4,
    credit: "US State Department · 1935 decree",
  },
] as const;
