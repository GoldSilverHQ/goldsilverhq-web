export const goldPath = "/history/gold-standard";
export const goldTitle = "How the gold standard worked and why it ended";
export const goldSummary =
  "Who could turn a banknote into gold? Follow the changing rules from British sovereigns to 400-ounce bars, Roosevelt’s revaluation and Nixon’s gold window.";
export const goldSources = {
  coinage: [
    "Coinage Act 1870 · First Schedule",
    "https://www.legislation.gov.uk/ukpga/Vict/33-34/10/pdfs/ukpga_18700010_en.pdf",
  ],
  bars: [
    "Gold Standard Act 1925 · §1",
    "https://www.legislation.gov.uk/ukpga/Geo5/15-16/29/pdfs/ukpga_19250029_en.pdf",
  ],
  exit: [
    "Gold Standard (Amendment) Act 1931 · §1",
    "https://www.legislation.gov.uk/ukpga/Geo5/21-22/46/pdfs/ukpga_19310046_en.pdf",
  ],
  sterling: ["Bank of England · History", "https://www.bankofengland.co.uk/about/history"],
  dollar: [
    "Gold Standard Act 1900 · §§1–2",
    "https://www.govinfo.gov/app/details/STATUTE-31/STATUTE-31-Pg45-2",
  ],
  recall: [
    "Federal Reserve History · Roosevelt’s Gold Program",
    "https://www.federalreservehistory.org/essays/roosevelts-gold-program",
  ],
  reserve: [
    "Federal Reserve History · Gold Reserve Act",
    "https://www.federalreservehistory.org/essays/gold-reserve-act",
  ],
  weight: [
    "Proclamation 2072 · January 31, 1934",
    "https://www.presidency.ucsb.edu/documents/proclamation-2072-fixing-the-weight-the-gold-dollar",
  ],
  pool: [
    "Federal Reserve History · The London Gold Pool and convertibility",
    "https://www.federalreservehistory.org/essays/gold-convertibility-ends",
  ],
  nixon: [
    "U.S. State Department · The Nixon shock",
    "https://history.state.gov/milestones/1969-1976/nixon-shock",
  ],
  ownership: [
    "Federal Register · December 24, 1974, p. 44520",
    "https://www.govinfo.gov/content/pkg/FR-1974-12-24/pdf/FR-1974-12-24.pdf#page=144",
  ],
} as const;
export const goldChapters = [
  {
    id: "coin",
    period: "1717–1914",
    title: "A price written in metal",
    source: "dollar",
    intro:
      "A gold standard fixes the currency unit to a weight of gold. Under the US law of 1900, a dollar meant 25.8 grains of gold at nine-tenths purity. Multiply the two and you get 23.22 grains of pure gold. A fine troy ounce contains 480 grains, so it took about $20.67 to buy one.",
    detail:
      "A weight on paper is only half the arrangement. Section 2 told the Treasury to redeem specified notes in gold coin. A holder could take the metal away. That was the part of the law that put pressure on the issuer.",
    links: [
      ["1717", "Newton prices the guinea", "/blog/newton-1717-guinea"],
      ["1821", "Britain resumes gold payments", "/history/1821"],
      ["1871–73", "Germany chooses gold", "/history/silver/germany-gold-standard"],
      ["1879", "The US resumes specie payments", "/history/1879"],
      ["1900", "What Congress made a dollar", "/history/america/road-back-gold"],
      [
        "1914",
        "War breaks the classical system",
        "/history/20th-century/classical-gold-standard-end",
      ],
    ],
  },
  {
    id: "bullion",
    period: "1925–1931",
    title: "Gold by the bar",
    source: "bars",
    intro:
      "Britain returned to gold in 1925. Turn up at the Bank of England with a pound note and ask for a sovereign. The Bank could refuse. Turn up at head office during business hours with enough legal tender for a whole bar and the law required the Bank to sell.",
    detail:
      "The words “any person” opened the door. The size of the bar decided who could afford to walk through it. In 1931 Parliament removed the duty to sell the bars too.",
    links: [
      ["1925", "The price of admission at the Bank", "/history/1925"],
      ["1931", "Britain ends compulsory bullion sales", "/history/1931"],
      ["1931", "Sweden chooses a different target", "/blog/sweden-1931-left-gold"],
    ],
  },
  {
    id: "recall",
    period: "1933–1934",
    title: "Washington changes the weight",
    source: "weight",
    intro:
      "In 1933 the US government restricted gold payments and ordered the delivery of much privately held monetary gold, subject to exceptions. In January 1934 Congress transferred title to Federal Reserve gold to the Treasury. Roosevelt then reduced the gold weight of the dollar.",
    detail:
      "The sequence mattered. The government acquired metal under the old terms and marked it up under the new ones. A citizen who had surrendered gold and kept the dollars held the side of the trade Washington had just marked down.",
    links: [
      [
        "1933",
        "Who had to deliver gold under Order 6102?",
        "/history/20th-century/1933-gold-recall",
      ],
      ["1933", "The double eagle that barely escaped the Mint", "/blog/1933-double-eagle"],
      ["1934", "The Gold Reserve Act and the $35 ounce", "/history/1934"],
      ["1934", "Collection first, revaluation second", "/blog/collected-gold-1933-revalued"],
    ],
  },
  {
    id: "official",
    period: "1944–1968",
    title: "A privilege for central banks",
    source: "pool",
    intro:
      "Under Bretton Woods, other currencies were linked to the dollar. Washington stood ready to settle eligible official dollar claims in gold at $35 a fine ounce. An American worker with $35 in an envelope had no such claim.",
    detail:
      "Central banks pooled gold to defend the London market price. In 1968 they split the official and private markets. The same metal could now carry two prices, depending on who sat across the table.",
    links: [
      ["1944", "The agreement at Bretton Woods", "/history/1944"],
      ["1961", "Eight central banks defend $35", "/history/1961"],
      ["1965", "France asks for metal", "/blog/france-traded-dollars-for-gold"],
      ["1968", "Two markets for one metal", "/history/1968"],
    ],
  },
  {
    id: "window",
    period: "1971–1974",
    title: "The last window closes",
    source: "nixon",
    intro:
      "On August 15, 1971, Nixon suspended the remaining official route from dollars into gold. That ended the ability of foreign monetary authorities to present dollars for US gold at the official parity. For Americans who remembered 1933, the striking thing was how long other governments had retained that privilege.",
    detail:
      "Exchange rates continued to change. The move to floating currencies and the restoration of Americans’ freedom to own bullion came later. A market where you can buy gold is a very different promise from a Treasury bound to hand it over at a fixed rate.",
    links: [
      [
        "1971",
        "Nixon suspends official convertibility",
        "/history/20th-century/bretton-woods-nixon-1971",
      ],
      ["1971", "Why the official gold price survived", "/blog/september-1971-official-gold-price"],
      ["1973", "Major currencies float", "/history/1973"],
      ["1974", "Private ownership returns", "/history/1974"],
      ["1974", "Gold futures start trading", "/blog/gold-futures-same-day-1974"],
    ],
  },
  {
    id: "reserves",
    period: "Today",
    title: "Gold in the vault, no claim at the counter",
    source: "ownership",
    intro:
      "A central bank can own gold while issuing currency that nobody can redeem in gold. To tell which system you live under, ask for the terms of exchange. Who is bound to sell you the metal? At what price? In what quantity?",
    detail:
      "Three figures regularly get mixed up in this debate. The weight of the reserve tells you how much metal is held. The accounting rate tells you how the institution values it on its books. The market quote tells you what another owner might accept today. None gives a note holder a right to withdraw a single ounce.",
    links: [
      ["Valuation", "Why the US books gold at $42.22", "/markets/official-gold-book-value"],
      ["Holdings", "What central bank reserves measure", "/markets/central-bank-gold-reserves"],
      ["Money", "Hard money and fiat currency", "/sound-money/hard-money-vs-fiat"],
    ],
  },
] as const;
export const goldArticles = goldChapters.flatMap((c) =>
  c.links.map(([date, title, path]) => ({ date, title, path, chapter: c.id })),
);
export const goldWindows = [
  [
    "1900",
    "US note holder",
    "Gold coin",
    "The Treasury had to redeem United States notes and the specified 1890 Treasury notes in gold coin.",
    "dollar",
  ],
  [
    "1925",
    "British note holder",
    "A whole bar",
    "The Bank owed no sovereign for a £1 note. The bullion clause applied to buyers who could pay for approximately 400 fine ounces.",
    "bars",
  ],
  [
    "1931",
    "British bullion buyer",
    "Sale suspended",
    "Parliament switched off the compulsory sale clause. Having enough cash for a bar no longer compelled the Bank to sell.",
    "exit",
  ],
  [
    "1934",
    "US saver",
    "No public redemption",
    "The new $35 valuation gave a dollar a smaller official gold weight. A saver could not present $35 at the Treasury for an ounce.",
    "reserve",
  ],
  [
    "1965",
    "Foreign monetary authority",
    "Official settlement",
    "Eligible foreign monetary authorities could exchange dollars for Treasury gold. An ordinary dollar holder had no matching privilege.",
    "pool",
  ],
  [
    "1971",
    "After August 15",
    "Window closed",
    "The United States suspended official gold conversion. A quoted price still existed after the right to collect disappeared.",
    "nixon",
  ],
] as const;
export const goldArt = [
  [
    "/images/history/20th-century/1933-gold-recall.jpg",
    "San Francisco Mint vault, 1935 · NARA 296609, colourised US government photograph",
  ],
  [
    "/images/history/20th-century/1933-gold-recall/executive-order-6102-poster.jpg",
    "US gold delivery notice, 1933 · US government",
  ],
  [
    "/images/sound-money/hard-money-vs-fiat.jpg",
    "Ten-dollar gold certificate, Series 1928 · US government",
  ],
  [
    "/images/history/20th-century/1933-gold-recall/roosevelt-signs-gold-bill-1934.jpg",
    "Roosevelt signs the Gold Reserve Act, 1934 · Harris & Ewing, Library of Congress LC-DIG-hec-46991",
  ],
  [
    "/images/history/20th-century/bretton-woods-nixon-1971.jpg",
    "Nixon with economic advisers · NARA 194579, colourised US government photograph",
  ],
] as const;
