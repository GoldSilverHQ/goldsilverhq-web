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
    "What was a payday worth if prices rose before you reached the shops?",
    "20th-century/weimar-1923",
  ],
  [
    "1933",
    "Washington calls in the gold",
    "Who had to surrender gold, and what could they keep?",
    "20th-century/1933-gold-recall",
  ],
  [
    "1944–71",
    "The last gold window",
    "Why could the Bank of France demand gold for dollars when an American saver couldn’t?",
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
    title: "Nixon Shock Explained: Why the Gold Window Closed in 1971",
    answer:
      "Foreign dollar claims had outgrown America’s gold at $35 an ounce. On August 15, 1971, Nixon shut the gold window. He called it temporary. It never reopened.",
    question: "Who got to change the terms?",
    detail:
      "A foreign central bank could accumulate dollars for years. Washington could shut the gold window in a single evening. By 1971, overseas dollar claims far exceeded the gold the US held at the promised price. When the two came into conflict, Washington kept the gold.",
    source: "Federal Reserve History · The end of convertibility",
    url: "https://www.federalreservehistory.org/essays/gold-convertibility-ends",
    next: [
      [france, "Why France wanted gold"],
      ["/history/silver#silver-certificates", "The silver window closed in 1968"],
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
      "France wanted fewer dollars in its reserves. In March 1965, the US Treasury outlined $232 million in gold sales to Paris. Washington had to deliver metal.",
    question: "How much gold was Washington prepared to hand over?",
    detail:
      "The March 17 memo separates two planned sales. The first $150 million completed an earlier reduction in dollar balances. Another $82 million covered France’s February payments surplus. At $35 an ounce, the combined amount works out to about 6.63 million fine troy ounces before fees.",
    source: "US State Department · 1965 memorandum on gold purchases",
    url: "https://history.state.gov/historicaldocuments/frus1964-68v08/d53",
    next: [
      [nixon, "Why Nixon closed the gold window"],
      ["/markets/central-bank-gold-reserves", "Central bank reserves"],
    ],
  },
  [newton]: {
    title: "Newton’s 1717 Report: Why the Guinea Fell to 21 Shillings",
    answer:
      "A full-weight silver coin fetched more abroad than at home. In 1717 Isaac Newton urged a cut in the guinea’s value. Sixpence came off gold. Silver kept leaving.",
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
  [timeline[9].path]: {
    title: "The 1933 gold recall: Who had to surrender gold?",
    answer:
      "In April 1933, Roosevelt ordered Americans to hand over most gold coin, bullion and gold certificates. The government paid in dollars. It also reserved the power to decide how much gold those dollars would buy.",
    question: "Was every gold coin illegal?",
    detail:
      "No. Executive Order 6102 allowed each person to keep up to $100 in gold coin and gold certificates combined. It also exempted certain rare coins. A saver with five ordinary $20 gold pieces could keep them under that allowance. A sixth fell outside it unless another exemption applied.",
    source: "Executive Order 6102 · Section 2",
    url: "https://www.presidency.ucsb.edu/documents/executive-order-6102-forbidding-the-hoarding-gold-coin-gold-bullion-and-gold-certificates",
    next: [
      ["/blog/collected-gold-1933-revalued", "Who gained from the revaluation?"],
      [nixon, "The last gold window"],
    ],
  },
  "/sound-money": {
    title: "Sound money: Who gets to change the rules?",
    answer:
      "You deposit gold at a bank. Can Washington decide whether you ever get it back? Americans found out in 1933.",
    question: "Who pocketed the rise in the official gold price?",
    detail:
      "In 1933, Washington required Americans to turn in most monetary gold, with exemptions, at the old rate of about $20.67 an ounce. In 1934 it raised the official price to $35. Anyone who surrendered an ounce had the dollars. The Treasury had the gold and booked the gain.",
    source: "Federal Reserve History · Gold Reserve Act of 1934",
    url: bank,
    next: [
      [idea, "https://www.federalreservehistory.org/essays/gold-reserve-act"],
      ["/sound-money/backed-money", "What backs a banknote?"],
    ],
  },
  "/sound-money/hard-money-vs-fiat": {
    title: "Hard money vs fiat: What 2% inflation costs you",
    answer:
      "The Fed aims for 2% inflation over the longer run. Give it exactly 2% every year for 35 years and a $100 bill buys about $50 worth of today’s goods. That’s success by the Fed’s own yardstick.",
    question: "How does a dollar lose half its purchasing power?",
    detail:
      "At 2% a year, a $100 basket costs $199.99 after 35 years. Divide $100 by 1.02 raised to the 35th power and you get $50.00 in starting dollars. This example assumes cash earning no interest. The Fed targets the PCE price index. Our historical calculator uses CPI-U.",
    source: "Federal Reserve · Why the Fed targets 2% inflation",
    url: "https://www.federalreserve.gov/faqs/economy_14400.htm",
    next: [
      ["/sound-money/inflation-purchasing-power", "Check the dollar’s actual record"],
      [nixon, "Who closed the gold window?"],
    ],
  },
  "/sound-money/backed-money": {
    title: "What backs the dollar? Ask what you can redeem it for",
    answer:
      "A central bank can own gold while you have no claim on a single ounce. Before you call a currency gold-backed, ask who can walk up to the counter and demand the metal.",
    question: "What does the Fed owe you for a $100 bill?",
    detail:
      "Federal Reserve Banks must post collateral against the notes they issue. Try asking for your share of that collateral. Your bill gives you no right to take home a Treasury security, a gold bar or a bag of silver. That distinction gets lost whenever someone points to the assets on the Fed’s balance sheet.",
    source: "Federal Reserve · Is US currency still backed by gold?",
    url: "https://www.federalreserve.gov/faqs/currency_12770.htm",
    next: [
      [timeline[9].path, "Washington calls in the gold of 1933"],
      [france, "When France could still demand gold"],
    ],
  },
  [idea]: {
    title: "What is sound money? The saver’s test",
    answer:
      "Sound money should hold its purchasing power over time. For us, the first test is simple. How hard is it for the people who issue the money to dilute the savings of everyone who holds it?",
    question: "What can a gold coin actually guarantee?",
    detail:
      "A one-ounce gold coin can buy less wheat after a bad harvest. But a central bank cannot vote on Wednesday to turn the ounce in your hand into nine-tenths of an ounce. That limit on monetary power is why we care about gold.",
    source: "Bank of England · How a basket measures inflation",
    url: bank,
    next: [
      ["/sound-money/hard-money-vs-fiat", "Hard money and fiat"],
      [timeline[8].path, "When the mark lost purchasing power"],
    ],
  },
};
