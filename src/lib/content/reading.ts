export const timeline = [
  [
    "c. 600 BCE",
    "Lydia strikes electrum",
    "What did a stamp tell a merchant about a lump of metal?",
    "ancient/lydia-first-coins",
  ],
  [
    "310s",
    "Constantine’s solidus",
    "How could one gold coin keep its weight for centuries?",
    "ancient/solidus-continuity",
  ],
  [
    "1545",
    "Silver from Potosí",
    "Follow Andean silver from the mines to the world’s trading ports.",
    "silver/potosi",
  ],
  [
    "1609",
    "The Bank of Amsterdam",
    "How did merchants settle bills when coins varied in weight?",
    "banks-paper/bank-of-amsterdam",
  ],
  [
    "1720",
    "The Mississippi Bubble",
    "John Law tied French banknotes to the fortunes of a trading company.",
    "banks-paper/john-law",
  ],
  [
    "1792",
    "The first US coinage law",
    "How much silver did Congress put in a dollar?",
    "america/early-us-coinage",
  ],
  [
    "1873",
    "The missing silver dollar",
    "Why did miners call a change to the mint laws a crime?",
    "america/crime-of-1873",
  ],
  [
    "1914",
    "War tests the gold standard",
    "What happened when governments needed to fund a long war?",
    "20th-century/classical-gold-standard-end",
  ],
  [
    "1923",
    "The paper mark collapses",
    "How did Germans put a price on bread as the mark lost value?",
    "20th-century/weimar-1923",
  ],
  [
    "1933",
    "The US gold recall",
    "Who had to surrender gold, and what could they keep?",
    "20th-century/1933-gold-recall",
  ],
  [
    "1944–71",
    "The last gold window",
    "Why could a central bank exchange dollars for gold when a US citizen could not?",
    "20th-century/bretton-woods-nixon-1971",
  ],
  [
    "1980",
    "Silver Thursday",
    "How did a leveraged bet on silver unravel in March?",
    "silver/silver-thursday",
  ],
].map(([date, title, text, slug]) => ({ date, title, text, path: "/history/" + slug }));

const nixon = timeline[10].path;
const france = "/blog/france-traded-dollars-for-gold";
const newton = "/blog/newton-1717-guinea";
const idea = "/sound-money/what-is-sound-money";
const ratio = "/markets/gold-silver-ratio";
const bank = "https://www.bankofengland.co.uk/explainers/what-is-inflation";
type Guide = {
  title: string;
  answer: string;
  question: string;
  detail: string;
  source: string;
  url: string;
  next: [string, string][];
};
export const guides: Record<string, Guide> = {
  [nixon]: {
    title: "Why Nixon closed the gold window in 1971",
    answer:
      "On August 15, 1971, Nixon suspended gold payments to foreign monetary authorities. Overseas dollar claims had grown far beyond US gold reserves at $35 an ounce.",
    question: "Did currencies start floating that night?",
    detail:
      "No. Governments tried to preserve fixed exchange rates with the Smithsonian Agreement in December 1971. The major currencies moved to floating rates in 1973.",
    source: "Federal Reserve History · The end of convertibility",
    url: "https://www.federalreservehistory.org/essays/gold-convertibility-ends",
    next: [
      [france, "Why France wanted gold"],
      ["/history/1971", "The events of 1971"],
    ],
  },
  [timeline[8].path]: {
    title: "Weimar hyperinflation and the Rentenmark of 1923",
    answer:
      "In 1923 Germany financed mounting costs, including support for striking Ruhr workers, with newly issued money. The mark fell so fast that wages lost value between payday and shopping.",
    question: "How many paper marks bought one Rentenmark?",
    detail:
      "One trillion. In November 1923, a balance of 5,000,000,000,000 paper marks was worth five Rentenmarks. Restoring confidence also required limits on new money and changes in public finance.",
    source: "Deutsche Bundesbank · The value of stable money (German)",
    url: "https://publikationen.bundesbank.de/publikationen-de/schule-bildung/geld-und-geldpolitik-921580?article=5-der-wert-stabilen-geldes-922608",
    next: [
      ["/blog/weimar-purchasing-power-note", "What a banknote could buy"],
      ["/sound-money/inflation-purchasing-power", "Measuring purchasing power"],
    ],
  },
  [timeline[4].path]: {
    title: "John Law and the Mississippi Bubble of 1720",
    answer:
      "John Law offered investors a way to swap French government debt for company shares. His bank issued notes that helped fuel demand for those shares. In 1720 confidence in both collapsed.",
    question: "Why did a falling share price threaten the bank?",
    detail:
      "Law supported the shares with banknotes. Shareholders who sold could ask for coin in exchange for their notes. The more notes the bank issued to support the shares, the harder it became to meet those demands.",
    source: "New York Fed · The Mississippi Bubble of 1720 (PDF)",
    url: "https://fraser.stlouisfed.org/files/docs/publications/frbnylse/frbny_libertystreet_20140110.pdf",
    next: [
      ["/history/vip/john-law", "Who was John Law?"],
      ["/blog/john-law-banque-royale-1720", "Inside the Banque Royale"],
    ],
  },
  [france]: {
    title: "Why France exchanged US dollars for gold in 1965",
    answer:
      "France wanted less of its reserves tied to the dollar. Under Bretton Woods it could present official dollar balances to the US Treasury for gold at $35 per fine troy ounce.",
    question: "What did the conversion cost the US in gold?",
    detail:
      "A US memorandum dated March 17, 1965, describes $232 million in planned gold sales to France. At $35 an ounce that represents about 6.63 million fine troy ounces, before fees.",
    source: "US State Department · 1965 memorandum on gold purchases",
    url: "https://history.state.gov/historicaldocuments/frus1964-68v08/d53",
    next: [
      [nixon, "Why Nixon closed the gold window"],
      ["/markets/central-bank-gold-reserves", "Central bank reserves"],
    ],
  },
  [newton]: {
    title: "Newton’s guinea and England’s silver drain in 1717",
    answer:
      "England valued gold more highly against silver than other markets did. Traders could profit by bringing in gold and exporting full-weight silver coins. Newton urged a lower value for the guinea.",
    question: "How large was the cut?",
    detail:
      "The guinea went from 21 shillings and sixpence to 21 shillings. Sixpence was half a shilling, so the change was about 2.33% of the old value. Silver still fetched more abroad.",
    source: "The Newton Project · Treasury order on the 21-shilling guinea",
    url: "https://newtonproject.ox.ac.uk/view/texts/diplomatic/MINT00186",
    next: [
      ["/history/silver/bimetallism", "How mint ratios worked"],
      [ratio + "#calculator", "Try a gold–silver ratio"],
    ],
  },
  "/sound-money": {
    title: "Sound money, fiat and gold standards explained",
    answer:
      "Compare how gold coins, redeemable notes and fiat currencies work. Follow a unit of money from the mint or issuer to the goods it can buy.",
    question: "How do you compare two monetary systems?",
    detail:
      "Look at who can issue more money and what a holder can claim. Then check purchasing power over the same period. A promise to redeem a note in gold tells you its gold value, but bread prices can still change.",
    source: "Bank of England · Measuring inflation",
    url: bank,
    next: [
      [idea, "What makes money sound?"],
      ["/sound-money/backed-money", "What backs a banknote?"],
    ],
  },
  [idea]: {
    title: "What is sound money? A definition and examples",
    answer:
      "Sound money is money people expect to hold its purchasing power over time. Advocates often look for limits on new issuance, such as the cost of mining gold or rules governing a currency.",
    question: "Does a fixed gold weight guarantee stable prices?",
    detail:
      "No. A coin can contain the same weight of gold while buying less grain after a poor harvest. To judge purchasing power, compare a basket of goods over time.",
    source: "Bank of England · How a basket measures inflation",
    url: bank,
    next: [
      ["/sound-money/hard-money-vs-fiat", "Hard money and fiat"],
      [timeline[8].path, "When the mark lost purchasing power"],
    ],
  },
};
