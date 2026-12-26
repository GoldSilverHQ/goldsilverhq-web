export type MarketStory = {
  id: string;
  slug: string;
  period: string;
  title: string;
  question: string;
  summary: string;
  sections: [string, string, string][];
  columns: [string, string, string];
  rows: [string, string, string][];
  sources: [string, string][];
  related: [string, string];
  extra: [string, string];
};
export const marketPath = (s: MarketStory) => "/history/silver/" + s.slug;
export const margins = [
  ["4 May", 16200],
  ["5 May", 18900],
  ["9 May", 21600],
] as const;
export const exposure = (cents: number) => (5000 * cents) / 100;
const rule: [string, string] = [
  "COMEX rulebook · Chapter 112, Silver Futures",
  "https://www.cmegroup.com/rulebook/COMEX/1a/112.pdf",
];
const survey: [string, string] = [
  "GFMS · World Silver Survey 2012, prices and investment",
  "https://silverinstitute.org/wp-content/uploads/2017/10/2012WorldSilverSurvey.pdf",
];
const london: [string, string] = [
  "LBMA · Precious metal benchmarks and their history",
  "https://www.lbma.org.uk/publications/the-otc-guide/precious-metal-benchmarks",
];
const report: [string, string] = [
  "iShares Silver Trust · 2025 Form 10-K, Items 1, 1A and financial statements",
  "https://www.sec.gov/Archives/edgar/data/1330568/000143774926006059/slv20251231_10k.htm",
];
const filing: [string, string] = [
  "US Department of Justice · Smith and Nowak, sentencing record",
  "https://www.justice.gov/archives/opa/pr/former-jp-morgan-precious-metals-traders-sentenced-prison",
];
export const marketStories: MarketStory[] = [
  {
    id: "silver2011",
    slug: "silver-price-crash-2011",
    period: "2011",
    title: "Why silver approached $50 in 2011 and crashed",
    question: "What caused the 2011 silver price crash?",
    summary:
      "Silver reached a London fix of $48.70 on 28 April. Five CME margin increases put fresh pressure on leveraged buyers just as the rally began to unwind.",
    sections: [
      [
        "The dollar behind the trade",
        "A silver buyer in early 2011 could make a straightforward monetary argument. Central banks had put extraordinary support behind the financial system. A saver who distrusted the purchasing power of the dollar could take an ounce out of that system entirely. By spring, traders who wanted the same price exposure could also get it with borrowed buying power.",
        "The distinction mattered when prices turned. The 2012 World Silver Survey describes strong Western demand for physical silver alongside momentum buying by leveraged funds. It also records little clear direction in the net investor long position on COMEX from February through April. A rising price alone tells us remarkably little about who was buying.",
      ],
      [
        "When the cost of staying in changes",
        "Put yourself on the long side of one 5,000-ounce silver contract. A $2 fall costs $10,000. Now suppose you want to open a replacement position. CME’s 4 May notice shows a speculative initial requirement of $16,200 rising to $18,900 and then $21,600. The extra $5,400 is collateral. The $10,000 is a trading loss.",
        "An existing account faces its own maintenance threshold, settlement flows and broker rules. Adding $5,400 to every trader’s loss would overstate what we know. The practical point is that the person who just lost cash may also have less capacity to carry the trade tomorrow.",
      ],
      [
        "A risk control can accelerate a sell-off",
        "CME has a reason to require a bigger cushion when daily swings get violent. That explanation leaves a second question open. Who can afford the cushion? A profitable short and a battered long face the same published speculative rate with very different cash balances. A formally symmetric rule can amplify a one-sided move.",
        "By 5 May Reuters had already reported spot silver as low as $34.58. The last step in the chart took effect on 9 May. Traders could react to the announcement earlier, but the effective date alone cannot explain the preceding fall. Profit taking, stop orders and a broader commodity sell-off also belong in the account.",
      ],
      [
        "What a stacker remembers",
        "Someone who paid near the high could wait without a futures margin call. Their purchasing power still took a hit. For a sense of how exceptional the peak was, compare the $48.70 fixing with the survey’s $35.12 average for that year.",
        "Our annual calculator uses rounded annual observations. It answers what happened to a typical year’s price over time. To reconstruct a trade made on 28 April, start with the actual invoice, including any premium paid over spot.",
      ],
    ],
    columns: ["Observation", "USD per oz", "What it measures"],
    rows: [
      ["28 Apr 2011", "$48.70", "London daily fix"],
      ["5 May 2011", "$34.58", "Intraday spot low reported by Reuters"],
      ["Full year", "$35.12", "Survey annual average"],
    ],
    sources: [
      survey,
      [
        "CME Clearing · Advisory 11-159, pp. 2–3",
        "https://www.cmegroup.com/tools-information/lookups/advisories/clearing/files/Chadv11-159.pdf",
      ],
      [
        "Reuters · Market report, 5 May 2011",
        "https://www.investing.com/news/commodities-news/precious-silver-dives-for-5th-day,-biggest-loss-since-1980-213685",
      ],
      rule,
    ],
    related: ["comex", "cases"],
    extra: ["Compare the 1980 break", "/history/silver/silver-thursday"],
  },
  {
    id: "comex",
    slug: "comex-silver-futures",
    period: "Futures",
    title: "How COMEX silver futures and delivery work",
    question: "What changes hands when a silver future goes to delivery?",
    summary:
      "One standard SI contract represents 5,000 troy ounces. At delivery, ownership can change electronically while the same five bars stay on the same vault shelf.",
    sections: [
      [
        "A promise with a deadline",
        "Imagine a refiner expecting to sell 5,000 ounces in three months. A fall of $1 per ounce would cut expected revenue by $5,000. Selling one standard silver future can offset that move if local prices and the futures contract move together. The refiner now has a short position for a perfectly ordinary reason.",
        "The catch is timing. If futures rise first, the short has to meet settlement losses now. The higher proceeds from the physical sale arrive later. Even a business with metal coming out of the furnace can run short of cash. A count of short contracts alone cannot distinguish this hedge from a directional bet.",
      ],
      [
        "What fits through the warehouse door",
        "Chapter 112 specifies five approved-brand bars of nominally 1,000 troy ounces each, at least .999 fine. The rules allow a 10% weight tolerance in either direction. A standardized price exposure can therefore end with a delivery invoice based on actual bar weights.",
        "The contract code matters. The arithmetic here applies to standard COMEX SI outright trades. A screen showing a smaller silver contract, a calendar spread or a dealer’s retail quote can have different price increments and obligations.",
      ],
      [
        "Follow the warrant",
        "Under CME’s delivery process the short side supplies a warrant through its clearing firm. The assigned long side provides funds through its firm and receives title. The new owner can leave the bars in storage, tender the warrant in another delivery or arrange withdrawal. Only the last choice involves a truck.",
        "A withdrawal from registered stock can also be a bookkeeping event. If someone cancels a warrant while qualifying bars remain in the depository, registered ounces can fall and eligible ounces rise by the same amount. Compare the total before concluding that metal left the building.",
      ],
      [
        "The paper-to-silver ratio trap",
        "Suppose open interest is 20,000 contracts across maturities. Multiplying by 5,000 gives 100 million nominal ounces. Dividing by 10 million registered ounces gives ten. That calculation quietly treats every expiry as due today and every long as determined to stand for delivery.",
        "For a tighter test, follow the expiring month, delivery notices, changes in warrants, withdrawals and the price difference between nearby and later contracts. The uncomfortable question is how much additional metal owners would actually release at the quoted price. The warehouse report cannot answer it alone.",
      ],
    ],
    columns: ["Record", "What it counts", "What remains unknown"],
    rows: [
      ["Open interest", "Outstanding contracts, counted once", "Who will take delivery"],
      ["Eligible", "Qualifying metal without a warrant", "Owner’s willingness to register"],
      ["Registered", "Metal under warrant", "Owner’s asking price"],
      ["Delivery", "Warrant changes hands", "Whether bars leave storage"],
    ],
    sources: [
      rule,
      [
        "CME Group · The precious metals delivery process",
        "https://www.cmegroup.com/content/dam/cmegroup/markets/metals/files/the-precious-metals-delivery-process.pdf",
      ],
    ],
    related: ["silver2011", "london-fix"],
    extra: [
      "When exchanges change the silver rules",
      "/blog/when-exchanges-change-the-silver-rules",
    ],
  },
  {
    id: "london-fix",
    slug: "london-silver-fix",
    period: "1897–today",
    title: "Who sets the silver price in London?",
    question: "How did the London Silver Fix become the LBMA Silver Price?",
    summary:
      "London’s silver fixing began in 1897. Its successor is a daily auction starting at noon London time. The resulting price can reach investors who never place an order there.",
    sections: [
      [
        "Why a market needs a clock",
        "A mine ships concentrate under a contract priced against an agreed silver benchmark. The buyer and seller could argue about which dealer’s bid to use and which minute to choose. Instead they can write a date, a published price and a formula into the agreement. That saves negotiation and hands considerable power to whoever controls the reference process.",
        "London had an official silver benchmark in 1897, more than two decades before the first London gold fixing. The word “fix” meant settling on a reference price. Whether participants abused the process is a separate question that requires records of their conduct.",
      ],
      [
        "The handover in August 2014",
        "When the Silver Fixing Company announced it would wind down its role, contracts still needed a number the next business day. The old process ended on Thursday 14 August. On Friday 15 August the LBMA Silver Price took its place. The continuity of that daily number was itself a valuable service to dealers and their clients.",
        "Today ICE Benchmark Administration runs the electronic auction. LBMA supplies the benchmark name and publishes information about it. Distinguishing the organization that owns the benchmark from the administrator and the firms submitting orders makes it easier to ask who is accountable for a disputed result.",
      ],
      [
        "A round at noon",
        "Imagine bids for 800,000 ounces and offers for 500,000 at a proposed price. The excess demand is 300,000 ounces. If the imbalance exceeds the permitted tolerance, a higher trial price can draw out sellers or discourage buyers. Participants can revise quantities as the rounds progress.",
        "When the imbalance falls within the auction rules, the final price becomes the benchmark. The example uses invented quantities. The real auction concerns unallocated silver delivered in London, quoted in US dollars per troy ounce. A coin shop has a different product, location and cost base.",
      ],
      [
        "Who sees the order first?",
        "An investor whose fund values silver against the auction may have little direct access to it. An intermediary handling client interest can know something about the size and direction of that interest. That information advantage is a reason to demand conflict controls, audit trails and scrutiny of trades around the auction.",
        "To investigate a suspicious gap, line up timestamps in London time, check daylight saving and identify the COMEX delivery month. A later futures quote can move after the auction closes. Financing and storage can also put a future above a London spot benchmark even at the same instant.",
      ],
    ],
    columns: ["Price", "When", "What is being priced"],
    rows: [
      ["London benchmark", "Auction from noon", "Unallocated London silver"],
      ["COMEX SI", "During trading", "A specified delivery month"],
      ["Retail ask", "Dealer quote", "A particular coin or bar"],
    ],
    sources: [
      london,
      [
        "LBMA · Silver auction timing and administrator",
        "https://www.lbma.org.uk/prices-and-data/lbma-precious-metal-prices",
      ],
      [
        "IBA · Auction methodology discussion",
        "https://www.ice.com/publicdocs/LBMA_Gold_Silver_Prices_Questionnaire_Feedback_Statement_2024.pdf",
      ],
      report,
    ],
    related: ["funds", "comex"],
    extra: ["Where physical demand comes from", "/markets/physical-silver-demand-by-country"],
  },
  {
    id: "funds",
    slug: "how-silver-etfs-work",
    period: "2006–today",
    title: "Do silver ETFs hold physical silver? Inside SLV",
    question: "How do silver ETF creation and redemption work?",
    summary:
      "The iShares Silver Trust holds bullion. A retail shareholder can sell shares on the exchange, but collecting a bar from the vault requires rights a normal brokerage account does not confer.",
    sections: [
      [
        "One purchase, two possible stories",
        "You buy 100 SLV shares. The seller is a pension fund trimming its position. A broker matches the orders and the trade settles. The number of shares outstanding is unchanged. The custodian has no reason to touch a bar. A billion dollars of screen turnover could occur that way.",
        "Now imagine demand pushes the shares high enough above the value of the underlying metal to cover trading, financing and delivery costs. A dealer with the right agreement can source silver, deliver it to the trust and obtain newly issued shares to sell. That second transaction changes the size of the trust.",
      ],
      [
        "Who holds the key?",
        "SLV began in April 2006. Commonly grouped with silver ETFs, it is legally a grantor trust. Under its 2025 filing, only authorized participants can deal directly with the trust in baskets of 50,000 shares. On redemption the process runs in reverse. A large brokerage balance by itself does not make someone an authorized participant.",
        "A shareholder has a fractional beneficial interest in the net assets. A bar owner with direct possession can hand over a specific piece of metal without waiting for a trading venue, a dealer agreement or a custody chain. Those differences become most interesting on the day an intermediary stops functioning.",
      ],
      [
        "How to read the vault language",
        "Allocated silver is identified to the account in specific bars. An unallocated balance is a claim for a quantity of metal. The annual filing describes an arrangement allowing up to 1,100 ounces unallocated at the end of a business day. Calling the entire trust unallocated on that basis would misread the disclosure.",
        "For a serious check, match the dates of the bar list, custody information and financial statements. Compare reported ounces with outstanding shares and look for changes in the ratio. An inventory list can support a holdings claim. It cannot grant an individual redemption rights that the trust documents withhold.",
      ],
      [
        "Why ounces per share can shrink",
        "The sponsor fee in the 2025 filing accrues at an annual rate of 0.50% of net asset value. The trustee can sell silver to cover expenses. A holder can keep the same number of shares while the metal represented by each share gradually falls.",
        "The same filing uses the LBMA Silver Price for daily valuation. A US share quote later in the day may incorporate hours of fresh information. Before declaring a spectacular premium, check the valuation clock. And before extending these conclusions to another silver product, read its mandate. A futures fund can get exposure without running this vault operation.",
      ],
    ],
    columns: ["2025 share activity", "Shares", "50,000-share baskets"],
    rows: [
      ["Issued", "411.6 million", "8,232"],
      ["Redeemed", "337.6 million", "6,752"],
      ["Net change", "+74 million", "+1,480"],
    ],
    sources: [report, london],
    related: ["london-fix", "comex"],
    extra: [
      "When a paper dollar could be redeemed in silver",
      "/history/silver/silver-certificate-vs-federal-reserve-note",
    ],
  },
  {
    id: "cases",
    slug: "silver-price-manipulation",
    period: "2008–2025",
    title: "Is the silver price manipulated? Evidence from court",
    question: "What do silver spoofing convictions actually prove?",
    summary:
      "Traders used deceptive orders in silver futures. The court record establishes deliberate misconduct. A permanent ceiling on the silver price is a much bigger claim to test.",
    sections: [
      [
        "The order that was meant to disappear",
        "Imagine a trader wants to buy ten silver contracts. He places a genuine bid, then posts a much larger offer above the market. Other traders see apparent selling pressure. Someone lowers an asking price and the trader gets his purchase. He cancels the large offer. The apparent supply has done its job without selling an ounce.",
        "Reverse the sides and a seller can create the appearance of demand. This is a simplified illustration. Real orders are cancelled for legitimate reasons every second. The evidence that matters is the trader’s intention when the order went in, the sequence of trades and the pattern across repeated episodes.",
      ],
      [
        "What happened on the JPMorgan desk",
        "The US Justice Department described tens of thousands of deceptive sequences involving gold, silver, platinum and palladium futures on the JPMorgan precious metals desk. Its account places the conduct between approximately May 2008 and August 2016. The aggregate count covers all four metals.",
        "Gregg Smith and Michael Nowak were sentenced in 2023. In August 2025 the Seventh Circuit affirmed the judgments on appeal. For anyone told that sophisticated traders could never use the futures order book to deceive other market participants, that record is a powerful answer.",
      ],
      [
        "Where the $920 million went",
        "JPMorgan’s 2020 deferred prosecution agreement covered precious metals and US Treasury markets. The total included a criminal penalty, disgorgement and compensation. Describing the whole amount as a silver fine would give a critic an easy way to dismiss a much stronger case.",
        "The government subsequently said the bank had fulfilled its obligations and the court dismissed the corporate case in 2024. The corporate agreement and the convictions of individuals followed different legal paths. A dismissal after compliance does not erase the trading sequences described at trial.",
      ],
      [
        "The question a conviction leaves open",
        "A trader can extract money by nudging a price for seconds. A durable suppression theory needs an explanation for how the effect survives the order’s cancellation, why it keeps pointing down and who finances the exposure when buyers demand metal. A criminal verdict gives us no reliable dollar figure for where silver would otherwise trade.",
        "My objection to the comforting version of this story is simpler. The public sees a price with millisecond precision. It takes years of investigation to learn whether the liquidity behind it was genuine. Anyone defending the integrity of that market should welcome better order-level scrutiny, especially when the firms handling customer business can also benefit from short-term price moves.",
      ],
    ],
    columns: ["Claim", "Evidence", "Limit"],
    rows: [
      ["Deceptive orders", "Trial record and appeal", "Specific actors and conduct"],
      ["$920.2 million", "Corporate agreement", "Multiple markets combined"],
      ["Permanent cap", "Would require sustained directional impact", "Unproven by these cases"],
    ],
    sources: [
      filing,
      [
        "Seventh Circuit · United States v. Nowak et al., 20 August 2025",
        "https://law.justia.com/cases/federal/appellate-courts/ca7/23-2846/23-2846-2025-08-20.html",
      ],
      [
        "DOJ · JPMorgan agreement, payment breakdown and case disposition",
        "https://www.justice.gov/criminal/criminal-vns/case/jpmorgan-chase-co-deferred-prosecution-agreement",
      ],
    ],
    related: ["comex", "silver2011"],
    extra: ["The Hunt brothers and Silver Thursday", "/history/silver/silver-thursday"],
  },
];
export const shareFlows = [
  ["2023", 167.25, 196.8],
  ["2024", 293.55, 261.6],
  ["2025", 411.6, 337.6],
] as const;
