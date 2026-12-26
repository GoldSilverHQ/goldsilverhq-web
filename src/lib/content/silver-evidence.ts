import type { records } from "./silver-sources.ts";
export { records } from "./silver-sources.ts";
export const trades = [
  {
    day: "1 April 2009",
    name: "Jordan",
    section: 37,
    real: "Buy",
    qty: 17,
    price: "$13.065",
    fake: "Sell",
    size: 278,
    level: "$13.070",
    initial: 3,
    steps: [
      [
        "09:29:20.263",
        "Jordan enters a 17-contract iceberg bid. Three contracts trade before the large offer appears.",
      ],
      ["09:29:24.529", "One offer to sell 278 contracts appears a half-cent above his bid."],
      ["+18 ms", "The remaining 14 purchases begin to fill. All 17 ultimately trade."],
      ["Last fill +1.840 s", "Jordan cancels all 278 offered contracts. None sold."],
    ],
  },
  {
    day: "27 May 2008",
    name: "Smith",
    section: 35,
    real: "Sell",
    qty: 7,
    price: "$17.575",
    fake: "Buy",
    size: 91,
    level: "$17.555–17.565",
    initial: 0,
    steps: [
      ["09:39:56.313", "Smith enters a genuine offer to sell seven contracts."],
      [
        "09:40:06.041",
        "He begins placing 13 bids for seven contracts each at several prices below his offer.",
      ],
      ["09:40:08.266", "His genuine sales begin to fill. All seven ultimately trade."],
      [
        "09:40:09.935",
        "Cancellations begin 267 ms after the final sale. All 91 bid contracts are cancelled.",
      ],
    ],
  },
] as const;
export const fills = [
  ["Gregg Smith", 79.11, 0.18],
  ["Michael Nowak", 90.11, 0.22],
] as const;
export const payments = [
  ["Monetary penalty", 436431811],
  ["Victim compensation", 311737008],
  ["Disgorgement", 172034790],
] as const;
export const total = payments.reduce((sum, [, n]) => sum + n, 0);
export type EvidenceSection = {
  id: string;
  label: string;
  title: string;
  refs: (keyof typeof records)[];
  paragraphs: string[];
};
export const chapters: EvidenceSection[] = [
  {
    id: "orders",
    label: "The orders",
    title: "The seller who wanted to buy",
    refs: ["orders", "rules"],
    paragraphs: [
      "At 9:29 on the morning of April 1, 2009, a trader named Christopher Jordan was trying to buy silver. Three contracts had gone his way. He still wanted fourteen more. Then, on the same screen, he offered to sell 278.",
      "That offer was nearly twenty times the size of the purchase he had left to make. At 5,000 troy ounces per standard contract, it represented 1.39 million ounces of silver. Anyone watching the market had a very good reason to ask what this enormous seller knew.",
      "The seller knew he wanted to buy.",
      "Eighteen milliseconds after his offer appeared, the remaining purchases began to go through. Jordan got all fourteen. Less than two seconds after the final fill, the offer to sell 278 contracts disappeared. All of it. The source for this account is paragraph 37 of the statement of facts attached to JPMorgan’s deferred prosecution agreement with the US Department of Justice.",
      "You can spend an afternoon debating whether the silver market is rigged. You can also spend five minutes with that document and come away with a much better question. What was the person on the other side of Jordan’s trade entitled to believe about the offer he could see?",
      "The answer matters to anyone who uses a quoted silver price to make a decision. A refiner may be pricing a hedge. A dealer may be deciding what to pay for a shipment. Each relies on other people being willing to transact at the prices and in the sizes they display. That willingness is precisely what the trader was faking.",
    ],
  },
  {
    id: "direction",
    label: "Both directions",
    title: "The case for suppression meets a seller",
    refs: ["orders", "order"],
    paragraphs: [
      "The most awkward page in the file for a silver bull is a couple of paragraphs earlier. On May 27, 2008, Gregg Smith wanted to sell seven silver futures at $17.575 an ounce. He placed a series of bids below that price. Thirteen orders of seven contracts each made it look as though buyers wanted another 91 contracts.",
      "All seven of his sales went through. He began pulling the bids 267 milliseconds after the last sale. The statement says he had intended to create the impression of demand and push prices higher. Someone looking for silver could see a crowd of apparent buyers just below Smith’s offer. Waiting for a cheaper price suddenly looked riskier.",
      "That episode deserves a place beside Jordan’s. If I show you only the 278 contracts offered for sale, I can put together a persuasive story about a bank leaning on silver. If I show you only the 91 contracts bid, I can tell the opposite story. The same source contains both.",
      "Two examples cannot tell us which direction dominated across the desk. A hundred small upward moves might be outweighed by one very large downward move. Trading during a quiet overnight session might matter more than trading into a crowded US opening. Counting incidents without measuring their effect leaves the central question unanswered.",
      "The CFTC went further than saying the traders had bad intentions. Its 2020 findings say JPMorgan traders did cause artificial prices in many instances across the markets covered by its order. That is a serious finding. The regulator did not give us a running estimate of the number of dollars missing from each ounce of silver.",
    ],
  },
  {
    id: "intent",
    label: "The trial",
    title: "Why a cancelled order is such a difficult piece of evidence",
    refs: ["court", "orders"],
    paragraphs: [
      "Suppose a dealer is prepared to buy silver at $30.00. A customer phones to say a shipment will be late. The dealer has less metal to hedge than expected and pulls the bid. On a chart of cancelled orders, that perfectly sensible change of mind can look like misconduct.",
      "Intent at the moment of entry makes the difference. Someone willing to trade can change their mind. A spoofer wants the market to react to a commitment they already plan to withdraw. The order can still be hit in the meantime. That risk helps explain some of the most revealing testimony in the case.",
      "An iceberg order introduces another complication. A trader with a large genuine order may show only a fraction of it at a time. That lets someone trade without advertising their entire position. In the Jordan example, seventeen was the total quantity he wanted. We should be careful about drawing seventeen contracts on a screen and claiming that everybody saw them.",
      "At trial, Smith and Michael Nowak argued that their trading could have an innocent explanation. The prosecution had to put the electronic records next to evidence of what the traders meant to do. The appeals court’s account gives us an unusually useful look at how the two kinds of evidence fit together.",
      "Finance professor Kumar Venkataraman compared how often contracts actually traded on the two sides. In the selected episodes, the genuine orders frequently found counterparties. The orders identified as spoofs almost never did. The figures below come from the opinion’s discussion of trial evidence. They cover precious metals and cannot be read as a survey of all silver trading.",
      "Now consider what a trader does when a supposedly unwanted execution happens. Christian Trunz, who described Smith as a mentor, testified that he once saw Smith throw his glasses at a screen after an order meant to be cancelled actually traded. John Edmonds testified about learning the practice on the desk. Both men had admitted misconduct themselves. A jury had reasons to scrutinize their incentives as well as their memories.",
      "A bad temper proves very little on its own. A lopsided fill rate can have innocent explanations too. But the odds of an innocent explanation look different when a witness describes the strategy, the timestamps line up with that account, and the same pattern keeps recurring. That combination is much harder to dismiss than a screenshot of a sell wall.",
    ],
  },
  {
    id: "oversight",
    label: "Oversight",
    title: "Seven thousand hours and a closed investigation",
    refs: ["inquiry", "order", "orders"],
    paragraphs: [
      "On September 25, 2013, the Commodity Futures Trading Commission announced that it had closed its investigation into the silver markets. Its enforcement staff had spent more than 7,000 hours on the matter. The agency said the evidence and law available at the time gave it no viable basis to bring a case.",
      "Read the complaints summarized in that release. People were asking why retail silver products could get more expensive while futures failed to follow. Others pointed to large short positions and suspected that a handful of traders were keeping the price down. The agency said it had examined trading across physical markets, futures, swaps and options and interviewed witnesses.",
      "Here is the part I find hard to swallow. The Jordan and Smith transactions we have just walked through had already happened. A reader who took comfort from the closure in 2013 would have had no idea that years later a major bank would sign its name to an account of those very trades.",
      "One more silver episode in the agreement is dated January 14, 2014. By then the inquiry had been closed for several months. A trader had bought ten of the twenty contracts he wanted at $20.415. He offered a hundred at $20.425. The last ten purchases began filling 98 milliseconds later. He cancelled the hundred shortly after the final fill.",
      "The chronology does not establish that the CFTC had those earlier order records in a usable form in 2013. Nor does it show that the staff ignored evidence in front of them. The 2013 inquiry and the later enforcement action asked partly different questions. One can miss a recurring trading practice while correctly rejecting a particular theory about a concentrated short position.",
      "Still, an agency that tells us how many hours it spent looking invites a follow-up. How many episodes could its surveillance actually detect? What could it match to a trader, a customer order and a subsequent cancellation? Without those answers, the staff-hour count measures effort. It tells a saver very little about the chance that the next false order will be caught.",
      "The bank had questions of its own to answer. In 2020 the CFTC identified internal alerts, inquiries from the exchange and the regulator, and allegations from within the firm. It found that J.P. Morgan Securities failed to supervise adequately. That finding makes it difficult to explain the entire affair as a few clever traders outwitting everyone around them.",
    ],
  },
  {
    id: "money",
    label: "The settlement",
    title: "Where the $920 million went",
    refs: ["resolution", "order", "sentence", "court"],
    paragraphs: [
      "Imagine that you sold a thousand ounces of silver in 2009. You read that JPMorgan agreed to pay more than $920 million and wonder how much of that amount belonged to people like you. The headline alone cannot get you within a mile of an answer.",
      "The agreement covered two schemes. One involved precious metals futures, including gold, silver, platinum and palladium. The other involved US Treasury markets. The dollar figure combines a monetary penalty, money taken back from the firm and compensation for victims. Only the last of those three categories is a compensation figure.",
      "The Justice Department and the CFTC both announced relief of roughly the same size. Adding their headlines together would count money twice. The coordinated resolutions included credits for overlapping payments. Even the compensation amount gives no clean estimate of losses suffered by silver holders across the world.",
      "There is a more basic problem with trying to divide it by ounces. A long-term holder might have watched the market move without trading a thing. A dealer might have bought and sold within a few seconds of a deceptive order. A third party might have benefited from a price distorted in its favor. Their exposure to the same episode was different.",
      "Keep the bank’s legal outcome separate from the traders’ outcomes. The corporate deal was a deferred prosecution agreement. The Justice Department said JPMorgan fulfilled its obligations. In March 2024 the court granted the government’s request to dismiss the corporate case with prejudice.",
      "Smith and Nowak went to trial. The jury convicted them on the substantive counts and acquitted them on the conspiracy charges. In 2023 Smith received a two-year prison sentence. Nowak received a year and a day. On August 20, 2025, the Seventh Circuit affirmed the judgments in the appeals by Smith, Nowak and Jordan.",
      "One argument on appeal gets to the heart of the affair. If you got the very futures contract you agreed to buy, at the exact price you accepted, what were you cheated out of? The court rejected the defense. The apparent willingness of other people to trade can be material to your decision to part with money in the first place.",
    ],
  },
  {
    id: "scale",
    label: "Price impact",
    title: "How much did it cost the person on the other side?",
    refs: ["rules", "orders", "court"],
    paragraphs: [
      "A standard COMEX silver future represents 5,000 troy ounces. The smallest ordinary price increment on an outright trade is half a cent per ounce. That puts $25 between adjacent prices on one contract. Multiply by fourteen contracts and the gap is $350.",
      "Why fourteen? Those were the purchases Jordan still had to make when the large offer appeared. His bid was $13.065. The offer he posted on the other side was $13.070. A trader in a hurry to sell might have looked at the queue of 278 contracts and decided that waiting for a buyer to pay the higher price was hopeless.",
      "Now remove the offer from the story. Would that seller have waited? Would another buyer have arrived a millisecond later? Perhaps the very same trade would have gone through anyway. The agreement gives us the prices, sizes and sequence of events. It cannot replay the morning with one order removed.",
      "The calculator below lets you change the assumed difference between the observed execution and the price that might have been available in a clean market. Start at zero. Then move the assumption by a single tick. The distance between the two answers is a measure of how much work one assumption is doing.",
      "A trader can gain something even if the price barely moves. He might get to the front of a decision that would otherwise have gone to someone else. A fill now can remove the risk of carrying an unwanted position through the next announcement. An exclusive focus on the closing price misses the value of getting the trade done at all.",
    ],
  },
  {
    id: "physical",
    label: "Physical silver",
    title: "The coin shop and the futures screen",
    refs: ["inquiry", "rules", "storage", "london"],
    paragraphs: [
      "The silver investor who raised the alarm about retail prices in 2008 deserves a fair hearing. Imagine walking into a coin shop, seeing every tray picked clean and being told by a financial news presenter that silver is down on the day. Which price would you believe?",
      "I would ask the dealer for two prices. How much will he charge me for a tube of coins right now? How much will he pay me for an identical tube if I walk back in with one? The distance between those quotes tells me something about the cost of transacting locally. The relationship of both quotes to wholesale silver tells me something else.",
      "Take a hypothetical one-ounce coin. Yesterday the wholesale reference was $30 and the dealer asked $33. Today the reference is $29 and the dealer wants $35. The premium has doubled from $3 to $6. A buyer opening a wallet is right to say that silver got more expensive. A trader looking at the wholesale quote is equally right to say it fell.",
      "That gap might start at the mint, the wholesaler, the delivery company or the shop itself. A futures delivery can transfer ownership of five large bars through a warehouse warrant. Turning those bars into thousands of finished coins requires production capacity, time and distribution. The market can have ample bars in one location and a genuine shortage of coins in another.",
      "A more troubling signal would be an unusual premium for the same grade of wholesale metal, deliverable in the same place at the same time, that persisted after allowing for the cost of moving and financing it. Even then I would want to know whether a buyer could actually execute at the advertised prices. A stale website quote is cheap evidence.",
      "This is also why comparing a London auction result with a US futures quote hours later can lead you astray. Before looking for a discrepancy, match the clock, the metal, the currency, the settlement terms and the delivery date. Only then have you earned the right to call the residual gap a puzzle.",
    ],
  },
  {
    id: "shorts",
    label: "Paper claims",
    title: "How many paper ounces are chasing one bar?",
    refs: ["storage", "rules", "margin"],
    paragraphs: [
      "The most popular calculation in this debate starts with open interest. Multiply the number of outstanding standard contracts by 5,000. Divide the result by the registered ounces in exchange warehouses. A large number makes a dramatic headline. What obligation does it actually describe?",
      "Imagine a warehouse with ten million registered ounces and a futures market with 20,000 outstanding contracts. The ratio is ten to one. The numerator includes contracts for different delivery months. Some will be closed before delivery. Others will be replaced by positions further out. The calculation puts every potential claim at the warehouse door on the same morning.",
      "The denominator has its own problems. Registered metal already has a warrant. Eligible metal meets exchange requirements but does not have a warrant outstanding. Its owner might make it available at a better price or refuse to sell at any price on offer. Even registered metal belongs to someone. A warehouse inventory report is a poor substitute for a list of willing sellers.",
      "That cuts both ways. A critic can exaggerate imminent demand by treating all open interest as a delivery request. An exchange defender can exaggerate supply by assuming every qualifying ounce will immediately come to market. I would rather see the expiring month tracked alongside delivery notices, changes in registered and eligible balances, actual withdrawals and the cost of obtaining metal promptly.",
      "The rules themselves deserve examination too. In May 2011, CME raised the speculative initial requirement on a standard silver contract from $16,200 to $18,900 and then to $21,600. An exchange concerned about failure has a reason to require more collateral during violent moves. The financial burden still lands very differently on someone losing cash and someone collecting it.",
      "That is a real exercise of institutional power. It belongs in an argument about who gets to stay in a leveraged market when volatility explodes. Calling every margin increase spoofing would obscure the difference between a published rule whose distributional effects we can examine and an order designed to deceive.",
    ],
  },
  {
    id: "verdict",
    label: "The verdict",
    title: "What would convince me of a lasting price ceiling?",
    refs: ["order", "court", "orders"],
    paragraphs: [
      "The strongest version of the suppression argument deserves a test on its own terms. A series of short-lived interventions could have long-lived effects if they repeatedly struck at moments that determined other transactions. A benchmark, an option threshold or a wave of forced sales could transmit a brief disturbance beyond the original trade.",
      "The JPMorgan statement of facts even contains a useful warning about incentives around thresholds. Paragraph 48 describes a $5 million exposure tied to a London fixing. The metal in that example was gold. It shows why the time and level of a particular print can matter enormously to a dealer. Presenting it as a documented silver price cap would quietly switch metals in the middle of the argument.",
      "For silver, I would begin by defining the claim before looking at a chart. Which price was held down? Over what dates? By how much? A claim that orders distorted a particular settlement on a particular Friday is much easier to investigate than a claim that every ounce sold for decades was systematically cheap.",
      "Next I would want the entire set of relevant episodes, including the ones that pushed up. Compare the behavior of quotes and executions with similar periods of ordinary trading. Match the time of day, volatility, depth and important announcements. Measure the effect after a second, after a minute, at settlement and on the next trading day. Publish the failures as well as the successes.",
      "I would also ask who benefited after taking the rest of the position into account. A bank short futures may have metal in inventory, an offsetting customer exposure or options whose value changes abruptly at a threshold. A short position gives us one side of a balance sheet. An inference about motive built on that alone is fragile.",
      "Finally, follow the physical market. If a buyer could repeatedly obtain wholesale silver below a sustainable price, where did the metal go? Who was willing to supply the next bar? How did inventories, delivery terms and physical premiums respond? A serious theory needs room for hoarding, financing constraints and slow arbitrage. It also needs a point at which the evidence would force its author to change their mind.",
      "My own conclusion starts with the speed of the two systems. In one of the recorded silver trades it took eighteen milliseconds for purchases to start filling after the deceptive offer. It took more than a decade for the public to read the bank’s account of that morning. The people who rely on these prices every day have a legitimate complaint about that gap.",
      "Yes, silver futures have been manipulated. Anyone who still dismisses the entire subject as a fantasy owes readers an explanation of the orders, the testimony and the convictions. Anyone selling you a precise “true price” of silver on the strength of those convictions owes you the missing calculation. I would ask both of them to show their work.",
    ],
  },
];
