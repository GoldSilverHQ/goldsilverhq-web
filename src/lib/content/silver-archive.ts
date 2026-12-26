export type ArchiveStory = {
  id: string;
  slug: string;
  era: "origins" | "trade" | "ratio";
  period: string;
  title: string;
  summary: string;
  question: string;
  sections: [string, string, string][];
  exhibit: { title: string; rows: [string, string, string][]; note: string };
  sources: [string, string][];
  further: [string, string];
};
export const archivePath = (s: ArchiveStory) => "/history/silver/" + s.slug;
export function oldMoney(pence: number) {
  if (!Number.isSafeInteger(pence) || pence < 0)
    throw RangeError("Use whole nonnegative old pence");
  return {
    pounds: Math.floor(pence / 240),
    shillings: Math.floor((pence % 240) / 12),
    pence: pence % 12,
  };
}
const mint: [string, string] = [
  "Royal Mint Museum · Pounds, shillings and pence",
  "https://www.royalmintmuseum.org.uk/journal/history/pounds-shillings-and-pence/",
];
const tower: [string, string] = [
  "John Munro · English mint standards and the change of 1526, University of Toronto (PDF)",
  "https://www.economics.utoronto.ca/munro5/CWE14Coinage.pdf",
];
export const archiveStories: ArchiveStory[] = [
  {
    id: "shekel",
    slug: "ancient-silver-loans-kanesh",
    era: "origins",
    period: "c. 2000–1800 BCE",
    title: "A silver loan before coins existed",
    question: "How did ancient silver loans work at Kanesh?",
    summary:
      "Two men owed a merchant six minas of silver. A clay tablet from Kanesh tells us what was due at harvest, when interest could begin and who could testify to the deal.",
    sections: [
      [
        "The merchant and the harvest",
        "Six minas would have been a serious weight to carry home. The Metropolitan Museum of Art puts the silver owed to a merchant named Ashur-idi at roughly three kilograms. His debtors had a nearer problem. By the next harvest they had to find the first kilogram.",
        "The tablet comes from Kültepe, the site of ancient Kanesh in central Anatolia. Merchants from the Assyrian city of Ashur traded tin and textiles along caravan routes. A donkey could carry the goods. Clay could preserve the terms of a deal long after the parties had gone their separate ways.",
      ],
      [
        "Read the contract like a creditor",
        "The first payment was a third of the original principal. The balance had a later deadline. The museum’s account describes monthly interest if payment was overdue. Treating that as interest on all six minas from the first day would change the economics of the loan.",
        "An ounce in your possession has no maturity date. A promise to pay silver does. If you held the tablet instead of the metal, you had exposure to the men who owed it, their ability to find silver and the institutions prepared to enforce the bargain. Hard money left plenty of room for credit risk.",
      ],
      [
        "What a borrower needed to keep",
        "Read the loan beside a second tablet in the same collection. This one records a different creditor, Ashur-taklaku. The debt had been discharged and further claims were void. The second tablet illustrates the other end of a loan. It cannot tell us whether Ashur-idi got his money back.",
        "Both objects name witnesses and carry evidence of their seals on the enclosing cases. Consider the value of the second document to a borrower. Silver handed over in private could leave him vulnerable to a second demand. Proof that the debt was dead might be worth keeping as carefully as the original claim.",
      ],
    ],
    exhibit: {
      title: "Reconstruct the payment schedule",
      rows: [
        ["Principal", "6 minas", "About 3 kg"],
        ["Next harvest", "2 minas", "About 1 kg"],
        ["Later deadline", "4 minas", "About 2 kg if the first payment cleared"],
      ],
      note: "The weights use the museum’s approximate conversion for this tablet. The interest rate is left out because the catalog summary gives no percentage.",
    },
    sources: [
      [
        "The Met · Loan to be paid in silver, object 325858",
        "https://www.metmuseum.org/art/collection/search/325858",
      ],
      [
        "The Met · A separate receipt cancelling a silver debt, object 325857",
        "https://www.metmuseum.org/art/collection/search/325857",
      ],
    ],
    further: [
      "Why merchants accepted precious metals",
      "/history/ancient/why-markets-chose-gold-silver",
    ],
  },
  {
    id: "penny",
    slug: "english-silver-penny",
    era: "origins",
    period: "7th–17th centuries",
    title: "Why an English penny once meant silver",
    question: "Why were medieval silver pennies cut in half?",
    summary:
      "For centuries an English buyer could make small change by cutting a silver penny. The halves and quarters gave everyday meaning to the halfpenny and the farthing.",
    sections: [
      [
        "A coin too valuable for the job",
        "Imagine a stallholder charging three farthings. A customer offers a penny. The arithmetic is easy. The awkward part is finding something acceptable to hand back. Where small denominations were scarce, the silver in the penny supplied its own solution.",
        "English silver pennies appeared in the seventh century. Look at the Royal Mint Museum’s example bearing the name of Offa, king of Mercia. The portrait tells you who claimed authority over the issue. The pieces cut from pennies tell you what people needed the currency to do.",
      ],
      [
        "Small change from a larger coin",
        "The museum dates the regular appearance of halfpennies and farthings to the thirteenth century. Before then, cutting a penny into two or four let people settle smaller transactions. The word farthing preserves the idea of a fourth part.",
        "There was a limit to the convenience. A recognizable whole coin carries more information than a small fragment. An uneven cut invites a dispute about which half you got. A mint producing smaller pieces could make that argument less frequent. The metal mattered, and so did the work of turning it into something easy to count.",
      ],
      [
        "How the penny outlived its silver",
        "When silver became more expensive, the penny grew smaller. The Royal Mint Museum traces the end of the ordinary circulating silver penny to the middle of the seventeenth century. From the Restoration in 1660, silver pennies belonged to the Royal Maundy tradition.",
        "Here is the trap in a centuries-long price chart. A notation of one penny can survive a change in size, composition and function. If you want to compare two wages, establish which penny the worker actually received. Then find out what a loaf cost in the same place and year.",
      ],
    ],
    exhibit: {
      title: "Make change for a penny",
      rows: [
        ["Price", "¾d", "Three farthings"],
        ["Tendered", "1d", "One penny"],
        ["Change", "¼d", "One farthing"],
      ],
      note: "An illustrative purchase. The old symbol d came from denarius. The example says nothing about the historical price of a particular product.",
    },
    sources: [
      [
        "Royal Mint Museum · The penny and Offa’s coin",
        "https://www.royalmintmuseum.org.uk/journal/curators-corner/penny/",
      ],
      [
        "Royal Mint Museum · Halfpenny and farthing",
        "https://www.royalmintmuseum.org.uk/journal/curators-corner/halfpenny-and-farthing/",
      ],
      mint,
    ],
    further: ["When silver became small change under gold", "/history/silver/great-recoinage-1816"],
  },
  {
    id: "sterling",
    slug: "pound-sterling-silver-weight",
    era: "origins",
    period: "1066–1526",
    title: "How much silver was in a pound sterling?",
    question: "Did 240 silver pennies weigh a pound?",
    summary:
      "A pound sterling counted 240 old pence. The medieval English mint used a Tower pound of about 350 grams. Those two pounds coincided only at certain times.",
    sections: [
      [
        "A pound you could write but could not spend as one coin",
        "Picture a rent roll calling for £1. An English tenant could owe that sum centuries before there was a one-pound coin to put on the table. The debt could be settled by counting smaller denominations. Twenty shillings made the pound and twelve pence made a shilling.",
        "The Royal Mint Museum traces the English monetary pound of 240 pence to the greater consistency of penny weights under William I. The reckoning had earlier continental roots. England’s first pound coin arrived much later, in 1489. Henry VII made it a gold sovereign.",
      ],
      [
        "Which pound belongs on the scales?",
        "The Tower pound used at the English mint contained 5,400 troy grains, approximately 349.914 grams. Split that weight evenly into 240 pieces and each weighs about 1.458 grams. This is a calculation of gross weight. The fine silver content also depends on the alloy.",
        "In 1526 the mint changed its weight standard to the troy pound of 5,760 grains. That amounted to a little over 373 grams. Substituting either a modern household pound or a troy pound for the Tower pound changes your answer before you have even examined a coin.",
      ],
      [
        "The quiet power to change a unit",
        "Suppose the mint can strike more pennies from a fixed stock of alloy. A debt of 240 pennies survives intact on paper while the weight delivered to the creditor falls. That thought experiment is why historians need the date, denomination and mint standard alongside a written sum.",
        "Debasement is only one possible explanation for a light handful of coins. Wear, clipping and coins from different issues can all affect a bag’s weight. The Royal Mint Museum cautions that 240 actual pennies only occasionally weighed a pound. A neat conversion in a ledger is no substitute for weighing the contents of the purse.",
      ],
    ],
    exhibit: {
      title: "One word, three measures",
      rows: [
        ["Money", "240d", "One pre-decimal pound sterling"],
        ["Tower weight", "349.914 g", "5,400 troy grains"],
        ["Troy weight", "373.242 g", "5,760 troy grains"],
      ],
      note: "Weights follow Munro’s historical figures. Neither weight gives the fine silver content of every monetary pound.",
    },
    sources: [mint, tower],
    further: ["How Britain changed the shilling in 1816", "/history/silver/great-recoinage-1816"],
  },
  {
    id: "galleons",
    slug: "manila-galleon-silver-trade",
    era: "trade",
    period: "1565–1815",
    title: "What did the Manila galleons carry?",
    question: "Which way did silver travel between Manila and Acapulco?",
    summary:
      "American silver sailed west from Acapulco to Manila. Asian silk, porcelain and other high-value cargo sailed east. Some of the most revealing evidence stayed in Mexico.",
    sections: [
      [
        "Start on the Mexican shore",
        "Stand at Acapulco and watch a ship arrive from the Philippines. If you are looking for the great flow of American silver, you are watching the wrong leg of the voyage. The hold arriving in Mexico was valuable for what silver had bought on the other side of the Pacific.",
        "The Metropolitan Museum dates the galleon trade from 1565 to 1815. Manila came under Spanish control in 1571. The Library of Congress describes the intervening years, when the Spanish expedition based on Cebu relied on local alliances. The dates make sense once you distinguish a Pacific connection from the rise of one port.",
      ],
      [
        "Two ships in one map",
        "Look at the detail of the Philippines chart reproduced by the Library of Congress. It shows a galleon and a Chinese junk. Together they explain more than a line drawn between two Spanish ports. Merchants already trading within Asia brought goods to a place where buyers could pay in American silver.",
        "The Spanish crown could control the terms under which its ships sailed. It had much less control over what the next seller would accept. A silver coin’s capacity to cross that commercial boundary made it useful to people who owed the issuing king no allegiance.",
      ],
      [
        "Follow a porcelain bowl inland",
        "Goods could cross Mexico overland for another voyage to Spain. Plenty stayed in the Americas. The Met points to Mexican ceramics as particularly vivid evidence of Asian influence. A bowl copied by a local potter leaves a different kind of record from a customs ledger.",
        "This matters when someone describes the route as a simple drain of silver. From the viewpoint of a treasury counting metal, silver had left. From the viewpoint of the buyer in Mexico, a desired good had arrived. You need both sides of that exchange before deciding who gained from it.",
      ],
    ],
    exhibit: {
      title: "Read the route from the port of departure",
      rows: [
        ["Acapulco", "Westbound", "American silver to Manila"],
        ["Manila", "Eastbound", "Silk, porcelain, ivory and spices to Mexico"],
        ["Mexico", "Inland", "Local buyers or onward shipment to Europe"],
      ],
      note: "Typical cargo and destinations across the trade’s long life. Individual voyages varied.",
    },
    sources: [
      [
        "The Met · The Manila Galleon Trade, 1565–1815",
        "https://www.metmuseum.org/essays/the-manila-galleon-trade-1565-1815",
      ],
      [
        "Library of Congress · The founding of Manila and the chart detail",
        "https://blogs.loc.gov/international-collections/2021/10/negotiating-empire-part-i-from-magellan-to-the-founding-of-manila-16th-18th-centuries/",
      ],
    ],
    further: ["Why silver flowed to China", "/history/silver/why-silver-flowed-to-china"],
  },
  {
    id: "thaler",
    slug: "maria-theresa-thaler-1780",
    era: "trade",
    period: "1741 onward",
    title: "Why Maria Theresa thalers still say 1780",
    question: "Why was the Maria Theresa thaler accepted so far from Austria?",
    summary:
      "The Austrian Mint still strikes a silver trade coin with the date of Maria Theresa’s death. The familiar design helped the coin travel far beyond the reach of Austrian law.",
    sections: [
      [
        "The date that stopped moving",
        "Turn a Maria Theresa thaler over and find the double-headed eagle. Beside it sits a date that has misled generations of first-time owners. A coin reading 1780 could have left the press in your lifetime. The Austrian Mint deliberately keeps the date on modern restrikes.",
        "The first thalers of Maria Theresa appeared in 1741. Her portrait changed over the course of her reign. The version that endured shows the older empress wearing a widow’s veil. Keeping that face on the money made commercial sense long after it stopped being a portrait of a living ruler.",
      ],
      [
        "What a distant buyer could check",
        "Imagine being offered two unfamiliar silver coins at a trading post. A scale tells you their gross weights. It takes more work to establish the silver content. Now suppose one piece has a design you have handled a hundred times, a familiar weight and an inscription around its edge. You have several things to check before you accept it.",
        "The Habsburg historical collection credits the thaler’s consistent weight and inscribed edge with helping it gain acceptance in Asia and Africa, including Ethiopia. Familiarity also mattered at the next transaction. A coin that the next merchant recognized saved its owner another negotiation.",
      ],
      [
        "Who earned the premium?",
        "The Habsburg state profited from exporting a coin others trusted. A mint could earn money by preserving a recognizable standard. Changing it too eagerly risked destroying the demand that made production worthwhile.",
        "The thaler lost legal tender status in Austria in 1858. Its continued manufacture makes a useful test of the idea that a government decree alone gives money its value. Vienna could withdraw its domestic legal status. Customers elsewhere could still decide the piece was worth accepting. For a collector, dating a particular specimen requires more evidence than the four digits under the eagle.",
      ],
    ],
    exhibit: {
      title: "Weigh a modern Austrian restrike",
      rows: [
        ["Gross weight", "28.07 g", "Entire coin"],
        ["Fineness", "833.3‰", "About five-sixths silver"],
        ["Fine silver", "23.39 g", "Mint specification"],
      ],
      note: "These are current Austrian Mint specifications. Matching them does not establish the age or authenticity of an individual coin.",
    },
    sources: [
      [
        "Austrian Mint · Restrike specifications and dating (German)",
        "https://www.muenzeoesterreich.at/produkte/maria-theresien-taler-silber-np",
      ],
      [
        "The World of the Habsburgs · The thaler in Ethiopia",
        "https://www.habsburger.net/en/chapter/fat-lady-ethiopia-maria-theresas-likeness-its-travels",
      ],
    ],
    further: ["Another trade coin that crossed borders", "/history/silver/piece-of-eight"],
  },
  {
    id: "recoinage",
    slug: "great-recoinage-1816",
    era: "ratio",
    period: "1816–1817",
    title: "Britain’s Great Recoinage of 1816",
    question: "Why did Britain make 66 shillings from the silver that once made 62?",
    summary:
      "Britain rebuilt its silver currency around a gold standard. The mint struck more shillings from the same weight of silver, then exchanged millions of worn coins in 1817.",
    sections: [
      [
        "The arithmetic behind a new shilling",
        "Lay out a troy pound of standard silver. Under the old mint rule that weight produced 62 shillings. Under the new one it produced 66. A shopkeeper still counted twelve pence to the shilling. The mint had changed what went into each one.",
        "The percentages run in different directions. The number of shillings per pound of alloy rose by about 6.45%. The standard weight per shilling fell by about 6.06%. Both figures describe the same decision. Anyone quoting a percentage should be able to tell you which quantity they put in the denominator.",
      ],
      [
        "Why make a good coin lighter?",
        "If the metal in a shilling can be sold for more than a shilling after costs, an owner has an incentive to take it out of circulation. A country can spend heavily making handsome new silver coins only to supply a cheap source of bullion. The reformers wanted the new pieces to stay in tills and pockets.",
        "Their solution gave silver a subordinate role. Its face value as small change was supported by the monetary system anchored in gold. The law also limited silver’s legal tender role at the forty-shilling threshold. A creditor with a large claim had reason to care which metal the debtor could compel him to take.",
      ],
      [
        "The exchange began the following February",
        "The Royal Mint Museum describes worn money, counterfeits and a formidable logistical problem. Master of the Mint William Wellesley Pole brought in additional machinery and staff. Coins had to be ready before old ones could be collected without leaving trade short of change.",
        "The exchange began on 13 February 1817. By the end of that year more than £4 million in new silver coin had been issued. The Royal Mint Museum also preserves a contemporary cartoon. A government can weigh its output to the grain. The way the public receives a new currency is harder to measure.",
      ],
      [
        "A smaller promise in a better coin",
        "A freshly minted shilling could be a great improvement over a worn or counterfeit piece. It could also contain less silver than an unworn coin struck to the earlier legal standard. Both judgments can be true because the comparisons start from different coins.",
        "That is the distinction worth keeping when a government announces a currency reform. Compare what people had in their pockets with the proposed replacement. Then make a second comparison against what the government had originally promised.",
      ],
    ],
    exhibit: {
      title: "One troy pound of standard silver",
      rows: [
        ["Old rule", "62 shillings", "About 6.02 g each"],
        ["New rule", "66 shillings", "About 5.66 g each"],
        ["Difference", "4 extra shillings", "6.06% less weight per shilling"],
      ],
      note: "Calculated from 373.242 grams divided by 62 or 66. These are theoretical gross weights before wear, rounded to two decimals.",
    },
    sources: [
      [
        "British Numismatic Journal · Arrangements for the Issue of the Money (PDF)",
        "https://www.britnumsoc.org/publications/Digital%20BNJ/pdfs/1918_BNJ_14_11.pdf",
      ],
      [
        "Royal Mint Museum · The New Coinage cartoon and the exchange of 1817",
        "https://www.royalmintmuseum.org.uk/collection/regency-collection/the-new-coinage-cartoon/",
      ],
      tower,
    ],
    further: ["Newton’s guinea and the earlier silver drain", "/blog/newton-1717-guinea"],
  },
];
