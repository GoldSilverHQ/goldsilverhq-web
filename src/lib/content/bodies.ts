export type Callout = { label: string; paragraphs: string[] };
export type SectionTable = { caption?: string; headers: string[]; rows: string[][] };
/**
 * Mid-article figure layout (opt-in). Omit `layout` to keep the legacy stacked
 * figure. Setting `layout` also enables click-to-enlarge lightbox unless
 * `lightbox` is explicitly false.
 *
 * Assets should keep their **natural aspect ratio** (full coin plates, painting
 * proportions). Do not feed 5:2 hero crops into body figures — heroes stay on
 * `ArticleHeroImage`.
 *
 * - `breakout` — full prose-column width (panoramas / maps)
 * - `inset` — narrower centered plate (coins, detail plates)
 * - `float-start` / `float-end` — text-wrap on desktop; stack on mobile
 */
export type SectionFigureLayout = "breakout" | "inset" | "float-start" | "float-end";

export type SectionFigure = {
  src: string;
  alt: string;
  caption: string;
  credit?: string;
  width?: number;
  height?: number;
  /** Composition relative to the prose column. */
  layout?: SectionFigureLayout;
  /**
   * Where the figure sits inside the section:
   * - `end` (default) — after all paragraphs (legacy)
   * - `start` — after the heading, before paragraphs (best for float wrap)
   * - number — after that many leading paragraphs
   */
  placement?: "start" | "end" | number;
  /** Click-to-enlarge lightbox. Defaults to true when `layout` is set. */
  lightbox?: boolean;
};
export type Section = {
  heading: string;
  paragraphs: string[];
  list?: string[];
  callout?: Callout;
  table?: SectionTable;
  /** Mid-article figure — not the Querformat titlebild/hero. */
  figure?: SectionFigure;
};

const johnLaw: Section[] = [
  {
    heading: "",
    paragraphs: [
      "On the rue Quincampoix in late **1719**, Paris priced a dream: Mississippi Company shares that multiplied while Banque Royale notes poured into the same crowd. Rentiers, servants, and foreign visitors pressed for subscriptions. Coin still mattered in the till. For a season, paper and equity felt like the same fortune.",
      "John Law’s System fused a note-issuing bank with a rising colonial trading company under the Regency of Philippe d’Orléans. In **1719–1720** notes and shares inflated together. The bust of **1720** was a paper-and-shares collapse under a court seeking relief from war debt.",
    ],
  },
  {
    heading: "A Scot at the Regent’s table",
    paragraphs: [
      "John Law (**1671–1729**) was a Scottish financier and monetary theorist. He argued that carefully issued paper, tied to sound assets and trade, could expand credit beyond scarce coin. After exile and years on the Continent, he gained the ear of the French Regent in the years after Louis XIV’s death.",
      "France carried heavy public debts from long wars. Tax revenues strained. Coin was hoarded or exported when confidence slipped. Law offered a modern-sounding fix: a bank that issued notes, and a company that could absorb state debt while developing colonial trade around the Mississippi basin and Louisiana.",
      "His early proposals stressed order, reserves, and commerce — a reform of credit, not a carnival from day one. Political need and market mania then outran those restraints. The System grew by stages — bank notes, company shares, debt conversion, monopoly privileges — until the pieces locked together and broke.",
    ],
    figure: {
      src: "/images/history/banks-paper/john-law/john-law-portrait-1720.jpg",
      alt: "Full-length engraved portrait of John Law in a long wig and coat, standing on a terrace above a garden.",
      caption: "John Law as Controller General of Finances, 1720 — engraved portrait.",
      credit: "CC0 — Rijksmuseum (RP-P-OB-60.539).",
      width: 930,
      height: 1400,
      layout: "float-start",
      placement: "start",
    },
  },
  {
    heading: "Bank notes and company shares",
    paragraphs: [
      "In **1716** Law founded the Banque Générale. It was later reorganized as the Banque Royale when the crown took a closer grip. The bank issued notes payable in coin under stated rules. Those notes circulated as a convenient claim on metal, not as metal itself.",
      "Alongside the bank stood the company later known as the Mississippi Company — first the Compagnie d’Occident, then the Compagnie des Indes after mergers with other trading privileges. It held rights over colonial trade and related monopolies. The state used the company to refinance debt. Creditors were steered into shares instead of older claims on the treasury.",
      "The two instruments were different. A bank note promised to pay in coin, subject to the bank’s rules and reserves. A share was ownership in the company, priced in the market and fed by dividends, privileges, and speculation. Law’s danger was fusion. When the same political machine pushed both, a rise in shares felt like proof that notes were sound — and plentiful notes made shares easier to bid up.",
    ],
    figure: {
      src: "/images/history/banks-paper/john-law/banque-royale-10-livres-1720.jpg",
      alt: "Handwritten-style printed bank note for ten livres tournois, dated Paris, 1 January 1720, with three signatures.",
      caption: "Ten livres tournois, 1 January 1720: the bank “promises to pay the bearer on sight” in silver coin.",
      credit: "CC0 — Musée Carnavalet, Paris Musées.",
      width: 1280,
      height: 757,
      layout: "float-end",
      placement: "start",
    },
  },
  {
    heading: "How the bubble inflated",
    paragraphs: [
      "Through **1719** the company’s privileges widened. Debt-conversion schemes pulled more rentiers into shares. Share prices rose with extraordinary speed. New issues and subscriptions absorbed paper wealth that had nowhere else to go under the Regent’s policy mix.",
      "Note issue expanded as the System tried to keep credit easy and share markets firm. Luxury spending rose in Paris. Speculators crowded the rue Quincampoix. Foreign visitors described a city obsessed with subscriptions and price talk.",
      "Metal moved the wrong way for a durable note system. Coin and bullion were drawn into the whirl, then driven out as people preferred to hold or export hard money while spending the paper. When confidence is high, notes displace coin in daily use. When confidence cracks, coin leaves circulation or leaves the country. The note becomes a claim on a thinning reserve. Law’s System leaned on confidence longer than on metal.",
      "Peak mania sits in late **1719** and early **1720**. Prices that had multiplied then struggled to find new buyers. Controls on coin, forced relations between notes and shares, and shifting decrees signaled strain rather than mastery. Peak and bust belong to that narrow window.",
    ],
    figure: {
      src: "/images/history/banks-paper/john-law/rue-quincampoix-1720.jpg",
      alt: "Engraving of a narrow Paris street packed with a jostling crowd of share dealers beneath tall houses and shop signs.",
      caption: "“Rue Quinquempoix en l’année 1720” — the share crowd, as reprinted in the Dutch satire collection Het Groote Tafereel der Dwaasheid.",
      credit: "CC0 — Rijksmuseum (RP-P-OB-83.520).",
      width: 1600,
      height: 1104,
      layout: "breakout",
      placement: 2,
    },
  },
  {
    heading: "The collapse of 1720",
    paragraphs: [
      "In **1720** the System broke. Share prices fell from their peak. Bank notes lost credibility as convertibility and coin rules shifted under emergency decrees. Holders who could fled into metal and foreign exchange. Shops relearned to distrust paper that had been mandatory or privileged only weeks before.",
      "Law’s political protection evaporated as losses spread through the rentier class and the court. He left France. The Regency was left with ruined paper fortunes and a long memory of “paper systems.” Later French politics would invent new paper under new names. The **1720** scar remained part of public caution.",
      "What had inflated as a joint note-and-share machine deflated as both legs failed together. The Banque Royale’s paper could not be defended once the company’s equity story died and coin fled.",
    ],
  },
  {
    heading: "A short timeline",
    paragraphs: ["Bank, company, mania, bust — in that order."],
    list: [
      "**1716:** Banque Générale founded; notes payable in coin under stated rules.",
      "**1717–19:** Compagnie d’Occident / Mississippi privileges widen; debt conversion into shares.",
      "**1718–19:** Banque Royale; note issue and share demand reinforce each other.",
      "**Late 1719–early 1720:** Share mania peaks on the rue Quincampoix.",
      "**1720:** Collapse — share crash, strained convertibility, flight into metal; Law leaves France.",
      "**1729:** Law dies in Venice.",
    ],
  },
  {
    heading: "What the Regency left behind",
    paragraphs: [
      "Law’s **1720** leaves a narrow lesson. Fusing a note-issuing bank with a rising equity story can inflate both until metal drains and confidence snaps. The Mississippi Bubble was paper and shares under Regency debt politics, and it broke in a single year.",
      "France remembered. For most of the century the word *banque* carried the smell of the rue Quincampoix. When the Revolution needed money seventy years later, it issued [assignats](/history/banks-paper/assignats) tied to confiscated church and émigré land rather than to a trading company — a different paper, under a different regime, that failed on its own terms.",
    ],
  },
];

const panic1907: Section[] = [
  {
    heading: "",
    paragraphs: [
      "On **22 October 1907**, depositors lined Fifth Avenue at the Knickerbocker Trust Company and kept lining up until the till could not meet the crowd, so the trust suspended payments. Within two days call money — the overnight credit that clears Wall Street — spiked toward twenty-five percent and higher, and the New York Stock Exchange nearly shut for want of cash to settle trades. Gold still defined the dollar. What failed was cash at the door.",
      "The run sat on New York trust companies, and private bankers led by J. Pierpont Morgan’s group organized emergency support because no public central bank existed to lend. The Federal Reserve did not cause that October. Congress created the Fed afterward, in **1913**, because the panic had shown how thin the country’s crisis plumbing was.",
    ],
  },
  {
    heading: "How the run began",
    paragraphs: [
      "The week had already cracked around a failed copper corner linked to F. Augustus Heinze and Charles Morse, so banks and trusts tied to those names looked weak. Depositors did not wait for slow audits. They wanted notes they could spend that day.",
      "Knickerbocker’s suspension turned fear into a route map. Runs moved to other trusts and into the call-money market that funded broker loans, and once a crowd forms, payment slows and rumor names the next door. Without a backstop that can lend against good assets, solvent firms can fail for lack of cash in the hour they need it.",
      "That is ordinary panic mechanics, which is why the episode still matters. The United States had no standing public lender of last resort with a legal duty to supply emergency liquidity to the whole banking field. Metal still settled contracts in the wider monetary order. Access to cash at the point of panic did not.",
    ],
    figure: {
      src: "/images/history/20th-century/panic-1907-fed/knickerbocker-trust-c1904.jpg",
      alt: "Photograph of a white columned bank building on a Fifth Avenue corner, with the tall Waldorf-Astoria hotel behind it.",
      caption: "The Knickerbocker Trust Company on Fifth Avenue, beside the Waldorf-Astoria, about 1904.",
      credit: "Public domain — Detroit Publishing Co., Library of Congress (LC-DIG-det-4a11677).",
      width: 826,
      height: 1024,
      layout: "float-end",
      placement: "start",
    },
  },
  {
    heading: "Why the trusts were the weak point",
    paragraphs: [
      "National banks in New York belonged to the Clearing House, so members could pledge good paper and borrow cash overnight through that club. Trust companies took deposits and made loans, but many sat outside the Clearing House and had no automatic seat at the table that recycled liquidity during a run.",
      "That gap decided who survived the first days. When Knickerbocker’s condition looked bad, Clearing House support was refused and the line moved to other trusts. Institutions inside the club had a path to emergency cash. Trusts outside it became the panic’s weak point.",
      "Trusts had grown quickly in the years before 1907, offering deposit-like liabilities and competing for business that looked like banking, while regulation and mutual aid did not keep pace. In a calm year the gap stayed invisible. In October it became the map of the crisis.",
      "So 1907 is not a story that “gold failed.” Metal still defined the monetary unit. The plumbing failed, because trusts held large runnable liabilities without the same mutual support that national banks could tap through the Clearing House.",
    ],
  },
  {
    heading: "A private last resort",
    paragraphs: [
      "In the crisis weeks Morgan’s library at 219 Madison Avenue became a private command post, where bankers met, books were checked, and pools were pledged. Some firms received support. Knickerbocker stayed closed. Gold imports and Treasury deposits helped at the margins.",
      "None of this needs a hero. A private coalition acted as a temporary last resort because statute had not built one, and that fact later shaped the politics of reform. A country that had needed one man’s library to keep the Exchange open was ready to argue for a public facility, even if it argued for years about who should control it.",
    ],
  },
  {
    heading: "A short timeline, 1907–1913",
    paragraphs: ["The Fed came after the panic, not before it."],
    list: [
      "**Early October 1907:** Copper speculation tied to Heinze and Morse breaks; linked banks and trusts look fragile.",
      "**22 October 1907:** Knickerbocker Trust faces a run and suspends payments.",
      "**23–24 October 1907:** Runs spread among trusts; call money spikes; the Exchange nearly closes.",
      "**Late October 1907:** Morgan’s group and allied banks organize pools to support solvent firms, steady trust runs where possible, and keep the market open.",
      "**May 1908:** Aldrich-Vreeland Act allows emergency national-bank notes against broader collateral and creates the National Monetary Commission.",
      "**November 1910:** Senator Nelson Aldrich and a small group meet on Jekyll Island, Georgia, to draft a reserve-association plan. That meeting is design folklore, not a statute.",
      "**1912–1913:** Pujo hearings attack the “Money Trust”; political wrapping of reform shifts toward regional reserve banks.",
      "**23 December 1913:** President Woodrow Wilson signs the Federal Reserve Act.",
    ],
  },
  {
    heading: "What Congress built afterward",
    paragraphs: [
      "Aldrich-Vreeland (**1908**) was the first legislative answer. Groups of national banks could issue emergency currency against assets other than only government bonds, and the same law funded a National Monetary Commission to study a permanent system.",
      "The commission toured Europe and studied banks that already had a legal last window. The Aldrich Plan that followed imagined a central reserve association with banker influence and elastic note issue, and public politics rejected a design that looked too much like Wall Street’s private club with a federal seal.",
      "The Federal Reserve Act of **1913** created regional Federal Reserve Banks and a federal board structure, so member banks could discount commercial paper and receive Reserve notes. The public brief was elastic currency and a lender of last resort for banks, which meant an October run would not have to depend on one private library.",
      "Jekyll Island was a drafting meeting in the commission years, not the law. The statute is the December 1913 Act. Morgan’s rescue was a private stand-in for a public facility that did not yet exist, and nobody at the time wanted the next October to depend on one man’s library again.",
    ],
  },
  {
    heading: "A lender built for the wrong year",
    paragraphs: [
      "The regional Reserve Banks opened in **November 1914**, by which time war had already closed the peacetime gold window across Europe. The Fed was designed for a trust-company run on Fifth Avenue, and it arrived in time for the [end of the classical gold standard](/history/20th-century/classical-gold-standard-end) — a different kind of crisis, on a different scale.",
      "The order of events runs one way. The Fed did not cause Knickerbocker’s run. Knickerbocker’s run helped make a Fed look necessary to Congress. Six years separate a crowd on the pavement from a signature at the White House, and in between sit a stopgap statute, a commission, a meeting on an island, and hearings on a Money Trust.",
    ],
  },
];


const weimar: Section[] = [
  {
    heading: "",
    paragraphs: [
      "In the autumn of **1923**, a German mark could buy less by the hour than it had bought that morning. Wages paid at noon were spent before supper, and café prices rose between the first course and the bill. By November a U.S. dollar — about **4.2 marks** before the First World War — was quoted at roughly **4.2 trillion paper marks**. Notes did not vanish. People stopped holding them and stopped pricing in them.",
      "The paper mark had been failing as money through **1922–23**, because war finance had removed the gold stop and Versailles had left a fiscal gap that the Reichsbank filled by creating marks against Treasury bills. The Ruhr occupation of **January 1923** turned that gap into a spiral. Printing was the channel. The spiral ended in mid-**November 1923**, when the **Rentenmark** was issued at **one trillion** paper marks to one and the press stopped financing the Treasury as before.",
    ],
  },
  {
    heading: "War finance without a stop",
    paragraphs: [
      "Germany paid for the First World War largely by borrowing and expanding the note issue, rather than by taxation on a wartime scale, and [gold convertibility ended with the war in 1914](/history/20th-century/classical-gold-standard-end). The mark kept its gold name and lost the stop that had made the name honest. By the armistice the stock of paper was already several times the pre-war circulation, so controlled wartime prices hid part of the pressure. The black market did not.",
      "Peace did not restore the old constraint. The republic inherited domestic war debt, social claims, and reparations payable in gold or in kind, and tax collection was too weak to cover them. The Reichsbank discounted Treasury bills — it created marks so the government could pay — and inflation was already visible in **1919–1921**. That was still ordinary, if severe, inflation.",
      "Hyperinflation is a later phase, roughly when prices rise about **50%** or more in a month, and Germany crossed that line in **mid-1922**. Once expectations broke, the fiscal problem and the money problem fed each other: tax arrived in marks worth less than when the liability was assessed, and the gap was closed with more paper. Real cash balances collapsed as velocity exploded, because nobody would hold the unit. That is the mechanical core, not a morality play about “Germans printing money.”",
    ],
  },
  {
    heading: "A short timeline, 1914–1923",
    paragraphs: ["Exact daily rates vary by series. The order does not."],
    list: [
      "**July 1914.** Gold convertibility ends for the war. The mark is still talked about as a gold unit. The public can no longer test that claim at the window.",
      "**1918–21.** Armistice, Versailles, visible inflation. The Reichsbank keeps discounting Treasury paper. A dollar is already tens of marks, not 4.2.",
      "**Mid-1922.** Monthly price rises cross the usual hyperinflation threshold. The dollar rate leaves the hundreds for the thousands. Confidence in the mark as a store of value is gone.",
      "**January 1923.** France and Belgium occupy the Ruhr after defaults on deliveries in kind. Berlin answers with passive resistance and pays for it in new notes.",
      "**Spring 1923.** A brief attempt to hold the exchange rate burns reserves and fails. From late spring the monthly rates move into hundreds, then thousands of percent.",
      "**Autumn 1923.** The paper mark dies as a unit of account. Contracts move to foreign currency, gold-marks as a unit of calculation, or barter.",
      "**15–20 November 1923.** The Rentenmark is issued. **One trillion paper marks = one Rentenmark.** The dollar is pinned at 4.2 in the new unit — the old parity under a new name. The press stops financing the Treasury as before.",
    ],
    figure: {
      src: "/images/history/20th-century/weimar-1923/milliarde-overprint-1923.jpg",
      alt: "Reichsbank 1,000-mark note of December 1922 with a red overprint reading “Eine Milliarde Mark” — one billion marks.",
      caption: "A 1,000-mark note of December 1922, overprinted in red in 1923 to read one billion marks.",
      credit: "Public domain (Reichsbank note, 1922/1923; copyright expired). Scan via Wikimedia Commons.",
      width: 1600,
      height: 1064,
      layout: "float-end",
      placement: "start",
    },
  },
  {
    heading: "The Ruhr and the final spiral",
    paragraphs: [
      "On **11 January 1923** French and Belgian troops occupied the Ruhr, Germany’s industrial core, and Berlin called for passive resistance: do not cooperate, because the Reich would cover wages. Production in the occupied zone fell and tax from the region dried up, so the wage and subsidy bill was met, again, by paper created through the Reichsbank.",
      "There was a short intervention in the foreign-exchange market in early 1923, and the reserves were not large enough to hold it. When support ended, the slide resumed. By autumn, wholesale prices could rise on the order of **20% in a day** at the peak. At that speed the “money supply” is not a stock anyone holds. It is a hot potato. C. H. Bresciani-Turroni’s contemporary account is still the place historians send readers for the monthly tables.",
      "That is what it means for money to die as a unit: the notes remain in pockets and drawers, but contracts, wages, and shopkeepers abandon the paper mark for foreign currency, gold units, or goods.",
    ],
  },
  {
    heading: "How far the dollar rate ran",
    paragraphs: [
      "Pre-war parity was about **4.2 marks per U.S. dollar**. By late 1922 the rate was already in the thousands, and through 1923 it moved through millions and billions into trillions. On the November stabilisation the official rate was set at **4.2 trillion paper marks per dollar** — twelve zeros relative to the gold-mark parity.",
      "Everyday prices followed that rate. A loaf of bread that cost a fraction of a mark before the war was in the hundreds of billions of marks by November 1923, and postage, tram fares, and café bills were revised so often that a price at the start of a meal was not the price at the end. Banknotes were overprinted with new face values because new plates could not keep up.",
      "Exact multipliers differ by series — wholesale, retail, exchange. The qualitative fact does not: the paper mark ceased to work as a store of value or a unit of account.",
    ],
    figure: {
      src: "/images/history/20th-century/weimar-1923/berlin-bread-cart-1923.jpg",
      alt: "Black-and-white press photograph of a dense Berlin crowd pressing around a baker’s cart, hands raised with banknotes.",
      caption: "Berlin, October 1923: a crowd presses around a baker’s cart, paying for bread in millions of marks.",
      credit: "Public domain — Agence Meurisse press photograph (1923), Bibliothèque nationale de France.",
      width: 1600,
      height: 1170,
      layout: "breakout",
      placement: 2,
    },
  },
  {
    heading: "Who lost, and who did not",
    paragraphs: [
      "Holders of cash, bank deposits, and nominal bonds in marks lost almost everything, and pensions and wages fixed in paper were destroyed unless they were rewritten daily. Debtors who owed marks saw the real burden of those debts evaporate, unless creditors had already switched the contract into a stable unit.",
      "People and firms that held land, inventories, plant, foreign currency, or precious metal kept purchasing power relative to pure mark holders. That is not a ranking of virtue. It is what a collapsing unit of account does to balance sheets, which is why the political cost of that redistribution still sits in every serious history of the republic.",
    ],
  },
  {
    heading: "How the Rentenmark stopped it",
    paragraphs: [
      "Stabilisation needed two things together: a stop to marks created for the Treasury, and a unit people would accept. Mid-October 1923 decrees established the Deutsche Rentenbank, and Rentenmarks entered circulation from **15 November 1923**, converted at **one trillion paper marks to one Rentenmark**. On **20 November** the exchange rate was held at 4.2 Rentenmarks per dollar.",
      "The notes were called “backed” by mortgages forced onto agricultural and industrial property, though a holder could not walk to a window and demand a weight of gold. The mortgages were a legal charge on land and plant — a way to make the new issue look limited — and not coin in a vault with a public claim on it.",
      "The Reichsbank was barred from discounting government bills as before. Rudolf Havenstein, the Reichsbank president of the inflation years, died on 20 November, and Hjalmar Schacht, as currency commissioner and then Reichsbank head, enforced the new line. Contemporaries called the halt a miracle. The narrower fact is that once the public believed the press would not run for the Treasury, the old paper was scaled by a trillion and set aside.",
      "In 1924 the Reichsmark succeeded the Rentenmark, and the Dawes Plan rearranged reparations and credit. Those are sequels. The hyperinflation of the paper mark ended in November 1923.",
    ],
    figure: {
      src: "/images/history/20th-century/weimar-1923/rentenmark-1923.jpg",
      alt: "Green one-Rentenmark note of the Deutsche Rentenbank, dated 1 November 1923.",
      caption: "One Rentenmark, dated 1 November 1923 — exchanged for one trillion paper marks.",
      credit: "Public domain (Deutsche Rentenbank note, 1923; copyright expired). Scan via Wikimedia Commons.",
      width: 688,
      height: 371,
      layout: "float-start",
      placement: "start",
    },
  },
  {
    heading: "Printing was the channel, not the whole cause",
    paragraphs: [
      "Printing is how the stock expanded. It is not a complete cause. A government that can tax and that faces a hard stop — gold convertibility, a currency board, a public that will not accept more notes — cannot do this for long. Weimar had a fiscal gap it would not close, a central bank that monetised Treasury paper, a lost war, reparations, and then the Ruhr. Remove the stop, keep the spending, and the unit fails.",
      "It is a documented extreme, not a script every paper currency has to finish. The paper mark died because a stop was missing and a government kept spending through the gap. When the Rentenmark put a stop back, the spiral stopped within weeks.",
    ],
  },
];

const nixon: Section[] = [
  {
    heading: "",
    paragraphs: [
      "On Sunday evening, **15 August 1971**, President Richard Nixon told the country the United States would no longer convert dollars into gold for foreign official holders. The postwar deal negotiated at **Bretton Woods** in **1944** had pegged other currencies to the dollar, and the dollar to gold at **$35** an ounce for those holders, so that night the last official gold promise in the system was suspended.",
      "Foreign treasuries and central banks could no longer present dollars and demand U.S. gold at the posted price, and that closing of the **gold window** is the **Nixon shock**. By August 1971, official dollar claims far exceeded the gold that could pay them at thirty-five dollars an ounce, after years of pressure had made the mismatch impossible to ignore. Private Americans had already been outside monetary gold since the [1933 recall](/history/20th-century/1933-gold-recall). What ended that Sunday was the remaining official link, and with it the working heart of Bretton Woods.",
    ],
  },
  {
    heading: "The gold window",
    paragraphs: [
      "Nixon’s New Economic Policy mixed a ninety-day wage and price freeze with a temporary import surcharge, but the line that mattered for money was simpler: suspend convertibility of the dollar into gold for foreign official holders.",
      "The gold window was the official redemption channel under Bretton Woods rules, and it was never a teller for citizens. Closing it meant the dollar was no longer redeemable in metal for the partners who had treated dollars as claims on U.S. gold.",
      "The administration framed the move as temporary. It was not reversed. Pegs were rebuilt briefly and then failed, and by **1973** major currencies floated without an official gold anchor.",
    ],
  },
  {
    heading: "How Bretton Woods worked",
    paragraphs: [
      "Bretton Woods was negotiated in **1944** at Bretton Woods, New Hampshire, with member currencies pegged to the US dollar within narrow bands and the dollar itself defined against gold at thirty-five dollars per troy ounce.",
      "That design made the system a **gold-exchange** standard rather than a classical gold standard, because most countries held dollars as reserves and treated those dollars as claims that could, in theory, be turned into US gold. Ordinary people in the United States did not redeem paper for coin at the Treasury window, since their private gold rights had already been removed in 1933.",
      "Under the classical gold standard before 1914, national currencies were convertible into gold for a wider set of holders, and settlement often moved metal directly between countries. Bretton Woods put the dollar in the middle, so gold sat behind the dollar for official partners and the rest of the world sat behind the dollar peg.",
      "At thirty-five dollars an ounce, one dollar was defined as one thirty-fifth of an ounce of gold. If a foreign central bank held one billion dollars of official claims, those claims implied a right to about **28.6 million ounces** of US gold at the posted rate, if convertibility still worked. When claims grew faster than the gold stock, the board stopped matching the vault.",
    ],
    figure: {
      src: "/images/history/20th-century/bretton-woods-nixon-1971/morgenthau-bretton-woods-1944.jpg",
      alt: "Henry Morgenthau Jr. speaking at a lectern on a flag-lined stage before seated delegates at Bretton Woods.",
      caption: "Treasury Secretary Henry Morgenthau Jr. opens the Bretton Woods conference, July 1944.",
      credit: "Public domain — U.S. government photograph (National Archives, Office of War Information, RG 208).",
      width: 706,
      height: 572,
      layout: "inset",
      placement: 1,
    },
  },
  {
    heading: "Why the window came under pressure",
    paragraphs: [
      "Economist Robert Triffin stated the contradiction in plain English. The world needed more dollars to trade and hold as reserves, and those dollars came from US deficits and capital outflows, so the more dollars foreigners held, the larger the official claims on US gold became. If the United States supplied enough dollars for growth, confidence in convertibility weakened. If it tightened enough to protect the gold stock, the world shorted dollars. That trap is the Triffin dilemma.",
      "From **1961 to 1968** the London Gold Pool tried to hold the free-market gold price near thirty-five dollars, and major central banks sold gold into the market when the price rose. The pool collapsed in **March 1968**. A two-tier market followed, in which the official price remained for central-bank transactions while the free market price could move away from thirty-five.",
      "Pressure did not stop there. In **May 1971** West Germany let the Deutsche Mark float, and France, having converted dollars into gold in earlier years, kept pressing the convertibility rule. By August 1971 US gold stocks were far smaller than outstanding official dollar claims, so the window could not pay every claim at thirty-five dollars if many holders presented paper at once.",
      "**1933** and **1971** were different acts. In 1933 the United States ordered private citizens to turn in monetary gold and then raised the official gold price for government accounting. In 1971 private Americans were already outside the official gold channel, and what closed was foreign official redemption of dollars for US gold.",
    ],
  },
  {
    heading: "A short timeline",
    paragraphs: ["The August decision sits at the end of a long mismatch between dollar claims and US gold — not as a surprise invented that weekend."],
    list: [
      "**1944:** Bretton Woods agreement; dollar pegged at $35 per ounce for official convertibility.",
      "**1961–1968:** London Gold Pool defends the free-market price near $35; collapses in March 1968.",
      "**March 1968:** Two-tier gold market; official price and free price diverge in practice.",
      "**May 1971:** Deutsche Mark floats; European pressure on the dollar intensifies.",
      "**August 1971:** US gold reserves stand well below official foreign claims at $35.",
      "**13–15 August 1971:** Camp David meetings with John Connally, Paul Volcker, and other advisers.",
      "**15 August 1971:** Nixon announces the New Economic Policy; gold window suspended.",
      "**December 1971:** Smithsonian Agreement; official gold price raised to $38 per ounce.",
      "**1973:** Further devaluation to $42.22; major currencies move to floating rates.",
    ],
  },
  {
    heading: "Camp David and the Sunday speech",
    paragraphs: [
      "The Camp David weekend framed the announcement, and Treasury Secretary John Connally and Under Secretary Paul Volcker were central voices on the gold and exchange decisions. The public speech mixed domestic inflation politics with the external dollar problem: wage and price controls addressed the home front, the surcharge pressed trading partners, and the gold suspension addressed the mismatch between dollar claims and US gold.",
      "The legal fact stayed narrow. Foreign official holders could no longer present dollars and receive gold at the fixed official price. The dollar stayed the world’s main reserve currency in practice. Its last official gold anchor did not.",
    ],
    figure: {
      src: "/images/history/20th-century/bretton-woods-nixon-1971/connally-15-august-1971.jpg",
      alt: "Black-and-white close portrait of John Connally, glasses in hand, looking down in thought.",
      caption: "Treasury Secretary John Connally, photographed by the White House on 15 August 1971 — the day of the announcement.",
      credit: "Public domain — White House Photo Office, Nixon Library (NARA 194732).",
      width: 929,
      height: 1400,
      layout: "float-end",
      placement: "start",
    },
  },
  {
    heading: "What the temporary close became",
    paragraphs: [
      "The administration called the suspension temporary, and temporary became permanent. In December 1971 the Smithsonian Agreement tried to rebuild pegs and moved the official gold price from thirty-five to thirty-eight dollars an ounce. A further adjustment took the official price to **$42.22**. Pegs still failed under market pressure.",
      "By **1973** major currencies floated against one another, and the post-war gold-exchange system had ended. What remained was a dollar-centered fiat order without official convertibility into US gold. The 1971 decision closed a window that had already been under strain since the 1960s. It did not erase gold from history. It ended Bretton Woods as a working convertibility regime.",
      "The last of those official prices outlived the system it belonged to. The Treasury still carries its gold at **$42.22** an ounce — an [official gold book value](/markets/official-gold-book-value) that no holder, foreign or domestic, can present a dollar against.",
    ],
  },
];


const classicalGold: Section[] = [
  {
    heading: "",
    paragraphs: [
      "In the first days of August **1914**, as armies mobilized, the peacetime gold window closed across Europe. Britain’s Currency and Bank Notes Act of **6 August** put Treasury notes of one pound and ten shillings into daily use and made Bank of England notes legal tender more broadly, while gold exports were blocked or licensed. The mark, the franc, and the other gold names stayed on coins and accounts. The public could no longer test those names at the teller.",
      "Before that summer a holder could still turn a major currency into gold at a fixed rate, which is what the classical gold standard was in practice: convertibility, shipment of metal, and settlement through London. What came after the war was not the same system with a pause. It was a different architecture.",
    ],
  },
  {
    heading: "The peacetime promise",
    paragraphs: [
      "Before **1914** the international monetary system was a set of practices, not a single treaty. A currency on the classical gold standard could be turned into a defined weight of gold, so notes and deposits were claims that, in ordinary times, became coin or bullion at a published mint price, and the metal itself could still be shipped in or out.",
      "A holder who wanted metal had to know which promise he held. The mint price named the gold in the unit, a note was a claim he could present at the window, and a deposit was only a book entry he could draw as notes or coin. People took the paper because that window still paid, not because a conference had called the paper gold.",
      "Membership was a habit, not a club card. Britain had been on gold, in the modern sense, since the early nineteenth century, and Germany, France, and the others joined as they defined their units in gold and opened the window. The United States did so after resumption and the Gold Standard Act of **1900**. No treaty held the map together. Each national promise pointed at the same metal, so the promises could be exchanged.",
    ],
  },
  {
    heading: "Gold points and London settlement",
    paragraphs: [
      "That convertibility, plus the cost of shipping metal, produced gold points. Sterling’s mint par against the dollar sat near **$4.86**. If sterling cheapened far enough, a New York house could take gold in London and ship it home more cheaply than paying the market rate. If sterling dearened, gold moved the other way. The band was mint par plus freight, insurance, and interest while the metal was at sea — a few cents either side of $4.86.",
      "Inside the points, bills and credits did the settling. Outside them, gold actually moved, and a broken promise showed up as a drain that a central bank had to reverse or else lose the right to call its paper a gold claim.",
      "London was the centre. Sterling bills financed trade far from Britain. The Bank of England’s Bank rate was the price of credit in that market. Raise the rate, and balances and metal were pulled toward Threadneedle Street. Lower it, and gold could leave. Quieter “gold devices” — the price paid for bars, the terms of advances — moved the cost of taking metal by a few pennies. They did not abolish the points. People and foreigners could still ask for gold.",
    ],
  },
  {
    heading: "The real constraint",
    paragraphs: [
      "Textbooks later called this the “rules of the game”: lose gold, tighten; gain gold, ease. Real central banks did not always play that cleanly. They sterilised flows, used gold devices, and protected domestic credit when they could. The constraint still mattered. A bank that promised gold on demand could not expand without limit if people and foreigners were free to take the metal. Close the window, or block the ship, and the same note is wartime paper that still spends if the public will hold it.",
      "The United States entered the century with a gold dollar and, after **1913**, a new central bank. The classical system around that Fed was already older than the Fed. **1907** had been a trust-banking liquidity failure; metal still defined the unit. The break with convertibility came from war, not from that panic.",
    ],
  },
  {
    heading: "Why 1914 ended it",
    paragraphs: [
      "The First World War made convertibility and free gold movement incompatible with war finance, because governments needed to spend faster than tax and genuine borrowing would allow. Gold exports were blocked or licensed, notes were shielded from internal drains, and stock exchanges closed. The peacetime machine had assumed ships, open windows, and a public willing to hold paper because it could still test the paper.",
      "Britain’s Currency and Bank Notes Act of **6 August 1914** is one legal marker of that summer, and similar suspensions ran across the belligerents through the autumn. England’s Restriction in **1797** had been an earlier wartime stop of gold payout, with resumption in the **1820s**, and **1914** was another stop of the same kind. What did not return after **1918** was the old machine: several centres, private convertibility, and gold that moved when the points were hit.",
      "The United States, not yet in the war, stayed closer to gold than the European combatants. New York, not London, became the place dollars and gold accumulated. That does not mean the classical system survived. A standard that only some members still honour, while the rest fight on inconvertible paper, is no longer the pre-1914 order.",
    ],
  },
  {
    heading: "A short timeline",
    paragraphs: ["The order, not every local statute:"],
    list: [
      "**Before 1914.** Convertibility, gold shipment, gold points. London at the centre.",
      "**July–August 1914.** War. Gold exports blocked or licensed. Notes protected. The stop is gone for the belligerents.",
      "**6 August 1914.** Britain’s Currency and Bank Notes Act; Treasury notes; similar suspensions on the Continent.",
      "**1914–18.** War finance on inconvertible paper. Prices rise; the gold name remains on some coins and accounts.",
      "**1922, Genoa.** A gold-*exchange* sketch: hold currencies that are themselves gold-convertible, instead of gold. Not the old machine.",
      "**1925–1931.** Britain restores the pre-war gold parity, then leaves gold. Other “returns” reuse the word. The old private convertibility does not come back.",
    ],
  },
  {
    heading: "What came after was not a pause",
    paragraphs: [
      "After **1918** many countries tried to “return to gold.” They reused the word. They did not restore the old machinery. Genoa asked members to hold gold-convertible currencies as reserves, which is a gold-*exchange* design: one or two centres that still paid metal, and a ring of claims on those centres. It is not several windows with gold moving between them when the points are hit.",
      "Britain’s **1925** return at the pre-war sterling–dollar parity reused a number and did not rebuild the world of **1913**. In **1931** Britain left gold again. Other interwar “gold standards” were pegs, exchange controls, and official gold — a familiar name on a different architecture.",
      "Where the wartime stop never returned, paper could run for the Treasury. Germany’s mark later collapsed into hyperinflation — war finance first, then a unit that ceased to work as money. That was not a pause in the classical system. The peacetime machine of convertibility, gold points, and London settlement had ended in the summer of **1914**.",
    ],
  },
];


const goldRecall1933: Section[] = [
  {
    heading: "",
    paragraphs: [
      "On **5 April 1933**, Franklin Roosevelt signed Executive Order **6102**, and most gold coin, gold bullion, and gold certificates in private American hands had to be delivered to a Federal Reserve Bank, a member bank, or a Treasury agent — at **$20.67 an ounce**, by a deadline printed as **1 May**. Gold had already been leaving the banks in the week before inauguration, and a national bank holiday had stopped ordinary payments. The order made that call formal.",
      "The Gold Reserve Act of **1934** then vested title to monetary gold in the United States and reset the official price from **$20.67** to **$35** an ounce. With that, the public claim on gold at the old mint price was gone, and official gold became a Treasury asset rather than circulating money.",
    ],
  },
  {
    heading: "Delivery at the old mint price",
    paragraphs: [
      "Persons in the United States had to turn in most gold coin, gold bullion, and gold certificates, and the payment was the official price then in force, **$20.67 an ounce**. Later licenses and exemptions matter more than that May date alone, because they decided who could still hold metal after the deadline.",
      "The order did not take every ounce in private hands. Industry, profession, art, small personal amounts, and rare coins were excepted, but failing to deliver the monetary gold the order did cover was a federal offence. Compliance was incomplete. The legal requirement still stood, and the next January a statute changed both the title and the official price.",
    ],
    figure: {
      src: "/images/history/20th-century/1933-gold-recall/executive-order-6102-poster.jpg",
      alt: "Printed 1933 notice headed “Under Executive Order of the President”, ordering delivery of gold coin, bullion, and certificates on or before May 1, 1933.",
      caption: "The 1933 notice: gold coin, gold bullion, and gold certificates to be delivered to a Federal Reserve Bank by 1 May 1933.",
      credit: "Public domain — U.S. government notice (1933).",
      width: 671,
      height: 1004,
      layout: "float-start",
      placement: "start",
    },
  },
  {
    heading: "The bank holiday and the power to call gold",
    paragraphs: [
      "On **6 March 1933** a national bank holiday stopped ordinary payments. Gold exports and gold payments were constrained with the banks themselves. The Emergency Banking Act of **9 March 1933** ratified the holiday and gave the President broad power over gold, silver, and foreign exchange during the emergency.",
      "That March statute is the legal floor under Order 6102. The order used a power Congress had just written. Banks reopened under license. Gold that had been a customer’s coin became, by stages, a thing the Treasury could call in.",
      "In May, the Thomas Amendment to the Agricultural Adjustment Act added another lever: the President could reduce the gold content of the dollar by as much as fifty percent. The public still faced a delivery order at $20.67. The statute already contemplated a lighter gold dollar. That is not yet the $35 price.",
    ],
  },
  {
    heading: "Gold clauses, then the Gold Reserve Act",
    paragraphs: [
      "On **5 June 1933** a Joint Resolution of Congress declared gold clauses against public policy. A promise to pay in gold coin, or in a sum measured by gold, was to be discharged in legal tender. The Supreme Court later upheld the main line of that policy in the Gold Clause Cases of **1935**. Once gold could be called in, gold-denominated private contracts could not stand as a parallel unit.",
      "The Gold Reserve Act of **30 January 1934** vested title to monetary gold in the United States. Federal Reserve Banks transferred their gold to the Treasury and received gold certificates in exchange. The Treasury was forbidden to redeem currency in gold for the public. The President set a new official dollar price of **$35 an ounce** — a devaluation of the gold dollar by statute, not a market print.",
      "At $20.67, one dollar had been a known weight of fine gold. At $35, that weight was cut. The same official stock, marked to the new price, produced a book profit on the Treasury’s accounts. Part of that increment funded the Exchange Stabilization Fund. The metal did not multiply. Official gold is then a government asset at an official price — not a pile the public can test at a window.",
    ],
    figure: {
      src: "/images/history/20th-century/1933-gold-recall/roosevelt-signs-gold-bill-1934.jpg",
      alt: "Franklin Roosevelt seated at his desk signing a bill while six men in suits stand behind him.",
      caption: "Roosevelt signs the gold bill — the Gold Reserve Act — in January 1934, with Treasury and Federal Reserve officials behind him.",
      credit: "Public domain — Harris & Ewing, Library of Congress (LC-DIG-hec-46991); no known restrictions.",
      width: 1024,
      height: 793,
      layout: "breakout",
      placement: 2,
    },
  },
  {
    heading: "A short timeline",
    paragraphs: ["The holiday, the order, the contracts, the statute, then the new official price. Not a single weekend."],
    list: [
      "**6 March 1933.** National bank holiday. Gold payments and exports already constrained.",
      "**9 March 1933.** Emergency Banking Act. Presidential authority over gold in the emergency.",
      "**5 April 1933.** Order 6102: deliver gold coin, bullion, and gold certificates at $20.67.",
      "**1 May 1933.** Delivery deadline in the order. Licenses and exemptions continue.",
      "**12 May 1933.** Thomas Amendment: authority to cut the gold content of the dollar.",
      "**5 June 1933.** Joint Resolution voids gold clauses in contracts.",
      "**30 January 1934.** Gold Reserve Act. Title vests in the United States. Official price $35.",
      "**1934–1974.** Domestic monetary gold holding remains restricted. The official window for foreign governments stays open at $35 until 1971.",
    ],
  },
  {
    heading: "The stated rationale",
    paragraphs: [
      "The contemporaneous justification was Depression emergency: stop hoarding, reopen banks, expand the money stock, and raise the domestic price level. Officials argued that gold in private hoards and in bank vaults as coin blocked recovery, and that a higher official gold price would cheapen the dollar in gold terms.",
      "Whether that program worked as advertised is a later argument among economists. The sequence itself is not in dispute: holiday, order, delivery, gold-clause resolution, statute, new official price.",
    ],
  },
  {
    heading: "A call on private American gold",
    paragraphs: [
      "The [classical gold standard](/history/20th-century/classical-gold-standard-end) ended as a working international system in **1914**, when war finance blocked gold shipment and protected notes from internal drains. That break is about convertibility and metal movement among countries. It is not a domestic recall of coin from American households.",
      "The **1933–34** sequence is a United States statute story. Private monetary gold rights are removed. Title to official gold vests in the Treasury. The official price moves from $20.67 to $35. Americans lose a public claim they had still possessed after **1914**.",
      "Bretton Woods, in **1944**, defined the dollar against gold at **$35** for official convertibility. Ordinary people in the United States did not redeem paper at the Treasury window. On **15 August 1971** the [Nixon shock](/history/20th-century/bretton-woods-nixon-1971) closed the remaining window: foreign official holders could no longer present dollars and demand US gold at the posted price.",
      "They were three different breaks. **1914** ended classical convertibility under the pressure of war, **1933–34** removed the American public’s claim and revalued official gold, and **1971** ended official dollar–gold convertibility for foreign holders. In each case gold stopped being a right a holder could test, which does not make the three events the same act.",
    ],
  },
  {
    heading: "After 1933",
    paragraphs: [
      "Americans could not legally hold monetary gold for decades. Licenses covered industry, dentistry, and art. The prohibition lasted until the end of **1974**, when statute again allowed citizens to hold gold bullion. Restoration of private holding did not restore a public convertibility contract. The $35 official price was already a bookkeeping fossil. The metal had a market. The dollar did not have a public gold window.",
      "Between **1934** and **1971** the official price still mattered for foreign official holders and for Treasury accounts. It did not matter as a price at which an American could walk in with a note and walk out with coin. When the window finally closed in **1971**, it was the $35 price the **1934** Act had set that could no longer be honoured.",
      "Americans kept the paper. The metal went to the Treasury at $20.67 an ounce and reappeared on its books at $35. The notes in their wallets looked the same as before. What those notes could be exchanged for had changed by law.",
    ],
  },
];

const whatIsSoundMoney: Section[] = [
  {
    heading: "",
    paragraphs: [
      "A note can clear the till on Monday and still be diluted on Tuesday, if the issuer can create more of it by decision alone. That is the whole test. A supply that cannot be expanded at will — because the unit is costly to produce, or because a holder can present the note and take a known weight of metal — is what the old phrase was pointing at. **Redeemability** is that presentment right. Legal tender and a busy till do not answer it.",
    ],
  },
  {
    heading: "Who can add to the stock",
    paragraphs: [
      "For centuries the constraint was mining and minting gold and silver. A treasury that can add units with no matching real cost has already left that world. The notes may still circulate. What they no longer do is keep a store of value the issuer cannot vote away.",
      "Money is asked to do three jobs: change hands, name prices, and hold value across years. Political money drops the third first. A unit that pays for groceries and cannot be held without permission to dilute it has failed the job that matters over a lifetime.",
      "The line between [hard money versus fiat](/sound-money/hard-money-vs-fiat) runs here. One kind is costly to produce. The other exists because law and habit say it does.",
    ],
  },
  {
    heading: "Where the phrase comes from",
    paragraphs: [
      "Older English used “sound” two ways: the ring of a good coin, against a counterfeit or a clipped piece, and sound as in healthy, not debased. A sound coin rang true on the counter. A sound standard did not quietly lighten the unit.",
      "Nineteenth-century writers used the phrase for metal standards and for convertibility rules that kept paper honest. Free silver, bank notes, and gold clauses were the same argument in different clothes: was the unit honest, or a political instrument dressed as money?",
      "Textbooks and pamphlets later piled slogans on the words. Under the slogans the claim is still checkable. Who may create the unit, and at what cost?",
      "Crypto writers now borrow the adjective for tokens with a capped issuance schedule. That argument is about code, not metal and statute. It has its own history.",
    ],
  },
  {
    heading: "When the window closes",
    paragraphs: [
      "A gold coin fails in practice through clipping, a false mint ratio, or a statute that ends public convertibility. Those are failures of the stop. A beautiful coin with a false weight fails. An ugly note with a working window can pass while the window is open. Look at the stop, not the portrait.",
      "Paper redeemable on demand in a defined weight of metal holds while the contract holds. When the window closes, the same note is discretionary paper. War shut the gold window across Europe in the summer of **1914**. On **15 August 1971** the [Nixon shock](/history/20th-century/bretton-woods-nixon-1971) suspended the last official promise to turn dollars into gold.",
    ],
  },
  {
    heading: "Metal, paper, and a vault you cannot touch",
    paragraphs: [
      "Metal entered money because markets needed a costly, recognisable, divisible stock. Stamps and statutes came later. Paper entered as a claim on metal, or as a warehouse receipt, long before anyone treated it as a free-standing unit.",
      "A stop the issuer cannot repeal for a budget is the claim. Mining cost is one stop. A public convertibility contract is another. Gold in a vault, with no holder able to claim it, is not a stop — which is why [“backed”](/sound-money/backed-money) needs care.",
      "Wartime suspensions, gold recalls, and closed windows are the same event in different years. The notes stayed in circulation. What a holder could demand for them did not.",
    ],
  },
  {
    heading: "Rushes, clipping, and a stock that still grows",
    paragraphs: [
      "Gold and silver change what they buy, and not every gold standard was well run. Clipping, mint-ratio tricks, and a suspended window debase a metal unit. Bread still moves against rent. A hard unit takes away one source of a general rise in prices. It does not freeze the shop.",
      "A metal stop is not a fixed stock. The rushes in California and Australia around **1850**, and in South Africa after **1886**, added to the world’s gold and moved prices with it. Miners still could not add an ounce by decree. Every new ounce had to be found, dug, crushed, and refined before it could be coined.",
    ],
  },
  {
    heading: "1923, 1933, 1971",
    paragraphs: [
      "In Germany in **1923**, a paper mark issued against Treasury bills had stopped working as money by November. In **1933** the United States ordered private gold delivered, then revalued the official ounce. In **1971** foreign governments lost the right to present dollars for gold. The notes kept circulating each time. The claim on metal did not.",
      "The statutes and the numbers are in [Sound Money History](/history). What the holder loses when the unit weakens is [inflation and purchasing power](/sound-money/inflation-purchasing-power).",
    ],
  },
];

const hardMoneyVsFiat: Section[] = [
  {
    heading: "",
    paragraphs: [
      "The same engraved note can change category overnight, when a convertibility window closes. On Friday it was a claim on a weight of metal. On Monday the law tells you to accept the paper. The ink is the same. The stop is gone.",
    ],
  },
  {
    heading: "Costly to produce",
    paragraphs: [
      "Hard money is costly to produce. Historically that cost was mining and minting gold or silver. A vote or a keystroke does not create an ounce. The metal can be stolen, the coin debased, the window suspended — those are different failures — but the ounce does not appear because a treasury needs it.",
      "An ounce of gold can buy more bread or less. Hardness is on the supply side: expanding the stock takes real resources. Markets settled on gold and silver long before stamps and statutes finished the story.",
      "A redeemable note, a claim on a defined weight of metal, sits with that costly unit while the contract holds. The hardness is the metal, not the paper in the wallet. Drop the stop and the same paper has changed category without a change of ink.",
      "A rare collectible can be scarce and still not be money. Costly production has to meet monetary use — settlement, pricing, balances people hold — under rules that make the next unit expensive.",
    ],
  },
  {
    heading: "Let it be done",
    paragraphs: [
      "Fiat money is a claim created by a state or a bank, accepted because of law and habit. The Latin *fiat* means “let it be done.” The unit exists because an authority says it does, and because taxes, debts, and daily settlement are demanded in it.",
      "Management is a separate question from the stop. A fiat unit can be run tightly or loosely. If the issuer can expand the stock as policy, it is fiat even when the notes once carried a gold story.",
      "Legal tender, tax acceptance, and clearing habit keep it convenient. Convenience is not a mining constraint. Central-bank independence, inflation targets, and fiscal rules are tools inside a discretionary unit. They do not put the next ounce back underground.",
    ],
  },
  {
    heading: "What actually circulated",
    paragraphs: [
      "People have used salt, cigarettes, paper notes, bank deposits, and gold coin. Paper can be handier than coin. A hard unit can be hoarded until it leaves the till. Popularity does not name the category.",
      "Suspend convertibility and a claim on metal becomes, for practical purposes, fiat. That is Europe in [1914](/history/20th-century/classical-gold-standard-end), and the dollar’s last official gold link in [1971](/history/20th-century/bretton-woods-nixon-1971). The paper did not change colour overnight.",
      "The United States had already lived the reverse. Civil War greenbacks, issued to pay for the fighting, traded below gold in New York for years — [greenbacks and the Civil War](/history/america/greenbacks-civil-war). **Resumption** in **1879** brought the paper back to **par**: one paper dollar worth one gold dollar in the market again. War paper and a statute, not proof that paper and metal are the same thing.",
      "Gresham’s pattern — bad money driving good money out of the till when a legal ratio misprices the metals — is a circulation fact under hard regimes. The undervalued metal is still costly to produce. Statute and the market ratio have simply disagreed.",
    ],
  },
  {
    heading: "Where the line blurs",
    paragraphs: [
      "After Bretton Woods, some currencies were backed with dollars and the dollar with official gold, not with coin in the public’s hand. The word “gold” outlived the public claim.",
      "A bank deposit that settles in fiat is a claim on a banking system, not an ounce. A note issue covered by government bonds is a claim on a tax office. The confusion usually gathers on the word [“backed”](/sound-money/backed-money).",
      "The line is production cost and whether the issuer can add units at will. A discretionary unit can sit still for years. A gold coinage can still be debased by the people who run the mint.",
    ],
  },
  {
    heading: "How each one fails",
    paragraphs: [
      "A hard unit fails by debasement, a false mint ratio, clipping, and a suspended window. The metal can still exist while the unit stops being honest. [Bimetallism](/history/silver/bimetallism) — gold and silver both legal money at a fixed mint ratio — shows a legal ratio pushing one metal out of circulation without abolishing either. The [Crime of 1873](/history/america/crime-of-1873) shows a statute redefining which metal the unit points at.",
      "A fiat unit fails when it is issued faster than the goods and claims it is asked to measure, when the fiscal stop breaks, and when people stop wanting to hold balances. Germany in **1923** is the extreme: a paper mark issued for the Treasury until nobody would hold it, in [Weimar 1923](/history/20th-century/weimar-1923).",
      "Either kind can finance a war, pay a tax, and clear a trade. The name of the category is the stop. What the holder feels when the unit weakens is a fall in [purchasing power](/sound-money/inflation-purchasing-power).",
    ],
  },
  {
    heading: "The next unit",
    paragraphs: [
      "A new ounce of gold starts as ore. It has to be found, dug, crushed, refined, and assayed, and every step costs labour and capital. A new fiat unit starts as a decision. Carrying the decision out costs almost nothing.",
      "The digging has a pace. Ounces of silver leaving the ground for every ounce of gold make a mining-ratio clock, and it runs well below the price ratio traders quote as the [gold–silver ratio](/markets/gold-silver-ratio). Even a hard unit has a supply. No treasury votes that supply into being.",
      "One kind of money can be lost, stolen, or debased by the people who handle it. They cannot multiply it. The other can be managed for a generation and then, when a budget or a war demands it, multiplied by the institution that issues it.",
    ],
  },
];

const inflation: Section[] = [
  {
    heading: "",
    paragraphs: [
      "If the same hour of work buys less bread, less rent, or less metal over the years, the unit has weakened — even when no wheelbarrow appears in the street. That loss is purchasing power. Prices are only the surface. A rise of **50% or more in a month** is a special case of the same fact, not a separate species of money.",
    ],
  },
  {
    heading: "The unit, not the index",
    paragraphs: [
      "The question underneath is whether the stock of money is growing faster than the goods and claims it is asked to measure. An hour of work is a useful check, with or without a crisis.",
      "Consumer-price indexes and wholesale indexes document the erosion. They do not invent it. Basket choice, quality adjustments, and the base year change how a series reads. They do not change what the unit buys.",
      "[Weimar 1923](/history/20th-century/weimar-1923) is the extreme, and it gets pasted onto every mild rise in an index. A two-percent annual rise and a fifty-percent monthly rise share a channel when the stock is discretionary. They do not share a speed.",
    ],
  },
  {
    heading: "Three reasons a price moves",
    paragraphs: [
      "Prices rise because goods are scarce, because demand shifts, or because more units chase the same things. A year usually has all three. The one that matters for the unit is the last: issue without cost turns the stock into a policy choice.",
      "A hard unit does not freeze bread against rent. A failed harvest, war damage, and a shift in demand still move particular prices while convertibility holds. Wartime scarcity can lift food under a gold standard without rewriting the ounce.",
      "When the issuer can expand the stock as policy, a fiscal gap is closed with new units. Tax arrives later, in weaker money. Real cash balances fall, people spend faster, and velocity rises. That loop is the mechanics of a severe episode.",
    ],
  },
  {
    heading: "What the unit buys",
    paragraphs: [
      "Check a basket of goods, an hour of common labor, a weight of metal. If the basket shrinks for the same nominal wage, purchasing power fell. If metal rises sharply in the unit and the cost of mining it did not jump overnight, the unit is the thing that weakened.",
      "A premium, a tax, or a local shortage can move one price. The check is the unit across many goods. Whether the issuer can expand the stock as policy is the line between [hard money and fiat](/sound-money/hard-money-vs-fiat).",
      "Greenbacks in the American Civil War traded at a gold premium in New York. That premium was paper measured against metal, quoted daily. Resumption later closed it. The history is [greenbacks and the Civil War](/history/america/greenbacks-civil-war).",
      "A lender who expects the unit to weaken asks for more of it back. Bond prices move with that expectation. The first object is still what the unit buys.",
    ],
  },
  {
    heading: "Hyperinflation is a case",
    paragraphs: [
      "Hyperinflation is usually marked when prices rise on the order of **50% or more in a month**. It is a phase. Germany crossed that line in mid-**1922**. By autumn **1923** the paper mark had ceased to work as a store of value or a unit of account.",
      "Wheelbarrows and wallpaper notes are evidence that people refused to hold balances. They are not the cause. In Germany the chain ran from war finance and a missing gold stop to fiscal gaps and a central bank that turned Treasury paper into marks.",
      "Assignats in revolutionary France, and Law’s System in **1720**, are other paper collapses, with their own dates and their own instruments. The rhyme is the mechanism. Merging the episodes erases the centuries between them.",
      "Stopping one usually takes three things at once: a new unit, a fiscal stop, and a credible refusal to print for the treasury. Germany’s Rentenmark in November **1923** had all three. A new name on the note, without the second and the third, only restarts the clock.",
    ],
  },
  {
    heading: "After the shortage passes",
    paragraphs: [
      "A war or a failed harvest can lift prices under the hardest coinage ever minted. Scarcity and a shift in demand are real. What a growing money stock explains is the rise that keeps going after the shortage has passed, because the unit itself is being multiplied.",
      "A shortage lifts some prices and then eases. A weakening unit lifts nearly all of them and does not ease. The thing being measured has changed.",
    ],
  },
  {
    heading: "The slow case and the fast one",
    paragraphs: [
      "Most of it is slow. A few percent a year is hard to feel in a week and easy to feel across a working life. A saver who holds the unit for thirty years at three percent a year ends up with well under half the purchasing power he started with. Nobody queues at a bank for that. It shows up in wages that have to be renegotiated, and in savings that have to sit somewhere else.",
      "The fast case is rarer and louder. It is the one people remember, and it ends with a new unit. Both run through the same channel. What separates them is how quickly the holder notices, and how quickly he stops holding.",
    ],
  },
];

const backedMoney: Section[] = [
  {
    heading: "",
    paragraphs: [
      "A vault photograph and a teller window are not the same claim. A note you can hand in for a defined weight of metal is a contract. Gold sitting in a vault, with no public right to ask for it, is a slogan — or, at best, a line on a reserve sheet. “Backed” is the word people use for both.",
    ],
  },
  {
    heading: "A contract, or a slogan",
    paragraphs: [
      "Redeemability is testable. Either a holder can demand the metal at a known price, or they cannot. Reserves on a balance sheet, without that right, do not make the unit hard.",
      "A classical convertibility rule said: present the note, take the weight. The vault mattered because the public claim could empty it. A modern central-bank gold pile without that claim is a portfolio. It is not the same contract.",
      "“Full faith and credit” names taxes and legal tender. That can be a strong fiscal claim. It is not metal.",
      "Without a presentment right, confidence is a story about the issuer. It is not a contract a holder can enforce at a window on a working day.",
    ],
  },
  {
    heading: "Bonds, dollars, and a mortgage",
    paragraphs: [
      "Covering a note issue with government bonds is a claim on a tax office. A gold-exchange standard, as after [Bretton Woods](/history/20th-century/bretton-woods-nixon-1971), backed some currencies with dollars and dollars with official gold — not with coin in the public’s hand. The [Rentenmark](/history/20th-century/weimar-1923) was “backed” by mortgages: an accounting and political device to stop the press, not a pile of gold at the window.",
      "The official book value of U.S. gold is still carried at a statutory dollar price far from the market. That [official gold book value](/markets/official-gold-book-value) is an accounting convention. Nobody redeems anything at that price.",
      "A chart of [central-bank gold reserves](/markets/central-bank-gold-reserves) answers how much metal the state holds. It does not answer whether a private holder can present notes and take metal. The chart can rise beside a domestic unit that is pure fiat.",
    ],
  },
  {
    heading: "The window",
    paragraphs: [
      "Under a working gold or silver standard, banks and treasuries published the rules: which notes, which weights, which offices. The public test was the window. When the window closed for a war or an emergency, the note might still say “gold.” The contract had changed.",
      "The [1933 U.S. gold recall](/history/20th-century/1933-gold-recall) is the other side of the same fact. A gold dollar can have the public claim removed by statute. Americans lost monetary gold years before **1971**, when the window closed for foreign official holders.",
      "Bretton Woods then limited the remaining gold link to those official holders, at **$35** an ounce. Retail Americans were not walking into a Treasury window for coin. Calling those years gold-backed, without naming who could redeem, is how the slogan swallows the contract.",
      "Warehouse receipts and early bank notes started as claims on deposited metal. That is how paper money began. When the receipt stops being payable in metal on demand, the instrument has changed category even if the engraving lags behind.",
    ],
  },
  {
    heading: "Reserves without a public claim",
    paragraphs: [
      "A treasury can hold metal, foreign exchange, and securities while the domestic unit is fiat. The reserves may steady an exchange rate, satisfy a creditor, or signal prudence. None of that restores a holder’s right to metal unless the law says so.",
      "Mortgage “backing,” land “backing,” and commodity baskets in a propaganda sheet usually mean an accounting cover, so the new issue looks limited. The Rentenmark’s mortgages were that device. Holders could not demand a farm at the window.",
      "Two questions cut through the word. Backed by what instrument, and who may present the claim? “Gold in a vault, for the central bank’s own books” is reserves. “A defined weight, on demand, for the holder” is a contract.",
      "A fractional reserve against a redeemable note is a banking fact: the note is still a claim on metal, and it can be run. That is a different structure from a non-redeemable unit whose issuer happens to own some gold.",
    ],
  },
  {
    heading: "Why the vault still matters",
    paragraphs: [
      "States use reserves. They settle debts between governments, defend an exchange rate, and reassure creditors in a crisis. The same tonnes can sit behind a public right or behind a closed door. Only one of those arrangements puts a key in the holder’s hand.",
      "A holder with a contract can walk to the window. A holder with a slogan can read about the vault.",
    ],
  },
  {
    heading: "What the word used to mean",
    paragraphs: [
      "For most of the nineteenth century the word was not a feeling. A note was backed if it could be exchanged for coin, and the bank that could not pay could be run. The wartime suspensions of **1914**, the American recall of **1933**, and the closing of the official window in **1971** kept the word and removed a holder from the contract.",
      "By the end it described a mood about the issuer rather than a right against it. Who can present what, for how much, is the older meaning, and it is the one that makes those years readable.",
    ],
  },
];

const barsVsCoins: Section[] = [
  {
    heading: "",
    paragraphs: [
      "A bar and a coin can share the metal, the fineness, and the troy-ounce arithmetic. What differs is the object: how it was formed, what stamp a stranger can read, and how much work it takes to turn it into a later bid. That comparison is the form factor — fabrication, the premium, and the friction of a later sale.",
    ],
  },
  {
    heading: "Weight is not the object",
    paragraphs: [
      "A poured kilo bar, a one-ounce minted bar, and a government bullion coin can all be .999 or .9999 fine. They are not the same object in commerce. Weight and fineness describe the metal. Form describes the work done to it, and the market that later has to accept it.",
      "Size is part of form. A large wholesale bar spreads fabrication and assay across many ounces. A one-ounce piece carries that cost on a single ounce. Calling one “a bar” and the other “a coin,” without the weight, empties the comparison. Small minted bars sit closer to coins on cost and on how easily they change hands.",
      "A proof, a commemorative, or a scarce date is priced as an object with a story. Bullion is metal as metal, with a common stamp. Mixing the two is how a fabrication cost turns into a narrative price.",
    ],
  },
  {
    heading: "Minting, casting, pouring",
    paragraphs: [
      "Fabrication is the work that turns refined metal into a countable piece. The two shop-floor paths are pouring — casting — and striking, which is minting. A poured bar is melted, poured into a mold, cooled, and stamped with weight, fineness, and a maker’s name. Larger bars often carry a serial. One mold, one stamp, many ounces.",
      "A minted piece starts as a blank of known weight. Dies strike a design. Edges may be reeded. The mint’s job is repeatability: thousands of objects that match a published spec for diameter, thickness, and weight. That is more work per ounce than a pour. Dies wear. Inspection is tighter. The extra cost is labour and equipment spread over fewer ounces.",
      "Government mints and private refiners both do the work. A sovereign coin usually carries a face value far below the metal, and a design the public already knows — Maple Leaf, Krugerrand, Philharmonic, and the rest. A private bar carries a refiner’s stamp and, above a certain size, a serial. Neither path is more metal. The difference is how much fabrication was spent per ounce, and how much of that spend a later counterparty will believe without melting the piece.",
    ],
  },
  {
    heading: "The gap is a price of form",
    paragraphs: [
      "Spot is a screen price for a paper ounce. The object in hand was poured or struck, shipped, insured, and offered by someone who must later bid for it. The gap is the [premium over spot](/gold-silver/premium-over-spot): a price of form and of liquidity. It is not automatically a trick.",
      "A large bar often prints a smaller premium per ounce because fabrication and assay were spread. A common bullion coin often prints a larger one because more work sat on each ounce and because the design is easy to name. A thin product with a fat ask and a poor bid is expensive twice — once when it leaves a dealer, again when it returns. The number that matters later is the bid.",
      "Premiums move with mint capacity, transport, and how common a stamp is. A familiar coin can cheapen when many are offered and widen when they are scarce at retail. A large bar can sit near spot and still be awkward if the only later buyer wants a melt, or a brand they do not know.",
    ],
  },
  {
    heading: "Recognition and resale friction",
    paragraphs: [
      "Recognition is the cost of convincing the next counterparty that the object is what the stamp says. A widely struck government coin is a type a stranger can name without a laboratory, which is why the extra fabrication often survives into the later bid. A private bar is weight and a maker. If the maker is known and the serial can be checked, the friction is low. If the maker is unknown, or the bar is large enough that a desk would rather melt it than inventory it, the friction rises.",
      "Ten one-ounce coins can leave in ones. A single large bar cannot. Storage density runs the other way: bars pack more metal into less space. A coin’s face value does not make it rent money in most places. The face is a legal label far below the metal.",
      "Counterfeits exist for popular coins and for small bars with famous stamps. That is an authenticity problem, not a ranking of forms. A common type is easier to check against a published spec, and easier for a fake to copy. Weight, dimensions, and a counterparty who will still be there next year are the high-level filters. Recognition itself is a cost some objects have already paid in fabrication.",
    ],
  },
];

const premiumOverSpot: Section[] = [
  {
    heading: "",
    paragraphs: [
      "A dealing screen prints a price for an ounce that nobody has to ship. The object on a counter was poured or struck, branded, insured, and offered by a desk that must later bid for it. The gap between those two numbers is the premium over spot — form, brand, mint, and liquidity.",
    ],
  },
  {
    heading: "Screen ounce, object in hand",
    paragraphs: [
      "Spot is a reference print for a paper ounce. In the trade the usual references are the London Bullion Market Association prices — the LBMA Gold Price and the LBMA Silver Price — and the nearby futures prints that move with them. Those numbers describe unallocated metal of a published specification. They do not describe a one-ounce coin in a flip, or a cast bar in a retail safe.",
      "The dealer’s ask is the price of a specific object: a named form, a named weight, a named stamp. Subtract the spot reference and the remainder is the premium. Both sides of the comparison can be .999 or .9999 fine. The premium measures the work and the market around the ounce, not a second chemistry.",
      "The later number is the bid: what a desk will pay for that same object today. An ask far above spot can still be a clean quote for a common coin. A bid close to spot can still be a poor exit if the object is awkward to name. The spread between ask and bid is part of the physical market. The ask alone is half the tape.",
    ],
  },
  {
    heading: "Why the gap exists",
    paragraphs: [
      "Fabrication is the first cost that the screen does not carry. Refined metal has to be poured or struck into a countable piece, stamped with weight and fineness, and — above a certain size — given a serial. Dies, molds, inspection, and assay do not vanish because London already printed a number. A large bar spreads that work. A small piece concentrates it.",
      "Then the object has to leave a mint, sit in insured transit, and arrive at a desk that will still be there when someone wants the same stamp back. Freight, insurance, and capital tied up in transit are in the ask, not in the LBMA print.",
      "A dealer who shows a coin or a bar has already paid for it, or borrowed to hold it, and must carry it through a quiet week. The bid–ask is how that book is funded. A wide ask with a thin bid can mean the desk does not want more of that stamp. A tight pair can mean the stamp is easy to turn.",
      "A stamp a stranger can name without a laboratory is easier to bid for. A government mint mark, a well-known refiner, a common weight — those facts cut the next counterparty’s checking cost. Brand and mint are part of how quickly the object changes hands without a melt. That liquidity has a price, and the premium is where it usually shows.",
    ],
  },
  {
    heading: "Form and size",
    paragraphs: [
      "The gap moves with how much work sits on each ounce, and with how easy the object is to name later. A wholesale bar can print a smaller premium per ounce because fabrication and assay were spread. A common bullion coin can print a larger one because more work sat on a single ounce and the design is already public vocabulary. Small minted bars sit between those poles. The objects themselves are compared on [gold bars vs coins](/gold-silver/bars-vs-coins).",
      "Silver often shows a larger percentage gap than gold, for a reason of scale. Striking or pouring a one-ounce silver piece costs labour that is a bigger share of a cheaper ounce. That is fabrication arithmetic.",
      "Mint capacity, transport, and how common a stamp is move the gap from month to month. A familiar coin can tighten when many are offered and widen when retail stock is thin. A large bar can sit near the London print and still be awkward if the only later buyer wants a melt or a brand they do not know. Those moves are a supply of objects. They are not a signal that the metal itself has become a bargain, and they are not a timing tip.",
    ],
  },
  {
    heading: "The object, not a second price of the metal",
    paragraphs: [
      "Spot is already a market print for the paper ounce. Adding fabrication and a dealer’s book does not produce a truer price of the metal. It produces the price of a particular object. A low premium is not proof the metal is cheap, and a high one is not proof it is dear. A large markup can be the ordinary cost of a small, well-known coin. A small markup can sit on a bar that is hard to move.",
    ],
  },
];

const storage: Section[] = [
  {
    heading: "",
    paragraphs: [
      "Metal that has already been poured or struck still has to sit somewhere. Home, an allocated vault, and an unallocated claim are not grades of one product. They are different answers to who can reach the object, what it costs to leave it there, and whose failure stands between the holder and the metal.",
    ],
  },
  {
    heading: "Access, cost, and counterparty",
    paragraphs: [
      "Home access is immediate: the metal is in a room the household already occupies. Vault access is scheduled — hours, identification, a release. A line on a statement has no object to reach until someone delivers one.",
      "Home storage has no vault invoice. It still has a lock, a place, and the work of keeping both quiet. A vault invoices for space, insurance, and handling. An unallocated or pool account often invoices less, because the operator is not setting aside a named bar for each name. A lower fee is a different product.",
      "At home the counterparty is the household: fire, theft, a forgotten combination, a safe that advertises itself. In a vault it is the operator, the insurer, and the law of the place. On an unallocated book it is the claim itself — a promise to deliver metal, not a named pile.",
    ],
  },
  {
    heading: "Home",
    paragraphs: [
      "Home keeps the metal in the household’s control. There is no vault fee and no auditor. The operational risk sits with the object: fire, flood, theft, a move that leaves a drawer behind, a combination nobody else can recover. A visible safe is also a sign. A hiding place no one else can find is a place no one else can recover.",
      "Household insurance, where it exists for metal, is a contract with limits. Neighbours, visitors, and repair people change who knows the house. Those are the practical household risks that come with control.",
    ],
  },
  {
    heading: "Allocated and unallocated",
    paragraphs: [
      "Allocated storage, as the bullion trade uses the word, identifies specific bars or coins as belonging to a named holder. The metal is segregated. A bar list, a serial, a weight, a fineness, and a vault location should be nameable. Identifiable bars and coins are the test. If the paperwork cannot name the pieces, “allocated” is only a label.",
      "Unallocated storage, and the pool accounts that work the same way, is a claim on a stack. The operator owes metal of a published specification and does not set aside a named bar. The book is easier to run — ounces in, ounces out — and easier to confuse with a bank deposit. If you cannot point to a bar list, you have a claim, not a stack.",
      "A statement that says “allocated” and then lists only a weight is a claim with a flattering adjective. Pooled metal can sit in a real vault and still not be anyone’s identifiable pile.",
    ],
  },
  {
    heading: "Documentation and segregation",
    paragraphs: [
      "An allocated arrangement should say whose name is on the metal, where it sits, how it is identified, and what happens if the operator fails. Serials, bar lists, and a statement of segregation make the claim inspectable. They do not make the metal safer.",
      "Segregation means the objects are not mixed into the operator’s inventory and not treated as a loan the operator can re-pledge at will. The contract either says that or it does not. Jurisdiction, the custodian, and the limits of any insurance are part of the same counterparty.",
    ],
  },
  {
    heading: "The object and the place",
    paragraphs: [
      "A large wholesale bar is dense and awkward to move. A vault that handles bars by serial is built for that density. A common bullion coin is easier to recognise in a drawer and easier to carry in ones. Small minted bars sit between those poles. Fabrication, premium, and resale friction are compared on [gold bars vs coins](/gold-silver/bars-vs-coins). The form you hold and the place it sits are one decision.",
      "A coin that paid more fabrication per ounce does not become a different metal at home. A bar with a smaller gap to spot does not become allocated because someone said the word. A seller who will “store it for you” and never ship has only moved the custody question into another costume.",
    ],
  },
];

const spottingFakes: Section[] = [
  {
    heading: "",
    paragraphs: [
      "Popular coins and small bars with famous stamps are copied. The first filter is a counterparty you can still find in a year, and a check of weight and dimensions against a published figure. That is a filter for the obvious. It is not a home laboratory, not a guarantee, and not a test manual.",
    ],
  },
  {
    heading: "A filter, not a laboratory",
    paragraphs: [
      "A filter asks whether this object fails an obvious check against a known spec or a known desk. A laboratory asks whether the metal is what the stamp claims, to a stated tolerance, under a method that can damage a good piece if it is done badly.",
      "A piece that matches weight and dimensions can still be plated, filled, or struck from the wrong alloy. A piece that fails them is a reason to stop treating the stamp as settled. The gap between those two facts is why a filter is not a guarantee.",
    ],
  },
  {
    heading: "Counterparty before gadgets",
    paragraphs: [
      "The first defence is the desk, not the scale. A counterparty you can still find in a year has a name, a place, and a history that can be checked without their own FAQ. They will still answer after the parcel arrives. A stranger at a table, a social-media account, or a one-week shopfront has none of that.",
      "A widely struck government coin or a well-known small bar has a published weight, a published diameter, and a public vocabulary of usual copies. An obscure commemorative, or a private pour with no serial, has fewer figures to check against. Popularity also attracts copies. A common type is easier to filter and easier to fake.",
      "Metal that has already been accepted still has to sit somewhere — home, an allocated vault, or an unallocated claim. That menu is [storing gold and silver](/gold-silver/storage). Whose books you trusted, and whether the object matches the spec, comes before the place it sits.",
    ],
  },
  {
    heading: "Weight, dimensions, edge, reed, stamp",
    paragraphs: [
      "Weight is the cheapest published number. Mints and refiners print a troy weight and a tolerance. A scale that resolves a tenth of a gram will show a piece that is light or heavy against that figure. A piece far off is not yet proven fake. It is no longer a piece you treat as settled on the stamp alone.",
      "Diameter, thickness, and sometimes a shape come next. A minted coin is a repeatable object. A poured bar is less so, but a famous small bar still has a length and a width in a public spec. Right weight and wrong size means a different alloy or a different object. Together the two checks only remove the crude copies.",
      "Reeding that is uneven, a stamp that is soft or crowded, a colour that is trying too hard — compare those against a known genuine piece of the same product if one is at hand. Colour is the weakest of the four. Lighting and wear change it. None of the looks is conclusive.",
    ],
  },
  {
    heading: "A price far below the field",
    paragraphs: [
      "A quote far below everyone else’s print is information. Spot is a screen price for a paper ounce. The object on a counter carries fabrication, shipping, and a dealer’s book. An ask that undercuts that whole field by a wide margin has to be explained by something other than generosity — a distressed sale, a thin market, or a stamp that is not the metal.",
      "Treat the outlier as a warning, not a bargain. A high ask is not proof of honesty. A low ask is not proof of a fake. The price is one more reason to stop.",
    ],
  },
  {
    heading: "When a professional is needed",
    paragraphs: [
      "Weight and a ruler do not close a case where a fake would change a household’s or a firm’s books. A desk that will still be there next year does not close it either, if the object itself is the question.",
      "Assay offices, refiners, and some dealers run the tests that settle a doubtful piece. Sending a piece out costs time and a fee. Keeping a doubtful piece without that step leaves the risk that the stamp is theatre. If a plated bar or a filled coin would matter, use a professional.",
    ],
  },
  {
    heading: "Kitchen tests",
    paragraphs: [
      "Acid tests, X-ray fluorescence, ultrasound, specific-gravity baths, and magnet tricks are not a home method. A wrong test can damage a good piece. A right test, done without a method, can still be misread. Popular coins and famous small bars attract copies that already know the amateur checks.",
    ],
  },
];

const beginnerChecklist: Section[] = [
  {
    heading: "",
    paragraphs: [
      "First ounces are four decisions: form, counterparty, where the metal will sit, and what gets written down. Skip one and the others get expensive — an object with no place, a drawer with no record, a quote from a desk that will not answer next year.",
    ],
  },
  {
    heading: "The quote is the last number",
    paragraphs: [
      "The seller, the place, and the record are cheaper to settle once the form has a name. A quote with no form is a screen ounce. A parcel with no place is metal in transit toward a question that has not been answered.",
      "The seller is a name, a place, and a history that can be checked without their own FAQ. The record is invoices, serials, and a note of location that is not only the same drawer as the metal.",
    ],
  },
  {
    heading: "Form and size before the screen",
    paragraphs: [
      "A poured kilo, a one-ounce minted bar, and a government bullion coin can share a fineness and still be different objects. Weight and fineness describe the metal. Form describes the work done to it. A large bar spreads fabrication. A one-ounce piece carries that cost alone. The comparison is on [gold bars vs coins](/gold-silver/bars-vs-coins).",
      "Name the form and the size before the quote. Otherwise the screen ounce is being compared to a story about purity. A proof or a scarce date is priced as an object with a story. Bullion is metal with a common stamp. Mixing the two turns a fabrication gap into a narrative price.",
    ],
  },
  {
    heading: "Ask, bid, and the gap",
    paragraphs: [
      "The object in hand was poured or struck, shipped, insured, and offered by someone who must later bid for it. The gap above the screen is the premium over spot — form and liquidity, not a second chemistry.",
      "The bid is what a desk will pay for that object today. A fat ask and a poor bid make the piece expensive twice. The gap moves with mint capacity and with how common the stamp is. That is a supply of objects, not a signal that metal has become a bargain.",
    ],
  },
  {
    heading: "The place, before the van",
    paragraphs: [
      "Home, an allocated vault, or an unallocated claim — access, cost, and whose books stand in the way. Choose among them before a parcel is in the post. A box on a van is a delay, not a decision. The menu is on [storing gold and silver](/gold-silver/storage).",
      "Home keeps the metal near, and the fire and theft risk with the household. A vault is distant, and the risk is theirs. Allocated storage names specific bars or coins. An unallocated or pool account is a claim on a stack, not a named pile. A seller who will “store it for you” and never ship has moved custody into another costume.",
      "Invoices, serials, and a note of where the metal sits belong in writing somewhere that is not only the same drawer. The paperwork does not make the metal safer. It makes the other three facts checkable.",
    ],
  },
  {
    heading: "A reason to stop",
    paragraphs: [
      "Copies exist, especially of popular coins and of small bars with famous stamps. A desk you cannot find next year, a weight or diameter that misses the published spec, or a quote far below everyone else’s print is a reason to stop treating the stamp as settled. It is not a verdict.",
      "The counterparty comes before the scale. Weight and dimensions catch the crude copies. A price far below the field is a warning, not a bargain. A piece that matches the spec can still be plated. If a fake would matter, a professional is the next step. The longer filter is [spotting fakes](/gold-silver/spotting-fakes).",
    ],
  },
];

const buyingOnline: Section[] = [
  {
    heading: "",
    paragraphs: [
      "A screen quote is not a pile on a counter. Between the number and an object in hand sit a dealer, a payment, a carrier, and a piece of paper. Each can fail on its own. Remote buying is that logistics: identity, whether the payment can still be clawed back, how the parcel moves, and what the invoice names.",
    ],
  },
  {
    heading: "Who the dealer is",
    paragraphs: [
      "A dealer is a name, a place, and a history you can check without relying only on their own FAQ. A registered company, an address that is more than a box story, years of the same trade under the same name — ordinary facts. A social-media handle, a one-week shopfront, or a page that answers every question with its own marketing is a thinner counterparty.",
      "Checkable history means records outside the seller’s site: a company register, contact details that have stayed put, the same desk still answering after a parcel arrives. It is not a star collage the desk wrote for itself. Online, the object is not yet in the room, so the desk is the first fact, not the scale. A name that cannot be found next year is a reason to stop before any metal moves.",
    ],
  },
  {
    heading: "Whether the payment is final",
    paragraphs: [
      "Some rails leave a window to dispute a charge. Others settle as a final transfer: once the funds are gone, getting them back is slow, expensive, or closed. A method that reverses is a different product from one that does not.",
      "Know whether the payment is still reversible after the desk says the metal has shipped, and what the desk’s terms say about that moment.",
    ],
  },
  {
    heading: "The price is locked at the order",
    paragraphs: [
      "The number on the order is the price of that order. A later screen print does not reopen it. Dealers commonly buy the metal, or hedge the sale, at acceptance, so the book is committed at that print.",
      "Cancelling after the spot price has moved can leave the buyer liable for the difference. Dealer terms often call this a market-loss clause. It is common in those terms and conditions, and it applies whether the screen has since fallen or risen. It is not a forecast of the next print.",
      "Payment deadlines are typically short. How long the window lasts is in that dealer’s terms, and it differs by desk and by country. A late transfer can still trigger the market-loss clause.",
    ],
  },
  {
    heading: "Shipping, insurance, and the empty box",
    paragraphs: [
      "Shipping is the stretch where the object has left the desk and has not arrived. Insured carriage, a signature on delivery, and an address under your control are the ordinary facts. A box that advertises bullion is also a sign. Discreet packaging is a habit of the trade for that reason.",
      "An empty box is a tracking line that ends without an object that matches the invoice. Insurance pays only the loss its contract describes.",
    ],
  },
  {
    heading: "When a parcel does not arrive, or arrives light",
    paragraphs: [
      "Until handover, transit risk generally sits with the seller: loss, theft, or a box that never arrives. Handover is delivery to the buyer, often against a signature. A signature the buyer did not make is a different handover, and the tracking line is only the carrier’s scan.",
      "Terms vary by dealer and by country. The dealer’s terms and conditions say when risk moves — on dispatch, on a carrier scan, or only on signature. Read them before the metal is on a van.",
      "Reporting deadlines exist, and they are short. Carrier rules, the insurer, and the dealer’s terms each set a notice window for a missing parcel, a light carton, or obvious damage. The number of days is written there.",
      "Film or photograph the unboxing before the contents are handled, including the outer labels and the seal. Keep the packaging, the labels, and the inner wrapping. Compare the weight and the dimensions with the invoice.",
    ],
  },
  {
    heading: "What the invoice names",
    paragraphs: [
      "Product name, weight, fineness, and serials when the object carries them are the ordinary fields. The premium — the gap between the screen ounce and the line on the invoice — belongs on the same paper. That gap is the [premium over spot](/gold-silver/premium-over-spot): form and liquidity on a named object. Without those facts a later dispute is an argument about a story.",
      "A weight and a fineness without a product name is a paper ounce with adjectives. A product name without a weight is a stamp without a measure. The invoice does not make the metal safer. It makes the claim checkable when the box is light, the stamp looks wrong, or the desk and the carrier disagree about what left the building.",
    ],
  },
  {
    heading: "“We store it for you”",
    paragraphs: [
      "A seller who will only store the metal and never ship has not finished the purchase. The custody question has changed costume. If the metal exists as a named pile at all, it still sits somewhere — a vault claim, or an unallocated line on someone else’s books. That menu of access, cost, and counterparty is [storing gold and silver](/gold-silver/storage).",
      "The logistics end when an object can be signed for at an address you control. A pitch that skips the parcel is a storage pitch.",
    ],
  },
  {
    heading: "A quote far below the field",
    paragraphs: [
      "Spot is a screen price for a paper ounce. The object carries fabrication, shipping, insurance, and a dealer’s book. An ask that undercuts that field by a wide margin has to be explained by something other than generosity.",
      "Treat the outlier as a warning, not a deal. The longer filter for obvious copies is [spotting fakes](/gold-silver/spotting-fakes). A high ask is not proof of honesty. A low ask is not proof of a fake.",
    ],
  },
];

const warehouses: Section[] = [
  {
    heading: "",
    paragraphs: [
      "In **1640**, Charles I seized merchants’ bullion stored in the Tower mint because the Crown needed cash for war, and depositors who had treated a royal warehouse as safe learned that a sovereign can close the window. After the Restoration, London’s custom shifted toward goldsmiths, private keepers whose running-cash notes could be endorsed onward while the metal stayed put.",
      "Those notes were still claim checks on deposited metal, and once someone else would take the paper in payment, a debt could be settled without the metal leaving the vault. City giro balances, war-bank notes, regency shares, and revolutionary land paper each grew from that habit, on their own dates.",
    ],
  },
  {
    heading: "A claim check, not a currency",
    paragraphs: [
      "Someone delivered coin or bullion, the keeper recorded a weight and a fineness, and the paper said that metal could be collected. Until the paper circulated it was a receipt, useful and portable, and still a ticket to a vault.",
      "The ordinary test was whether the holder could still get the metal at the window. Counterparties took the slip because they trusted the warehouse, not because a statute had declared it money, so the legal form stayed a deposit and the economic fact stayed custody.",
      "Later talk of “paper money” is wider than this. The receipt pointed at gold and silver rather than replacing the unit, and merchants used the paper so they would not have to cart mixed specie through the street each time a bill fell due.",
      "The keeper’s reputation was the whole machine at this stage. An honest vault and an open window made the ticket almost as good as coin, and if the keeper lent the metal, or the sovereign seized it, the ticket was only as good as the next rumour.",
    ],
  },
  {
    heading: "Private vaults, civic tables, goldsmiths",
    paragraphs: [
      "Late-medieval and early-modern Europe already knew the warehouse model in Italian cities, where money-changers and deposit bankers in Venice, Genoa, and Florence took in coin, kept accounts, and transferred balances for merchants who did not want to settle in bags. Private houses failed when loans and the vault got tangled, and cities then reached for a public table, a bank whose books the bill market had to use.",
      "That civic answer is older than London goldsmith notes. Barcelona’s Taula de Canvi dates from **1401**, Venice opened the Banco della Piazza di Rialto in **1587** after private-bank failures, and Amsterdam’s Wisselbank, in **1609**, became the model public deposit bank. Public tables and private goldsmiths were parallel answers to the same custody problem, not a single national ladder.",
      "London’s path ran through the mint and then through goldsmiths. After the Tower seizure of **1640**, merchants no longer treated a royal warehouse as a safe one, and after the Restoration the goldsmiths took the custom, issuing running-cash notes that could be endorsed onward.",
      "Those notes were still, in form, claims on metal left with a private keeper, but the goldsmiths also lent, and the float — the metal that stayed while the paper moved — became a loan book. In **1672** the Stop of the Exchequer suspended payments on much of that royal debt, and goldsmith-bankers who had treated the Exchequer as a safe asset discovered that a sovereign borrower can close a window too.",
    ],
  },
  {
    heading: "When the receipt starts to move",
    paragraphs: [
      "What changed the receipt into money in use was circulation without movement of the metal. Once a third party accepted the ticket in payment, the issuer had issued money in use even if the law still called it a deposit receipt, and the vault need not empty because the paper did the paying.",
      "As long as redemption was ordinary, people held the ticket because it was lighter than coin, not because they had given up on coin. When issue outran what the window could pay, the same paper became a bet on the keeper, a quiet shift from warehouse to bank that did not require a theory of fiat, only a queue the till could not meet.",
      "The warehouse receipt still named metal in a pile, while a bank note promised to pay, often against a mixed reserve and a loan book, and a public-bank balance was a book entry the city or the state had made hard to refuse for large settlement. The first could become the second without a revolution, and the second became the third when settlement was pulled onto a public ledger.",
    ],
  },
  {
    heading: "Why a public bank",
    paragraphs: [
      "Private keepers solved a storage problem and then a payment problem, but they did not, by themselves, give a whole market one book everyone had to use. Worn and foreign coin made large bills of exchange a fight over which pile counted, so a public deposit bank could take in mixed specie, credit a standard bank money, and force wholesale payments through its books.",
      "Amsterdam built that table. The [Bank of Amsterdam](/history/banks-paper/bank-of-amsterdam), the Wisselbank of **1609**, long had a reputation for not lending — a florin banco as a claim on metal, not on a loan — until concealed lending, made public in the **1780s–1790s**, broke that reputation.",
      "England’s later public machine was different again. The Bank of England, chartered in **1694**, was born as war finance with a note issue attached rather than as a city giro table, and it stopped paying gold for its notes in **1797** and resumed only in the **1820s**.",
    ],
  },
  {
    heading: "A short timeline",
    paragraphs: ["Civic tables, goldsmith notes, and a war bank — on separate dates."],
    list: [
      "**1401.** Barcelona’s Taula de Canvi: an early civic deposit table.",
      "**1587.** Venice’s Banco della Piazza di Rialto, after private-bank failures.",
      "**1609.** Bank of Amsterdam: public deposit money for the bill market.",
      "**1640.** Charles I seizes mint deposits in the Tower; London custom shifts toward goldsmiths.",
      "**Mid-seventeenth century.** Goldsmith running-cash notes circulate by endorsement; the receipt pays.",
      "**1672.** Stop of the Exchequer; private paper that funded the Crown meets a closed sovereign window.",
      "**1694.** Bank of England charter: war loan and notes — a different public machine from Amsterdam.",
    ],
  },
  {
    heading: "Why the handoff matters",
    paragraphs: [
      "Once notes and book money were public, the issuer could be leaned on: a city could borrow against the vault, a crown could borrow against a charter, a regency could fuse a note-issuing bank with a rising company, and revolutionary paper could be tied to confiscated land and issued faster than it was retired. Those steps were possible because the public had already learned to pay with paper claims.",
      "[John Law’s](/history/banks-paper/john-law) Mississippi System broke in **1720**: notes and shares under a French regency. The [assignats](/history/banks-paper/assignats) ran from **1789** to **1796** as revolutionary paper with a land story, and Germany’s mark in **1923** was a twentieth-century collapse after war, reparations, and extreme monetization.",
      "All of them rested on the habit the goldsmiths taught London: a slip of paper could settle a debt while the metal stayed where it was. The ticket stayed good exactly as long as the window paid.",
    ],
  },
];

const amsterdam: Section[] = [
  {
    heading: "",
    paragraphs: [
      "On the Dam in the early seventeenth century, a bill drawn on Amsterdam could still turn into an argument over metal: foreign dollars, clipped pieces, worn domestic coin — which pile counted as payment? In **1609** the city opened a public answer. Mixed specie went into the Wisselbank. A standard bank guilder came out on the books. Large settlement moved by **giro** — a debit and a credit — while the vault stayed shut.",
      "That civic ledger sat between a [warehouse receipt](/history/banks-paper/warehouses-to-public-banks) and the note-issuing banks that came later. The **agio** — the premium of bank money over street coin — is how the market priced the unit while the reputation held. Concealed lending is how the reputation later broke.",
    ],
  },
  {
    heading: "Why a civic ledger",
    paragraphs: [
      "Amsterdam was a bill-of-exchange market. Large debts among merchants were written on the city. Payment still meant assembling a pile of coin and haggling over quality. Private cashiers already kept money and made transfers. Failures and quality fights still reached the wholesale market.",
      "The city answered with a public deposit bank. An ordinance of **31 January 1609** created the Amsterdamsche Wisselbank. Mixed specie went in. A standard credit came out. Large bills drawn on Amsterdam were to be settled through its books. The point was not to invent a national paper currency. It was to give the bill market one ledger everyone had to use.",
    ],
    figure: {
      src: "/images/history/banks-paper/bank-of-amsterdam/dam-wisselbank-1611.jpg",
      alt: "Engraving of Dam Square crowded with people, with the old town hall, the Nieuwe Kerk spire, and the Weigh House.",
      caption: "The Dam in 1611: the old town hall that housed the new Wisselbank, with the Nieuwe Kerk and the Weigh House.",
      credit: "CC0 — Rijksmuseum (RP-P-AO-21-5-3).",
      width: 1600,
      height: 1028,
      layout: "breakout",
      placement: 2,
    },
  },
  {
    heading: "How giro money settles",
    paragraphs: [
      "Giro is settlement by transfer of a balance. The depositor does not collect coin and cart it across the Dam. He orders the bank to debit his account and credit another. The metal stays. The books move. For a bill falling due, that is payment.",
      "A warehouse receipt still named metal in a pile. A giro balance was a book credit at a public table, transferable to another account-holder. A circulating bank note — a promise to pay against a loan book — belonged to later corporations. Amsterdam’s ordinary machine was the giro. It did not need a printed note walking the street. It needed a merchant with an account, or a cashier who had one, and a rule that large bills clear on those books.",
      "Convertibility still mattered. Coin could be withdrawn, subject to fees and to the bank’s rules. Fees made leaving the metal in, and paying on the books, the cheaper habit. As long as the window was ordinary, the florin banco was a convenient claim on a civic vault.",
      "From **1683** the bank issued receipts for coin left on deposit. The receipt was a claim on those coins. The bank balance was a transferable credit in banco. To take the original metal out, a holder needed the receipt. To pay a bill, he needed only the balance. The two claims could be sold apart. That split made bank money a settlement unit even when a given bag of coin stayed put. It was still not a circulating note. It was a more complete giro.",
    ],
  },
  {
    heading: "Florin banco and the agio",
    paragraphs: [
      "Bank money and current money were not the same pile. Current coin in daily circulation was worn, mixed, and often light. Banco was the credit on the Wisselbank’s books, written as a full-weight guilder. Because banco was better money for large settlement, it usually stood at a premium — the **agio** — over current coin. The premium often sat near **four to five percent** while the reputation held. The agio was quoted. Merchants treated it as information about the unit.",
      "A florin banco, on the advertised model, was a claim on metal in the vault, not on a loan. That is why Adam Smith could still describe the bank, in **1776**, as a place that took in coin and did not lend. The later books would show the reputation running ahead of the vault.",
      "None of this made Amsterdam a modern central bank. There was no national note issue. There was no statutory duty to backstop a private banking field. The Wisselbank was a municipal giro table for the bill market. It could be leaned on by the city that owned it, and in time it was.",
    ],
  },
  {
    heading: "Concealed lending",
    paragraphs: [
      "A public bank can be a warehouse with better accounting. It can also become a lender in secret. Amsterdam did both, in sequence.",
      "From the late seventeenth century, and more clearly in the eighteenth, the bank made advances to the city of Amsterdam and to the Dutch East India Company that were not advertised as the old warehouse model. Overdrafts against the vault are still loans. They were not posted as the florin banco’s public story. For decades the agio and the reputation could live together because the market still treated banco as metal-quality money.",
      "War strained the concealment. In the Fourth Anglo-Dutch War, **1780–1784**, lending to the Company and the city rose. The coin stock no longer matched the deposit book. When that lending became public knowledge in the **1780s–1790s**, the agio collapsed. Bank money went from a premium to a discount. The institution never recovered its old role as the settlement unit of the entrepôt.",
      "French occupation in **1795** found a bank that had already lost the trust that made giro as good as a full vault. Liquidation was completed in **1819**. Reputation, concealed fiscal use of the metal, then a quoted premium that died when the books were known: the Wisselbank’s end was its own.",
    ],
  },
  {
    heading: "A short timeline",
    paragraphs: ["From the 1609 ordinance to liquidation."],
    list: [
      "**31 January 1609.** City ordinance: the Wisselbank takes in coin and credits bank money.",
      "**Seventeenth century.** Large bills on Amsterdam settle by giro; banco stands at an agio over worn current coin.",
      "**1683.** Receipts for deposited coin; balances and metal claims can be sold apart.",
      "**Late seventeenth–eighteenth century.** Concealed advances to the city and the Dutch East India Company.",
      "**1780–1784.** Fourth Anglo-Dutch War; lending against the vault rises.",
      "**1780s–1790s.** The lending becomes public; the agio collapses; the old role is gone.",
      "**1795–1819.** French occupation, then liquidation.",
    ],
  },
  {
    heading: "One book the market had to use",
    paragraphs: [
      "Once a whole market pays on one public book, the issuer can be leaned on. The city can borrow against the vault and still call the credit a warehouse claim. Amsterdam taught the habit: book or paper money as settlement, with metal in the background until it is not.",
      "London built a different machine. The [Bank of England](/history/banks-paper/bank-of-england), chartered in **1694**, was war finance with a note issue attached, not a city giro table. It was built for a crown’s borrowing, not for a city’s bill market.",
      "For most of two centuries the florin banco was quoted above the coin it claimed. When the city’s loans became known, the premium went to a discount, and the table that had settled the bill market of Europe never recovered its place.",
    ],
  },
];

const england: Section[] = [
  {
    heading: "",
    paragraphs: [
      "In **February 1797** an Order in Council stopped the Bank of England paying gold for its notes, and the Restriction Act made that stop a statute, so the paper stayed in London’s tills and the pound kept its name even though holders could no longer test it in coin at Threadneedle Street. Gold went to a premium against that paper, and it would be more than twenty years before the window opened again.",
      "Those notes were already a century old. In **1694**, during the Nine Years’ War, a private corporation had been chartered to lend about **£1.2 million** to the Crown and to issue paper the public could pass, and that is the paper that was still in the tills when payout stopped.",
    ],
  },
  {
    heading: "",
    paragraphs: [
      "When William III was at war with Louis XIV, the Crown needed a large loan at once. In London, goldsmith running-cash notes already circulated as private claims on metal left with a keeper, and paying with a slip of paper was already a habit that came from those goldsmiths and from warehouse receipts. The Stop of the Exchequer in **1672** had shown what that habit was worth when a sovereign closed the window on paper that had funded the Crown.",
      "The [Bank of Amsterdam](/history/banks-paper/bank-of-amsterdam) had opened in **1609** as a municipal ledger for the bill market — mixed coin in, bank money out, bills settled by giro — and for a long time its reputation was that it did not lend, though concealed lending and the collapse of the agio came much later. The **1694** statute created a company whose first asset was a loan to the state and whose liabilities included notes the public could pass. Those notes were a promise to pay coin, and they came from a corporation that had already lent to the Crown.",
    ],
  },
  {
    heading: "A charter for a war, 1694",
    paragraphs: [
      "Parliament needed money for the Nine Years’ War, and the scheme that raised it was a subscription of about **£1.2 million** lent to the government at interest against a stream of taxes. The subscribers were incorporated as the Governor and Company of the Bank of England, a corporation that could deal in bills and bullion, take deposits, and issue notes payable on demand in coin.",
      "William Paterson and others had argued for such a bank, and a private company received the public privilege because the fiscal need was urgent. People took the notes because the window paid, and because London learned to treat that paper as cash.",
      "The charter was renewed because the state still needed the lender, and later renewals bought more loans, longer privileges, and a tighter hold on joint-stock note issue in England.",
    ],
  },
  {
    heading: "Notes become London paper",
    paragraphs: [
      "Over the eighteenth century those notes became the ordinary paper of London, so a merchant could pay a debt with one without carting coin across the City. As long as redemption was ordinary, the note was a convenient claim on metal: the unit remained the pound, and the paper was how it moved.",
      "Country banks issued their own notes outside London, but in the capital these notes crowded the field. From **1708** no other English bank with more than six partners could issue notes — a joint-stock monopoly that left private country issue standing, but kept a second Bank of England from appearing.",
      "Holders could present a note and ask for gold, and counterparties took the paper because they trusted that window. While it was open the note was a claim on metal; when it shut, the same note was still what people spent, if they would hold it.",
    ],
    figure: {
      src: "/images/history/banks-paper/bank-of-england/great-hall-1808.jpg",
      alt: "Hand-colored aquatint of the Bank of England’s Great Hall: a tall columned room with clerks at counters and customers crossing the floor.",
      caption: "The Great Hall of the Bank of England in 1808, from Ackermann’s Microcosm of London — Rowlandson and Pugin.",
      credit: "CC0 — Metropolitan Museum of Art (59.533.569).",
      width: 1600,
      height: 1340,
      layout: "breakout",
      placement: 2,
    },
  },
  {
    heading: "Restriction, 1797",
    paragraphs: [
      "War with revolutionary France strained the gold stock, as coin left for subsidies, for armies, and for hoards when invasion talk rose. In **February 1797** an Order in Council told the Bank to stop paying gold for its notes, and the Bank Restriction Act of **1797** made that suspension statute, so the notes stayed in circulation while the window did not.",
      "During the restriction, when coin had left daily trade and paper filled the till, the Bank issued small notes of **one and two pounds**. The Bullion Report of **1810** argued, from the premium of gold over notes, that the paper pound had depreciated.",
      "Prices rose and gold stood at a premium, but the notes did not collapse, and the public kept paying with them through the long war with France.",
    ],
    figure: {
      src: "/images/history/banks-paper/bank-of-england/gillray-midas-1797.jpg",
      alt: "Hand-colored Gillray caricature of William Pitt as a giant Midas astride the Bank of England, swallowing gold and spewing paper notes.",
      caption: "Gillray, “Midas, Transmuting All into Paper” (1797) — Pitt turns the Bank’s gold into notes after the Restriction.",
      credit: "CC0 — National Gallery of Art, Washington (2015.49.1).",
      width: 1011,
      height: 1400,
      layout: "float-end",
      placement: "start",
    },
  },
  {
    heading: "Resumption in the 1820s",
    paragraphs: [
      "Cash payments did not return with the first peace. After Waterloo the question was when, and at what gold definition, the Bank would pay again, and Peel’s Act of **1819** set the path: full gold payout on notes resumed in **1821**, two years ahead of the Act’s final date.",
      "The notes had stayed in use through the war, and in **1821** the Bank paid gold again at the old metal unit because the issuer had survived and chose to pay.",
      "The loan book and the note issue remained; what returned was the ordinary test at the window.",
    ],
  },
  {
    heading: "A short timeline",
    paragraphs: ["From the Exchequer stop to cash payments again."],
    list: [
      "**1672.** Stop of the Exchequer; private paper that funded the Crown meets a closed sovereign window.",
      "**1694.** Charter: about £1.2 million as a war loan, with a note issue attached.",
      "**1708.** Joint-stock note-issue monopoly in England; the notes become the London standard.",
      "**Eighteenth century.** The notes become the ordinary paper of London.",
      "**February–May 1797.** Order in Council, then the Bank Restriction Act: gold payout on notes stops.",
      "**1810.** Bullion Report: notes trade at a discount to gold.",
      "**1819–1821.** Peel’s Act; cash payments resume. Restriction ends in the 1820s.",
    ],
  },
  {
    heading: "War finance with a note attached",
    paragraphs: [
      "Once notes are the ordinary cash of a capital, the issuer can be leaned on, and a crown can borrow against a charter. London’s daily money had become a bank’s paper, and that paper lost its metal window, then got it back.",
      "France tried two other answers in the same century. [John Law](/history/banks-paper/john-law) fused a note-issuing bank with a trading company, and the System broke in **1720**; the revolutionary [assignats](/history/banks-paper/assignats) of the **1790s** tied paper to seized land and died in **1796**. Neither came back to metal at the old unit. London did, in **1821**.",
    ],
  },
];

const assignats: Section[] = [
  {
    heading: "",
    paragraphs: [
      "By **1795**, shops in revolutionary France quoted two worlds: a paper price that moved by the week, and a coin price people preferred. Assignats, notes first issued in **1789–90** and supposedly retired by sales of seized church and émigré land, still filled drawers, but they no longer did the work of money, and the Directory was already returning toward metal.",
      "The land behind those notes was real, and the promise was that paper would come back in as land went out, yet the quantity rose faster than retirement. France paid its way in that paper for about six years, then abandoned it.",
    ],
  },
  {
    heading: "Paper against land to be sold",
    paragraphs: [
      "The National Assembly inherited a broken treasury, and in **November 1789** it placed church property at the disposal of the nation. That stock, later enlarged by émigré estates, became the biens nationaux. The first assignats, decreed in **December 1789**, were large, interest-bearing paper: more a state claim to be paid from land sales than a daily note.",
      "A warehouse receipt still named metal at a window, and a [Bank of England](/history/banks-paper/bank-of-england) note was a circulating promise to pay coin, subject to the Bank’s rules, but an assignat was a state liability whose advertised stop was land to be sold rather than coin on demand. You could not walk to a vault and demand a posted weight. You were told the land was there, and that sales would retire the paper.",
      "The land story was the political sale, because metal was scarce in the till and land was visible. If the paper was a claim on that land, the argument ran, it could not become worthless. Land can be real and still fail as a stop if issue is not retired and no window pays a fixed thing.",
    ],
  },
  {
    heading: "From bond to currency",
    paragraphs: [
      "In **April 1790** the paper was recast as circulating money: interest was cut and then removed, and denominations fell until assignats could pay wages and buy bread. What had been a fiscal instrument for absorbing debt became the everyday unit.",
      "The Assembly treated quantity as a vote. In **September 1790** a large new issue was added and called a ceiling, and the ceiling did not hold. Later years added more paper against the same land story, then against war. Once small notes exist, the state can pay in its own slip, and retirement becomes a hope about future sales rather than a nightly burning that matches the press.",
      "Authorized totals moved from a few hundred million livres in the first decrees toward tens of billions by the mid-1790s. Series disagree on the last digit. The order does not: issue outran the sales meant to cancel it.",
    ],
    figure: {
      src: "/images/history/banks-paper/assignats/assignat-10-sous-1793.jpg",
      alt: "Small printed assignat of ten sous, dated 23 May 1793, headed “domaines nationaux”, with a triangle bearing the numeral 10.",
      caption: "Assignat of ten sous (May 1793) — small enough to pay wages and buy bread.",
      credit: "CC0 — Musée Carnavalet, Paris Musées.",
      width: 1280,
      height: 1036,
      layout: "float-end",
      placement: "start",
    },
  },
  {
    heading: "Quantity outran retirement",
    paragraphs: [
      "The advertised mechanism was simple: sell a parcel of the biens nationaux, take assignats in payment, and destroy those notes, so the stock of paper falls as the stock of unsold land falls. In a clean ledger that could work.",
      "The ledger was not clean. Sales were slower than new decrees, and buyers paid in the same paper the state was still printing. Burning some notes while issuing more is not a stop: the land remained while the claim on it multiplied, and a backing story without a hard limit on issue does not retire the paper.",
      "Prices in assignats rose, and metal went to a premium, then out of sight. Shops quoted two worlds: a paper price that moved, and a coin price that people preferred. That is the ordinary death of a unit — not a missing acre on a map, but a public that will not hold the slip.",
    ],
  },
  {
    heading: "War, the Maximum, and a dead unit",
    paragraphs: [
      "In **April 1792** France went to war, and armies, contractors, and the later levée en masse were paid in new assignats, so revolution at home and war abroad used the same press. The Terror’s **Maximum** (**1793–94**) tried to freeze prices in paper. Controls can hide a price for a time, but they do not retire paper, and after Thermidor the Maximum was repealed and the hidden price became the street price.",
      "By **1795** the assignat was failing as a store of value and as a unit of account, and markets reached for coin, barter, or foreign units. In **February 1796** the printing plates were destroyed in public, though the Directory had already begun to live with metal again. A brief sequel, the mandats territoriaux, tried another land paper in **1796** and died in months. That is a postscript, not a second System.",
      "The paper did not vanish from drawers; it ceased to be money. France returned toward specie by abandoning the assignat, not by promising to redeem the same notes later at an old metal definition.",
    ],
    figure: {
      src: "/images/history/banks-paper/assignats/destruction-of-plates-1796.jpg",
      alt: "Engraving of officials feeding a bonfire in a Paris square while onlookers watch smoke rise past the buildings.",
      caption: "Burning the assignat plates on the Place Vendôme, 19 February 1796 — later engraving.",
      credit: "CC0 — Musée Carnavalet, Paris Musées (G.29143).",
      width: 887,
      height: 1292,
      layout: "float-start",
      placement: 1,
    },
  },
  {
    heading: "A short timeline",
    paragraphs: ["Exact issue totals vary by series. The order does not."],
    list: [
      "**November 1789.** Church property placed at the nation’s disposal — the first biens nationaux.",
      "**December 1789.** First assignats: large, interest-bearing paper against future land sales.",
      "**April 1790.** Recast as circulating money; interest cut, then removed; smaller notes follow.",
      "**September 1790.** A large new issue; the Assembly calls the total a ceiling. The ceiling does not hold.",
      "**April 1792.** War; the press becomes war finance as well as land finance.",
      "**1793–94.** The Maximum tries to freeze paper prices; after Thermidor the controls go.",
      "**1795–February 1796.** The unit dies; plates destroyed; the Directory returns toward metal.",
      "**1796.** Mandats territoriaux: a short second land paper, then gone.",
    ],
  },
  {
    heading: "Land on the advertisement, press in the till",
    paragraphs: [
      "Once a state could pay in its own land-tied slip, the issuer could be leaned on. The Revolution needed a till and the wars needed a larger one, and the press, not the biens nationaux advertised as the limit, was what actually filled them.",
      "France had already lived through one paper disaster: [John Law and the Mississippi Bubble](/history/banks-paper/john-law) in **1720**. The Revolution did not revive that bank-and-company machine. It issued state paper with a land story — and still printed faster than sales could retire it.",
      "Across the Channel, the same wars strained the [Bank of England](/history/banks-paper/bank-of-england). In **1797** London stopped gold payout on Bank notes; those notes stayed everyday English money, and resumption in the **1820s** brought the window back. England suspended and resumed. France’s paper died.",
    ],
  },
];

const whyMarkets: Section[] = [
  {
    heading: "",
    paragraphs: [
      "Long before anyone struck a coin, traders in Mesopotamia settled large debts in silver by weight. They counted in shekels, and a shekel was a weight, not a coin. Along the Levant, ingots, rings, and cut pieces changed hands as hacksilver — metal taken by the scale. Egyptian gold did the same work at a higher value. Nobody had decreed any of it. The two metals had won a long contest against everything else people tried.",
      "Coinage came much later, as a faster way to check the metal. The metal came first. The stamp came second.",
    ],
  },
  {
    heading: "Cattle, grain, shells, copper",
    paragraphs: [
      "Plenty of things have been money close to home. Cattle settled a fine in a village that already priced in livestock, grain paid a tax if the collector took it before it spoiled, cowries moved along coasts, and copper and bronze served as small change where the sums were small. When the trade is near and everyone knows the goods, people use what is at hand.",
      "Distance breaks those goods. An ox cannot settle a debt two seas away. Grain rots. Shells vary. Copper is useful, so it gets used up, and it is bulky for a large payment. A unit that has to travel, wait a year, and still be accepted by a stranger who never saw where it came from needs different qualities.",
      "A ruler can name what his tax office will take. That is power over a till. It does not make a distant trader hold the named thing overnight. When a unit failed in the hand — too heavy, too perishable, too easy to fake, too easy to grow — trade drifted to something else. Again and again, it drifted to gold and silver.",
    ],
  },
  {
    heading: "Why cattle and grain lost",
    paragraphs: [
      "Economists later wrote the reasons down as six properties. Each one is a job a payment has to do when the other side is a stranger and the money may sit for a year.",
      "**Durability** is why a debt can wait out a generation. Gold does not rot and does not rust in ordinary air, and silver tarnishes while the metal remains, whereas grain, cattle, and cloth do not offer that pause. A store of value is first a store. The thing must still be there.",
      "**Divisibility** is how the same debt gets paid without slaughtering an ox. Metal can be cut, weighed, and recast, so one lump settles a large claim and still leaves a remainder, while a live animal or a finished cloth is ruined by being divided. Change is how a unit works at more than one size of payment.",
      "**Homogeneity**, once the metal is refined, is why one ounce can stand in for another. Cattle are not interchangeable, shells vary, and mixed copper is a guess. When pieces of the same fineness are alike, weight becomes a language, and the scale replaces the argument about which cow or which lump.",
      "**Scarcity** is why a king cannot harvest a new stock from a field when the treasury is short. Gold and silver are costly to find and to refine. The stock can grow — mines open, and one mountain would later flood a century with silver — but it does not appear because someone needs it this afternoon. Scarcity here means costly expansion, not a pile that never changes.",
      "**Recognizability** is what lets a stranger tell the metal from a look-alike without a letter of introduction: color, weight in the hand, the streak on a touchstone, the ring of a good piece. The tests were crude. They were cheap enough to use at a distance, which mattered more than hiring an assayer for every bargain.",
      "**Portability** is value per weight, and it is why a small mass of gold can settle a large debt while silver, heavier for the same purchasing power, became the everyday metal of Mediterranean trade and gold stayed the metal of large sums. Both still beat cattle on a ship and grain in a wagon.",
      "The six work together. A durable metal that cannot be divided is jewelry. A scarce metal no stranger can recognize is a rumor. A portable metal a king can plant is a season’s money. Gold and silver were the overlap that survived contact with people who did not share a temple, a harvest, or a law.",
    ],
  },
  {
    heading: "Two metals, two jobs",
    paragraphs: [
      "Gold and silver were never the same instrument. Gold packs more value into a smaller weight. It suited tribute, treasuries, and large settlements. Silver sat closer to daily trade: enough value to be worth carrying, enough bulk that ordinary payments did not come down to dust. Ancient economies often used both, with copper or bronze underneath for the smallest change. That was a habit of scale, not yet a legal ratio.",
      "Much later, governments would write a fixed ratio between the two into law, and then watch the pattern that carries Gresham’s name when the market ratio moved: the metal the law overvalued stayed in circulation, and the other left. That fight was about metals already in use. Traders had the split long before any state named it. It came from the properties themselves — the same durability and sameness, a different value per weight.",
    ],
  },
  {
    heading: "Metal first, mint later",
    paragraphs: [
      "Paying by weight is slow. Scales, touchstones, and arguments about fineness are the price of using anonymous metal in a market of strangers. A stamp is a claim about weight and fineness. It does not create the metal. It cuts the cost of checking it.",
      "In Lydia, in western Anatolia, in the seventh and sixth centuries BCE, someone struck a lump of electrum — a natural mix of gold and silver — with a punch, and later with a design. That is the conventional start of struck coinage. The invention was the mark, not the ore. You still had to trust whoever made the mark. You no longer had to weigh every lump.",
      "The stamp moved trust. It did not abolish it. When the design was honest, coin traveled farther than hacksilver. When the coin was lightened, people went back to the scale or hoarded the better pieces. Greek silver, Roman debasement, and a gold coin that held its weight for centuries all came after the mint. None of them is where metal became money.",
      "Neither is **1971**, when the United States stopped redeeming dollars in gold for foreign treasuries. By then gold had been money for thousands of years. The warehouse receipt — paper claiming a pile of coin somewhere else — came long after people trusted the pile. Gold and silver were in the bag before either existed.",
    ],
  },
  {
    heading: "Then the mark",
    paragraphs: [
      "So the order runs like this. Markets chose the metal. Then a mint put a mark on it, so strangers could skip the scale. [Lydia and the first coins](/history/ancient/lydia-first-coins) is where that punch lands. The rest of [ancient money](/history/ancient) — Athens’ silver owls, Rome’s thinning denarius, Constantine’s solidus — runs on a choice traders had already made.",
    ],
  },
];

const lydia: Section[] = [
  {
    heading: "",
    paragraphs: [
      "In a market of strangers in western Anatolia, a lump of electrum still started an argument at the scale: how much gold was in it, and how much silver. Then someone struck the lump with a punch, and later with a recognisable design, so a buyer could check the king’s mark instead of every grain. That happened in Lydia, in the **seventh and sixth centuries BCE**, and it is the conventional starting point for struck coinage. The ore was old. The stamp was new.",
      "Traders had been settling in metal by weight for a long time already — that is the story of [why markets chose gold and silver](/history/ancient/why-markets-chose-gold-silver). Lydia did not invent monetary gold and silver. It made them cheaper to check.",
    ],
  },
  {
    heading: "Where and when",
    paragraphs: [
      "Western Anatolia sat on the trade routes between the Aegean and the interior of Asia Minor, and Lydia’s kings controlled river gold and electrum sources that made a local mint possible. Archaeology and the literary tradition place the first true coins in this zone in the later seventh century BCE, with wider use in the sixth.",
      "Claims about the exact first year vary with the dig and with how one defines a coin. The broad agreement is narrower: Lydia is where struck pieces carrying a state or royal mark became a habit of payment, not a one-off curiosity, and Ionian cities nearby took the practice up and adapted it. The Aegean learned the stamp.",
      "Lydia was not the birth of money. Mesopotamian silver accounts and Levantine hacksilver already measured value by weight, so what Lydia added was a portable claim about that weight — a design you could recognise without opening every bag to the scale.",
    ],
  },
  {
    heading: "Electrum, punch, and type",
    paragraphs: [
      "Early Lydian pieces were often electrum, gold and silver mixed, sometimes from river metal whose ratio was hard to read by eye. A blank was prepared and a punch or die left a mark; later issues carried a clearer type, a design that named the issuer and implied a standard.",
      "Electrum’s mixed nature made the stamp especially useful, because without a trusted mark every lump invited an argument about assay. With a mark, the buyer still trusted the king or the city, but the trust was concentrated: check the type, not every grain. The stamp moved the cost of verification, and it did not abolish trust.",
      "Weights and denominations changed over time, so small pieces settled everyday trade while larger ones settled bigger claims. The metal remained the substance, and the type was the shortcut. Numismatists still argue over how early blanks were cast or cut and how soon a true reverse die appears, but the monetary point is simpler: a repeatable mark turned an anonymous alloy into a circulating claim.",
      "Hoards and find-spots show the pieces moving well beyond the palace, and that circulation is the test. A royal souvenir that never leaves the treasury is not a new way of paying. Lydia is remembered because the habit stuck.",
    ],
    figure: {
      src: "/images/history/ancient/lydia-first-coins/electrum-trite-lion-punch.jpg",
      alt: "Electrum coin with a lion’s head on one face and two deep rectangular punch marks on the other.",
      caption: "Electrum coin — a lion’s head on one face, two punch marks on the other.",
      credit: "Public domain — American Numismatic Society (1970.218.1).",
      width: 2430,
      height: 1105,
      layout: "inset",
      placement: 1,
    },
  },
  {
    heading: "Croesus and separate gold and silver",
    paragraphs: [
      "Tradition credits **Croesus**, in the mid-sixth century BCE, with issuing pure gold and pure silver coins rather than only electrum — the royal name later attached to those separate issues. Whether or not every detail of that story holds, the logic is clear. Separating the metals makes fineness easier to state and to check. Electrum hid a ratio. A gold coin or a silver coin announces what is in it.",
      "Separate issues also point toward a world in which gold and silver do different jobs — large sums and everyday trade — under named standards. The later Greek silver networks and Rome’s pairing of the aureus and the denarius grow out of that habit. Lydia wrote no mint ratio into law. It showed a state choosing what its stamp would promise.",
      "When Persia conquered Lydia, the habit did not vanish. Imperial coinage absorbed the technology and carried it outward, and the stamp traveled with power. Subject cities and provincial mints learned that a typed piece could carry tax and trade farther than unmarked bullion — as long as people believed the type.",
    ],
    figure: {
      src: "/images/history/ancient/lydia-first-coins/gold-stater-lion-bull.jpg",
      alt: "Lydian gold coin with the foreparts of a lion and a bull facing each other.",
      caption: "Lydian gold coin — a lion and a bull facing each other.",
      credit: "CC0 — Metropolitan Museum of Art Open Access (26.59.5).",
      width: 1400,
      height: 1130,
      layout: "inset",
      placement: 1,
    },
  },
  {
    heading: "What the stamp changed, and what it did not",
    paragraphs: [
      "A stamp cuts the cost of checking weight and fineness among strangers. You still have to trust the issuer, and you no longer have to weigh every lump if the type is honest and familiar. When that trust holds, coin travels farther than anonymous hacksilver.",
      "When the type was lightened or the alloy cheated, people went back to the scale, discounted the coin, or hoarded the better pieces. A stamp is a claim, and claims can fail. Greece’s silver network, Rome’s slow debasement, and a later gold coin that held its weight are all stories about what happens after the mint exists. None of them shows that metal needed a king before it could be money.",
      "Metal first. Stamp second. A king could speed adoption by demanding taxes in his coin, but he could not make a distant trader treat a bad alloy as good gold. The market still tested the coin in the hand.",
    ],
  },
  {
    heading: "A short timeline",
    paragraphs: [],
    list: [
      "**Before coinage:** Silver and gold already settle debts by weight — shekels, hacksilver, ingots — across the Near East.",
      "**Later 7th century BCE:** Struck electrum pieces appear in the Lydian and Ionian zone; punches and early types.",
      "**6th century BCE:** Typed coin in wider use; the Croesus tradition of separate gold and silver issues.",
      "**After Lydia’s fall:** Persian and Greek mints carry the stamp into larger monetary networks.",
    ],
  },
  {
    heading: "A cheaper check, not a new metal",
    paragraphs: [
      "From Lydia the stamp spread west across the Aegean. In Athens it met a silver mine, and the result was a coin strangers trusted from Sicily to the Black Sea — [Greece: silver and trade](/history/ancient/greece-silver-trade) follows it. Every later chapter of [ancient money](/history/ancient) starts from the same Lydian idea: a mark that saves the buyer a trip to the scale.",
      "Coins were a way of checking metal. Paper claims on metal, and governments promising to redeem them, were still more than two thousand years away.",
    ],
  },
];

const greece: Section[] = [
  {
    heading: "",
    paragraphs: [
      "A stranger in an Aegean port could accept a familiar Athenian owl faster than a lump of anonymous bullion. Greek city-states turned mines and mints into a commercial network, and Athens gave it a face: silver from **Laurion**, struck into the owl **tetradrachm**, a known weight that crossed the sea without a letter of introduction. Whoever held the mine held fiscal power. Laurion helped pay for fleets and public life.",
      "The stamp itself came from the east — [Lydia and the first coins](/history/ancient/lydia-first-coins) is where the punch first hit metal. Greece shows what happened when many city mints and many trade routes came to share one metal language.",
    ],
  },
  {
    heading: "City mints, not one empire mint",
    paragraphs: [
      "Classical Greece was a world of poleis — cities with their own laws, their own gods, and often their own coin. Aeginetan turtles, Corinthian pegasi, and Athenian owls were different types on related silver habits. Weight standards differed: Aeginetan, Attic, and others. Traders learned the types the way later merchants learned foreign coins — by familiarity, and by the scale when familiarity failed.",
      "Colonies and trading posts carried Greek coin habits around the Black Sea, into southern Italy and Sicily, and along the Levantine coast. Silver was not only Athenian. Athens is simply the best-documented case, because Laurion and the Athenian empire left a thicker written trail.",
      "The network was the point. A trader in a port could take a known tetradrachm faster than unmarked bullion. That is Lydia’s logic at Mediterranean scale. Exchange tables and money-changers still mattered where standards differed; the typed coin narrowed the argument to which city’s silver you held.",
    ],
  },
  {
    heading: "Laurion and Athenian fiscal power",
    paragraphs: [
      "The Laurion mines, in the south of Attica, produced silver that Athens coined and spent. Ancient accounts tie Laurion to naval power — above all to the decision, after a rich strike in the early fifth century BCE, to build a large fleet. Tonnage figures are debated. The chain is not: mine, mint, pay, ships and citizens.",
      "A city with its own silver could pay without waiting for taxes in kind. Coin wages and coin payments built a public economy that looked different from a palace handing out grain. Laurion was a strategic asset.",
      "Enslaved labour, underground galleries, and refining workshops made the district an industrial landscape by ancient standards. Output rose and fell with the veins, with war, and with management. When production dropped or war cut off the mines, Athens felt it in the treasury. Silver supply was policy as much as geology.",
      "Other Greek regions had mines too. Laurion is remembered because of what Athens did with it: a democracy that coined its mountain into sea power and public pay.",
    ],
  },
  {
    heading: "The Attic owl tetradrachm",
    paragraphs: [
      "The Athenian tetradrachm — Athena on one side, an owl and an olive sprig on the other — became a widely trusted silver piece of roughly **seventeen grams** on the Attic standard. Its design stayed stable enough that markets from the Aegean to the Near East recognised it. That recognition was infrastructure.",
      "The owl was shorthand for a claim: this much silver, this fineness, this city’s reputation. Counterfeits existed, and so did testing. The type still lowered the cost of checking compared with unmarked metal. Later imitations and eastern copies show how far the design traveled as a brand of silver weight.",
      "Fame was not monopoly. Other cities coined. Persian sigloi, and later Alexander’s coinage, circulated in the same silver world. The owl simply ties mine, mint, and Mediterranean circulation together in one object.",
      "A stable design mattered as much as a beautiful one. A merchant who saw the same Athena and the same owl year after year could price a cargo without a fresh assay on every bag. That is Lydia’s lesson at commercial scale.",
    ],
  },
  {
    heading: "Trade, tribute, and what silver did",
    paragraphs: [
      "Silver paid mercenaries, bought timber and grain, and settled balances between cities. Tribute under Athenian leadership arrived in coin or was converted into it. Temples stored wealth; markets spent it. The metal moved as public finance and as private trade at once.",
      "Gold existed, and mattered for large reserves and for dealings with the east. But everyday Greek money talk was silver talk. Silver’s value per weight suited commercial trade; gold packed more value into less mass. Greece built its network on the everyday metal.",
      "Ports from Sicily to the Black Sea priced cargoes in familiar silver weights. That shared language sits between Lydia’s stamp and Rome’s two-metal state. The Aegean taught strangers to settle in typed silver before a single empire tried to run gold and silver together under fiscal strain.",
    ],
  },
  {
    heading: "A short timeline",
    paragraphs: [],
    list: [
      "**Archaic period:** Greek cities adopt coinage after the Lydian and Ionian habit; several weight standards in use.",
      "**Early 5th century BCE:** Laurion wealth tied to Athenian naval expansion in the literary tradition.",
      "**Mid-5th century BCE:** Owl tetradrachms circulate widely; tribute and trade settle in silver.",
      "**4th century BCE and after:** Macedonian and Hellenistic coinages overlay and extend the silver language.",
    ],
  },
  {
    heading: "A typed silver language",
    paragraphs: [
      "Laurion and the owl turned a mine and a design into a settlement language for the whole Mediterranean. The next test of that language came in Rome, where one state ran gold and silver side by side and, under the pressure of paying armies, slowly thinned the silver — [Rome: denarius, aureus, slow debasement](/history/ancient/rome-denarius-aureus).",
      "Two thousand years later another mountain, on another continent, would flood the world with silver on a scale Athens never saw. That is [Potosí](/history/silver/potosi).",
    ],
  },
];

const rome: Section[] = [
  {
    heading: "",
    paragraphs: [
      "By the worst years of the third century, many coins that still passed as silver were bronze underneath. A wash kept a familiar face on the metal. A soldier paid in that piece held something that looked like the old money and spent like a token. Rome had not started there.",
      "For a long time the state ran two metals at once. The gold **aureus** covered large payments and stores, while the silver **denarius** covered wages, taxes, and ordinary trade, and bronze, with orichalcum, covered the smallest change. Different metals for different sizes of payment.",
    ],
  },
  {
    heading: "A gold coin, a silver wage",
    paragraphs: [
      "The denarius had been Rome’s workhorse silver unit since the Republic. Under the early empire it was meant to stay a stable silver coin. Augustus and the Julio-Claudians inherited the weights and the tariffs and adjusted them. Pay tables still named how an aureus stood to a denarius. Traders and goldsmiths watched a different number: what the metal itself would bring.",
      "Soldiers’ pay, grain contracts, and tax demands all moved through these units. The coin in the hand was public finance.",
    ],
  },
  {
    heading: "The official rate and the metal",
    paragraphs: [
      "A treasury can post how many denarii equal an aureus. Traders and goldsmiths watch the price of the metal, which does not have to match the figure in the accounts. When silver is cheap against that official rate, silver coin is the easier thing to spend or to carry back to the mint, and gold tends to be hoarded or exported. When silver is dear, the sorting turns. The better metal leaves the street. The worse coin stays in the prices people actually pay. Later writers gave that pattern Gresham’s name.",
      "Rome went further than a drift between two honest coins. The mint watered the silver piece, so the name on the type stayed while the metal inside it fell, and a unit still called silver had become a token.",
    ],
  },
  {
    heading: "The silver thinned, then the wash",
    paragraphs: [
      "Silver fineness in the denarius declined through the first and second centuries. Wars, donatives — cash gifts from the emperor — and the ordinary cost of administration pressed the treasury. Nero’s reforms are the early famous change of weight and alloy. Later reigns took the same step. Each cut could be described as temporary. Together they left a lighter, baser denarius.",
      "In the third century the **antoninianus** spread as a common coin. On the tariff it was often treated as a double denarius. It was struck with a silver wash, and the silver in it fell sharply across the decades. By the worst years of the crisis many of these pieces were bronze cores under that wash. They looked like silver money. They behaved like tokens a paymaster could force into circulation.",
      "Prices counted in that coin rose. People discounted the bad pieces. When a bargain had to settle in something real, they asked for better coin or for bullion, and they changed what a contract would accept. What the state owed, reckoned in coin, had outrun the honest metal it could put into coin, so the mint stretched the stock it had. No single emperor emptied the standard in an afternoon. The lightening was repeated, reign after reign, because paying people now was what political survival required.",
      "Hoards from those years still mix better coins with worse ones. Markets sorted what the mint had blurred. Silver worth keeping went into bags. Washed pieces stayed in the price of the street.",
    ],
  },
  {
    heading: "Armies that had to be paid now",
    paragraphs: [
      "Civil war, the frontiers, and armies that answered to more than one commander arrived at the same table. Troops wanted coin before the next march. Usurpers and the emperors they challenged bought loyalty the same way. Metal from the mines, and metal taken as booty, did not show up on the payroll’s day. Inside a system that still counted pay in coin, the lever at hand was debasement: less silver in the piece that kept the old name.",
      "Aurelian, and reformers after him, tried to put the types back in order. Diocletian’s edict on prices, and the changes under Constantine, belong with that later repair. Before the repair, the split was already plain. Once the silver unit no longer meant what its face claimed, anyone who could choose moved toward gold, toward a piece they still recognised, or toward payment in kind. The aureus had sat above the denarius for large sums all along. As the silver coin failed, that gold piece was where trust in a large payment went.",
      "It is too neat to say the empire fell because prices rose, as if the mint were the only cause. Military strain, political strain, and the size of the population sat beside the treasury. What the coinage had become, in those years, was emergency finance. Silver took the loss.",
      "A soldier paid in the baser coin still needed real goods. The official tariff said one thing. The discount in the market said another. A metal coinage can fail as a unit of account on that gap alone. Nobody had to issue a paper note for it to happen.",
    ],
  },
  {
    heading: "A short timeline",
    paragraphs: [],
    list: [
      "**Republic through the early empire.** The denarius is the silver workhorse. The aureus is the gold unit. Bronze is the small change.",
      "**First and second centuries.** The silver in the denarius is reduced by stages. A reform now and then resets expectations, and only for a while.",
      "**Third century.** The antoninianus spreads. Its silver content collapses. The pressure of military pay is sharpest here.",
      "**Late third century into the early fourth.** Attempts to restabilise the coinage. Gold’s place grows, as the large unit people will still trust.",
    ],
  },
  {
    heading: "The face and the metal",
    paragraphs: [
      "What was left was a name that had run ahead of the metal. Gold and silver had shared one state’s pay tables. Spending ran past what the mines and the booty could fill. The coin that was lightened was the silver one, until a wash over bronze stood where a denarius had been. The aureus was still the gold coin for a large payment, once silver no longer matched its face.",
    ],
  },
];

const solidus: Section[] = [
  {
    heading: "",
    paragraphs: [
      "In the early **fourth century**, Constantine’s mints settled on a gold coin of tightly held weight and fineness — about **1/72 of a Roman pound**, roughly **4.5 grams** — and that **solidus** became the premier gold unit of the late Roman world. It outlasted the western empire and lived on in Constantinople as the **nomisma**. What made it famous was not its beauty. It was that the weight stayed put.",
      "The timing mattered. By the worst years of the third century, many coins that still passed as silver were bronze underneath, a wash over a familiar face, while pay tables and tax assessments still needed a piece strangers would trust overnight. Gold already covered large payments, so Constantine’s solidus made that order explicit and durable.",
    ],
  },
  {
    heading: "What Constantine changed",
    paragraphs: [
      "In the 310s the solidus stuck as the empire’s premier gold unit. The tetrarchs before Constantine had experimented with gold, and his coin is the one that held, so accounts, taxes, and payments to the elite could name a piece whose metal content people trusted. Bronze and reformed base coins still handled small change under other names.",
      "The work came during imperial consolidation after civil war, when a state that collected and spent across an enormous territory needed a gold unit that did not have to be re-assayed every time a bag crossed a desk. Pay tables that could name a reliable gold piece cut through the confusion left by silver coins that no longer meant what their designs claimed.",
      "That practical usefulness is why the solidus outlived slogans of restoration. It became the reference gold coin for centuries — not because a decree said so forever, but because the metal in the hand stayed close to what the type promised.",
    ],
  },
  {
    heading: "A known weight of gold",
    paragraphs: [
      "What set the solidus apart was not a handsome type. It was discipline about mass and purity, so a merchant or a tax official could treat the coin as a known quantity of gold — the same logic as an early mint stamp, only now the promise was a gold weight held for generations.",
      "The pressure to debase never disappears in a state that needs money. The solidus is remembered because, for long periods, authorities treated its standard as something to defend, and later debasements and reforms were measured against the memory of that hard gold piece.",
      "Silver and base coins could still be adjusted for local pay, while the solidus had a different job: the large, trusted settlement piece people reached for after silver’s reputation had burned. Everyday markets still needed small change. Large contracts and fiscal accounts needed something that held.",
      "Fractions — the semissis, the tremissis, and later related issues — let gold work at more than one size of payment without abandoning the fixed weight. The full solidus stayed the reference, and a half or a third was still a slice of the same standard rather than a new promise invented for convenience.",
    ],
  },
  {
    heading: "From Rome to Byzantium: the nomisma",
    paragraphs: [
      "As imperial power centered on Constantinople, the solidus continued in Greek as the nomisma, with related denominations. Western kingdoms minted their own gold at times, often imitating familiar types, while the eastern empire kept the solidus alive as a working standard for Mediterranean and Near Eastern trade.",
      "Foreigners gave good Byzantine gold names that signaled trust, and the medieval “bezant” of western sources is that reputation traveling. Across changing dynasties the coin’s weight stayed credible enough to price contracts and tribute, so a merchant who had never seen the emperor still knew what a solidus-weight of gold looked like in the balance.",
      "Byzantine finances were not frozen. The empire had its own crises, reforms, and later lightenings, and even so, for a long stretch, the solidus and its heirs kept their metal. The unit could outlast a capital because the scales, rather than the slogans, were what people trusted.",
      "Trade routes still needed a settlement metal strangers would accept overnight, and for centuries the nomisma filled that role because the mint’s promise stayed close to the metal in the hand.",
    ],
  },
  {
    heading: "How long a gold weight can last",
    paragraphs: [
      "A lasting gold weight does not mean Rome never fell. The collapse of the west and the survival of the east are separate facts from the mint’s scales, and a gold standard can outlast a capital. This one outlasted western Rome by the better part of a thousand years.",
      "Clipping and debasement fail on the scale; washed silver had taught everyone to look. The solidus’s reputation rested on how often that check still matched the type. A coin you hold is honest — or not — by metal and mass. That is the whole test.",
      "Later Europe would invent different instruments: warehouse receipts, deposit banks, banknotes — claims on metal kept elsewhere. Those are other machines. The solidus is simpler. Its promise is the gold in the hand.",
    ],
  },
  {
    heading: "A short timeline",
    paragraphs: [],
    list: [
      "**Early 4th century:** Constantine establishes the solidus as the premier gold unit, about 1/72 of a pound.",
      "**4th–5th centuries:** The gold solidus frames elite and fiscal payments while the memory of third-century silver lingers.",
      "**Byzantine centuries:** The nomisma carries the weight forward; western traders call good eastern gold the bezant.",
    ],
  },
  {
    heading: "Where the weight held",
    paragraphs: [
      "Third-century silver had been thinned until a wash stood where a denarius had been, and Constantine answered with gold of fixed weight. That weight held for longer than the western empire itself. A solidus is a coin you hold. Its honesty is metal and mass.",
      "Anyone curious about how Rome’s everyday silver got there can read [Rome: denarius and aureus](/history/ancient/rome-denarius-aureus). The solidus itself needs no sequel: for centuries, the type and the gold stayed close enough that strangers could settle on the scales.",
    ],
  },
];

const earlyUs: Section[] = [
  {
    heading: "",
    paragraphs: [
      "On **2 April 1792**, Congress wrote gold and silver into United States law at a mint ratio of **fifteen to one**, so a dollar could be paid in either metal at that legal relation. Which metal actually stayed in circulation was decided by the market ratio abroad, not by the preamble. When world prices moved, Gresham’s pattern appeared: the legally overvalued metal stayed, and the other was exported or hoarded.",
      "The statute did not invent American money. It named a unit for a republic that already paid in Spanish dollars, wrote gold beside that silver at a fixed legal price, and then left the world market to decide which metal actually circulated. Within a dozen years the Mint had stopped striking its two headline coins. Forty-two years later Congress moved the ratio.",
    ],
  },
  {
    heading: "A mint, and a dollar in two metals",
    paragraphs: [
      "The Coinage Act of **1792** established a Mint in Philadelphia under its first director, David Rittenhouse, and defined the dollar in both gold and silver. A silver dollar was to contain **371.25 grains** of pure silver, and gold coins were set so that fifteen ounces of pure silver equaled one ounce of pure gold at the Mint. That **15:1** ratio was the legal bridge between the two metals.",
      "The Act also named smaller silver coins and gold eagles, half-eagles, and quarter-eagles, with copper cents and half-cents for the smallest change. Either metal could settle a dollar debt at the posted weights, which is what made the design bimetallic in law. The statute did not invent money. It named a unit and a ratio for a republic that already traded in Spanish dollars and foreign coin.",
      "Hamilton’s Report on the Establishment of a Mint (1791) had argued for a bimetallic dollar and for a ratio close to market practice, and the 1792 Act is what Congress made of that argument. Later politics would treat “bimetallism” as a slogan. In 1792 it was a mint board: two metals, one legal unit, a fixed conversion.",
    ],
  },
  {
    heading: "The Spanish dollar in the background",
    paragraphs: [
      "The early United States did not invent its silver weight from blank paper. The Spanish eight-real piece — the [piece of eight](/history/silver/piece-of-eight) — had long been the common dollar of Atlantic trade. American contracts and statutes often meant that coin when they said “dollar.” The 1792 silver weight sat close to that familiar piece.",
      "Foreign coin remained legal tender for years, because the Mint was slow to supply enough domestic pieces, and what actually circulated was a mix of Spanish and other foreign silver, scarce gold, and bank notes of uneven quality. The statute named an American unit. Daily payment still used what was in the bag.",
      "Potosí silver and Spanish minting had already made a global silver coin. The United States adopted a dollar that traders already understood, then wrote gold beside it at a fixed ratio — the [bimetallism](/history/silver/bimetallism) that American politics would fight over for the rest of the century.",
    ],
  },
  {
    heading: "Mint ratio versus market ratio",
    paragraphs: [
      "A mint ratio is a legal price: how many ounces of silver equal one ounce of gold at the Mint. A market ratio is what traders actually pay in London, Amsterdam, or Paris. When the two drift, arbitrage follows. The metal that is cheaper at the Mint relative to the world is brought in for coinage. The metal that is dearer at the Mint is melted, exported, or hoarded.",
      "That is Gresham’s pattern in mint dress: the legally overvalued metal stays in circulation; the undervalued metal leaves. A preamble cannot outvote the price of silver in London.",
      "Through the early nineteenth century, silver often looked cheap at 15:1 relative to European gold–silver prices, so gold tended to leave and the republic’s circulating coin leaned silver. The legal bridge still said both metals. The till said otherwise.",
      "The Mint felt the arbitrage at once. New, full-weight American silver dollars were shipped to the West Indies and swapped for worn Spanish pieces, which came back to be recoined. Gold eagles were worth more as metal abroad than as coin at home, and they were melted or exported. By **1804** the Mint had stopped striking both the silver dollar and the eagle. Coining the headline pieces had become a subsidy to the traders who carried them away.",
    ],
  },
  {
    heading: "The 1834 correction",
    paragraphs: [
      "In **1834** Congress cut the pure gold in the ten-dollar eagle from **247.5** grains to **232** and left the silver dollar alone. The mint ratio moved to roughly **16:1**. The intent was gold-friendlier: to bring gold back into circulation by making an ounce of gold buy more silver at the Mint than before.",
      "After 1834, gold coins became more common in domestic use. Silver dollars and smaller silver still mattered, but the legal tilt had shifted. The arithmetic was the same as in 1792 — a fixed ratio meeting a moving market — only the numbers changed. When Congress left the standard silver dollar off the coin list in [1873](/history/america/crime-of-1873), a system that already leaned gold made the omission easy to frame as clarification.",
      "1834 did not end silver politics. Subsidiary silver and later “free silver” campaigns still filled the century. What it showed was that Congress could rewrite the bridge when circulation failed the preamble.",
    ],
  },
  {
    heading: "A short timeline",
    paragraphs: [],
    list: [
      "**1791:** Hamilton’s mint report argues for a bimetallic dollar and a practical gold–silver ratio.",
      "**2 April 1792:** Coinage Act; Mint established; silver dollar at 371.25 grains pure; gold at 15:1.",
      "**1790s–1820s:** Foreign silver (especially Spanish dollars) remains central to circulation; gold often scarce at 15:1.",
      "**1804:** Mint stops striking silver dollars and gold eagles as both leave the country.",
      "**1834:** Pure gold in the eagle cut from 247.5 to 232 grains; mint ratio moves to ~16:1; gold returns more readily to the till.",
      "**1873:** Coinage Act drops the standard silver dollar from free coinage.",
    ],
  },
  {
    heading: "The bridge and the till",
    paragraphs: [
      "Congress could name the dollar in two metals and post a ratio between them. It could not make merchants in Havana or London honour that ratio. In 1792 the law said gold and silver. For forty years the till said Spanish silver, and gold went abroad.",
      "The dollar’s weight came from the Spanish piece that had crossed the Atlantic long before the republic. The ratio came from Hamilton’s arithmetic. What circulated was decided by the gap between the two, and by 1834 Congress had learned to move the ratio rather than argue with the market.",
    ],
  },
];

const jackson: Section[] = [
  {
    heading: "",
    paragraphs: [
      "The Second Bank of the United States was a privilege written into a federal charter: private stockholders owned most of it, while the United States owned a share, named directors, and kept the Treasury’s cash in its vaults. The Bank issued notes that passed from hand to hand and could present the notes of state banks for gold or silver, so whoever held those public balances could lend on them.",
      "A corporation with a federal seal and the government’s account was not a neutral warehouse for coin. It was a favored issuer sitting on the country’s cash, which is what the cartoons and the campaign were about.",
    ],
  },
  {
    heading: "The charter of 1816",
    paragraphs: [
      "Congress had tried the arrangement once. The First Bank of the United States ran from **1791** to **1811** and was not renewed. After the War of 1812, with the Treasury short and many state banks refusing to redeem their notes, James Madison signed a new charter in April **1816**. The Second Bank opened in Philadelphia in January **1817**, for twenty years, with a capital of **$35 million**. Twenty-five directors governed it, five appointed by the president and the rest elected by the stockholders, and branches followed the settlement west until there were twenty-five of them.",
      "Nicholas Biddle became president in **1823**. The Bank held federal deposits, paid the government’s bills, and issued its own notes, and it also accumulated the notes of state banks so it could present them for coin. Supporters called that discipline. Critics called it a monopoly with politics attached. It was not a lender of last resort, and it did not hold the banking system’s reserves; it was large, chartered, and close enough to the Treasury to loosen or tighten credit with other banks’ notes and with the public cash.",
    ],
  },
  {
    heading: "The veto of 10 July 1832",
    paragraphs: [
      "A recharter bill went to Congress in January **1832**, four years before the charter expired, because Henry Clay was among those who wanted the question forced before the election. Both houses passed it, and Jackson sent it back on **10 July 1832**.",
      "The veto message, in the wording of A Compilation of the Messages and Papers of the Presidents (1897), as transcribed by the Avalon Project at Yale Law School, says: “It is to be regretted that the rich and powerful too often bend the acts of government to their selfish purposes.” The same paragraph speaks of using the laws “to grant titles, gratuities, and exclusive privileges, to make the rich richer and the potent more powerful,” and it closes on the bill itself: “In the act before me there seems to be a wide and unnecessary departure from these just principles.” Citing papers already before Congress, the message put foreign holdings at **$8,405,500** of the **$28 million** in private stock on **1 January 1832**, mostly in Britain.",
      "That is an attack on exclusive privilege, not a plan that moves the Treasury onto coin or stops banks from issuing notes. Congress did not override the veto. Jackson won reelection that autumn, and Biddle still ran the Bank under the old charter, so only the renewal was dead.",
    ],
  },
  {
    heading: "Where the deposits went",
    paragraphs: [
      "The veto left the public money where it was. After the election Jackson ordered it out of the Bank. By late **1833** most of the federal deposits sat in selected state banks, called pet banks. The cash did not become coin in a government vault. It became balances at banks that issued notes and made loans. One privilege had been broken into several, and the pieces were easier to expand.",
      "Biddle did not replace the lost deposits with new private funds. He limited credit and called in loans through **1833** and **1834**, counting on the squeeze to force the Treasury back. Credit tightened in the commercial cities. The contraction won no recharter. In April **1834** the House voted to leave the deposits with the state banks and not to renew the Bank. Calling in loans showed what the critics had claimed: one corporation could make money scarce.",
      "Land offices in the West were selling fast, and the buyers often paid with bank notes. In **1836** the Specie Circular instructed those offices to take gold or silver. That was a hard-money brake on paper land sales. It was also a sudden demand for coin from banks that had already lent against the boom. The federal charter expired the same year.",
    ],
    figure: {
      src: "/images/history/america/jackson-and-the-bank/downfall-of-mother-bank-1833.png",
      alt: "Lithograph cartoon: Andrew Jackson holds up an order removing the public deposits while the Bank’s columns collapse and Nicholas Biddle, drawn as a devil, flees with his allies.",
      caption: "“The Downfall of Mother Bank” (1833) — Jackson’s order removing the deposits brings the Second Bank down.",
      credit: "Public domain — Library of Congress (LC-DIG-ds-14737).",
      width: 1216,
      height: 848,
      layout: "inset",
      placement: 1,
    },
  },
  {
    heading: "Panic of 1837",
    paragraphs: [
      "In **1837** the break came. Banks suspended specie payments. Failures spread among merchants and among the state banks that had been holding public money and lending it out as notes. Cotton prices and credit from Britain were part of the strain. They do not replace the domestic sequence. Public cash had left the chartered bank for banks that multiplied paper, and the Specie Circular had then asked those banks for metal.",
      "Jackson is not the hero of what followed. He had named the Bank’s exclusive privilege and refused to renew it. He had not put a scarcer money in its place. The deposits sat where new notes could be written against them. The panic is what that paper, joined to a government cash account, produced: a boom in promises, then a demand for coin the promises had already outrun.",
      "The Philadelphia institution continued under a Pennsylvania charter and failed in the early **1840s**. The United States went on for the rest of the century without a federally chartered central bank, and it did not go on without paper. In the **1860s** the Union paid its bills in [greenbacks](/history/america/greenbacks-civil-war). Seventy years after **1837**, the [Panic of 1907](/history/20th-century/panic-1907-fed) put a central bank back before Congress, which passed the Federal Reserve Act in **1913**.",
    ],
    figure: {
      src: "/images/history/america/jackson-and-the-bank/clay-the-times-1837.jpg",
      alt: "Crowded street scene cartoon dated July 4th 1837: idle workers, a mother and child begging, a pawnbroker’s, the Custom House demanding specie, and a bank posting “No specie payments made here.”",
      caption: "Edward W. Clay, “The Times” (1837) — idle hands, a pawnbroker’s queue, and a bank that will not pay in specie.",
      credit: "Public domain — Library of Congress (LC-DIG-ds-04507).",
      width: 1680,
      height: 1168,
      layout: "breakout",
      placement: 1,
    },
  },
  {
    heading: "A short timeline",
    paragraphs: ["The charter, the veto, the deposits, the metal, the panic."],
    list: [
      "**1816–17:** Congress charters the Second Bank; it opens in Philadelphia with a capital of $35 million.",
      "**10 July 1832:** Jackson vetoes recharter. He is reelected that autumn. The old charter still runs.",
      "**Late 1833:** Most federal deposits have been moved to selected state banks, the pet banks. Biddle calls in loans.",
      "**1836:** The Specie Circular requires gold or silver for public land. The federal charter expires.",
      "**1837:** Panic. Banks suspend specie payments.",
      "**1913:** Federal Reserve Act, after the Panic of 1907.",
    ],
  },
  {
    heading: "Privilege, then a scatter of paper",
    paragraphs: [
      "The fight is remembered as Jackson against the Bank. The stake was custody. Whoever held the Treasury’s balances could lend on them, and whoever issued the notes other banks had to honor could discipline everyone else’s paper. The charter had given both to one corporation.",
      "The veto refused that grant. It did not make the money harder to multiply. The privilege was real. Scattering the public cash into note-issuing banks was not sound money.",
    ],
  },
];

const greenbacks: Section[] = [
  {
    heading: "",
    paragraphs: [
      "In **February 1862**, Congress made United States Notes — greenbacks — legal tender for most debts, because the banks had already stopped paying gold and silver at the end of **1861** and the Treasury still had a war to finance. Gold kept its own price for customs duties and for foreign exchange. In New York a market quoted how many greenbacks it took to buy one gold dollar, and that premium widened whenever Union fortunes looked dark.",
      "The notes suspended the metallic dollar for the duration of the fighting, which is not the same as claiming that paper had replaced metal for good. After Appomattox the argument moved to whether the stock of notes should shrink, whether gold payments should return, and at what parity. The Specie Payment Resumption Act of **1875** named the morning: **1 January 1879**. Between the Legal Tender Act and that date lay seventeen years of war, politics, and a Treasury gathering gold.",
    ],
  },
  {
    heading: "Why the Union issued greenbacks",
    paragraphs: [
      "War spending outran what taxes and bonds could raise, so the Treasury needed a currency the public and its contractors would take when gold coin had left everyday Union payments. Congress authorized United States Notes — demand notes at first, then the familiar green-backed legal-tender notes.",
      "Legal tender meant a creditor had to accept the notes for most public and private debts, though customs duties and the interest on some bonds stayed closer to gold. The notes were obligations of the United States, not warehouse receipts for a named pile of coin, and convertibility into gold stayed suspended for the emergency.",
      "The Confederacy printed its own flood of paper, and that issue died with the regime. The Union’s greenback survived the war and then set the terms of peacetime politics, because every mortgage and bond written in paper was now a bet on whether the notes would ever meet gold again.",
    ],
  },
  {
    heading: "Gold premium and the New York gold room",
    paragraphs: [
      "Once greenbacks were legal tender while gold remained the metal of customs and of foreign bills, two prices appeared, and goods quoted in “currency” (paper) pulled away from prices in gold. In New York a gold market — informal, then more organized — posted the gold premium of coin over greenbacks.",
      "When Union fortunes looked dark, the premium widened, because more greenbacks were needed to buy a gold dollar, and when military and fiscal news improved, the premium narrowed. Importers who needed gold for duties watched that market daily. The worst of it came in the summer of **1864**, with Grant stalled before Petersburg and Confederate raiders near Washington: it took roughly **$2.85** in greenbacks to buy one gold dollar.",
      "The premium is the record that greenbacks were not “as good as gold” during the war. They were a forced paper unit beside a gold unit that still priced customs and foreign exchange. Wage earners felt it as lost [purchasing power](/sound-money/inflation-purchasing-power): the same paper dollar bought less of anything tied to gold or imports, and wages were slow to catch up.",
    ],
  },
  {
    heading: "Legal tender cases and postwar politics",
    paragraphs: [
      "After the war, debtors liked paying in cheaper paper while creditors wanted gold or a smaller note issue, and the Supreme Court’s Legal Tender Cases flipped before they settled. *Hepburn v. Griswold* (**1870**) held the notes could not be forced on creditors for debts contracted before the Act. A year later, with two new justices on the bench, *Knox v. Lee* reversed that. *Juilliard v. Greenman* (**1884**) extended the power to peacetime.",
      "Politics split along familiar lines. “Hard money” voices wanted a rapid return to specie and a smaller greenback stock, while the Greenback Party and agrarian voices wanted more paper, or at least no contraction that would raise the real burden of debts. Bondholders who had lent in gold terms watched every Treasury signal.",
      "National banking acts during and after the war created a federal note framework beside the greenback. The two paper stocks were not the same instrument: bank notes under national charter, United States Notes as direct Treasury obligations. Public argument often mashed them into one “paper money” complaint. The split mattered when resumption came: it was the Treasury’s own notes that had to be redeemed.",
      "The greenback was no longer only a war tool. It was a peacetime unit whose quantity and convertibility would decide winners and losers on every farm mortgage and railroad bond.",
    ],
  },
  {
    heading: "Resumption Act of 1875",
    paragraphs: [
      "The Specie Payment Resumption Act committed the Treasury to redeem United States Notes in coin on and after **1 January 1879**. The Act also allowed gradual reduction of the greenback circulation toward a floor of **$300 million**, and it authorized gold accumulation to make the promise credible.",
      "Resumption did not happen overnight in **1865**. It took a decade of politics, surplus fiscal conditions in some years, and a Treasury that actually built a gold reserve. John Sherman, Treasury secretary from **1877**, sold bonds for gold to fill it. Opponents tried to repeal or soften the commitment. In **1878** Congress stopped further retirement of greenbacks with about **$347 million** still outstanding — but the date held. When the day came, greenbacks traded at par with gold; the wartime premium was gone. The paper note became again a claim on coin at a one-to-one practical rate.",
      "Full legal definition of the dollar as a gold unit waited until the [Gold Standard Act of 1900](/history/america/road-back-gold). Resumption restored the practice; the **1900** statute wrote the definition. Between them sat the silver fight that began with the [Coinage Act of 1873](/history/america/crime-of-1873).",
    ],
  },
  {
    heading: "A short timeline",
    paragraphs: ["From the day the banks stopped paying metal to the morning the premium closed."],
    list: [
      "**December 1861:** Banks suspend specie payments.",
      "**February 1862:** Legal Tender Act — United States Notes (greenbacks) authorized as legal tender.",
      "**1862–65:** Gold premium fluctuates with war news; greenbacks finance a large share of Union spending.",
      "**1865–75:** Postwar fight over contraction versus more paper; Legal Tender Cases in the courts.",
      "**January 1875:** Specie Payment Resumption Act; redemption date set for 1 January 1879.",
      "**1 January 1879:** Specie payments resume; greenbacks at par with gold in practice.",
    ],
  },
  {
    heading: "War paper, then a dated return",
    paragraphs: [
      "The Union paid for much of its war in a note that promised no metal on any date. The gold room in New York priced that promise every day, and the price moved with the battle news. When peace came, the notes did not disappear. They became the ordinary money of farm mortgages and railroad bonds, and every question about their quantity was a question about who owed whom.",
      "Congress answered with a date rather than an open-ended promise. It named **1 January 1879**, let the Treasury gather gold, and held to the day while the arguments continued. On that morning a greenback was worth a gold dollar again.",
    ],
  },
];

const crime1873: Section[] = [
  {
    heading: "",
    paragraphs: [
      "On **12 February 1873**, Congress revised the Mint’s list of coins and left the standard silver dollar off the free-coinage roster, so gold became the effective standard for the dollar’s large unit while subsidiary silver — dimes, quarters, and halves — continued under regulated coinage. The statute did not abolish silver metal. It ended free coinage of the old silver dollar as a full legal peer of gold.",
      "In later agrarian politics that omission became the **“Crime of 1873”**, told as a conspiracy to demonetize silver and enrich creditors. The Treasury, and many economists with it, called the same Act a clarification toward gold, in line with Europe after Germany’s shift in the early 1870s. What sits on the statute book is the Coinage Act of **1873** and its list. The name “crime” is the political memory that organized a generation of American fight.",
    ],
  },
  {
    heading: "Why silver was already under pressure",
    paragraphs: [
      "World silver supply rose in the late nineteenth century — Nevada’s Comstock and other Western mines among the sources — while several European states moved toward gold. After unification Germany dumped silver onto the market, the gold–silver ratio drifted from the old mint habits, and silver’s price in gold fell.",
      "The United States had already tilted gold-friendlier in [1834](/history/america/early-us-coinage), and greenback war finance had suspended specie. By the early 1870s, officials drafting a mint revision treated the silver dollar as a coin little used in large payments and awkward beside a gold unit, so dropping free coinage of that dollar looked, to them, like housekeeping.",
      "Housekeeping in a mint statute can still reprice every farm debt. Under [bimetallism](/history/silver/bimetallism), a mint that coins either metal freely at a fixed ratio gives the cheaper one a floor. When silver could no longer be coined freely into full-weight dollars, silver producers lost that floor, and debtors lost a path to inflate the unit with cheaper metal. That is why a quiet omission became a loud crime in memory.",
      "The timing explains the quiet. In **1873** the silver in a standard dollar was still worth a little more than a dollar in gold, so almost no one brought silver to the Mint to be coined into dollars. Dropping the coin cost nothing that year. Within three years silver had fallen far enough that coining it into dollars would have paid, and the door was already shut.",
    ],
  },
  {
    heading: "Crime or clarification?",
    paragraphs: [
      "The “crime” charge held that the Act was slipped through without honest debate — that silver’s friends in Congress did not see the demonetization coming. Historians still argue how open the drafting was and how much Western silver interests understood at the time. What is not in dispute: the standard silver dollar left the free-coinage list, and gold’s primacy hardened.",
      "The clarification charge held that the United States was joining a gold-standard world, that bimetallism at a stale ratio invited arbitrage, and that subsidiary silver was enough for small change. Europe’s gold turn is real context. It does not erase the domestic distributional fight that followed.",
      "Some of the loudest accusers had voted for the bill. Senator William Stewart of Nevada, a silver-state man, supported it in **1873** and later denounced it as a crime. That is less proof of conspiracy than evidence of how little the omission seemed to matter while silver was dear. The word “crime” arrived after the price fell.",
    ],
  },
  {
    heading: "Free silver and the 16-to-1 demand",
    paragraphs: [
      "[“Free silver”](/history/1896#free-silver) meant unlimited coinage of silver into dollars at a fixed mint ratio — famously **sixteen to one** with gold — without the limits that later compromise acts imposed. Silver producers wanted a Mint bid for their metal. Debtors wanted a larger money stock and a cheaper dollar relative to gold debts.",
      "Congress did not ignore silver entirely after 1873. The Bland–Allison Act (**1878**) and the Sherman Silver Purchase Act (**1890**) required Treasury purchases of silver and limited coinage or note issue against it. Those were compromises, not free coinage at 16:1. Markets still watched whether the Treasury could hold gold payments while it accumulated silver.",
      "The fight ran across the country, because mining states, Southern and Western agrarians, and urban hard-money and creditor interests mapped onto parties and factions. The greenback generation’s paper fight and the silver generation’s metal fight were cousins: both asked whether the dollar would stay scarce relative to debts.",
    ],
  },
  {
    heading: "Bryan, 1896, and the cross of gold",
    paragraphs: [
      "William Jennings Bryan’s **1896** Democratic campaign is the loud face of the silver question. His “cross of gold” speech attacked a gold-only standard as crucifixion of the producing classes. The Republican ticket defended the gold dollar. Bryan lost. Gold discoveries and other conditions eased monetary stringency in the years that followed, but the political memory of 1873 did not vanish.",
      "Bryan did not invent the silver question. He inherited a fight that began with the Mint list of 1873 and ran through purchase acts, Treasury gold drains, and the language of crime. The campaign is the peak volume, not the first statute.",
      "After 1896 the path ran toward the [Gold Standard Act of 1900](/history/america/road-back-gold), which defined the dollar in gold in law.",
    ],
    figure: {
      src: "/images/history/america/crime-of-1873/bryan-16-to-1-1896.jpg",
      alt: "Colour campaign print headed by a portrait of William Jennings Bryan, with the large text “16 to 1” over a printed speech.",
      caption: "“16 to 1 … the speech that won the nomination” (1896) — a campaign print of Bryan’s free-silver speech.",
      credit: "Public domain — Henderson Lithographing Co., Library of Congress (LC-DIG-pga-03796).",
      width: 687,
      height: 1024,
      layout: "float-end",
      placement: "start",
    },
  },
  {
    heading: "A short timeline",
    paragraphs: ["The nickname came later. The Mint list changed first."],
    list: [
      "**1871–73:** Germany and others move toward gold; world silver price under pressure.",
      "**12 February 1873:** Coinage Act omits free coinage of the standard silver dollar.",
      "**1878:** Bland–Allison Act — limited Treasury silver purchases and coinage.",
      "**1890:** Sherman Silver Purchase Act — larger silver purchases; later linked to gold-reserve strain.",
      "**1893:** Sherman Act repealed amid crisis; gold standard politics intensify.",
      "**1896:** Bryan’s free-silver campaign; gold side wins the election.",
      "**1900:** Gold Standard Act — dollar defined in gold.",
    ],
  },
  {
    heading: "After the nickname",
    paragraphs: [
      "A revision of the Mint’s coin list, passed with little notice while silver was still dear, became within a few years the founding grievance of a political movement. The statute changed which metal could be brought to the Mint and turned into dollars without limit. The nickname turned that change into a story about who had been robbed.",
      "Congress spent the next two decades buying silver without restoring free coinage. Bryan carried the grievance to the edge of the White House in **1896** and lost. By **1900** the dollar was gold in law, and the silver dollar that had been dropped from the list in **1873** was a coin, not a standard.",
    ],
  },
];

const roadBack: Section[] = [
  {
    heading: "",
    paragraphs: [
      "On the morning of **1 January 1879**, a United States Note presented at a Treasury window could again be paid in gold at face, and the wartime premium that had marked greenbacks below coin was gone. Paper and metal met at par in the markets that mattered, so the country was back on specie payments in practice, twenty-one years after Congress had first flooded the Union with legal-tender paper for the Civil War.",
      "The full legal sentence came later, when the **Gold Standard Act of 1900** defined the dollar as **25.8 grains** of gold nine-tenths fine. Between those two dates the Treasury bought silver under laws that strained the gold reserve. A panic year then forced repeal of that purchase duty, and a presidential campaign nearly put free silver in the White House. Resumption opened the road. The **1900** statute named where it ended.",
    ],
  },
  {
    heading: "The date Congress named",
    paragraphs: [
      "The Specie Payment Resumption Act of **1875** had set the day, so redemption of United States Notes in coin would begin on and after **1 January 1879**. That commitment alone did not close the premium. The Treasury had to build a gold reserve, and politics had to leave the date standing when opponents tried to soften or repeal it.",
      "When the day arrived, greenbacks traded at par with gold, and the paper note was again a convenient claim on the metallic dollar rather than a rival unit trading at a discount. That is an operational gold standard for the government’s notes — coin for paper at face, in the windows that counted. It is not yet the full statutory definition of **1900**. Redemption worked in practice before the law wrote the grain weight into the code.",
      "Resumption sat beside the silver question from the start. Bland–Allison purchases, and later Sherman purchases, meant the Treasury dealt in silver while promising gold, so a note at par with gold in January could still face a run if silver policy later looked like a second unit fighting the first. Credibility rested on the gold reserve, not on the nickname of the standard.",
    ],
  },
  {
    heading: "Silver bought, gold drained",
    paragraphs: [
      "Bland–Allison (**1878**) and Sherman (**1890**) required silver purchases that expanded silver coin or silver-backed notes, and holders who doubted the Treasury’s gold line could present claims and drain gold. In the early **1890s** gold outflows and reserve scares were ordinary public-finance news, until the panic year **1893** brought repeal of the Sherman purchase duty.",
      "The Cleveland administrations’ gold-bond sales and defense of the reserve belong on this road, and so does the political cost. Defenders of gold looked like Wall Street’s allies, while silver advocates looked like inflationists to the gold camp. The mechanism was simpler than the slogans. A Treasury that buys silver and pays gold needs enough gold, or enough credibility, to survive the presentation of notes.",
      "Bryan’s **1896** defeat reduced the odds of free silver at sixteen to one, and new gold supplies in the late 1890s — large finds that expanded the world gold stock — eased monetary stringency. The political path cleared for a statute that said gold without the same fear of an immediate silver flood. The Crime of 1873 had carried the nickname and the free-silver demand. The reserve arithmetic that made a gold statute feel safe enough to pass is what let **1900** happen.",
    ],
  },
  {
    heading: "The Sound Money Law of 1900",
    paragraphs: [
      "The Gold Standard Act of **14 March 1900** defined the dollar as **25.8 grains** of gold nine-tenths fine — the familiar gold-dollar parity — and put the commitment in clear statutory language. Silver remained in subsidiary and limited roles, so after decades of greenback argument and silver argument the unit of the dollar was gold in law.",
      "A gold standard in that sense is a legal definition and a redemption practice for the government’s money. It is not a promise that banks never fail, or that prices never move. International gold-standard practice among major economies was already the late-nineteenth-century norm, and the Act aligned the United States’ legal text with that order. Domestic politics had spent a generation asking whether silver would share the stage. The Act answered with gold as the definition of the dollar.",
    ],
    figure: {
      src: "/images/history/america/road-back-gold-1900-cartoon.jpg",
      alt: "1900 Puck cartoon “The Survival of the Fittest”: a gold-standard gladiator with a “Sound Money Law of 1900” sword stands over a silver-standard fighter whose “16 TO 1” sword is broken.",
      caption:
        "“The Survival of the Fittest” (Puck, 1900) — gold standard after the Sound Money Law of 1900; silver’s “16 to 1” broken.",
      credit: "Public domain — copyright 1900, Keppler & Schwarzmann; term expired.",
      width: 1280,
      height: 1369,
      layout: "inset",
    },
  },
  {
    heading: "The door to 1907",
    paragraphs: [
      "The gold statute closes the nineteenth-century fight over the American unit. The Federal Reserve Act, the 1933 gold recall, and the later close of the gold window belong to later years, each with its own mechanism and its own date.",
      "Greenbacks were back at par, and silver politics had been contained enough for a gold definition in statute. Then the story of the unit stops. The Panic of **1907** is about trust-company plumbing and a missing lender of last resort, which is a different crisis from the Mint list of 1873. The public central bank that Jackson’s century did not build arrives afterward, in **1913**.",
    ],
  },
  {
    heading: "A short timeline",
    paragraphs: [],
    list: [
      "**1875.** Specie Payment Resumption Act; redemption date set for 1879.",
      "**1878–90.** Bland–Allison and Sherman silver-purchase frameworks.",
      "**1 January 1879.** Specie payments resume; greenbacks at par with gold.",
      "**1893.** Panic; Sherman Silver Purchase Act repealed.",
      "**1896.** Bryan loses; gold-standard politics strengthened.",
      "**14 March 1900.** Gold Standard Act; dollar defined in gold.",
      "**1907 into 1913.** Panic of 1907; Federal Reserve Act follows.",
    ],
  },
  {
    heading: "Gold in the statute, then the handoff",
    paragraphs: [
      "From resumption in **1879** to the grain weight written in **1900**, the American dollar returned to gold payments and then to a gold definition in law. Silver had contested that road for a generation, and the statute closed the contest for the unit. What came next was a different crisis: liquidity in **1907**, and a public central bank the nineteenth-century republic had not built.",
    ],
  },
];

const pieceOfEight: Section[] = [
  {
    heading: "",
    paragraphs: [
      "For more than two centuries, merchants across the Atlantic and the Pacific priced cargo in one familiar silver coin: the Spanish dollar — the eight-real piece, the **piece of eight**. Sailors cut it into bits when they needed change, and Asian markets took the whole coin as settlement metal. When the young United States named its own dollar in the **1790s**, this piece was already the one Americans carried.",
      "A silver coin of roughly **twenty-seven grams** had become a world unit of account long before any modern reserve currency, and much of its metal came out of one mountain, [Potosí](/history/silver/potosi). The name and the weight went on into [early U.S. coinage](/history/america/early-us-coinage).",
    ],
  },
  {
    heading: "Eight reales, one recognisable weight",
    paragraphs: [
      "Spanish colonial mints struck the **real de a ocho** — eight reales — as a large silver coin of roughly **27 grams**, about **0.87 troy ounces** of fine silver on the familiar later reckoning, with variation by mint and by wear. It carried the arms of the Habsburg or Bourbon kings, a mint mark, and a date, and pieces from Mexico City, Potosí, Lima, and other American mints went out into Atlantic and Pacific trade.",
      "“Piece of eight” is the English name, and “Spanish dollar” is the commercial name that stuck in North America and the Caribbean. Neither name describes a new metal. Both name a familiar weight of silver that strangers could recognise without a letter of credit from a local prince.",
      "Cut pieces — bits of eight — were everyday arithmetic, and two bits made a quarter dollar, as later American slang still remembers. The whole coin stayed the large settlement piece. It was divisible in the hand, not only on paper, which is why it traveled well.",
    ],
    figure: {
      src: "/images/history/silver/piece-of-eight/eight-reales-1796.jpg",
      alt: "Both sides of a worn silver eight-real coin of Carlos IV dated 1796: laureate bust, and crowned arms between two pillars.",
      caption: "Eight reales of Carlos IV, Mexico City mint, 1796. The small dents are later chop marks from money-changers in Asia.",
      credit: "CC0 — coin photograph via Wikimedia Commons (Flickr, Joe deSousa).",
      width: 1600,
      height: 798,
      layout: "inset",
      placement: 1,
    },
  },
  {
    heading: "From American mints to world ports",
    paragraphs: [
      "Colonial silver did not stay in the Andes or in New Spain. It went onto the fleets, to Seville and Cádiz, and into European payments, and across the Pacific the **Manila galleon** carried it toward China and the wider Asian silver market. Ports that never saw Cerro Rico still received its metal as coin.",
      "In the Caribbean and British North America, where local coin was scarce, Spanish dollars were ordinary money, so contracts, wages, and taxes often meant that coin when they said “dollar.” In East Asia, after earlier paper experiments had failed or been abandoned, trade absorbed Spanish silver as settlement metal. A coin from a Spanish American mint could close a deal in Canton or Manila because both the metal and the design were known.",
      "There were rivals — Dutch and Portuguese coins, and later British trade dollars — and the Spanish piece won on volume and on familiarity. Money has network effects: the coin you can spend tomorrow is the coin you accept today.",
    ],
    figure: {
      src: "/images/history/silver/piece-of-eight/chopmarked-eight-reales.jpg",
      alt: "Silver eight-real coin so densely stamped with small Chinese characters that the original design is almost hidden.",
      caption: "An eight-real piece of 1821, later stamped over and over with Chinese merchants’ chop marks.",
      credit: "CC0 — Bode-Museum, Berlin; photograph via Wikimedia Commons.",
      width: 1385,
      height: 1367,
      layout: "float-end",
      placement: 1,
    },
  },
  {
    heading: "Why one silver coin travelled",
    paragraphs: [
      "A world coin is not a metaphor. It is a repeated claim about weight and fineness that markets actually use, and the piece of eight held because three things were true together. Spanish American mines supplied silver at imperial scale, colonial and home mints stamped a design people recognised, and the trade routes already priced goods in that coin.",
      "Trust still mattered. Clipped, plugged, and counterfeit pieces sent people back to scales and assays, so familiarity lowered the cost of checking without ending the check. When a mint lightened the coin or a buyer doubted it, discounting returned, and Gresham’s pattern with it. For generations, though, the claim held across oceans.",
      "Athens’ [owl](/history/ancient/greece-silver-trade) had been a silver network at Mediterranean scale. The piece of eight was the same idea stretched around the planet — a different century, and a far larger volume of metal.",
    ],
  },
  {
    heading: "The United States inherits the habit",
    paragraphs: [
      "The Coinage Act of **1792** defined an American silver dollar whose weight sat close to the Spanish coin Americans already used, because Hamilton and Congress did not invent the dollar from nothing. They wrote a law around a commercial habit, and set gold beside silver at a fixed mint ratio — the start of American [bimetallism](/history/silver/bimetallism).",
      "The United States took over a unit traders understood, then spent the next century fighting over whether gold, silver, or paper would rule it. The piece of eight is the coin the republic inherited, and the Crime of 1873 was a later fight over what the law would still count as a dollar.",
      "Spanish dollars kept circulating in the United States for decades after independence, because laws and mint output took time to replace a coin the whole Atlantic already knew. Foreign silver stayed legal tender in the United States until **1857**.",
    ],
    figure: {
      src: "/images/blog/spanish-silver/early-us-coinage.jpg",
      alt: "Obverse and reverse of a 1795 Flowing Hair silver dollar: Liberty with loose hair, and an eagle in a wreath.",
      caption: "Flowing Hair dollar (1795) — an American silver dollar struck to a weight close to the Spanish coin.",
      credit: "Public domain — National Numismatic Collection, Smithsonian (U.S. government work).",
      width: 1600,
      height: 806,
      layout: "inset",
      placement: 1,
    },
  },
  {
    heading: "A short timeline",
    paragraphs: ["The coin settled an empire’s trade for generations before national coinages finished replacing it."],
    list: [
      "**1490s–1500s:** Spanish conquest and early colonial mining; silver begins to enter Atlantic payments.",
      "**1540s onward:** Potosí and other American mines feed colonial mints; eight-real pieces become the empire’s coin.",
      "**1565–1815:** The Manila galleon links Acapulco silver to Asian demand for settlement metal.",
      "**17th–18th centuries:** Spanish dollars are common money in the Caribbean and British North America.",
      "**1792:** The U.S. Coinage Act defines a dollar near the Spanish silver weight, with gold beside silver at a mint ratio.",
      "**19th century:** National coinages and gold standards gradually displace the Spanish dollar as an everyday unit.",
    ],
  },
  {
    heading: "One coin, several later fights",
    paragraphs: [
      "The Spanish dollar faded as national mints and gold standards took over. The fights it left behind did not. The mountain that fed so much of its metal is [Potosí](/history/silver/potosi), the American dollar that copied its weight is [early U.S. coinage](/history/america/early-us-coinage), and the problem of keeping two metals in one money is [bimetallism](/history/silver/bimetallism).",
      "Those threads run through the rest of [silver in history](/history/silver) — from Potosí and the Spanish dollar through the mint-ratio fights, Silver Thursday, and silver’s industrial half.",
    ],
  },
];

const silverThursday: Section[] = [
  {
    heading: "",
    paragraphs: [
      "On **27 March 1980** — Silver Thursday — silver futures crashed as forced selling hit a market already strained by higher margins and limits on new long positions. Two months earlier, in January, silver had printed near **$49.45** an ounce. January was the run. March was the unwind.",
      "Through **1979** and into **1980**, Nelson Bunker Hunt and William Herbert Hunt, with partners, had built an enormous position in silver bullion and futures. Then the exchange and the dealers changed the rules: margins went up, new longs were restricted, and on the way down the price collapsed, while shorts and liquidation stayed open.",
    ],
  },
  {
    heading: "Who held what",
    paragraphs: [
      "The Hunt group and associated interests accumulated physical silver and long futures on a scale that mattered in a market much thinner than gold’s. Contemporary estimates put their holdings in the hundreds of millions of ounces once metal and paper are counted together. Exact tallies still vary by source, and by how one treats warehouse receipts and forward claims. What does not vary is the concentration: a small circle of names sat on a large share of deliverable and paper silver.",
      "Motives in the public record mixed fear of inflation after the **1970s**, distrust of paper claims, and a bet that silver’s memory as money still counted. Whatever drove them, a concentrated long position ran into a physical and futures market that could not absorb unlimited demand at the old price without a violent move.",
      "Partners and financing mattered when the break came. As margins rose and prices fell, the brokers who had lent against the position wanted more capital. When it did not come, they sold.",
    ],
  },
  {
    heading: "The January 1980 run",
    paragraphs: [
      "Silver’s nearby extreme in the Hunt-era run came on **18 January 1980**, at **$49.45**. London’s afternoon gold fix printed **$850** on **21 January**. Put those two prices side by side and the gold–silver ratio that week sat near **17.2** — the arithmetic is on the [gold–silver ratio](/markets/gold-silver-ratio) page.",
      "The January peak and Silver Thursday are different days: January was the run, and March was the unwind. The average silver price for all of **1980** sits far below the January extreme; a year’s average and a peak week answer different questions.",
      "Physical tightness, pressure on futures deliveries, and speculators piling in behind the Hunts all fed the January price. A concentrated long can bid up a thin market. It can also invite the rule book to answer.",
    ],
  },
  {
    heading: "What changed at the exchange",
    paragraphs: [
      "COMEX and the dealers around it raised margin requirements and restricted new long positions — rules that made it harder to add longs while shorts and liquidation stayed open. Liquidity everyone had assumed on the way up was missing on the way down. The Hunts’ brokers demanded more capital. Forced selling followed.",
      "People still argue over what those changes were. Some call them prudence; others call them a rescue of the shorts. The sequence is not in dispute: the rules changed, margin pressure rose, the longs were liquidated, and the price broke. The venue that listed the contracts had changed the terms on which new buyers could bid.",
      "Dealers and banks sat in the middle. When variation margin and credit lines turned against the longs, the position could no longer be held at its old size. Silver Thursday is the day the break became public.",
    ],
  },
  {
    heading: "27 March 1980 and the aftermath",
    paragraphs: [
      "On **27 March 1980** silver futures crashed as the liquidation hit. The January peak was gone. Brokers and the Hunt interests negotiated under intense pressure. Lawsuits, congressional hearings, and exchange post-mortems followed in the months and years after.",
      "The break did not erase silver’s industrial use or its memory as money. It did show how fast a concentrated position in futures and bullion can meet a rule book and a credit limit — faster than any argument about silver as money can answer. Silver markets still carry **1980** as a dated memory: the January high as a historical price.",
      "Silver Thursday is a different kind of silver story from the [Crime of 1873](/history/america/crime-of-1873) or [bimetallism](/history/silver/bimetallism). **1873** was a line dropped from a coinage law. Bimetallism was the problem of a fixed legal ratio between two metals. **1980** was a private position meeting an exchange’s response.",
    ],
  },
  {
    heading: "A short timeline",
    paragraphs: ["A run in January. Rule pressure in March. The break on the 27th."],
    list: [
      "**1970s:** Inflation and a weak dollar; private interest in monetary metals rises.",
      "**1979:** Hunt-group buying of silver bullion and futures becomes a market-moving fact.",
      "**18 January 1980:** Silver’s nearby extreme, about **$49.45**.",
      "**21 January 1980:** London gold PM fix at **$850** — the peak-week pair behind the ratio arithmetic.",
      "**Late March 1980:** Margin hikes and limits on new longs; liquidation pressure builds.",
      "**27 March 1980:** Silver Thursday — a sharp break as forced selling hits.",
      "**After 1980:** Litigation, hearings, and a lasting memory of concentration meeting a rule change.",
    ],
  },
  {
    heading: "What the record holds",
    paragraphs: [
      "Silver Thursday was a concentrated long meeting a set of new margin and position rules at COMEX, after a January peak near **$49.45** an ounce, with the break on **27 March 1980**. Silver was already an industrial metal by then; that side of its story is [monetary history and industry](/history/silver/monetary-and-industry).",
      "Silver Thursday gets retold as a trading lesson. The record itself is quieter: who held what, which rules changed, and on which day the price broke. January’s peak and March’s unwind are still the dated pair that later markets remember.",
    ],
  },
];

const bimetallism: Section[] = [
  {
    heading: "",
    paragraphs: [
      "A government can write so many ounces of silver to one ounce of gold into the Mint’s rules and stand ready to coin either metal into full-weight money at that **fixed mint ratio**. **Bimetallism** is that arrangement. The market does not have to agree: when the **market ratio** — the price of gold in silver out in trade — drifts from the legal one, Gresham’s pattern appears, because a law does not repeal arbitrage.",
      "In the United States the loudest fight over that drift was the [Crime of 1873](/history/america/crime-of-1873), and the arithmetic had started at the founding, with [early U.S. coinage](/history/america/early-us-coinage). The same price of gold in silver, with no legal number attached, is what the [gold–silver ratio](/markets/gold-silver-ratio) still records.",
    ],
  },
  {
    heading: "Mint ratio versus market ratio",
    paragraphs: [
      "A **mint ratio** is a law that so many units of silver equal one unit of gold at the Mint. The Coinage Act of **1792** used **fifteen to one**, and later American practice, along with the free-silver campaigns, often spoke of **sixteen to one**. Those numbers were statutes or political demands, not geology.",
      "A **market ratio** is two prices divided on a given date: the price of gold over the price of silver, or what one metal fetches in the other. Mines, industry, war, and the demand for money all move it, so the Mint’s number can sit still while the market’s number moves.",
      "When the two come apart, the Mint is overpaying for one metal, so people bring the overvalued metal to be coined and melt or export the undervalued one, and the coins in circulation skew toward a single metal. Neither metal has failed. It is arithmetic under a fixed legal price.",
    ],
  },
  {
    heading: "Gresham’s pattern at the mint",
    paragraphs: [
      "“Bad money drives out good” is the slogan. Under bimetallism the mechanism is sharper. The metal the Mint overvalues relative to the market tends to stay in coin; the metal it undervalues tends to leave circulation. “Bad” and “good” mean mispriced by law, not better or worse metal.",
      "States could change the mint ratio, stop coining one metal freely, or drift onto a gold or silver standard in practice while keeping the other metal as small change. Europe’s late-nineteenth-century turn to gold and America’s **1834** correction in gold’s favor are examples. The Crime of 1873 was a different move — the United States dropped free coinage of the standard silver dollar rather than rewriting the ratio — but the same pressures were behind it.",
      "A fight over a mint ratio is a different animal from a warehouse receipt that outruns its metal, or from the 1980 Hunt squeeze. It is a quarrel between a law and a price.",
    ],
  },
  {
    heading: "Europe’s gold turn and the Latin Monetary Union",
    paragraphs: [
      "Several European states entered the nineteenth century with silver or two-metal habits and left it closer to gold. After unification in the early **1870s**, Germany moved to gold and sold silver onto the market, putting pressure on other mints. France and its partners in the **Latin Monetary Union**, founded in **1865**, tried to coordinate gold and silver coinage across borders. It was a treaty about fineness and circulation, not a single central bank.",
      "As silver’s price in gold fell and the major trading states came to prefer gold for large payments, fixed ratios grew harder to defend. Silver could survive as small change with limited legal-tender status while the main unit went to gold. That European turn sits behind America’s 1873 politics without being the same thing.",
      "Union members still faced Gresham’s arithmetic whenever the market ratio drifted from the mint ratio. Coordinating coin designs does not freeze the world price of silver. The pressure was the same everywhere: a world market for silver, creditors and large-payment systems that preferred gold, and mint ratios that no longer matched trade.",
    ],
    figure: {
      src: "/images/history/silver/bimetallism/belgium-5-francs-1869.jpg",
      alt: "Both sides of a Belgian silver five-franc coin of 1869: Leopold II in profile, and the crowned lion arms.",
      caption: "Belgian five francs of 1869 — a Latin Monetary Union silver coin struck to the shared standard.",
      credit: "CC0 — coin photograph via Wikimedia Commons.",
      width: 1211,
      height: 612,
      layout: "inset",
      placement: 1,
    },
  },
  {
    heading: "America’s version of the same problem",
    paragraphs: [
      "The United States wrote gold and silver into law in **1792** at fifteen to one. When the world ratio drifted, the undervalued metal left. In **1834** Congress moved the ratio in gold’s favor. After the Civil War’s greenbacks and the long fight to resume gold payments, the Coinage Act of 1873 dropped free coinage of the standard silver dollar. Free silver at sixteen to one became the farmers’ demand. It peaked with William Jennings Bryan’s campaign of **1896**.",
      "Every one of those laws was fighting over the same mechanism: two metals, one legal unit, and a ratio the market would not hold still.",
      "In **1900** the United States defined the dollar in gold by statute. The campaign to remonetize silver cooled. Silver’s memory as money, and its growing use in industry, carried on. The lesson of the mint ratio stayed: a legal number is not a market price, and renaming the fight does not stop the arbitrage.",
    ],
  },
  {
    heading: "A short timeline",
    paragraphs: ["The legal number can sit still for decades. The market price of silver rarely does."],
    list: [
      "**1792:** U.S. Coinage Act — gold and silver at a **15:1** mint ratio.",
      "**1834:** The U.S. ratio is corrected in gold’s favor.",
      "**1865:** The Latin Monetary Union begins coordinating coin standards among its members.",
      "**Early 1870s:** Germany shifts to gold; the world silver price comes under pressure.",
      "**1873:** U.S. Coinage Act drops free coinage of the standard silver dollar.",
      "**1878–1890:** The Bland–Allison and Sherman silver-purchase compromises.",
      "**1896:** Bryan’s free-silver campaign; the gold side wins the election.",
      "**1900:** U.S. Gold Standard Act — the dollar is defined in gold.",
    ],
  },
  {
    heading: "Law versus the scale",
    paragraphs: [
      "Bimetallism comes down to a law and a price. The law says fifteen or sixteen to one. The market says whatever gold and silver fetch that week. When they disagree, one metal goes to the mint and the other goes abroad or into the melting pot.",
      "The same quotient still prints every day, with no law behind it now — it is the [gold–silver ratio](/markets/gold-silver-ratio). The American politics of the old legal ratio run through the [Crime of 1873](/history/america/crime-of-1873), and the wider arc through [silver in history](/history/silver).",
    ],
  },
];

const potosi: Section[] = [
  {
    heading: "",
    paragraphs: [
      "From the **1540s**, Cerro Rico — the “rich hill” above Potosí, in today’s Bolivia — poured silver into a Spanish imperial machine that reached across two oceans. Ore left the mountain for the mint and the fleet, then for Seville and European payments, and via the **Manila galleon** the same silver went to China, where it was the settlement metal of a far larger commercial world.",
      "One mountain set the silver supply of an age, and much of that silver reached the world as one coin, the [piece of eight](/history/silver/piece-of-eight).",
    ],
  },
  {
    heading: "Discovery and the colonial machine",
    paragraphs: [
      "Indigenous and Spanish accounts place the great silver discoveries at Potosí in the **1540s**, and the crown organised extraction, refining, the mita labour draft, and a mint. Mercury amalgamation — the patio process and its later refinements — raised recovery from poorer ores, so by the later sixteenth and early seventeenth centuries output reached a scale contemporaries treated as a wonder and economic historians still treat as a turning point in world silver supply.",
      "Potosí was not the only American mine. New Spain, in today’s Mexico, and other Andean sites mattered too, but Cerro Rico became the symbol and, for long periods, the largest single source. A city grew at high altitude around the mountain, and the finances of the Spanish empire ran partly on it. Ore in a mountain is not yet money in a port. It took refining, forced labour, and a mint mark to make it that.",
      "Annual tonnage series differ from one reconstruction to the next. The direction does not. Silver from Potosí and mines like it flooded Eurasian payments for generations, because geology and imperial organisation together produced a stock of silver large enough that later mint ratios and Asian settlement habits had to live with it.",
    ],
    figure: {
      src: "/images/history/silver/potosi/cieza-cerro-del-potosi-1553.jpg",
      alt: "Woodcut of a steep mountain labelled “Cerro del Potosí” with paths up its slopes and a small town at its foot.",
      caption: "“Cerro del Potosí” — an early printed view of the mountain, from Pedro Cieza de León’s Crónica del Perú (Seville, 1553).",
      credit: "Public domain — woodcut from Cieza de León, Crónica del Perú (1553).",
      width: 862,
      height: 650,
      layout: "float-start",
      placement: "start",
    },
  },
  {
    heading: "Why the silver moved",
    paragraphs: [
      "Spain needed silver to pay armies, to service debts, and to keep a sprawling fiscal machine from seizing up, while Europe needed a money metal already priced in every port. China, after its earlier paper money had collapsed or been abandoned, took silver as the unit that actually arrived in trade.",
      "American silver did three jobs at once — imperial finance, European liquidity, and Asian settlement — and those jobs pulled the metal across the Atlantic and the Pacific. The mountain did not choose where its silver went. Ships, taxes, and trade balances did.",
      "Historians still argue over how much Potosí silver raised European prices, how much stayed in Spain, and how much leaked north to the Dutch and the English. Those are real scholarly fights. The route is clearer: mine, mint, fleet, and out into the payments of Europe and Asia. When those ounces arrived as coin, what most people held was the piece of eight.",
    ],
  },
  {
    heading: "The Manila galleon and Asian demand",
    paragraphs: [
      "From the late sixteenth century the **Manila galleon** linked Acapulco to Manila, carrying American silver west and Asian goods east. China’s demand for silver to settle trade and pay taxes made Spanish American ounces welcome across East Asia, so silver that never saw Seville still left the Americas.",
      "That Pacific leg matters. Silver’s early-modern history is a redistribution of monetary metal across two oceans, from a New World mountain into the ledgers of Europe and Asia, which is a wider fact than European inflation alone.",
      "When Asian demand, European wars, or failing mines shifted, the same routes carried different volumes. The galleon was infrastructure and the mountain was supply, and together they set a world silver stock that later mint ratios and gold standards had to live with.",
    ],
  },
  {
    heading: "What the flood changed, and what it did not",
    paragraphs: [
      "A sudden rise in silver supply changes relative prices, the economics of minting, and the political value of owning mines. It does not invent money. Mediterranean and Asian silver habits were far older — Athens had coined the silver of Laurion two thousand years before, on a much smaller scale, in [Greece: silver and trade](/history/ancient/greece-silver-trade). Potosí was that old habit at early-modern volume, run by a global empire.",
      "Nor did the flood settle the ratio between the two metals once and for all. Later centuries still saw Gresham’s pattern under [bimetallism](/history/silver/bimetallism), Europe’s turn to gold, and America’s long silver question. More silver in the world was one input into those fights, not the whole story.",
      "Potosí is where the silver came from, and the piece of eight is what that silver became once a mint had stamped it. Bimetallism is the trouble the new supply caused when two metals shared one legal price. Silver Thursday, centuries later, was a break in a very different kind of market.",
    ],
  },
  {
    heading: "A short timeline",
    paragraphs: ["The mountain’s fame was early-modern. Silver’s politics outlasted it."],
    list: [
      "**1540s:** Large-scale silver working at Potosí begins; a colonial mint and labour regime follow.",
      "**Later 16th–early 17th centuries:** Peak decades of Cerro Rico’s output and fame in imperial finance.",
      "**1565 onward:** The Manila galleon links American silver to Asian demand for settlement metal.",
      "**17th–18th centuries:** American silver remains central to Spanish finance and world trade; other mines share the load.",
      "**19th century:** Independence, new mining technology, and later strikes such as the Comstock shift the geography of supply; Potosí’s dominance fades.",
    ],
  },
  {
    heading: "Flow, not romance",
    paragraphs: [
      "It is easy to tell Potosí as a legend of fabulous wealth. The record is harder and plainer: forced labour at altitude, mercury in the refining yards, a mint, a fleet, and a stream of silver that changed how Europe and China paid their bills.",
      "Most of that silver reached the world stamped as the [piece of eight](/history/silver/piece-of-eight). What came after — the mint-ratio fights, the 1980 squeeze, the industrial demand — runs through the rest of [silver in history](/history/silver).",
    ],
  },
];

const silverIndustry: Section[] = [
  {
    heading: "",
    paragraphs: [
      "A vault ounce and a paste ounce carry the same chemical symbol and answer different questions. Silver is still money in memory — coins, bars, a hedge people name in the same breath as gold — and it is also an industrial input, photography for a long twentieth century, then electronics, then photovoltaics. Those two jobs pull the metal in different directions.",
      "Mine supply is ounces leaving the ground, a flow that feeds both the monetary stock and the factories. The pace of that flow against gold’s is tracked on the [gold–silver ratio](/markets/gold-silver-ratio) page and the desk’s [Stocks & flows](/desk) tab, and where the bar-and-coin ounces go, country by country, is the separate count in [physical silver demand by country](/markets/physical-silver-demand-by-country). These numbers describe metal flows, not a list of companies to buy.",
    ],
  },
  {
    heading: "Monetary memory",
    paragraphs: [
      "For most of recorded monetary history, silver was the everyday money where gold was the large unit — or the main unit where gold was scarce. Coins, plate, and bullion settled taxes and trade. That memory survives in language, in bullion markets, and in political slogans long after most states stopped using silver as the standard for the large unit.",
      "America’s silver question after **1873**, Europe’s turn to gold, and the piece of eight’s career around the world are monetary stories. They explain why people still reach for silver when they talk about hard money. They say nothing about how many ounces a solar factory will need next year.",
      "Monetary demand is a story about stock and trust: coins, bars, exchange-traded products, private hoards. Industrial demand is a story about flow into products. Blur the two and you get slogans about a “shortage” that never say which job is tight. Official-sector silver, where modern surveys list it at all, is usually a rounding line beside those two — nothing like the central banks’ gold.",
    ],
  },
  {
    heading: "Photography’s long century",
    paragraphs: [
      "Silver-halide photography consumed large quantities of silver through the nineteenth and twentieth centuries. Film, photographic paper, and X-ray plates locked the metal into images. Hospitals, newsrooms, and family albums all ran on it. Some was recovered and recycled. Much of it still left the monetary stock for good.",
      "Digital imaging cut that line sharply from the late twentieth century on. The point is not nostalgia for film. It is that one industrial use can dominate silver’s flow for a century and then shrink — without erasing silver’s memory as money.",
      "That is why the survey tables separate fabrication from investment. Photography was one chapter of fabrication. It was never the whole industrial book, and it was never bar-and-coin demand.",
    ],
  },
  {
    heading: "Electronics, then photovoltaics",
    paragraphs: [
      "Silver conducts electricity better than any other metal and does not fail easily, which made it a standard input in electronics — contacts, pastes, and related uses. In the twenty-first century, **photovoltaic** silver paste for solar cells became one of the largest fabrication lines in survey tallies such as the World Silver Survey. Brazing, soldering, and chemistry share the rest.",
      "Industrial demand responds to technology and to thrifting: when prices rise, or when engineering allows, manufacturers put less silver into each unit. A high fabrication total is not a permanent floor under the price. It is a dated flow into products.",
      "In many years that second job is large in ounces next to investment demand, and it is a different kind of demand from a coin in a drawer. Jewelry and silverware are further fabrication lines, counted apart from monetary bars in any survey that keeps the jobs straight.",
    ],
  },
  {
    heading: "Which series the headline means",
    paragraphs: [
      "When a headline says “silver demand,” it helps to ask which series: coin-and-bar investment, jewelry, industrial fabrication, or official-sector lines. The country page ranks the investment side and adds a **2025** table for jewelry fabrication. The ratio page explains a dated price quotient, and keeps the mining clock separate so ounces mined are never mistaken for a price.",
      "Silver kept its identity as money while picking up industrial identities. Bars, coins, and premiums — the handling side — belong to [gold and silver in practice](/gold-silver). Fabrication, the ounces that went into film, paste, and circuits, is the other count.",
      "Mining cost is also part of why silver and gold were money in the first place. A unit that is expensive to produce is hard to multiply at will — the core of the argument in [hard money vs fiat](/sound-money/hard-money-vs-fiat).",
    ],
  },
  {
    heading: "A short timeline",
    paragraphs: [],
    list: [
      "**Before 1800:** Silver is chiefly a monetary and ornamental metal.",
      "**1800s–1900s:** Photography and other chemical and industrial uses grow beside coinage and plate.",
      "**Late 19th century:** Political fights over silver as money in America and Europe, while industrial use rises.",
      "**20th century:** Electronics and photography; most states leave silver as the standard for the large unit.",
      "**1980:** The Hunt squeeze — a market event in a metal that already had industrial demand ([Silver Thursday](/history/silver/silver-thursday)).",
      "**21st century:** Photovoltaics and electronics become major fabrication lines; investment demand is tracked separately.",
    ],
  },
  {
    heading: "Two jobs, two series",
    paragraphs: [
      "Silver entered the modern age with two identities. One is a memory of money that runs from Athens to the Spanish dollar. The other is a working metal that went into film, then circuits, then solar panels. A fabrication ounce and a vault ounce share a chemical symbol without sharing a demand series. Each job keeps its own clock: the monetary one counts in centuries, the industrial one in product cycles.",
      "The monetary side of that story — [Potosí](/history/silver/potosi), the [piece of eight](/history/silver/piece-of-eight), [bimetallism](/history/silver/bimetallism), and [Silver Thursday](/history/silver/silver-thursday) — runs through [silver in history](/history/silver).",
    ],
  },
];

const officialGoldBookValue: Section[] = [
  {
    heading: "",
    paragraphs: [
      "The United States Treasury still values its gold at **$42.22** per **fine troy ounce** (a troy ounce is the precious-metal ounce, about 31.1 grams; fine means pure metal content). That is the **book value**: the last official dollar price of gold written into U.S. law, in **1973**, and never changed since. It is not the market price quoted in London or on the U.S. futures market (**COMEX**), and nobody can hand the Treasury $42.22 and take away an ounce.",
    ],
  },
  {
    heading: "Book versus spot",
    paragraphs: [
      "Two numbers sit on the same pile of metal. **Spot** is the market price: a London afternoon fix, a COMEX nearby future, or another dated quote in dollars per troy ounce. **Book** is the value written into the U.S. government’s accounts. The Treasury’s Status Report of U.S. Treasury-Owned Gold, and the Federal Reserve’s H.4.1 gold-stock line, still use the statutory rate of **$42.2222** per fine troy ounce — usually shortened to $42.22.",
      "The stock itself is large and slow-moving. Treasury reports on the order of **261.5 million** fine troy ounces of official gold, held mainly as “deep storage” at Fort Knox, West Point, and Denver, with a smaller working stock at the Mint. At the book rate that stock is about **$11.041 billion**. At a market price of two thousand dollars an ounce, the same ounces are worth more than half a trillion. The metal is the same; only the price used to count it differs.",
      "Gold certificates issued by the Treasury to the Federal Reserve Banks match that book stock. The certificate is a claim inside the government, not a public window. No citizen, and no foreign government, can present dollars and demand those ounces at $42.22. The [1971 gold-window close](/history/20th-century/bretton-woods-nixon-1971) ended that right for foreign official holders. The book rate survived as an accounting leftover.",
    ],
  },
  {
    heading: "How the official price got to $42.22",
    paragraphs: [
      "The Gold Reserve Act of **1934** reset the official U.S. gold price from $20.67 to **$35** an ounce after the [1933 recall](/history/20th-century/1933-gold-recall). Bretton Woods then used that $35 par for official dollar–gold convertibility. The market price and the official par were meant to stay near each other. After the mid-1960s they did not.",
      "On **15 August 1971** the United States suspended convertibility for foreign official holders. In **December 1971** the Smithsonian Agreement raised the official par to **$38**. The Par Value Modification Act of **31 March 1972** (Public Law 92-268) wrote that $38 figure into U.S. law. A further devaluation followed. Public Law **93-110** of **21 September 1973** set the par at **$42.2222** per fine troy ounce.",
      "That 1973 statute is the last official U.S. gold price. When the market floated, Congress did not raise the book rate again. Spot left $42.22 behind, and the Treasury went on carrying the same ounces at the same statutory dollars. H.4.1’s gold-stock line still prints in that book unit, not in market dollars.",
    ],
  },
  {
    heading: "Market price as a multiple of the official price",
    paragraphs: [
      "Each row divides a market price — a named day’s London price, or this site’s LBMA/COMEX **year average** — by the two official prices: **$35**, the par from 1934 to 1971, and **$42.22**, the book rate since 1973. For years before September 1973, the $42.22 column is a later yardstick applied backward, not a par that existed at the time.",
    ],
    list: [
      "**1971 year average $40.62** (LBMA/COMEX series used on this site): $40.62 ÷ $35 = **1.16×**; $40.62 ÷ $42.22 = **0.96×**.",
      "**1973 year average $97.32**: $97.32 ÷ $35 = **2.78×**; $97.32 ÷ $42.22 = **2.31×**. The $42.22 par was written that September.",
      "**21 January 1980 London PM $850** (this site’s 1980 gold print): $850 ÷ $35 = **24.29×**; $850 ÷ $42.22 = **20.13×**. The 1980 **year average** was $612.56 → **17.50×** and **14.51×**.",
      "**2000 year average $279.11**: $279.11 ÷ $35 = **7.97×**; $279.11 ÷ $42.22 = **6.61×**.",
      "**6 September 2011 London PM $1,895**: $1,895 ÷ $35 = **54.14×**; $1,895 ÷ $42.22 = **44.88×**. The 2011 **year average** was $1,571.52 → **44.90×** and **37.22×**.",
      "**2020 year average $1,769.64**: $1,769.64 ÷ $35 = **50.56×**; $1,769.64 ÷ $42.22 = **41.91×**.",
      "**2024 year average $2,386**: $2,386 ÷ $35 = **68.17×**; $2,386 ÷ $42.22 = **56.51×**.",
    ],
  },
  {
    heading: "",
    paragraphs: [
      "The 1973 statute was already behind the market in the year it was passed, and by 2024 the average price was more than fifty-six times the book rate. Both numbers are correct at once, because they answer different questions: one is an accounting entry, the other is what the metal fetches.",
    ],
  },
  {
    heading: "What the book number is for",
    paragraphs: [
      "Government accounts need a dollar figure for every asset. After 1973 the United States chose not to mark official gold to the market on the main Treasury gold line, so the book stays at $42.22. Market-value figures — ounces times spot — appear in commentary and on this site’s [desk](/desk). They are useful, but they are a calculation, not the statute.",
      "Other countries handle gold differently. Some central banks revalue gold toward market prices on their own balance sheets; some keep a historical cost. The IMF’s International Financial Statistics report physical gold and a dollar value used for reserve arithmetic. How those conventions shape reserve figures is covered in [central-bank gold reserves](/markets/central-bank-gold-reserves).",
    ],
  },
  {
    heading: "Two ledgers, one stock",
    paragraphs: [
      "When a headline says the United States holds about **$11 billion** in gold, it is using the book rate. When another puts the figure above a trillion dollars, it is multiplying the same **261.5 million** ounces by a market price — at the July 2026 London price of **$4,026.60**, about **$1.05 trillion**. Neither headline is wrong. Knowing which price sits behind the number is the whole trick.",
      "How $35 and then $42.22 became law, and why convertibility ended, is told in [Sound Money History](/history), starting from the 1971 episode linked above.",
    ],
  },
  {
    heading: "What the official gold stock is worth next to the federal debt",
    paragraphs: [
      "The latest Status Report of U.S. Government Gold Reserve is the FiscalData table of U.S. Treasury-owned gold dated **31 August 2026**. Its facility lines add to **261,498,926.241** fine troy ounces, the stock described above as about **261.5 million** ounces. The report books that gold at **$11,041,059,957.90**, about **$11.041 billion** — the statutory **$42.2222** per fine troy ounce, carried on the same metal. The LBMA Gold Price PM on **24 September 2026** was **$4,266.40**. Those ounces times that afternoon London price come to **$1,115,659,018,914.60**, about **$1.116 trillion**.",
      "On **7 October 2026**, FiscalData’s Debt to the Penny put total public debt outstanding at **$40,284,036,147,367.19**. From the **23 September 2026** figure of **$40,073,558,531,201.68**, that total is higher by **$210,477,616,165.51**, about **$210 billion**. The market value is **2.769 percent** of the **7 October 2026** debt. The book value, set beside it, is **0.027 percent**. The ounces do not change between the two shares; the price used to count them does. In tonnes, that U.S. stock is the largest official holding ranked on [central-bank gold reserves](/markets/central-bank-gold-reserves). [Interest costs vs U.S. gold](/blog/interest-costs-vs-us-gold) sets a year of federal interest beside the same ounces.",
      "The same debt and the same ounces can be turned around into a gold price. Debt multiplied by a share, then divided by **261,498,926.241**, is the price per fine troy ounce at which this stock equals that share of the **7 October 2026** debt. The table is that arithmetic. Each row holds the debt and the ounces fixed and changes only the share.",
    ],
    table: {
      caption:
        "Gold price at which the 31 August 2026 official stock equals a share of total public debt outstanding on 7 October 2026. Price = debt × share ÷ 261,498,926.241 fine troy ounces, rounded to the cent.",
      headers: ["Share of the debt", "Gold price per ounce"],
      rows: [
        ["**5%**", "**$7,702.52**"],
        ["**10%**", "**$15,405.05**"],
        ["**20%**", "**$30,810.10**"],
        ["**50%**", "**$77,025.24**"],
        ["**100%**", "**$154,050.48**"],
      ],
    },
  },
  {
    heading: "",
    paragraphs: [
      "Total public debt outstanding changes on business days, and the government’s gold is not earmarked to repay it. The rows compare the size of the stock with the size of the debt on the dates above.",
      "Sources: [Debt to the Penny](https://fiscaldata.treasury.gov/datasets/debt-to-the-penny/debt-to-the-penny), **7 October 2026** and **23 September 2026**; [U.S. Treasury-owned gold](https://fiscaldata.treasury.gov/datasets/status-report-government-gold-reserve/u-s-treasury-owned-gold) (Status Report of U.S. Government Gold Reserve), **August 2026**; LBMA Gold Price PM, **24 September 2026**.",
    ],
  },
];

const centralBankGoldReserves: Section[] = [
  {
    heading: "",
    paragraphs: [
      "Poland’s central bank closed **August 2026** with **648 tonnes** of gold on its books — up from about **103 tonnes** at the end of **2017**. China’s published stock at the end of **September 2026** sat near **2,410 tonnes**. Canada’s monthly reserve table still prints **Gold: 0**. Those three lines come from the same kind of document: an official reserve report filed with the IMF or published by the bank itself.",
      "From those reports come the figures people quote — how much gold a country holds, what share of its reserves that gold makes up, how the stock compares with the size of the economy, and who bought or sold in a given month. Central banks move metal under statute, sanctions, and reserve rules. The arithmetic is a state ledger, not a household savings plan.",
    ],
  },
  {
    heading: "How gold gets onto the reserve books",
    paragraphs: [
      "The IMF’s International Financial Statistics and related reserve templates ask members to report official gold holdings. The physical quantity is the durable fact: tonnes or troy ounces of monetary gold. A dollar value is then attached so gold can sit beside foreign-currency assets, **SDRs** (Special Drawing Rights — an IMF reserve asset), and IMF reserve positions in one reserve total.",
      "That dollar value is a reporting convention. Some authorities mark gold near a market price when they compute gold’s **share** of reserves. Others keep a historical or statutory cost on their own books — the U.S. [official book value](/markets/official-gold-book-value) of $42.22 is the extreme case. A high gold share can mean a large inherited stock, a small foreign-currency book, a mark-to-market revaluation, or recent buying. The share alone does not say which.",
      "World official gold, compiled from those country books plus IMF and ECB lines, is on the order of **36,000 tonnes** in recent year-end snapshots (about **35,908 tonnes** at end-2025 in the compiled desk). The United States remains the largest single reported stock, **8,133.5 tonnes** in the July **2026** World Gold Council / IMF book used in the GDP table further down. Germany, Italy, and France hold large legacy European stocks. China’s published official figure sits above **2,300 tonnes** and is widely treated as a floor, not a full count. Russia’s July **2026** line in that same compilation is **2,276.8 tonnes**.",
    ],
  },
  {
    heading: "Gold as a share of FX and gold reserves",
    paragraphs: [
      "Tonnes and share answer different questions. The share used here is gold valued near a market price, divided by foreign-exchange reserves plus that gold value — the World Gold Council’s usual construction from the IMF’s “total reserves minus gold” line and an end-period LBMA gold price. It does not use the U.S. statutory **$42.22** book.",
      "Two published world figures sit a year apart and should not be joined into a trend line. In the Council’s **2025** reserve-manager survey, the prompt stated that gold accounted for **19 percent** of total reported reserves — foreign exchange plus gold — in **Q3 2024**. The Council’s market primer dated **1 April 2026**, using IMF COFER and IFS, puts gold at **26 percent** of total global allocated reserves by **Q3 2025**. Different bases, different dates: two prints, not one spliced series.",
      "The same primer splits the **2025** average by group: about **30 percent** at developed-market central banks, about **15 percent** at emerging-market central banks, against about **4 percent** for emerging markets in **2010**. Country books show why a world average is a blend. China’s stock is large in tonnes and still small as a share of a very large reserve book: **4 percent** at end-**2023**, **5 percent** at end-**2024**, and **8.9 percent** of China’s foreign-exchange reserves in **May 2026**, per the World Gold Council notes cited with China’s holdings below. Narodowy Bank Polski’s first-quarter **2026** statement put gold at **29.4 percent** of Poland’s official reserve assets at the end of **March 2026**. Poland’s share is higher because its foreign-currency book is smaller, not because it holds more gold than China.",
    ],
    table: {
      caption:
        "Gold’s share of foreign-exchange reserves plus gold at a market value. Each row keeps its own date and source.",
      headers: ["Dated print", "Share", "Whose reserves", "Source"],
      rows: [
        ["Q3 2024", "**19%**", "World reported FX + gold", "WGC CBGR Survey 2025 prompt"],
        ["Q3 2025", "**26%**", "World allocated FX + gold", "WGC primer, 1 April 2026 (IMF COFER / IFS)"],
        ["2010", "**~4%**", "Emerging-market average", "WGC primer, 1 April 2026"],
        ["2025", "**15%**", "Emerging-market average", "WGC primer, 1 April 2026"],
        ["2025 (DM)", "**30%**", "Developed-market average", "WGC primer, 1 April 2026"],
        ["End-2023", "**4%**", "China", "WGC Gold Demand Trends, FY 2023"],
        ["End-2024", "**5%**", "China", "WGC Gold Demand Trends, FY 2024"],
        ["May 2026", "**8.9%**", "China", "WGC, 12 June 2026, citing SAFE"],
        ["March 2026", "**29.4%**", "Poland", "NBP Q1 2026 balance-of-payments note"],
      ],
    },
  },
  {
    heading: "",
    paragraphs: [
      "A rising share can mean more tonnes, a higher gold price on an unchanged stock, or a smaller foreign-currency book. The share alone cannot tell them apart; the tonnes figure can.",
    ],
  },
  {
    heading: "Official gold relative to GDP",
    paragraphs: [
      "Another way to size a gold stock is against the whole economy: take the reported official gold, value it at a named market price, and divide by that country’s nominal GDP. A large vault beside a large economy can look light on this measure; a smaller vault beside a smaller economy can look heavy. It measures weight against output, not the size of the vault.",
      "Tonnes are the World Gold Council compilation drawn from IMF International Financial Statistics, dated **3 September 2026**, with country books through **31 July 2026** where those books have appeared — the same July compilation the year-to-date buyer table uses. Market value uses the LBMA Gold Price PM of **$4,026.60** an ounce on **31 July 2026**, the end-month London price that matches that holdings month, and **32,150.7466** troy ounces per tonne. Nominal GDP is the IMF World Economic Outlook **April 2026** current-price dollar line for calendar **2025**. Portugal’s **2025** line in that vintage is still an IMF estimate; the vintage’s latest actual year for Portugal is **2024**.",
      "On that arithmetic, Portugal’s **382.7 tonnes** are about **14.30 percent** of its **$346.412 billion** 2025 GDP — the heaviest row in the table. Switzerland, Italy, and Russia follow in the low teens. The United States has by far the largest stock, **8,133.5 tonnes**, yet only about **3.42 percent** of **$30,767.075 billion**. China’s July book of **2,366.3 tonnes** is about **1.56 percent** of **$19,626.247 billion**. The same July compilation puts Poland at **640.2 tonnes**, about **8.00 percent** of its **$1,035.586 billion** 2025 GDP — close to Germany’s **8.59 percent**.",
      "Later months stay out of this division: Poland’s August stock of **648 tonnes** and China’s August SAFE print of **76.73 million ounces**, about **2,387 tonnes**, appear with their own dated books below. Mixing them into a July calculation would produce a percentage no source published.",
    ],
    table: {
      caption:
        "Market value of reported official gold at the 31 July 2026 LBMA Gold Price PM ($4,026.60/oz), divided by 2025 current-price GDP from IMF WEO April 2026. Tonnes are the WGC / IMF IFS compilation dated 3 September 2026 (country books through 31 July 2026). Portugal’s 2025 GDP line in that WEO vintage is still an IMF estimate.",
      headers: ["Country", "Official tonnes", "2025 GDP", "Gold / GDP"],
      rows: [
        ["Portugal", "**382.7**", "$346.412 bn", "**14.30%**"],
        ["Switzerland", "**1,039.9**", "$1,043.544 bn", "**12.90%**"],
        ["Italy", "**2,451.8**", "$2,550.111 bn", "**12.45%**"],
        ["Russian Federation", "**2,276.8**", "$2,587.938 bn", "**11.39%**"],
        ["France", "**2,437.0**", "$3,368.925 bn", "**9.36%**"],
        ["Germany", "**3,349.5**", "$5,048.059 bn", "**8.59%**"],
        ["United States", "**8,133.5**", "$30,767.075 bn", "**3.42%**"],
        ["Japan", "**846.0**", "$4,435.163 bn", "**2.47%**"],
        ["China", "**2,366.3**", "$19,626.247 bn", "**1.56%**"],
      ],
    },
  },
  {
    heading: "",
    paragraphs: [
      "Gold-to-GDP is a different clock from gold’s share of reserves — the table above. Change the gold price or the GDP year and every row moves: a higher gold price lifts every country’s figure, and a faster-growing economy pulls its own figure down.",
    ],
  },
  {
    heading: "Where the bars sit",
    paragraphs: [
      "Reported gold is not always in the reporting capital. For much of the postwar period, European and other official holders kept bars at the Federal Reserve Bank of New York, the Bank of England, and the Banque de France. Custody was a service; title stayed with the owner. Location still matters for politics and for logistics: a bar in New York is not a bar in Frankfurt.",
      "The 2010s brought a documented repatriation wave. The Deutsche Bundesbank’s 2013–2017 programme moved gold from New York and Paris to Frankfurt (300 tonnes from the New York Fed and 374 tonnes from the Banque de France under that plan). De Nederlandsche Bank announced in 2014 that it would bring 122 tonnes from New York to Amsterdam. Austria, Hungary, and others published their own transfers. The Bank of England remains a major custodian for official gold that has not been called home.",
      "A central bank can hold gold at home, at a foreign central bank, or split between the two. What it reports to the IMF is ownership of monetary gold, not the address of the vault.",
    ],
  },
  {
    heading: "Where the U.S. official gold sits",
    paragraphs: [
      "The United States also publishes an address list for the gold on its own books: the Treasury’s Status Report of U.S. Government Gold Reserve, carried on FiscalData as the [U.S. Treasury-Owned Gold](https://fiscaldata.treasury.gov/datasets/status-report-government-gold-reserve/u-s-treasury-owned-gold) dataset. The report month is **August 2026**, record date **31 August 2026**. The dataset page was last updated **10 September 2026**.",
      "Fine troy ounces in the table are the printed lines. Tonnes divide those ounces by **32,150.7466**. Each share divides the line by the sum of the report, **261,498,926.241** fine troy ounces. Fort Knox, West Point, and Denver are Mint deep storage — gold bullion bars. Mint working stock is coins, blanks, and miscellaneous gold at Mint locations set aside for coinage. The New York line is Treasury-owned bullion at the Federal Reserve Bank of New York; foreign official bars stored in that building stay on the foreign owner’s reserve book. Display bullion and Reserve Bank coin lines are grouped as other.",
    ],
    table: {
      caption:
        "U.S. Treasury-Owned Gold, record date 31 August 2026. Tonnes equal fine troy ounces divided by 32,150.7466, rounded to 0.01 tonne; the total tonne is that conversion of the total ounces. Shares use the unrounded ounces and are rounded to 0.01 percentage point, so the rounded rows add to 100.01. Other adds display bullion (1,993.321 oz), coins in the New York vault (73,452.066 oz), and display coins (377.434 oz).",
      headers: ["Facility", "Fine troy ounces", "Tonnes", "Share of total"],
      rows: [
        ["Fort Knox (Mint deep storage)", "**147,341,858.382**", "**4,582.84**", "**56.35%**"],
        ["West Point (Mint deep storage)", "**54,067,331.379**", "**1,681.68**", "**20.68%**"],
        ["Denver (Mint deep storage)", "**43,853,707.279**", "**1,364.00**", "**16.77%**"],
        ["Mint working stock", "**2,783,218.656**", "**86.57**", "**1.06%**"],
        ["Federal Reserve Bank of New York", "**13,376,987.724**", "**416.07**", "**5.12%**"],
        ["Other (display and coin lines)", "**75,822.821**", "**2.36**", "**0.03%**"],
        ["Total", "**261,498,926.241**", "**8,133.53**", "**100%**"],
      ],
    },
  },
  {
    heading: "",
    paragraphs: [
      "The United States Bullion Depository at Fort Knox took its first gold in January **1937**, and the [U.S. Mint](https://www.usmint.gov/news/inside-the-mint/fort-knox-history) records that the depository was fully operational that June. These are the same ounces carried at the statutory **$42.2222** per fine troy ounce on [official gold book value](/markets/official-gold-book-value): about **261.5 million** fine troy ounces, **8,133.53 tonnes** at the conversion above. The **8,133.5 tonnes** in the GDP table is that stock rounded to a tenth of a tonne.",
    ],
  },
  {
    heading: "Recent official purchases",
    paragraphs: [
      "After years of modest net official demand, the World Gold Council’s annual tallies show a sharp rise in net buying by central banks in the early 2020s. The compiled world net figures used on the [desk](/desk) are **1,080 tonnes** in 2022, **1,050.8 tonnes** in 2023, and **1,092.4 tonnes** in 2024, with a still-open 2025 line. Those are official-sector nets — purchases minus sales — not private investment flows.",
      "Country lines in the same compiled series, drawn from IMF-reported changes, include **China** (large 2023 additions, then smaller 2024–2025 increments), **Türkiye** (heavy two-way activity across several years), **India**, **Kazakhstan**, **Uzbekistan**, **Czechia** (a multi-year buying programme announced in 2023), and **Poland**. Singapore, Brazil, and Azerbaijan appear as notable 2024–2025 lines. Russia’s large reported additions sit mainly in 2016–2019 in that series.",
    ],
  },
  {
    heading: "Reported net buyers, YTD through August 2026",
    paragraphs: [
      "The World Gold Council’s latest monthly compilation of publicly reported official changes — drawn from IMF International Financial Statistics and national central-bank releases — runs through **31 July 2026**. In the weeks after that note, a few buyers published August stocks of their own. The table shows both: the latest national figure, and the July figure from the Council beside it.",
      "Reported world purchases in that July compilation were about **130 tonnes**. That is the sum of published country lines. It is not the Council’s broader Gold Demand Trends estimate, which also tries to capture unreported official buying. Kazakhstan’s August stock has not yet appeared in a matching national or WGC monthly line, so that row stays on July.",
    ],
    table: {
      caption:
        "Reported net official gold additions in 2026, through the latest month each line can support. Figures are rounded whole tonnes.",
      headers: ["Country", "Reported tonnes", "Through", "Source"],
      rows: [
        [
          "Poland",
          "**98**",
          "August 2026",
          "NBP president, 10 September 2026 (**648 t** stock); WGC July **90 t**",
        ],
        [
          "China",
          "**80**",
          "August 2026",
          "SAFE official reserve assets, 7 September 2026 (**76.73 million oz**); WGC July **60 t**",
        ],
        [
          "Uzbekistan",
          "**48**",
          "August 2026",
          "CBU reserves, 7 September 2026 (**14.11 million oz** as of 1 September); WGC July **40 t**",
        ],
        [
          "Kazakhstan",
          "**29**",
          "July 2026",
          "WGC monthly (IMF IFS and NBK), through 31 July 2026",
        ],
        [
          "Czech Republic",
          "**14**",
          "August 2026",
          "CNB gold page (**85.8 t** at end-August); WGC July **12 t**",
        ],
      ],
    },
  },
  {
    heading: "Reported net official sellers, YTD through July 2026",
    paragraphs: [
      "The same World Gold Council monthly compilation — through **31 July 2026**, published **3 September 2026** — also names the largest reported official reductions. Like the buyer figures, each tonne is a change on a central bank’s published books, not a private investment flow.",
      "Two countries dominate the year-to-date sales list. The Central Bank of the Republic of Türkiye sold **1 tonne** in July, bringing reported year-to-date sales to **85 tonnes**. The Central Bank of Russia sold **6 tonnes** in July, bringing reported year-to-date sales to **50 tonnes** and its July stock to **2,277 tonnes** — the same July book the GDP table rounds to **2,276.8 tonnes**. Jordan and Uzbekistan each reported a **1-tonne** July reduction in that note; Uzbekistan is still a net buyer for the year, as the buyer table shows. No August seller total has been published yet.",
    ],
    table: {
      caption:
        "Reported net official gold reductions in 2026, through 31 July 2026. Figures are rounded whole tonnes.",
      headers: ["Country", "Reported tonnes", "Through", "Source"],
      rows: [
        [
          "Türkiye",
          "**85**",
          "July 2026",
          "WGC monthly (IMF IFS and CBRT), through 31 July 2026",
        ],
        [
          "Russia",
          "**50**",
          "July 2026",
          "WGC monthly (IMF IFS and CBR), through 31 July 2026",
        ],
      ],
    },
  },
  {
    heading: "",
    paragraphs: [
      "Türkiye’s book has moved in both directions in recent years, so a sale there is one entry in a long two-way record. Russia’s reported sales come after the heavy additions of 2016–2019 noted above. What happened to the Soviet gold reserve before the union collapsed is told in [Soviet Gold Reserves Fell to 290 Tons as the USSR Collapsed in 1991](/blog/soviet-gold-reserves-1991-collapse).",
    ],
  },
  {
    heading: "The Washington Agreement on Gold, 26 September 1999",
    paragraphs: [
      "On **26 September 1999** the European Central Bank published a [joint statement on gold](https://www.ecb.europa.eu/press/pr/date/1999/html/pr990926.en.html). The signatories were the ECB, the euro-area central banks, Sweden’s Riksbank, the Swiss National Bank, and the Bank of England. That statement is the Washington Agreement on Gold.",
      "Annual sales would not exceed about **400 tonnes**, and sales over the five years would not exceed **2,000 tonnes**. The signatories agreed not to expand gold leasing, or their use of gold futures and options, during that period. The agreement was to be reviewed after five years.",
      "The United Kingdom’s **1999–2002** auctions — Brown’s Bottom, further down — ran while this cap was in force. The reported net official sellers table above names the published reductions through July 2026.",
    ],
  },
  {
    heading: "Switzerland drops its gold parity and sells 1,300 tonnes (2000–2005)",
    paragraphs: [
      "On **1 May 2000** the new Swiss currency law took effect, and the franc’s official gold parity of **CHF 4,595** per kilogram ended. The Swiss National Bank’s [press release of 2 May 2000](https://www.snb.ch/public/asset/en/www-snb-ch/publications/communication/press-releases/2000/pre_20000502/publications0_en/pre_20000502.en.pdf) records that change. The parity was an official price. How an official gold price differs from a market price is explained under [official gold book value](/markets/official-gold-book-value).",
      "The Swiss National Bank sold gold from **1 May 2000** under the 1999 Washington Agreement on Gold, in the section above. The sales finished on **30 March 2005**. Hildebrand’s [speech of 5 May 2005](https://www.snb.ch/en/publications/communication/speeches/2005/ref_20050505_pmh) ([BIS copy](https://www.bis.org/review/r050509b.pdf)) puts the total at **1,300 tonnes**.",
      "Of that total, **1,170 tonnes** counted against the Washington Agreement’s **2,000-tonne** quota, and the Swiss National Bank was its largest user. The last **130 tonnes** were sold under the follow-up agreement. About **1,290 tonnes** remained afterwards, so roughly half the holdings were sold.",
    ],
  },
  {
    heading: "Brown’s Bottom: the UK gold sales of 1999–2002",
    paragraphs: [
      "The best-documented official gold sale of recent decades is British. Traders later nicknamed it **Brown’s Bottom**, after Gordon Brown, then Chancellor of the Exchequer, and the price level at which the sales took place.",
      "On **7 May 1999**, HM Treasury announced a restructuring of the United Kingdom’s foreign-currency and gold reserves. The Bank of England, acting as the Treasury’s agent, then ran **17** uniform-price auctions from **July 1999** to **March 2002**. Approximately **395 tonnes** of gold were sold. The [Bank of England Quarterly Bulletin for Summer 2003](https://www.bankofengland.co.uk/-/media/boe/files/quarterly-bulletin/2003/an-analysis-of-the-uk-gold-auctions-1999-2002.pdf) records that the stock then stood around **715 tonnes**, with a medium-term aim of around **300 tonnes**. At each of the first eleven auctions, **25 tonnes** were offered; at each of the last six, **20 tonnes** were offered.",
      "The same Bank article puts the average auction price at around **$275** an ounce — **$274.9** in the footnote that also names the programme’s revenue at approximately **$3.5 billion**. HM Treasury’s later [GOV.UK disclosure](https://www.gov.uk/government/publications/the-sale-of-part-of-the-uk-gold-reserves-1999-2002), published **31 March 2010**, uses the same tonne, auction-count, and dollar-proceeds figures, and adds a contemporaneous sterling figure of about **£1.9 billion**. The proceeds stayed inside the reserves, reinvested in dollar, euro, and yen interest-bearing assets.",
      "The Treasury’s stated aim was to restructure the reserves — less gold, more foreign currency — so the portfolio held a larger share in interest-bearing currencies. The reserves did not shrink; their mix changed.",
      "The auction clearing price was a market price: dollars per ounce actually paid by successful bidders. The U.S. leftover par of **$42.22**, explained under [official gold book value](/markets/official-gold-book-value), is a reporting convention on another ledger. One number is what the auctions fetched; the other is what a Treasury line still writes for ounces it never sold.",
    ],
  },
  {
    heading: "",
    callout: {
      label: "Tether’s gold",
      paragraphs: [
        "Tether is a private issuer. It does not report gold to the IMF as official reserve assets, so it has no row in the official tables above. Two gold figures appear under its name, and they measure different things. Tether Gold (XAU₮) is a token whose bars are vaulted for token holders: an independent attestation as of **30 June 2026** put that stock at **707,747.139 fine troy ounces**, about **22.01 tonnes**, owned by the holders, not by the company. Separately, Tether’s 3 August 2026 note said Tether International SA de CV bought about **27.1 tonnes** of gold in the first half of 2026 for its own reserve book. That half-year purchase is a company statement. No official August year-to-date figure for it has been published.",
      ],
    },
    paragraphs: [],
  },
  {
    heading: "China: reported holdings since 2000",
    paragraphs: [
      "China reports official gold as a stock of monetary gold. The People’s Bank of China and the State Administration of Foreign Exchange (SAFE) publish the figure — in tonnes in some announcements, in fine troy ounces on the monthly official-reserve-assets table. The World Gold Council’s country book then carries that stock through IMF International Financial Statistics. These are the figures China reports, not a count of every bar in the country.",
      "For long stretches the published number did not move. At the end of **2000** the IMF/WGC series sat at about **395 tonnes**. In **April 2009**, SAFE’s Hu Xiaolian stated that China had adjusted the stock twice already this century — from **394 tonnes** to **500 tonnes** in **2001**, then to **600 tonnes** in **2003** — and that the stock had then reached **1,054 tonnes**. That **600-tonne** book is the WGC **2005** line. The **1,054-tonne** figure held, in the WGC/IMF book, through **2010** and on to early **2015**.",
      "In **July 2015** the PBoC said the stock at the end of **June 2015** was **1,658 tonnes** (**53.31 million ounces**). Monthly SAFE reporting followed. The WGC year-end **2015** line is **1,760 tonnes**. A later pause left the book near **1,948 tonnes** — **62.64 million ounces** at the end of **October 2019**, per PBoC data carried by Xinhua — and the WGC **2020** year-end line is **1,950 tonnes**.",
      "Reported buying resumed and produced the large **2023** addition. The World Gold Council’s Gold Demand Trends for full-year **2023** put the stock at **2,235 tonnes** after about **225 tonnes** of reported buying, the largest single year of published Chinese additions in the IMF series back to **1977**. Full-year **2024** put the stock at **2,280 tonnes** after **44 tonnes** of reported buying. The WGC/IMF year-end **2025** line is **2,306 tonnes**.",
      "The 2026 monthly figures through August are the series the year-to-date buyer table uses. A World Gold Council China note dated **12 June 2026**, citing SAFE, put May’s stock at **2,332 tonnes** after a **10-tonne** month. SAFE’s official-reserve-assets table published **7 September 2026** printed **76.73 million ounces** at the end of **August 2026** — about **2,387 tonnes**. The buyer table rounds the same SAFE/WGC compilation to **80 tonnes** through August. SAFE’s [official-reserve-assets table](https://www.safe.gov.cn/safe/file/file/20261007/82b013e9d3e24ece853a4583f5e34909.pdf) published **7 October 2026** printed **77.47 million fine troy ounces** at the end of **September 2026**, up **0.74 million ounces** (about **23 tonnes**) from August — about **2,410 tonnes**, the **23rd** consecutive monthly increase. Against the **2,306-tonne** end-2025 line, that is about **+104 tonnes** year-to-date. On the same table the reported dollar value of the gold fell from **$350.08 billion** at end-August to **$323.52 billion** at end-September: the ounces rose and the dollar value fell, a price effect ([China Daily](https://www.chinadaily.com.cn/a/202610/07/WS6ac5de0be4b06d4aa056185b.html), 7 October 2026).",
    ],
    table: {
      caption:
        "Published official Chinese gold stock. Tonnes are the figure named in the source, not a private estimate.",
      headers: ["Dated print", "Reported tonnes", "Source"],
      rows: [
        ["End-2000", "**395**", "WGC / IMF IFS (PBoC later cited **394 t** before the 2001 step)"],
        ["2003", "**600**", "PBoC (Hu Xiaolian, April 2009); WGC **2005** line is the same book"],
        ["April 2009", "**1,054**", "PBoC / SAFE; WGC **2010** line holds this plateau"],
        ["End-June 2015", "**1,658**", "PBoC, July 2015 (**53.31 million oz**)"],
        ["End-2015", "**1,760**", "WGC / IMF IFS"],
        ["October 2019", "**1,948**", "PBoC, **62.64 million oz** (Xinhua, 7 November 2019)"],
        ["End-2020", "**1,950**", "WGC / IMF IFS"],
        ["End-2023", "**2,235**", "WGC Gold Demand Trends, FY 2023"],
        ["End-2024", "**2,280**", "WGC Gold Demand Trends, FY 2024 (**+44 t** reported)"],
        ["End-2025", "**2,306**", "WGC / IMF IFS"],
        ["May 2026", "**2,332**", "WGC, 12 June 2026, citing SAFE (**+10 t** in May)"],
        ["August 2026", "**2,387**", "SAFE, **76.73 million oz**, 7 September 2026"],
        ["September 2026", "**2,410**", "SAFE, **77.47 million oz**, 7 October 2026"],
      ],
    },
  },
  {
    heading: "",
    paragraphs: [
      "The long flat stretches are part of the record: years with no reported change, then a jump announced all at once, as in **2009** and **2015**. A later month can still revise a rounded tonne.",
    ],
  },
  {
    heading: "Treasuries and gold on China’s reserve book, 2026",
    paragraphs: [
      "Mainland China’s reported gold, in the table above, is one line. U.S. Treasury holdings are another, and the two prints do not end on the same day. [TIC Table 5](https://ticdata.treasury.gov/resource-center/data-chart-center/tic/Documents/slt_table5.txt), Major Foreign Holders of Treasury Securities, prints **China, Mainland** at **$684.4 billion** at the end of **December 2025** and **$618.0 billion** at the end of **July 2026**. The difference of those two cells is **$66.4 billion**. The file was posted with the [16 September 2026](https://home.treasury.gov/news/press-releases/sb0631) TIC release. The gold tonnes are the ones already named above: about **2,306 tonnes** at the end of **2025**, and about **2,410 tonnes** at the end of **September 2026**, about **+104 tonnes** from the end-2025 line.",
      "TIC attributes holdings by the country where they are held in custody. The note under Table 5 says securities held in overseas custody accounts may not be attributed to the actual owners. Chinese-owned bonds held through a custodian in Belgium or Luxembourg, for example, are not counted as China. The same cells are fair market value — the market price on the last business day of the month, as [TIC Form SLT](https://ticdata.treasury.gov/resource-center/data-chart-center/tic/Documents/sltinstr.pdf) instructs. On the Treasury daily par yield curve the 10-year was **4.18 percent** on [31 December 2025](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve&field_tdr_date_value=2025) and **4.75 percent** on [31 July 2026](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve&field_tdr_date_value=2026). With yields higher, part of the **$66.4 billion** difference is a lower bond price, rather than sales. The two series cover different end dates: Treasuries through **July 2026**, gold through **September 2026**.",
    ],
    table: {
      caption:
        "Mainland China on two official series. Treasury cells are TIC Table 5, billions of dollars, fair market value, from the 16 September 2026 release. Gold tonnes are the end-2025 and end-September 2026 figures in the table above.",
      headers: ["Line", "End-2025", "Later 2026 print", "Difference of the prints"],
      rows: [
        [
          "Treasuries, China, Mainland",
          "**$684.4 billion**",
          "**$618.0 billion** (end-July)",
          "**−$66.4 billion**",
        ],
        [
          "Reported official gold",
          "**2,306 tonnes**",
          "**about 2,410 tonnes** (end-September)",
          "**about +104 tonnes**",
        ],
      ],
    },
  },
  {
    heading: "Poland: from 103 tonnes to 648",
    paragraphs: [
      "Narodowy Bank Polski (NBP) has been Europe’s most visible gold buyer of the 2020s, and its public statements make the build-up easy to follow.",
      "At the end of **2017** NBP’s reported gold stock was about **103 tonnes**. In **2018–2019** the bank bought on the order of **126 tonnes**, taking the stock to about **229 tonnes** by end-2019. In **July 2019** NBP announced that it would transfer **100 tonnes** from the Bank of England to vaults in Poland — a custody move, not a purchase. Title was already Polish; the bars changed address.",
      "Buying then resumed in size. IMF-based annual changes in the compiled desk put Poland at about **+34 tonnes** in 2022, **+130 tonnes** in 2023, and **+90 tonnes** in 2024, with further additions in **2025**. The desk’s latest Poland stock line of **550 tonnes** is the year-end-2025 starting point implied by later official additions, not the 2026 stock.",
      "NBP’s first-quarter 2026 balance-of-payments note put the gold stock at **581.6 tonnes** at the end of **March 2026**, then **29.4 percent** of official reserve assets (valued at **PLN 319.5 billion** on that statement). The World Gold Council’s Gold Demand Trends for the second quarter, compiled from IMF and central-bank reports through **30 June 2026**, puts the stock at **632 tonnes** after about **+51 tonnes** in the quarter and about **+82 tonnes** in the first half. The Council’s 3 September 2026 monthly compilation, through **31 July 2026**, puts the stock at **640 tonnes**, after about **+8 tonnes** in July and about **+90 tonnes** year-to-date.",
      "On **10 September 2026**, NBP’s president stated that the stock at the end of **August 2026** was **648 tonnes**, valued at **PLN 344.8 billion** at then-current prices. That is about **+8 tonnes** in August and about **+98 tonnes** year-to-date against the desk’s **550-tonne** end-2025 starting point: **550 + 90** reaches the end-July **640**; **550 + 98** reaches the end-August **648**.",
      "The same WGC notes record NBP’s public stock aim of **700 tonnes**, with gold then about **28 percent** of total reserves. An earlier NBP communications line had named a reserve-share aim in the region of **20 percent**; the March 2026 statement already sat above that share. Governor Adam Glapiński’s remarks in this period treated gold as a long-term reserve asset, not as a trading book.",
    ],
  },
  {
    heading: "Canada: Gold: 0 on the official book",
    paragraphs: [
      "Canada’s reserve table is unusual among large economies: its gold line reads zero, the end of a sell-down that ran for decades.",
      "Finance Canada’s monthly Official International Reserves tables still print **Gold: 0**. The [release dated 6 August 2026](https://www.canada.ca/en/department-finance/services/publications/monthly-official-international-reserves/2026/08.html), covering **31 July 2026**, puts total official international reserves at **US$127,038 million** and lists the gold cell as **0**. Earlier 2026 monthly tables in the same series, including June and May, show the same. The Bank of Canada’s weekly international-reserves snapshot uses the same **Gold: 0** line.",
      "Contemporary reporting of the close-out — including [CBC’s March 2016 coverage](https://www.cbc.ca/news/business/gold-canada-reserves-1.3475818) of Finance Canada’s monthly figures — put the peak stock in the **1960s** at more than **1,000 tonnes**. By **2003** the published stock was about **3.4 tonnes**. The last disposals were coin sales: Finance Canada’s [February 2016 Official International Reserves](https://www.canada.ca/en/department-finance/news/2016/03/official-international-reserves.html) footnote records **21,851** ounces of gold coins sold for settlement in February, with holdings at **77** ounces on **29 February 2016**. CBC’s reporting of the same Finance releases names earlier coin sales of **41,106** ounces in December and **32,860** ounces in January. The February table already showed the gold value as **0** in millions of U.S. dollars — the remaining ounces were too few to register at that scale.",
      "The other G7 books tell a different story. The same July **2026** World Gold Council / IMF compilation used in the GDP table still shows large reported stocks for the United States (**8,133.5 tonnes**), Germany (**3,349.5 tonnes**), Italy (**2,451.8 tonnes**), France (**2,437.0 tonnes**), and Japan (**846.0 tonnes**), while Canada’s reserves are held almost entirely in foreign currencies and other non-gold assets.",
    ],
  },
  {
    heading: "",
    paragraphs: [
      "A rising share can be new buying or simply a higher gold price. A repatriation moves bars without changing who owns them. A sale like the **1999–2002** UK auction programme swaps gold for currency inside the same reserves. Canada’s printed **Gold: 0** is what a long sell-down looks like once it is finished.",
      "The U.S. figure of **$42.22** is a separate accounting convention, explained under [official gold book value](/markets/official-gold-book-value). The **1971** end of dollar–gold convertibility is told in [Sound Money History](/history).",
    ],
  },
];

const goldSilverRatio: Section[] = [
  {
    heading: "",
    paragraphs: [
      "Divide the price of an ounce of gold by the price of an ounce of silver and you get the gold–silver ratio: how many ounces of silver buy one ounce of gold on that day. In September **2026** it stood near **68**. In January **1980** it briefly touched about **17**; in late April **2011**, about **31.5**. The ratio moves because both prices move, and it means exactly what the two prices meant on the day they were taken — no more.",
      "The same phrase, ounces of silver per ounce of gold, is also used for three different counts: market price, mine output, and London vault stocks. They give very different answers, near **68**, near **7**, and near **3**. All three are below, starting with the price ratio. The mine figures are world totals from survey books, not a list of mining companies, and nothing here is a miner pick.",
    ],
  },
  {
    heading: "What the ratio measures",
    paragraphs: [
      "Call gold G and silver S, both in the same currency per troy ounce. The ratio is G ÷ S. If gold is $2,000 and silver is $25, the ratio is 80: eighty ounces of silver have the same dollar value as one ounce of gold at that pair of prices. Change either price and the ratio changes. There is no hidden third input.",
      "The two prices must be taken at the same time. A London gold afternoon fix set against a COMEX silver future from another session is a mixed snapshot. This site’s [desk](/desk) shows a live ratio from matching live prices. The figures below use **named prints** and **year averages** so the arithmetic can be checked. This site’s published year-average price series is an LBMA/COMEX annual average for each metal; dividing those two averages gives a year-average ratio, which is not the same as any single day’s figure.",
      "Governments once wrote a ratio into law as well: the **mint ratio**, a legal number of silver units per gold unit. The Coinage Act of 1792 used 15 to 1; later statutes used 16 to 1. When the legal ratio and the market ratio drifted apart, the metal the law overvalued stayed in coin and the other tended to disappear from circulation — the old bimetallic problem, told under [bimetallism](/history/silver/bimetallism).",
    ],
  },
  {
    heading: "Mining ratio vs market ratio",
    paragraphs: [
      "The market ratio is one price divided by another. A mining ratio is one year’s mine output of silver divided by the same year’s mine output of gold. Both can be spoken as “ounces of silver per ounce of gold,” but they are different quotients: the first uses two dollar prices, the second two production totals.",
      "This site’s homepage mining-ratio card shows about **7.1**. That figure is Silver Institute / Metals Focus World Silver Survey 2026 mine supply of **844.1 million ounces** (2026F) divided by this site’s World Gold Council–based 2026e gold mine pace of **3,708 tonnes**. USGS Mineral Commodity Summaries 2026 prints a matching 2025e pair — **3,300 tonnes** of gold and **26,000 tonnes** of silver — about **7.9** ounces of silver per ounce of gold by mass. The USGS gold total sits below the World Gold Council mine figure this site uses for the card, so the two official mine ratios land near seven and near eight. The desk’s Stocks & flows mine-output tile shows the same USGS pair. Much of the world’s silver is mined as a byproduct of other metals, which is part of why the mining ratio stays in this range.",
      "The market is somewhere else entirely. On **10 September 2026**, COMEX December gold closed at **$4,364.50** and COMEX December silver at **$64.28** — two futures from the same session on the same exchange. Divide them and the market ratio is **67.9**, near **68**. The next session’s pair can move a point either way.",
      "People sometimes read the distance between a mine ratio near **7** and a market ratio near **68** as a sign that silver is cheap. That reading mixes two different divisions. Gold’s price answers mostly to demand for a large stock that is rarely used up; silver’s also answers to factories that consume it. Nothing ties the price ratio to the mine ratio, so the gap is not a fair-value gap, and the mine ratio is not a mean the market ratio is bound to drift toward. Who actually buys and uses silver, country by country, is covered in [physical silver demand by country](/markets/physical-silver-demand-by-country).",
    ],
  },
  {
    heading: "London vault holdings — a custody inventory",
    paragraphs: [
      "The third count is metal sitting in London vaults. The London Bullion Market Association’s [London vault holdings](https://www.lbma.org.uk/prices-and-data/london-vault-data) series counts gold and silver in London commercial vaults, plus the Bank of England’s gold (the Bank does not hold silver). The figure is month-end, published one month in arrears, and covers metal inside the M25: wholesale bars, coins, kilo bars, and small bars. It does not count jewellery, household metal, or smaller vaults outside the London clearing system, so it is not a world aboveground census.",
      "The [August 2026 print](https://www.lbma.org.uk/articles/london-gold-and-silver-vault-data-for-august-2026), published 7 September 2026, names **9,632 tonnes** of gold and **28,431 tonnes** of silver. Using the LBMA’s stated conversion — 1 gram = 0.0321507465 troy ounces — those tonnes become about **310 million ounces** of gold and about **914 million ounces** of silver. Divide the silver by the gold and the vault ratio is about **3.0** ounces of silver per ounce of gold.",
    ],
    list: [
      "**Gold 9,632 tonnes** — about **310 million ounces**.",
      "**Silver 28,431 tonnes** — about **914 million ounces**.",
      "**Vault ratio ~3.0** — ounces of silver per ounce of gold in the same custody inventory.",
    ],
  },
  {
    heading: "",
    paragraphs: [
      "London is one settlement hub. Metal in New York, Shanghai, Zurich, or a household safe is outside this count, and the next month’s figure can move. Three counts, three answers — about **3** in London vaults, about **7** in mine output, about **68** in the market — and each is correct for what it measures.",
    ],
  },
  {
    heading: "What the ratio does not tell you",
    paragraphs: [
      "The ratio is not a natural law. Geology, mine supply, industrial use, and monetary demand all push on the two prices, and none of them fixes “the” ratio. A 15 in a mint statute, or a 17 on a January 1980 trading day, does not bind any later market.",
      "A high ratio means gold’s dollar price is large relative to silver’s on that date; a low one means the opposite. It does not, by itself, say that silver is behind or due to catch up. The year averages below run from under 30 to above 80 since 1971, with no fixed level the ratio keeps returning to.",
      "Nor does the ratio measure industrial tightness on its own. Silver has a large fabrication use; gold’s fabrication use is small relative to its monetary stock. A squeeze in one metal can move the ratio without saying anything about the other metal’s value.",
    ],
  },
  {
    heading: "1980 and 2011 as anchors",
    paragraphs: [
      "Two well-documented peaks are the usual reference points.",
      "In **January 1980** the London gold PM fix reached **$850** on 21 January. Silver’s nearby extreme in that same month, used on this site’s 1980 desk print, is **$49.45** on 18 January. Those two prices give $850 ÷ $49.45 = **17.2** — a peak-week snapshot during the Hunt brothers’ silver run, whose collapse is told as [Silver Thursday](/history/silver/silver-thursday). The **1980 year averages** on this site are $612.56 gold and $20.98 silver → **29.2**. The January spike and the year average are different snapshots of the same year.",
      "In **2011** the London gold PM fix reached **$1,895** on 6 September. Silver’s 2011 year average on this site is $35.12; gold’s is $1,571.52 → a year-average ratio of **44.7**. Late April is a different moment again: the London silver fix reached **$48.70** on 28 April while gold’s PM fix was **$1,535.50**, and that pair compressed the ratio to **31.5** — the figure commentary rounds to **30:1**. Which “2011 ratio” someone means depends on the date they picked.",
    ],
  },
  {
    heading: "What a 30:1 ratio meant in 2011",
    paragraphs: [
      "On any given day the ratio is still gold’s dollar price divided by silver’s. On **28 April 2011** the London gold PM fix was **$1,535.50** and the London silver fix was **$48.70**. Those two London prices give $1,535.50 ÷ $48.70 = **31.5**. The day’s two gold fixes averaged **$1,533.25**; that mean divided by the same silver fix is **31.48**, the year’s low on public London-fix ratio tables. “Thirty to one” is the rounded shorthand for that April moment, not a year average. The prices can be checked on a [2011 London-fix archive](http://www.321gold.com/archives/fix2011.html) and on a [daily London-fix ratio table](https://taxfreegold.co.uk/goldsilverratio2011.html) compiled from LBMA gold and silver fixes. A contemporaneous [April 2011 report](https://www.coinnews.net/2011/04/29/gold-jumps-8-1-in-april-with-record-close-silver-prices-soar-28-3/) named the same pair.",
      "This site’s **2011 year averages** remain $1,571.52 gold and $35.12 silver → **44.7**, a twelve-month mean rather than the April low. On **6 September 2011** the London gold PM fix was **$1,895** against a London silver fix of **$41.85**: $1,895 ÷ $41.85 = **45.3**. Silver had already fallen from its April high, so gold’s September peak came with a higher ratio, not a second 30:1. One year, one definition, three figures: April’s **31.5**, September’s **45.3**, and the year-average **44.7**.",
      "What 30:1 meant in 2011 is that, for a few London sessions in late April, silver’s price was unusually high next to gold’s. The run did not last: by September the ratio was back above **45**. Buying of bars and coins and industrial use were both strong that year, but neither changes the arithmetic of the ratio itself; country-by-country demand, from later survey years, is in [physical silver demand by country](/markets/physical-silver-demand-by-country).",
      "The April 2011 low is a date in the record, like the January 1980 figure near **17.2**. Neither is a level that later prices are bound to revisit.",
    ],
  },
  {
    heading: "Year-average snapshots from the same series",
    paragraphs: [
      "Using only this site’s published year-average prices, so both metals share a method, here are a few more dated ratios.",
    ],
    list: [
      "**1971:** $40.62 ÷ $1.39 = **29.2**.",
      "**1980:** $612.56 ÷ $20.98 = **29.2** (year average; January peak prints ≈ **17.2**, above).",
      "**2000:** $279.11 ÷ $4.95 = **56.4**.",
      "**2011:** $1,571.52 ÷ $35.12 = **44.7**.",
      "**2020:** $1,769.64 ÷ $20.55 = **86.1**.",
      "**2024:** $2,386 ÷ $28.27 = **84.4**.",
    ],
  },
  {
    heading: "",
    paragraphs: [
      "The year-average ratio sat near 29 in two different decades and near 84–86 in two recent years. The January 1980 figure near 17 is a peak-week pair, not a year; April 2011 near **31.5** is a single London session, not the 2011 year average of **44.7**. The labels matter as much as the numbers.",
    ],
  },
  {
    heading: "Reading a ratio you see quoted",
    paragraphs: [
      "The useful questions are always the same: which two prices, from which market, on which date — a fix, a futures close, or a year average? A comparison of 1980 with 2011 means little until someone says which 1980 and which 2011. A mint ratio is a law, a mining ratio is ounces mined, a market ratio is a price quotient, and a vault ratio is ounces held in one custody count; most confusion about “the ratio” comes from swapping one for another.",
      "Silver’s older legal ratio is the story of [bimetallism](/history/silver/bimetallism), and the **1980** squeeze is told in [Silver Thursday](/history/silver/silver-thursday). Silver’s double life as money and industrial metal is traced in [monetary history and industry](/history/silver/monetary-and-industry), and the argument over whether the cost of mining should limit money is taken up in [hard money vs fiat](/sound-money/hard-money-vs-fiat). [Physical silver demand by country](/markets/physical-silver-demand-by-country) covers who buys and uses the metal; the desk’s [Stocks & flows](/desk) tab shows live mine output and above-ground stocks. Other market figures, including the U.S. [official gold book value](/markets/official-gold-book-value), are collected under [markets](/markets).",
    ],
  },
];

const physicalSilverDemandByCountry: Section[] = [
  {
    heading: "",
    paragraphs: [
      "Americans bought far fewer silver bars and coins in **2024** than the year before — **64.9 million ounces**, down 46 percent — while Indian buyers took **59.8 million**, up 21 percent. Those figures come from the World Silver Survey, the annual book researched by Metals Focus for the Silver Institute, and they are the usual source when someone ranks countries by silver demand.",
      "But “silver demand by country” can mean several different lists: bars and coins bought, coins struck at a mint, silver used in factories, silver made into jewelry, and old silver coming back as scrap. The countries at the top change completely from one list to the next. The sections below take each list in turn, starting with the **2024** bar-and-coin table and then the **2025** tables from World Silver Survey 2026. Mine production is a different ranking again and is not kept here; world mine totals appear near the end and on the desk’s [Stocks & flows](/desk) tab.",
    ],
  },
  {
    heading: "What the bar-and-coin ranking counts",
    paragraphs: [
      "The usual ranking is bars and bullion-style coins attributed to a country, net of some dealer-stock swings, and excluding commemorative coins. Metals Focus publishes that table in the World Silver Survey. “United States, 2024, **64.9 million ounces**” means identified U.S. bar-and-coin buying in that year, after those adjustments.",
      "The country is where the buyer is, not where the metal came from. Silver coined in Ottawa or Perth can be bought in the United States. Indian bar demand can be metal that arrived as imports. A ranking of bar-and-coin buying is a map of buyers, not a map of mines.",
      "Two world totals for the same year sit side by side. This site’s desk uses **190.9 million ounces** of world **coin and net bar demand** for calendar **2024** (World Silver Survey 2025): coin fabrication plus net bar purchases. The country table’s global total for the same year is **183.3 million ounces**. The difference is mechanical — the country series drops commemorative coins and adjusts for dealer inventories — so the two figures are not in conflict.",
    ],
  },
  {
    heading: "What the bar-and-coin ranking leaves out",
    paragraphs: [
      "Industrial use is much bigger. In the same 2024 survey, industrial demand was **680.5 million ounces** — photovoltaics, electronics, brazing, and the rest. That metal is consumed in products; it never becomes a bar in a drawer. A country that makes a lot of solar paste can be small on the investment table. World Silver Survey 2026’s **2025** industrial figures — world **657.4 million ounces**, with its own country ranking — appear further down.",
      "Jewelry and silverware are separate too. In the same 2024 survey those two world lines were about **208.7** and **54.2** million ounces. Jewelry has its own **2025** country table below — world **189.3 million ounces** in World Silver Survey 2026 — and silverware was **42.1 million ounces** in 2025. Official-sector silver is tiny by comparison: **1.5 million ounces** in the 2024 world book.",
      "Funds and futures are outside the ranking as well. Indian silver exchange-traded product holdings rose by about **25 million ounces** in 2024, to **38.6 million ounces** at year-end. That inflow is metal held by vault-backed funds, not India’s **59.8 million ounces** of bar-and-coin investment. A futures position is a different instrument again.",
    ],
  },
  {
    heading: "2024 country snapshots",
    paragraphs: [
      "From the World Silver Survey 2025 physical-investment table, in million troy ounces, with the change from 2023. The world total peaked at **337.6** in 2022, fell to **238.2** in 2023, and dropped again to **183.3** in 2024.",
    ],
    list: [
      "**United States 64.9** (2023: 120.8; **−46%**). Still the largest single country line. Lowest since 2019 in that series.",
      "**India 59.8** (2023: 49.3; **+21%**). The only major physical market higher in 2024. 2022 was 79.4; 2020 was 8.7.",
      "**Germany 9.9** (2023: 13.3; **−25%**). 2022 was 48.9. Europe as a whole printed **21.5** in 2024.",
      "**Australia 9.3** (2023: 12.4; **−25%**).",
      "**Canada 6.4** (2023: 7.9; **−18%**).",
      "**China 5.5** (2023: 6.2; **−10%**).",
      "**Other Europe 11.6**, **other East Asia 10.8**, **others 5.0**.",
    ],
  },
  {
    heading: "",
    paragraphs: [
      "Four countries — the United States, India, Germany, and Australia — account for most of the identified world total, on the order of four-fifths in recent Metals Focus commentary on the same series.",
    ],
  },
  {
    heading: "How the named countries differ",
    paragraphs: [
      "The United States has been the largest physical-investment market in most years of the 2010–2024 series. The exceptions are **2018** and **2019**, when India was larger. Cumulative U.S. net purchases over 2010–2024 are on the order of **1.5 billion ounces**. Coins take a larger share of U.S. buying than elsewhere — sovereign bullion coins first, then bars. 2024’s **64.9** is a drop from the 2021–2023 plateau near **120–138**.",
      "India’s line is mostly bars. Cumulative 2010–2024 bar-and-coin demand in that series is about **840 million ounces**. 2024’s rebound followed a late-July cut in the Indian import duty on bullion, from **15 percent** to **6 percent**, which lowered the rupee price after it had already reached nearly **Rs. 100,000** per kilogram. 2020’s **8.7** shows how quickly the line can collapse when the rupee price spikes and people sell metal back instead. Exchange-traded funds sit beside that physical line; they do not replace it.",
      "Germany is the largest European silver-investment market in the same book, and the sharpest recent swing. Identified German buying averaged about **48.5 million ounces** a year in 2020–2022, then fell to **13.3** in 2023 and **9.9** in 2024 after an end-2022 margin-tax change on some non-EU bullion coins, a 2023 VAT change on some silver products, and selling back as euro prices crossed **€800** per kilogram. Australia’s 2024 **9.3** is another second-year decline with higher buybacks. Those are tax, price, and inventory facts — not a ranking of national character.",
    ],
  },
  {
    heading: "Where the coins were struck (2025)",
    callout: {
      label: "Minted here is not bought here",
      paragraphs: [
        "This table counts where silver was struck, not where it was bought. Metal coined in Ottawa or Llantrisant is often sold in the United States, so Canada and the United Kingdom can rank high here and much lower on the buyer table.",
      ],
    },
    paragraphs: [
      "World Silver Survey 2026 prints a separate **coins and medals** table for calendar **2025**. World fabrication in that series was **87.9 million ounces**, down 7 percent from 2024’s **94.7**. That world total matches the survey’s 2025 **coin fabrication** line in the coin-and-net-bar figures; it is a different number from the 2024 country physical-investment total of **183.3**.",
      "The five largest 2025 country lines, in million troy ounces, with the change from 2024:",
    ],
    list: [
      "**India 18.4** (2024: 14.8; **+25%**).",
      "**United States 15.7** (2024: 28.5; **−45%**).",
      "**Canada 11.4** (2024: 14.1; **−19%**).",
      "**United Kingdom 9.8** (2024: 6.8; **+44%**).",
      "**Australia 8.3** (2024: 10.0; **−17%**).",
    ],
  },
  {
    heading: "Where factories used silver (2025)",
    callout: {
      label: "Factory use is not bar buying",
      paragraphs: [
        "This is where silver went into electronics, solar panels, brazing alloys and solders, and other industrial products. China ranks first here and is small on the bar-and-coin table; the United States ranks first there and second here.",
      ],
    },
    paragraphs: [
      "World Silver Survey 2026 prints an industrial-demand table by country for calendar **2025**. World industrial use was **657.4 million ounces**, down 3 percent from the same book’s **679.0** for 2024 — the first contraction since the pandemic, after four years of growth.",
      "The five largest 2025 country lines, in million troy ounces. These are ounces consumed in products.",
    ],
    table: {
      caption:
        "World Silver Survey 2026, Metals Focus for the Silver Institute. Industrial demand by country, calendar 2025. Million troy ounces — factory use, not bars bought or coins struck.",
      headers: ["Country", "2025", "2024", "Y/Y"],
      rows: [
        ["China", "**282.9**", "275.4", "+3%"],
        ["United States", "**125.5**", "126.9", "−1%"],
        ["Japan", "**68.8**", "94.8", "−27%"],
        ["Germany", "**31.0**", "31.6", "−2%"],
        ["United Kingdom", "**21.6**", "20.5", "+5%"],
        ["World industrial", "**657.4**", "679.0", "−3%"],
      ],
    },
  },
  {
    heading: "",
    paragraphs: [
      "China’s **282.9** is about **43 percent** of the 2025 world industrial total (282.9 ÷ 657.4), yet the bar-and-coin table has China at just **5.5** in 2024. That gap is the reason to keep the tables apart. East Asia as a whole was **384.6** in 2025, down 4 percent; the survey attributes most of that regional loss to photovoltaic silver, where East Asian powder makers dominate. China’s own industrial line still rose 3 percent, and electrical and electronics inside China rose 5 percent, to **221.8 million ounces**.",
      "Japanese industrial fabrication fell **27 percent**, to **68.8**. The survey names fierce competition from Chinese silver-powder manufacturers as the main reason. Japan’s electrical-and-electronics line fell **32 percent**, to **53.7**. The United States was **125.5**, down 1 percent from **126.9**; Germany **31.0**, down 2 percent; the United Kingdom **21.6**, up 5 percent.",
    ],
  },
  {
    heading: "Where those factory ounces went",
    paragraphs: [
      "The same World Silver Survey 2026 book splits the **657.4 million ounce** industrial total by sector. Electrical and electronics came to **449.5 million ounces**, of which photovoltaics were **186.6**. Subtract one from the other and electrical and electronics excluding photovoltaics is **262.9**. Brazing alloys and solders were **50.5**; other industrial uses **157.4**. Photography is a separate demand line — **24.2 million ounces** in 2025 — and is not inside the 657.4 total.",
      "Solar is large, but it is not the whole factory floor. Electronics other than solar remain the single largest industrial use.",
    ],
    table: {
      caption:
        "World Silver Survey 2026, Metals Focus for the Silver Institute. Industrial demand by sector, calendar 2025. Shares are the printed million-ounce cells divided by 657.4, then rounded. Photovoltaics sit inside electrical and electronics in the survey; the ex-PV row is that total minus photovoltaics.",
      headers: ["Industrial slice", "Million ounces", "Share of 657.4"],
      rows: [
        ["Electrical & electronics, excluding PV", "**262.9**", "**40%**"],
        ["Photovoltaics", "**186.6**", "**28%**"],
        ["Other industrial", "**157.4**", "**24%**"],
        ["Brazing alloys & solders", "**50.5**", "**8%**"],
        ["World industrial", "**657.4**", "**100%**"],
      ],
    },
  },
  {
    heading: "",
    paragraphs: [
      "Against the same book’s 2024 figures, electrical and electronics fell 2 percent, photovoltaics fell 6 percent, other industrial fell 7 percent, and brazing alloys and solders rose 1 percent. The survey names photovoltaic thrifting and substitution — manufacturers using less silver per panel, or other metals — and a slower pace of ethylene-oxide catalyst additions as the main losses. Automotive and aerospace strength supported the small brazing gain.",
    ],
  },
  {
    heading: "Where jewelry was made (2025)",
    callout: {
      label: "Jewelry made here is not bars bought here",
      paragraphs: [
        "This is where silver was made into jewelry. India ranks first here and second on the bar-and-coin table; China ranks first on the industrial table and fourth here.",
      ],
    },
    paragraphs: [
      "World Silver Survey 2026 prints a jewelry table by country for calendar **2025**. World jewelry fabrication was **189.3 million ounces**, down 8 percent from the same book’s **205.1** for 2024. (The **208.7 million ounce** jewelry figure for 2024 earlier on this page comes from the previous year’s survey; the two editions revised the same year.)",
      "The five largest 2025 country lines, in million troy ounces:",
    ],
    table: {
      caption:
        "World Silver Survey 2026, Metals Focus for the Silver Institute. Jewelry fabrication by country, calendar 2025. Million troy ounces — workshops, not bars bought, coins struck, or factory use.",
      headers: ["Country", "2025", "2024", "Y/Y"],
      rows: [
        ["India", "**70.3**", "87.9", "−20%"],
        ["Thailand", "**28.5**", "22.9", "+24%"],
        ["Italy", "**18.0**", "20.5", "−12%"],
        ["China", "**16.2**", "15.4", "+5%"],
        ["United States", "**10.3**", "11.3", "−9%"],
        ["World jewelry", "**189.3**", "205.1", "−8%"],
      ],
    },
  },
  {
    heading: "",
    paragraphs: [
      "India’s **70.3** is about **37 percent** of the 2025 world jewelry total (70.3 ÷ 189.3), against **59.8** on India’s 2024 bar-and-coin line. Indian fabrication fell 20 percent, to its lowest level in that book since 2021, as high rupee prices and sharp swings during the year cut rural buying and pushed makers toward lighter pieces. The survey credits gold-plated silver and organized retail with limiting a steeper drop.",
      "Thailand made **28.5**, up 24 percent, its highest since 2011; the survey attributes the rise to exports to India, which doubled in volume and overtook the United States as Thailand’s largest jewelry buyer. Italy made **18.0**, down 12 percent; Europe as a whole was **27.6**, down 10 percent, with the survey naming tariff-driven Italian export losses and weaker end-market sales. China made **16.2**, up 5 percent after three down years, helped by shoppers switching from gold and by new product lines. The United States made **10.3**, down 9 percent; the same book puts U.S. jewelry consumption down just over 20 percent in fine-ounce terms. Silverware remains a separate line — **42.1 million ounces** in 2025, down 21 percent.",
    ],
  },
  {
    heading: "Where recycled silver comes from (2025)",
    callout: {
      label: "Scrap coming back is not new buying",
      paragraphs: [
        "Recycling is metal returning from old products. A country can scrap a lot of industrial silver while buying few bars, and jewelry scrap can rise in a year when new jewelry falls, because the two lines measure opposite directions of travel.",
      ],
    },
    paragraphs: [
      "World Silver Survey 2026 prints a recycling-by-source table for calendar **2025**. World recycling was **197.6 million ounces**, up 2 percent on the year and a thirteen-year high in that series. That total happens to sit close to the 2024 bar-and-coin figure of **183.3** and the 2025 jewelry figure of **189.3**, but it counts something else entirely: silver returning to the market, not ounces leaving a mine and not ounces bought or fabricated.",
      "The five source lines, in million troy ounces:",
    ],
    table: {
      caption:
        "World Silver Survey 2026, Metals Focus for the Silver Institute. Recycling by source, calendar 2025. Million troy ounces — old silver returning, not bars bought or new fabrication.",
      headers: ["Source", "2025"],
      rows: [
        ["Industrial", "**110.1**"],
        ["Jewelry", "**38.2**"],
        ["Silverware", "**28.3**"],
        ["Photographic", "**16.2**"],
        ["Coin", "**4.7**"],
        ["World recycling", "**197.6**"],
      ],
    },
  },
  {
    heading: "",
    paragraphs: [
      "Industrial scrap, at **110.1**, is the largest source — a little more than half of the world total. The survey records a slight dip in that line and names lower e-scrap yields, meaning less silver recovered from each tonne of discarded electronics, as the reason factory scrap did not rise with the rest. Jewelry scrap came to **38.2** and silverware scrap to **28.3**; both of those old-metal lines rose. Photographic scrap, a legacy of film processing and X-ray plates, was **16.2**; coin scrap, mostly old coins melted down, was **4.7**.",
      "Scrap is secondary supply. A jewelry-scrap ounce is metal coming back from old pieces; a jewelry-fabrication ounce is metal going into new ones. An industrial-scrap ounce is recovered from spent products; an industrial-fabrication ounce is consumed in new ones. Scrap runs on a different clock from mining: the scrap clock follows products reaching the end of their lives, while the mine clock on the [gold–silver ratio](/markets/gold-silver-ratio) page follows ore coming out of the ground.",
    ],
  },
  {
    heading: "World mine output: flat for a decade",
    paragraphs: [
      "Behind all these tables, world mine output has barely moved. The U.S. Geological Survey’s [Mineral Commodity Summaries 2016](https://apps.usgs.gov/minerals-information-archives/mcs/mcs2016.pdf) put world silver mine production at **27,300 tonnes** for 2015. [Mineral Commodity Summaries 2026](https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-silver.pdf) prints **25,300 tonnes** for 2024 and **26,000 tonnes** (estimated) for 2025. A decade on, the world total is still in the mid-20,000s of tonnes, largely because so much silver is mined as a byproduct of other metals rather than for its own sake. The [gold–silver ratio](/markets/gold-silver-ratio) page sets that output beside gold’s, and the desk’s [Stocks & flows](/desk) tab shows it live.",
    ],
  },
  {
    heading: "The different world totals",
    paragraphs: [
      "Before comparing countries, it helps to know which world total a figure belongs to:",
    ],
    list: [
      "**190.9 million ounces** (2024): coin and net bar demand — coins struck plus net bar purchases.",
      "**183.3** (2024): country physical investment — bars and bullion coins, by the buyer’s country.",
      "**87.9** (2025): coins and medals fabrication — silver struck at mints.",
      "**657.4** (2025): industrial fabrication — silver consumed in products.",
      "**189.3** (2025): jewelry fabrication — silver made into jewelry.",
      "**197.6** (2025): recycling — old silver returning to market.",
    ],
  },
  {
    heading: "",
    paragraphs: [
      "Official gold stocks are covered in [central-bank gold reserves](/markets/central-bank-gold-reserves). Silver’s history as money beside its industrial use is told in [silver: monetary history and industry](/history/silver/monetary-and-industry). Other market figures on this site are collected under [markets](/markets).",
    ],
  },
];

/** Blog: COMEX 1980 silver rules — longer site essay than the X Article. */
/** Blog: China 1934 silver appeal — longer site essay than the X Article. */
const china1934SilverAppeal: Section[] = [
  {
    heading: "",
    paragraphs: [
      "On **24 September 1934**, China’s Minister in Washington, Sao-ke Alfred Sze, handed Secretary of State Cordell Hull a cable from Finance Minister H. H. Kung in Nanking. The message was not ceremonial. China, still on a silver standard, told the United States that American silver buying was draining Chinese silver, punishing trade, and raising the risk of panic — and it asked Washington to help stop the rise.",
      "The statute behind that bid was only a few months old. On **19 June 1934**, President Franklin D. Roosevelt signed the Silver Purchase Act. Congress declared it U.S. policy to raise silver’s share of the nation’s monetary metal stocks toward one-fourth of their monetary value, and directed the Treasury to acquire silver at home or abroad until that objective was met — so long as purchases did not exceed silver’s statutory “monetary value.” For China, which still used silver as money, a rising world silver price was not a windfall. It was a squeeze.",
    ],
  },
  {
    heading: "When silver is the money",
    paragraphs: [
      "On a silver standard the metal is the money. Raise its price in foreign currencies and, if the exchange rate follows, you have raised the foreign-currency value of the money supply. If the exchange has not fully followed, the gap invites export: an ounce is worth more in the foreign bid than left in circulation. The metal leaves, goods prices fall, and ordinary exports have a harder time.",
      "That is the mechanism in Kung’s cable, preserved in the State Department’s *Foreign Relations of the United States*. Since **1931**, he wrote, the rise of silver in terms of foreign currencies had brought severe deflation and economic losses to China and had disrupted the balance of payments, in part by hampering exports. A higher world silver price is not a gain for a country whose cash is silver. It is a bid for the circulating medium.",
      "This is not the two-metal mint arithmetic of [bimetallism](/history/silver/bimetallism), where a legal ratio decides which metal stays in the till. China in **1934** was on silver alone. It was watching a foreign statute lift the price of the one metal its money was made of.",
    ],
  },
  {
    heading: "What the Act ordered",
    paragraphs: [
      "The one-fourth target and the monetary-value ceiling belong together. The Act told the Treasury to enlarge silver’s share of official monetary metal. It also told the Treasury not to pay above the value the statute itself assigned. It was not an open order to chase any price.",
      "Domestic silver already inside the country sat under a tighter ceiling. Silver held in the continental United States on **1 May 1934** was not to be taken above fifty cents a fine ounce. That date draws a line through holdings already in the United States. It is not a world-market quote for every ounce offered later, including metal from abroad.",
      "The program was meant to expand America’s silver reserves and to please domestic silver interests. China met that buyer as a drain: a reserve policy in Washington, a money supply at home.",
    ],
  },
  {
    heading: "What the cable measured",
    paragraphs: [
      "The rise since **1931** was the background. The recent clause was sharper. Stimulation of silver prices abroad — to which Chinese exchange had not fully responded — had caused a “serious drain of silver,” creating “great alarm.” Until the exchange caught the metal, holders who could ship silver had a reason to ship it.",
      "Silver exports that year to date were already more than three times greater than in any previous full year. By **24 September**, with months of the year still ahead, China had already moved more silver out than in any completed year on its own record. Then the line that still lands: “Further material silver price increase would cause very serious injury to China, possibly severe panics.” Kung was naming a threshold, not a panic already finished that morning. Another material rise, on top of that drain, could turn alarm into panic.",
    ],
  },
  {
    heading: "Two asks",
    paragraphs: [
      "China’s request was twofold. First, an assurance: the United States should refrain from action that would continue the drain, cooperate to prevent a further rise, and keep silver stable in the spirit of the London silver agreement — preferably, from China’s view, at a level somewhat lower than the price then prevailing. The cable did not ask Washington to abandon silver as a monetary metal. It asked Washington to stop feeding a rise that was pulling China’s money out.",
      "Second, a question about the standard itself. China felt it should not alone maintain the silver standard. It was considering a gradual move toward a gold-basis currency, and it wanted to know whether Washington would, in principle, exchange gold for Chinese silver. That is a request for a counterparty, not a forecast. If the price keeps rising, the drain continues. If China wants to leave silver and cannot exchange the stock, it leaves alone into a market the American statute is still bidding.",
      "Silver’s other life, as reserve metal and as an industrial input as well as money, is the longer split under [monetary history and industry](/history/silver/monetary-and-industry). In September **1934** the cable was about the monetary side: silver in circulation, and silver that could be exported.",
    ],
  },
  {
    heading: "Hull’s answer on 2 October",
    paragraphs: [
      "Eight days later, on **2 October**, Hull called Sze in and answered orally. A government-to-government swap of fixed amounts of gold and silver, he said, was not normal procedure. Gold could be acquired in the usual way on world markets such as London. The second ask was declined as a way of doing business. China was pointed at the market where gold already traded, not at a closed exchange with the Treasury.",
      "The United States would talk informally about coordinated use of gold and silver as a monetary standard — talks of the casual kind already held with countries such as Canada and Mexico. Conversation was on offer. A commitment to take China’s silver and hand over gold was not.",
      "Hull also refused to confine U.S. silver purchases to metal inside the United States. That, he said, would violate the mandate Congress had given the Executive. The Act directed purchases at home or abroad, inside the monetary-value ceiling, until the one-fourth objective was met. China’s preference — stop the foreign bid — ran into that instruction.",
      "He thought not more than about five hundred thousand ounces had so far been purchased direct from China. That count is the direct channel, not the export total Kung had put at more than three times any previous full year. A modest direct figure does not cancel a wider drain. Washington, he added, wanted to avoid undue interference with silver prices and monetary conditions elsewhere. The wish is in the answer. The policy that remained was the Act.",
    ],
  },
  {
    heading: "What those weeks did not finish",
    paragraphs: [
      "The cable did not end the story on **24 September**, and the oral answer did not end it on **2 October**. China’s silver drain and credit squeeze deepened through late **1934** and **1935**. A finance minister can name the mechanism, a secretary of state can decline to rewrite the statute, and the metal can keep leaving while both statements stand.",
      "The September appeal is still the primary language for how the Chinese government read the American program in real time: as an external price shock hitting a silver-standard money supply. That reading does not make the purchase program the only cause of what followed. It keeps Kung’s facts attached to Kung’s verbs — deflation since **1931**, a drain, exports already past three times any previous full year, and injury if the price rose further.",
    ],
  },
  {
    heading: "November 1935",
    paragraphs: [
      "On **3–4 November 1935**, the National Government abandoned the exclusive silver standard. Notes of the Central Bank of China, the Bank of China, and the Bank of Communications became full legal tender. Silver was nationalized for currency purposes. The same three banks were charged with keeping the external value of the Chinese dollar stable by buying and selling foreign exchange.",
      "Read in that order, the note replaced silver as full money. Silver was pulled into a state purpose instead of remaining the object people held and shipped. The external value of the unit was assigned to foreign-exchange dealings, not left to the world silver price each morning. A silver standard lets the metal’s foreign price write the exchange rate, with the lag Kung had described. An instruction to three banks — hold that external value in the foreign-exchange market — is a different job.",
      "Many forces pressed on the reform: fiscal strain, the world depression, politics, and war risk among them. The U.S. purchase program was not the only cause. November **1935** is not the automatic result of one September cable. The cable shows the reading, in advance. The reform shows the exit, the following year, under more pressures than a single statute.",
    ],
  },
  {
    heading: "The dates in order",
    paragraphs: ["Statute, cable, answer, exit."],
    list: [
      "**1 May 1934.** Domestic silver already held in the continental United States faces a later purchase ceiling of fifty cents a fine ounce.",
      "**19 June 1934.** Roosevelt signs the Silver Purchase Act. Silver is to move toward one-fourth of the monetary value of U.S. monetary metal stocks. The Treasury acquires it at home or abroad, without going above the statutory monetary value.",
      "**24 September 1934.** Sze delivers Kung’s cable. Drain, alarm, exports already more than three times any previous full year, and a warning of injury and possible panic if the price rises further.",
      "**2 October 1934.** Hull answers orally. No fixed government swap of gold and silver; gold can be acquired on markets such as London. Informal talks, of the kind already held with Canada and Mexico, are acceptable. Purchases will not be confined to metal inside the United States. Direct purchases from China, in his estimate, not more than about five hundred thousand ounces.",
      "**Late 1934 through 1935.** The silver drain and the credit squeeze deepen.",
      "**3–4 November 1935.** The National Government leaves the exclusive silver standard. Three banks’ notes become full legal tender, silver is nationalized for currency purposes, and those banks are to hold the Chinese dollar’s external value in foreign exchange.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "On this day in **1934**, a silver country asked a gold-and-silver buyer to stop pulling the metal out from under its currency — and floated gold in return. Washington kept buying under statute. China, within a year, left the exclusive silver standard behind.",
      "It is a dated account of what China asked, what Hull declined, and what the National Government changed the following year.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2103038843947466754).",
    ],
  },
];

const exchangesChangeSilverRules: Section[] = [
  {
    heading: "",
    paragraphs: [
      "Most people treat “the silver price” as a fact of nature — one number, one market, one meaning. A futures screen is less polite. It can keep printing a price after the exchange has already changed the claim that price is allowed to represent.",
      "In January **1980**, the New York Commodity Exchange — COMEX — switched silver futures to liquidation-only trading. Traders could close positions they already held. They could not freely open or expand new long bets the way they had during the prior run-up. The Chicago Board of Trade adopted a similar restriction. Those rule changes did not invent silver, and they did not erase it. They changed which paper claims the venues would still allow to form.",
      "Exchange mechanics on one side, metal that gets used up on the other, and a plain reminder that paper is a promise. The March break that followed is [Silver Thursday](/history/silver/silver-thursday). What follows here is the January rule book: what liquidation-only closed, what had already been tightened, and why a printed price and a deliverable ounce are not the same sentence.",
    ],
  },
  {
    heading: "What liquidation-only closed",
    paragraphs: [
      "A silver futures contract is a dated claim. Someone is long, someone is short, and the exchange stands between them with margin and a rule book. In an ordinary month a trader who wants more exposure opens a new long. Open interest — the stock of contracts still open — can grow. When the contract nears expiry, the holder takes metal, settles in cash, or rolls the position into a later month. None of those choices is a mine. They are ways of dealing with a promise that has a date on it.",
      "Liquidation-only shut the door that lets new speculative longs in. Existing longs could sell out. Shorts could buy back. What the venue would not freely permit was a fresh long that made the pile of open claims larger. The ticker symbol did not change. The permission behind the next trade did.",
      "The Chicago Board of Trade’s similar restriction mattered because silver futures were not a one-building market. A curb on one exchange that left the other wide open would have invited the same bets to change address. A similar curb on both kept the paper from simply walking across town. The metal in warehouses and in the ground was not relocated by that decision. The right to write a new long was.",
      "Call the step risk management, call it emergency market structure, or call it the moment the game board changed. Those are arguments about motive. The mechanical fact is narrower: one direction stayed open, the direction that closes what was already written. The direction that adds a new long did not.",
    ],
  },
  {
    heading: "What January had already tightened",
    paragraphs: [
      "Liquidation-only was not the first screw turned that month. Earlier in January **1980**, COMEX had already tightened position limits and raised margin requirements. A position limit caps how large one interest is allowed to stand. Margin is the cash the clearing house requires against an open contract. Raise the margin, and a position that was financeable on Monday can demand more cash on Tuesday. Those tools slow a market. They do not, by themselves, forbid a new long from being opened inside the cap, if the trader can post the cash.",
      "Liquidation-only was the harder step. It aimed at the growth of open interest through new speculative longs. It pushed the book toward unwind rather than toward a larger set of claims. The worry attached to that step was March delivery: more paper arriving at the delivery window than metal the system could comfortably handle. Deliverable supply, margins, and position concentration were what exchanges and regulators were watching. A committee vote does not move ore. It does change how many new promises can be written against whatever metal the contract still points at.",
      "The backdrop was the Hunt-era silver episode. Large concentrated long positions had pushed prices far above prior norms. Nelson Bunker Hunt and William Herbert Hunt, with partners, had built a position in bullion and futures on a scale the market could not treat as one more speculator among many. Exact ounce counts still vary by source, and by whether warehouse receipts and forward claims are folded in. What does not vary is the concentration: a small circle of names sat on a large share of the paper and the metal the paper could demand. When margins rise against a position that large, the brokers who financed it ask for more capital. That pressure is credit. The January curb was the rule book answering before March’s delivery window arrived.",
    ],
  },
  {
    heading: "A high-forties print, then a reversal",
    paragraphs: [
      "Silver’s printed price had spiked into the high forties. The nearby extreme recorded for that January run is **$49.45** on **18 January 1980**. That figure is a print, not a statute. It sits in the same month as the position limits, the higher margins, and the liquidation-only curb. A screen full of forties can look like a fact about silver itself. It was also a fact about which claims the exchange was still willing to let grow.",
      "In the days after the curb, the printed price reversed sharply. The exchange had not repealed the ounce. It had changed who could still bid for more paper exposure. A price that falls after new longs are restricted is not, by itself, proof that the metal became more abundant overnight. It is evidence that the demand the rule book would still accept had been cut. Shorts covering and longs closing are both trades. A new speculative long was no longer an ordinary one.",
      "March **1980** is a different day from that January curb. The broader unwind climaxed in what markets still call Silver Thursday. On **27 March 1980** silver futures broke under forced selling, in a market already living with higher margins and limits on new longs. January was the run and the rule change. March was the close. Folding both into a single afternoon makes the sequence harder to read: first the permission changed, then the book was unwound.",
    ],
  },
  {
    heading: "Motives, boards, and what courts left standing",
    paragraphs: [
      "Lawsuits and commentary argued for years about motives and conflicts on exchange boards. People with positions, people with seats, and people who cleared trades do not become neutral because a market is under stress. Some accounts treat the curb as prudence. Others treat it as a rescue of the shorts. The **1980** record keeps both arguments alive because it refuses a single motive that explains every vote.",
      "Courts that examined those fights did not turn “conflicted motives” into a simple cartoon of a rigged tape. A board can contain interested parties. That fact does not, by itself, convert every print after the curb into a fiction, and it does not erase the rule change. What remains usable for a reader of metals is narrower and harder. When the venue rewrites the rules, the meaning of the quote changes even if the ticker symbol stays the same.",
      "That is the sentence worth keeping. It does not require a villain, and it does not require a defence of the board. It requires only the order of events: limits and margins, then liquidation-only, then a sharp reversal in the printed price, then a March unwind the market still dates as Silver Thursday.",
    ],
  },
  {
    heading: "Metal that gets used up",
    paragraphs: [
      "Industrial silver leaves a futures conversation in a way a roll does not. It gets soldered into electronics, plated onto contacts, burned into panels. Once it is consumed at product scale, that ounce is not waiting patiently for next month’s delivery window. It is in a device. Getting it back is a recycling problem with its own clock, not a click that moves a position from March to May. Silver’s double life as money and as an industrial metal is the longer story under [monetary history and industry](/history/silver/monetary-and-industry).",
      "Paper silver does the opposite move. A contract is opened, marked to a price, cash-settled, or rolled into the next expiry. Rolling is a calendar trick. It keeps leverage alive across months. It is not a mine, and it does not refine an ounce. It does not put metal back into a vault that factories have already drawn down. The paper book can look continuous on a screen while the metal side of the market is disappearing into products.",
      "The two clocks are easy to mash together because both get discussed under the word silver. One clock follows contracts and margin calls. The other follows ore, energy, refining, and the products that lock silver into forms that are slow to return. A liquidation-only rule speaks only to the first clock. It does not smelt anything, and it does not unsolder a circuit board.",
    ],
  },
  {
    heading: "Two claims under one headline",
    paragraphs: [
      "So “the silver price” is at least two claims sharing a headline. Physical silver answers to rock, energy, refining, and industrial chemistry. Paper silver answers to margin, expiry, position limits, and — on rare historical days — whether the exchange will still let a trader add a long.",
      "A quote can look abundant because contracts are easy to write. An abundance of contracts is not an abundance of metal that can be delivered, or reclaimed from products, on the day the promise comes due. The **1980** liquidation-only episode is the case where that split stopped being a classroom distinction. The exchange did not need to deny that silver existed. It only needed to change which paper claims could still be written.",
      "Paper silver is a promise. The promise can be honoured in metal, closed out for cash, or shut off for new longs when the rule book moves. Physical silver is the ounce that a vault or a factory actually has to find. Treating the two as one fact of nature is how a screen price gets mistaken for a stock of metal. The January curb is useful because it separates them in public: the screen kept its symbol, and the permission behind the next long did not.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "When exchanges change the silver rules, they are not editing geology. They are editing the claim. The metal still answers to chemistry. The screen answers to the rule book — and in January **1980** the rule book moved first.",
      "COMEX switched silver futures to liquidation-only trading. The Chicago Board of Trade adopted a similar restriction. Earlier that month, position limits and higher margins had already tightened the same market. The printed price, which had reached the high forties, reversed after the curb. In March the unwind climaxed on Silver Thursday, **27 March 1980**.",
      "It is a dated description of how a quote can outlive the permission that gave it its meaning.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2103033593492537345).",
    ],
  },
];

/** Blog: LTCM 1998 — longer site essay than the X Article (anti-cannibalization). */
const ltcm1998Consortium: Section[] = [
  {
    heading: "",
    paragraphs: [
      "By late September **1998**, Long-Term Capital Management was no longer a quiet hedge fund with Nobel names on the letterhead. It was a leveraged portfolio markets could not ignore. Russia’s August devaluation and debt moratorium had blown out credit spreads worldwide. Positions meant to diversify moved together. Losses stacked.",
      "And on **23 September**, after meetings at the Federal Reserve Bank of New York, fourteen banks and brokerage firms agreed to put about **$3.6 billion** of their own capital into the fund — private money, Fed facilitation, no public check.",
      "That sentence is the whole public claim of the evening. Everything else — bailout or fire drill, prudence or precedent — is argument built on those facts. What follows is the sequence: how the book was built, how August broke it, who sat in the room, and what the New York Fed did and did not do.",
    ],
  },
  {
    heading: "A fund built on borrowed certainty",
    paragraphs: [
      "Long-Term Capital Management L.P. opened in **1994** under **John Meriwether**, the former Salomon Brothers bond chief. Its strategy hunted temporary price gaps between related securities and financed those bets with borrowed money. Early years looked brilliant. Federal Reserve History notes returns of about **20 percent** in **1994**, **43 percent** in **1995**, **41 percent** in **1996**, and **17 percent** in **1997**.",
      "By end-**1997** the fund — often shortened to LTCM after the full name is clear — held roughly **thirty dollars of debt for every dollar of capital**, and had returned capital to investors without shrinking the book. Leverage up, cushion down. The model assumed that related prices would keep behaving as they had in the quiet years: spreads mean-revert, correlations stay in their lanes, and a shock in one market does not drag every other market with it.",
      "Those assumptions are ordinary risk-model language. They are not a guarantee. When the world stops mean-reverting, borrowed certainty becomes a fire-sale schedule.",
    ],
  },
  {
    heading: "August 1998 breaks the math",
    paragraphs: [
      "August **1998** changed the arithmetic. Russia’s shock sent investors into safer paper. Spreads LTCM had bet would narrow instead widened. Positions that were supposed to hedge one another moved the same way. The fund lost about **44 percent** of its value in August alone.",
      "On **2 September**, partners told investors the year-to-date hole through **31 August** was about **52 percent**. That is not a quiet mark-to-market note. It is a partner letter saying the cushion is gone and the leverage still sits on top of what remains.",
      "A fund that size does not unwind into empty air. It unwinds into other balance sheets — banks, brokers, and anyone holding the other side of the same relative-value trades. The question for September was no longer whether LTCM had been clever in **1995**. It was whether closing the book all at once would smash prices for people who had never traded with the fund.",
    ],
  },
  {
    heading: "The New York Fed’s room — introductions, not a check",
    paragraphs: [
      "On **18 September**, LTCM contacted New York Fed President **William McDonough**. A New York Fed team visited on **20 September**, joined by a Treasury official. What they saw was a web of counterparties and positions large enough that a simultaneous close could hit markets already strained by August.",
      "Meetings followed on **22 September**. On the morning of **23 September**, talks paused when a separate investor group — reported as led by **Warren Buffett** — floated an alternative buyout. That offer missed its midday deadline. Talks resumed.",
      "By about **6:00 p.m.**, fourteen firms had agreed to put up roughly **$3.625 billion** for about **90 percent** ownership. Two firms declined. Partners kept a thin residual claim under creditor oversight. By end-**1999** the consortium’s capital had been returned as positions were wound down.",
      "McDonough later told Congress the risk was not only losses for LTCM’s counterparties. A rush to close related positions could hit other investors through market moves and seize up credit in a market already spooked by August. He also insisted that **not one penny of public money** was spent or committed.",
    ],
  },
  {
    heading: "Bailout, fire prevention, or both",
    paragraphs: [
      "Critics still call the episode a bailout. Supporters call it fire prevention. The **1998** record keeps both arguments alive because it refuses to pretend the choice was simple.",
      "The New York Fed made the introductions and stayed for the talks. Fourteen creditors wrote the check. Private capital closed the deal in a public room. That is neither a blank Treasury cheque nor a story in which the central bank stayed home.",
      "The distinction matters for how institutions are remembered. A public rescue spends public money. A convened private rescue spends private money under official windows and clocks. Both can change incentives. Only one appears on the fiscal ledger. LTCM’s September evening was the second kind — and the argument about soft bailouts begins exactly there.",
    ],
  },
  {
    heading: "An older American rhyme",
    paragraphs: [
      "American financial history already knew a version of the locked room. In the [Panic of 1907](/history/20th-century/panic-1907-fed), J.P. Morgan and other bankers decided who still had a till when trust companies ran and the Clearing House window was not open to everyone. Congress later turned that improvisation into a permanent statute — the Federal Reserve.",
      "**1998** is not **1907**. LTCM was a hedge fund, not a Fifth Avenue trust company. The New York Fed already existed. Gold was not the settlement backstop it had been in Morgan’s New York. The rhyme is institutional, not identical: when markets seize, someone gathers creditors, ranks who can still be saved, and decides whether the close will be orderly or simultaneous.",
      "In **1907** the gatherer was a private house acting as a last window. In **1998** the gatherer was a regional Fed bank that refused to write the cheque and still set the table.",
    ],
  },
  {
    heading: "What leverage does when correlations fail",
    paragraphs: [
      "The mechanical lesson does not need a moral. Relative-value strategies borrow against the claim that related prices will stay related. When a sovereign shock sends every risk asset the same way, diversification on paper becomes concentration in the crash. Thirty-to-one leverage turns a bad month into a capital event.",
      "Returning capital to investors while keeping the book large made the cushion thinner just before the storm. That choice looked efficient in **1997**. It looked different after August **1998**. Leverage is not a personality trait. It is a schedule of forced sales when marks move against you.",
      "None of that is a tip about funds, banks, or metals. It is dated plumbing: how a book was financed, how a shock hit, and how a room of creditors answered.",
    ],
  },
  {
    heading: "Fiat credit and the stop that is not metal",
    paragraphs: [
      "LTCM’s crisis sat inside a [fiat](/sound-money/hard-money-vs-fiat) credit system — claims and marks, not a mint ratio. The New York Fed’s role was coordination among private balance sheets, not a redeemability window into a fixed weight of gold. That is a different stop from Newton’s Mint arithmetic or a classical gold convertibility rule.",
      "When the stop is confidence and clearing rather than metal, the last room can look like facilitation: gather the people who still have capital, keep the fire sale from becoming a general seizure, and leave the cheque to the creditors. Whether that is wise is a standing debate. Whether public money funded LTCM’s September deal is not. On the record McDonough defended, it did not.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "On this day in **1998**, private capital closed the deal in a public room. The New York Fed convened and facilitated. It did not fund the rescue.",
      "Fourteen firms put about **$3.6 billion** into a wounded hedge fund so the close would not smash everyone else’s marks at once. Partners kept a thin claim. By the end of the next year the consortium’s capital had come back as the book was wound down.",
      "Everything else — prudence, precedent, or soft bailout — is argument built on that evening’s facts.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2102821638521688064).",
    ],
  },
];

/** Blog: Newton 1717 — longer site essay than the X Article (anti-cannibalization). */
const newton1717Guinea: Section[] = [
  {
    heading: "",
    paragraphs: [
      "On **21 September 1717**, the Master of the Royal Mint answered a problem that sounded almost absurd: gold was pouring into England, and silver coins were disappearing from everyday change.",
      "The man writing the report was **Isaac Newton** — already famous for gravity, optics, and calculus. In his day job he ran the Mint. The Treasury had asked him, on **12 August**, for a plain statement of England’s gold and silver coins, the ratio between them, and what to do about silver that kept getting melted or shipped abroad. His answer, dated from the Mint Office that September, is one of the cleanest monetary diagnoses ever put on paper.",
      "England had not formally declared a pure gold standard. On paper it still ran a [bimetallic](/history/silver/bimetallism) system: gold guineas and silver shillings were both money. In practice the legal value of the guinea — then **21 shillings and 6 pence** — made gold too dear relative to silver compared with much of Europe. Merchants noticed. They brought gold in. They took silver out.",
    ],
  },
  {
    heading: "Two metals, one wrong price",
    paragraphs: [
      "Bimetallism is not a slogan. It is a mint board: two metals, one legal unit, a **fixed mint ratio**. When that legal number drifts away from the **market ratio** — the gold price of silver in trade — Gresham’s pattern appears. The metal the Mint overvalues stays in coin; the metal it undervalues leaves as bullion or foreign payment. **1717** is England’s high-clarity case of that arithmetic.",
      "Newton put the numbers in front of the Lords of the Treasury without romance. A troy pound of standard gold was cut into **44½** guineas. A troy pound of standard silver was cut into **62** shillings. At a guinea of **£1 1s 6d**, that mint schedule implied roughly **15.07** units of fine silver per unit of fine gold. Exportable silver bullion, he noted, usually traded a few pence per ounce above coined silver. On that basis, a guinea was worth only about **20s 8d** in silver bullion — not **21s 6d**.",
      "The gap was small in shillings and large in consequences. A few pence of overvaluation, repeated across every pound of gold imported, was enough to pull metal one way and push coin the other.",
    ],
  },
  {
    heading: "England against Europe — and against Asia",
    paragraphs: [
      "Newton then compared England with its trading partners. In France the usual proportion was about **15 to 1**. In Holland markets, guineas changed hands as if they were worth roughly **20s 7½d**. Across Italy, Germany, and the North, the implied guinea value clustered a little lower still. Spain and Portugal rated gold higher at home, which kept gold there and pushed Spanish silver out into Europe — silver that had long moved as the familiar [piece of eight](/history/silver/piece-of-eight) across Atlantic and Pacific routes.",
      "Asia made the pressure worse. In China and Japan, Newton wrote, a pound of fine gold was worth only about nine or ten pounds of fine silver; in East India, about twelve. That cheap gold relative to silver pulled European silver eastward whenever ships loaded for the Indies. England’s Mint ratio was not a closed island. It sat inside a world silver current that already ran from American mines through European ports toward Asian settlement.",
      "His conclusion was blunt:",
    ],
    callout: {
      label: "Newton, Mint report, 21 September 1717",
      paragraphs: [
        "“It is the demand for exportation which hath raised the price of exportable Silver about 2d. or 3d. in the ounce above that of Silver in coyn, and have thereby created a temptation to export or melt down the silver coyn rather then give 2d. or 3d. for forreign silver.”",
      ],
    },
  },
  {
    heading: "What a guinea was worth on Newton’s map",
    paragraphs: [
      "The report’s comparative table is easier to hold as a short list than as prose. Before the December cut, England’s legal guinea sat above what Newton’s bullion math and Europe’s markets implied:",
    ],
    table: {
      caption: "Implied guinea values around the 1717 debate (Newton’s comparisons).",
      headers: ["Reference", "About"],
      rows: [
        ["England’s legal rate (before the cut)", "21s 6d"],
        ["Newton’s bullion math", "about 20s 8d"],
        ["France (~15:1)", "about 20s 8½d"],
        ["Holland market", "about 20s 7½d"],
        ["Spain / Portugal (after the usual premium)", "about 20s 9d"],
        ["England after the December 1717 proclamation", "21s"],
      ],
    },
  },
  {
    heading: "The question behind the numbers",
    paragraphs: [
      "Newton did not stop at ratios. He asked whether the country should keep paying a premium to gold importers while its circulating silver drained away:",
    ],
    callout: {
      label: "Newton, same report, 1717",
      paragraphs: [
        "“Must the Nation pay 38 or 40 shillings too much for every Pound Weight of Gold imported? Must all Our Silver be Exported to enrich the Merchants and is there no remedy?”",
      ],
    },
  },
  {
    heading: "The December cut — and what it did not finish",
    paragraphs: [
      "His proposed remedy was to lower the guinea — take about **10d** or **12d** off its legal price so England’s gold–silver proportion matched Europe’s, or at least take **6d** off immediately and watch the effect. Leave things alone, he warned, and gold would fall anyway once silver grew scarce enough that people demanded a premium to pay in silver.",
      "On **22 December 1717**, a royal proclamation cut the guinea to **21 shillings**. That was not the full **10–12d** cut Newton had floated as the clean European alignment, but it was the decisive public step. The guinea at **21s**, and the associated gold price of **£3 17s 10½d** per standard ounce, became the long-running English gold reference — interrupted mainly by wartime suspensions — deep into the classical gold-standard era.",
      "Parliament’s half-step matters for the story. Officials wanted to keep a workable bimetallic face while stopping the silver drain. The first cut eased the overvaluation of gold; a second cut was talked about and then feared — because expecting another drop could itself freeze silver in private hands. England’s path toward gold as the large-value standard was therefore not a single decree. It was Mint arithmetic, a proclamation, and decades of practice leaning the same way.",
    ],
  },
  {
    heading: "The Mint, the Bank, and the silver already in motion",
    paragraphs: [
      "Newton’s Mint Office was not inventing England’s money from a blank page. Public credit and note issue had already sat beside coin since the Bank of England’s war-finance charter of **1694**. **1717** is still a coin-ratio story — paper growing beside metal, and metal itself fighting over which ounce the law would favour.",
      "Nor did Britain invent the silver outflow in **1717**. Spanish American silver — much of it coined as pieces of eight — had been flowing toward Asia for generations. Potosí-class supply and Asian settlement demand were older than Newton’s report. What he did was measure England’s place in that current and tell ministers that **Mint arithmetic**, not merchant greed alone, was feeding the local drain.",
      "The wider statute machine and the Spanish dollar that counterparties often held are older than this report. Newton’s job here is narrower: the English Mint’s error relative to trade.",
    ],
  },
  {
    heading: "Official prices against market ratios",
    paragraphs: [
      "The **1717** episode is not a quaint coin story. It is an early case of official prices fighting market ratios. When a government names a fixed gold–silver relationship that the outside world does not share, the undervalued metal leaves and the overvalued metal arrives. Newton described the mechanism the way a physicist describes a force: demand for export raises bullion above coin, coin gets melted or shipped, and the circulating medium thins.",
      "By lowering the guinea, the state reduced the official overvaluation of gold. Silver’s exit pressure eased at the margin. Over the following decades England’s monetary practice leaned harder on gold. Historians still argue how cleanly to date a “gold standard,” but Newton’s report is a landmark on that path: a working scientist diagnosing a monetary peg that did not match the trade of the world.",
      "Later American statutes would write their own mint ratios — **15:1** in **1792**, then gold-friendlier corrections, then the long silver fight after **1873**. Those are different instruments in different countries. The family resemblance is the same: a legal number is not a market equilibrium. A market print of gold over silver, without a mint claim, is just a dated quotient — useful as arithmetic, useless as a tip.",
    ],
  },
  {
    heading: "What the rhyme is — and is not",
    paragraphs: [
      "The metals still trade as market prices, not as Newton’s shillings. The rhyme is institutional, not a tip.",
      "Fixed ratios break. A legal or policy link between two monies that ignores relative demand invites drains, premia, and sudden corrections — whether the link is bimetallic coin, a currency-board peg, or an exchange-rate band.",
      "Asia still matters for silver’s global bid, though today’s channels run through industry, investment, and East–West flows as well as eighteenth-century Indies fleets. Local official stories do not repeal that bid.",
      "Gold’s official status can outlast the paperwork that created it. The guinea cut of **1717** helped set a gold reference that outlived Newton by centuries. Modern central-bank gold holdings rhyme with a long habit of treating gold as a hard reference when paper arrangements strain — without pretending history is a trading signal.",
      "Newton’s report remains useful because it refuses mystique. He did not moralize silver into virtue or gold into vice. He counted. He compared. He asked what England was paying for a ratio that the rest of the trading world did not honor.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "In **1717**, the Master of the Mint told the Treasury that England’s silver was not vanishing by accident. It was leaving because gold’s official price was wrong relative to silver.",
      "Three months later the guinea was cut to **21 shillings**. The coins in people’s pockets changed. The country’s monetary gravity shifted a little further toward gold.",
      "Newton’s other laws made him immortal. This one made him useful.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2102003835015155712).",
    ],
  },
];

/** Blog: interest vs U.S. gold stock — longer site essay than the X Article. */
const interestCostsVsUsGold: Section[] = [
  {
    heading: "",
    paragraphs: [
      "Two numbers usually live in different worlds. One is the value of all the gold the United States government reports it owns. The other is what the government pays each year to borrow money. This week they ended up side by side.",
      "A bond yield is simply the interest rate a government has to offer when it borrows for a fixed number of years. When yields rise, new borrowing costs more. Right now they are rising in several large markets at once. By that count, **10-year** yields are at their highest since **1996** in Japan, since **2007** in the United States, and since **2008** in Britain and France. The U.S. number matches the Treasury’s own daily data: the **10-year** note closed at **5.17%** on **25 September**.",
    ],
  },
  {
    heading: "How higher yields become a bigger bill",
    paragraphs: [
      "Here is the part most headlines skip. The government does not borrow once. It borrows all the time, because old debt keeps coming due. When a bond matures, the Treasury usually pays it off by selling a new one. That is what rolling over debt means. The old loan may have cost **1.5%**. The new one costs whatever lenders ask for today.",
      "That swap happens trillions of dollars at a time. Treasury data show the average interest rate on all U.S. marketable debt was **1.42%** in January **2022**. By August **2026** it was **3.48%**. Spread that change across a debt of more than **$40 trillion** and the bill grows even if no new spending is ever approved.",
      "And it has grown. In fiscal year **2020** the government’s net interest cost was **$345 billion**. In fiscal **2025** it was **$970 billion**. In just the first eleven months of fiscal **2026** (October **2025** to August **2026**) it reached **$1.017 trillion**, according to the Monthly Treasury Statement. The broader “gross” figure, which also counts interest the government pays into its own trust funds such as Social Security, came to **$1.267 trillion** over the same eleven months.",
      "Net and gross are not rival stories. Net is what the public accounts treat as the government’s interest cost to others. Gross adds the interest that stays inside the government’s own books — payments into trust funds. Both lines rose. The larger one is the one that sits closest to the gold stock’s market value.",
    ],
  },
  {
    heading: "Put the gold next to it",
    paragraphs: [
      "The Treasury reports holding **261.5 million** troy ounces of gold, most of it at Fort Knox, West Point, and Denver. To value it at a market price, you multiply ounces by price. At about **$4,300** an ounce, roughly where gold traded on **25 September**, that comes to about **$1.12 trillion**, in line with the short post’s **$1.13 trillion**.",
      "Now compare. **$1.267 trillion** of gross interest in eleven months works out to about **$3.8 billion** a day. At that pace, interest matches the value of the entire gold stock in roughly ten months. Even on the narrower net measure, one year of interest is now about as large as all the gold.",
      "The government’s own books make the gold look smaller still. It is recorded at **$42.22** an ounce, a legal book value set in **1973** and never updated — the leftover rate explained under [official gold book value](/markets/official-gold-book-value). At that price the whole stock is worth **$11.04 billion**. That is less than three days of interest at the gross eleven-month pace.",
      "Book value and market value are not competing truths about the metal. Book is the statute still written on the Treasury line. Market is ounces times a dated quote. The interest bill does not care which column a reader prefers. It grows with every rollover either way.",
    ],
  },
  {
    heading: "What gold price would cover the debt?",
    paragraphs: [
      "Flip the question around: what would gold have to cost for those ounces to equal the debt? Divide the debt by the ounces. **$40.1 trillion** ÷ **261.5 million** ounces ≈ **$153,300** an ounce. That is the short post’s “100% cover” price, and the Treasury’s own stock and debt figures back it up. The **10%** and **20%** versions — **$15,300** and **$30,700** — are just a tenth and a fifth of that.",
      "At today’s price, the gold covers less than **3%** of the debt. Cover here is arithmetic, not a policy proposal. It is ounces into dollars on one side, and the stock of marketable claims on the other. The same ounces appear in the [central-bank gold reserves](/markets/central-bank-gold-reserves) story as a national stock. The share of debt they would extinguish at any chosen price is a different sentence.",
    ],
  },
  {
    heading: "The last time Washington repriced its gold",
    paragraphs: [
      "This is not the first time the official gold price and the government’s money problems have met. In January **1934** the Gold Reserve Act raised the official price from **$20.67** to **$35** an ounce. Overnight, the Treasury’s gold went from about **$4.2 billion** to **$7.0 billion** on paper, and **$2 billion** of that gain was used to set up the Exchange Stabilization Fund.",
      "The official price was raised twice more in the early **1970s**, finally to **$42.22** in **1973**. It has stayed there ever since, while the market price kept moving. Repricing changed the books. It did not create new ounces. The stock that sits beside today’s interest bill is still counted in the same **261.5 million** ounces, month after month.",
      "The interest burden has a history too. Measured against the size of the economy, net interest peaked at **3.2%** in **1991**, the highest since World War II. The Congressional Budget Office projected **3.3%** for **2026**, which would be a new record on that measure.",
    ],
  },
  {
    heading: "What moves, and what does not",
    paragraphs: [
      "The gold stock has barely changed in decades: **261.5 million** ounces, printed again and again. The interest bill changes with every bond that rolls over, and right now each rollover resets it a little higher when the new rate is above the old one.",
      "A yield is a price for new money. An average interest rate on the whole book is a lagging average of past deals still outstanding. Raise the new-money price, and the average climbs only as paper matures and is replaced. That is why the jump from **1.42%** in January **2022** to **3.48%** in August **2026** is a story about time as much as about one print on the **10-year**.",
      "Put the two clocks together and the comparison this week is almost mechanical. The metal stock is nearly fixed. The interest line is not. When gross interest over eleven months reaches **$1.267 trillion**, and the same ounces at about **$4,300** are worth about **$1.12 trillion**, the two worlds share a page whether or not anyone meant them to.",
    ],
  },
  {
    heading: "The figures in order",
    paragraphs: ["Yields, the average coupon, the interest bill, the ounces."],
    list: [
      "**25 September.** U.S. **10-year** yield closes at **5.17%**. Contemporaneous counts put **10-year** yields at multi-decade highs in Japan (since **1996**), the United States (since **2007**), and Britain and France (since **2008**).",
      "**January 2022 → August 2026.** Average interest rate on all U.S. marketable debt rises from **1.42%** to **3.48%**.",
      "**Fiscal 2020 / 2025.** Net interest **$345 billion**, then **$970 billion**.",
      "**October 2025 – August 2026.** Net interest **$1.017 trillion**; gross interest **$1.267 trillion** (Monthly Treasury Statement).",
      "**Stock.** Treasury gold **261.5 million** troy ounces. At about **$4,300**, roughly **$1.12 trillion**. At book **$42.22**, **$11.04 billion**.",
      "**Cover arithmetic.** **$40.1 trillion** ÷ **261.5 million** ounces ≈ **$153,300** an ounce for a full match; **$15,300** and **$30,700** for **10%** and **20%**.",
      "**1934 / 1973.** Official price raised to **$35**, later to **$42.22**; book rate unchanged since.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "Two ledgers, one week. The borrowing line is measured in interest. The gold line is measured in ounces that barely move. Set them next to each other and the interest bill, on the gross eleven-month count, is already in the same neighborhood as the market value of the stock.",
      "It is a dated comparison of Treasury figures, not a forecast. The ounces are the ones the Treasury reports. The interest is the bill the Monthly Treasury Statement already printed.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2103742623928156160).",
    ],
  },
];

/** Blog: 26 September 1971 G-10 — longer site essay than the X Article. */
const september1971OfficialGoldPrice: Section[] = [
  {
    heading: "",
    paragraphs: [
      "On **26 September 1971**, Treasury Secretary John B. Connally sat as chairman of a Group of Ten ministerial meeting in Washington. Six weeks earlier, President Richard Nixon had suspended the convertibility of dollars into U.S. Treasury gold for foreign official holders. That suspension is the closing of the [gold window](/history/20th-century/bretton-woods-nixon-1971). It ended the practical heart of Bretton Woods.",
      "Major currencies were already floating. The United States had placed a temporary **10 percent** surcharge on dutiable imports. Allies wanted new exchange-rate parities, an end to the surcharge, and — France above all — a higher dollar price of gold. No package was signed that Sunday. The meeting still belongs in the story. It was one of the hard bargaining stops on the road that ended, in December, with a new official gold price for the dollar.",
    ],
  },
  {
    heading: "What the room was asked to settle",
    paragraphs: [
      "Finance ministers and central-bank governors were there to see whether a package could be signed. On **26 September** the pieces did not move together.",
      "A parity is the official rate a currency is supposed to hold. After the window closed, those rates were no longer being defended in the old way. Currencies were floating: the market printed a rate each day instead of a government holding one. Allies wanted new parities, a set of official rates they could live with, and they wanted the American surcharge gone. A **10 percent** extra charge on dutiable imports is leverage in a negotiation and a cost in trade at the same time.",
      "France's demand sat in a different column. A higher dollar price of gold means more dollars per ounce at the official rate. Bretton Woods had named **$35**. Raising that figure is a devaluation of the dollar in terms of gold, and it was the American concession that would make a new set of rates politically possible. The Sunday meeting did not write that concession down. It recorded that the concession was still being refused.",
    ],
  },
  {
    heading: "The promise the meeting inherited",
    paragraphs: [
      "Bretton Woods had rested on a promise. Other countries pegged to the dollar, and the United States pledged to redeem official dollar balances in gold at **$35** an ounce. Official keeps the promise narrow. It was not a counter for the public. It was a channel for foreign official holders — treasuries and central banks — who could present dollars and ask for U.S. Treasury gold at the posted price.",
      "By the late **1960s**, dollar claims abroad had grown faster than the U.S. gold stock. Inflation and a widening U.S. payments gap made the pledge look fragile. Foreign central banks converted dollars into gold. Speculators pushed funds out of the dollar. The September meeting did not discover that mismatch. It sat down six weeks after Washington had already stopped paying it.",
    ],
  },
  {
    heading: "What 15 August had already changed",
    paragraphs: [
      "On **15 August 1971**, Nixon cut the convertibility link, announced the surcharge, and pressed partners to revalue their currencies against the dollar without, at first, offering a U.S. gold-price change. End the metal promise. Tax imports. Ask other countries to make their currencies worth more dollars — and do not, yet, change the **$35** gold definition of the dollar.",
      "A revaluation against the dollar, without an American gold-price move, puts the adjustment on everyone else. The dollar's gold definition stays put. France, above all, did not accept that split. The gold price was the American half of any realignment. Six weeks later, that argument was still open when the ministers took their seats.",
    ],
  },
  {
    heading: "Connally in the chair",
    paragraphs: [
      "Into that crisis stepped Connally. He was a former Texas governor, newly at Treasury, and by late September the rotating chair of the Group of Ten. The deputies had met in Washington on **25 September**. The ministers met on the **26th**, the day before the IMF Annual Meetings opened.",
      "Deputies do the technical work the day before. Ministers arrive to decide. The Fund's annual meetings, opening the next day, meant the same officials would walk from a closed bargaining room into a larger public gathering with the package either signed or not. It was not signed.",
      "European officials pressed for new parities. French authorities insisted on a change in the dollar price of gold. Trade talks, the surcharge, and whether fixed rates should return quickly were all still open. The Sunday session left them open.",
    ],
  },
  {
    heading: "A political problem, and a clean float",
    paragraphs: [
      "Connally's press line after the meeting made the U.S. stance plain. In the IMF's official history of those months, he characterized \"the gold question\" as primarily \"a political problem, not an economic one.\"",
      "The line is a bargaining position. If the gold question is economic, the mismatch of claims and the gold stock forces a new price, and the meeting should name it. If it is political, Washington can refuse to name it until partners move on trade and on their own rates. Connally was telling the room which description the United States would use.",
      "Rather than a premature decision on parities, he proposed a \"general clean float\" of major exchange rates. Clean, in that phrase, means without official intervention: governments do not step into the market to hold a rate. The proposal was a way to avoid locking parities before the gold argument was settled.",
      "The United States was using the surcharge and the float as leverage. Partners wanted the surcharge gone and a realignment that included an American gold-price move. **26 September** recorded the deadlock, not the deal. A meeting that refuses a number can still fix the terms on which a later meeting will accept one.",
    ],
  },
  {
    heading: "What December signed",
    paragraphs: [
      "The deal came less than three months later. On **17–18 December 1971**, the same Group of Ten met at the Smithsonian Institution in Washington, again under Connally's chairmanship. The items on the table were the ones September had left unsigned.",
      "In the Smithsonian Agreement, the United States agreed to propose to Congress a devaluation of the dollar in terms of gold to **$38** an ounce — roughly an **8.5 percent** rise in the official gold price. The agreement did not rewrite the statute that week. It was a promise to propose the change to Congress, once a related set of short-term trade measures was ready for scrutiny.",
      "Other countries offered to revalue against the dollar. The net effect was about a **10.7 percent** average devaluation of the dollar against the other key currencies. The two percentages measure different things. **8.5 percent** is the gold price alone, from **$35** to **$38**. **10.7 percent** is the dollar against other currencies after those currencies also moved. A higher gold price devalues the dollar in metal. Partner revaluations devalue it further against their units.",
      "The United States would suppress the import surcharge. Wider bands around the new rates were allowed, so a market rate could wander further before it counted as a break in the peg. Longer-term reform talks were promised. September had been the refusal. December was the bargain: a gold price for Congress, revaluations from partners, the surcharge withdrawn, wider bands, and talks still to come.",
    ],
  },
  {
    heading: "What the new price did not restore",
    paragraphs: [
      "Smithsonian did not save Bretton Woods. A new official gold price is a new definition of the dollar in metal. December named the price that would be proposed to Congress, together with partner revaluations and wider bands around the new rates.",
      "Within about fifteen months, another dollar devaluation and a wave of floats ended the adjustable-peg system. An adjustable peg is a rate that stays fixed until governments agree to move it. Smithsonian was one such move: a new official gold price, partner revaluations, and wider bands. The system those numbers belonged to did not last. September is the earlier stop, when the gold-price change was still being refused.",
      "**26 September** was the first Group of Ten ministerial Connally chaired after the gold window closed. It was the day gold was framed as politics as much as economics, and a waypoint on the path from **$35** to **$38**.",
    ],
  },
  {
    heading: "The dates in order",
    paragraphs: ["Window, meeting, refusal, bargain."],
    list: [
      "**15 August 1971.** Nixon suspends convertibility of dollars into U.S. Treasury gold for foreign official holders, announces a temporary **10 percent** surcharge on dutiable imports, and presses partners to revalue without, at first, a U.S. gold-price change.",
      "**25 September 1971.** Group of Ten deputies meet in Washington.",
      "**26 September 1971.** Ministers meet under Connally, the day before the IMF Annual Meetings open. No package is signed. In the IMF's official history of those months, he calls the gold question primarily a political problem, not an economic one, and proposes a general clean float.",
      "**17–18 December 1971.** At the Smithsonian, again under Connally, the United States agrees to propose an official gold price of **$38** an ounce to Congress. Partners offer revaluations. The dollar's average move against the other key currencies is about **10.7 percent**. The surcharge is to be suppressed. Wider bands are allowed.",
      "**Within about fifteen months.** Another dollar devaluation and a wave of floats end the adjustable-peg system.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "On this day in **1971**, America and its allies sat in Washington with currencies floating and gold off the convertibility table. They did not settle the price of gold that Sunday. By December, they had agreed to ask Congress to raise it.",
      "The official price was to move from **$35** to **$38**. The surcharge that had pressed the negotiation was to come off. The pegs built around that bargain did not last.",
      "It is a dated account of one Sunday's deadlock, and of the December bargain that followed it.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2103888968727060480).",
    ],
  },
];

const misesInflationAsPolicy: Section[] = [
  {
    heading: "",
    paragraphs: [
      "On **29 September 1881**, [Ludwig von Mises](/history/vip/ludwig-von-mises) was born in Lemberg, then part of Austria-Hungary. The city is Lviv, in Ukraine, today. He died in **1973**. The note published on his birthday is not a full life. It returns to one hard idea he made plain: rising prices are not a weather event. When money loses [purchasing power](/sound-money/inflation-purchasing-power) because more of it is created, that is a choice.",
      "A weather event has no desk that decided it. A loss of purchasing power that comes from a larger stock of money does. Someone enlarged the stock. The prices people then meet are the surface of that enlargement, not a storm that arrived from outside the decision. If inflation is named as weather, the thinner unit looks like bad luck. If it is named as a choice, the question is who expanded the money, and what the expansion was meant to carry.",
    ],
    figure: {
      src: "/images/blog/mises-inflation-as-policy-portrait.jpg",
      alt: "Portrait of Ludwig von Mises in a dark suit, white shirt, and patterned tie.",
      caption: "Ludwig von Mises — the birthday note returns to inflation as a choice, not weather.",
      credit: "Inline image from the GoldSilverHQ X Article on Ludwig von Mises and inflation.",
      width: 874,
      height: 874,
      layout: "float-start",
      placement: "start",
    },
  },
  {
    heading: "Two books at the center",
    paragraphs: [
      "Mises spent his career explaining money, prices, and the limits of state power in language ordinary people could follow if they slowed down. Two books still sit at the center of that work. In **1912** he published *The Theory of Money and Credit*. In **1949** came *Human Action*.",
      "The **1912** book treated money as a good people demand for its purchasing power — not a veil floating above the real economy. A veil, in that picture, would be a wrapper: goods and labor would be the real story, and money would only rename the tags. The book refuses that. People demand the unit because of what it still buys. The unit is part of the choice, not a label stuck on after the choice is finished. If they expect it to command less, they spend it sooner, ask more of it for the same good, or try to hold something else.",
      "*Human Action*, in **1949**, is his large treatise on how purposeful human choice builds markets, prices, and cooperation. Purposeful means people act for ends they have in mind. A price, on that account, is not a number an office assigns so a table will balance. It is what emerges when people trade because each side expects to be better off. Cooperation is people fitting their plans to one another through those trades. The earlier book asks what money is doing inside exchange. The later one asks how exchange itself is built from choice.",
      "Describing that argument is not a recommendation to hold metal, and it is not a forecast. The birthday note can name both books without pretending to replace either.",
    ],
  },
  {
    heading: "Cheap credit, then the bust",
    paragraphs: [
      "From the money book grew a warning that still fits paper-money systems. When a central bank or a treasury expands credit and the money supply, interest rates can look artificially cheap. Businesses and households then make plans that only work while the cheap credit lasts. When the expansion slows or stops, those plans unravel. Boom, then bust.",
      "Interest, in this warning, is a price for time and for committing capital. A project that takes years has to cover that price, not only materials and wages. If policy makes the rate look cheaper than the real cost of waiting, more projects look as if they will pay. The plans are real. The rate that made them look sound is not a report of how much capital is actually free to commit. A household loan that feels easy to carry while credit is being expanded can stop feeling easy when the expansion pauses. The unraveling is those plans meeting the cost the cheap rate had hidden.",
      "Mises did not treat the cycle as a mystery of capitalism. He treated it as the aftermath of monetary policy that misleads people about the real cost of time and capital. The boom is what people do when the price of waiting has been painted too low. The bust is what happens when that paint wears off and the projects that needed it cannot be finished on the old terms. The sequence needs no extra percent and no named crisis: expand, let rates look cheap, watch dependent plans form, slow or stop the expansion, watch those plans fail.",
    ],
  },
  {
    heading: "Inflation as a policy",
    paragraphs: [
      "That is why a line commonly attributed to him still lands. The article prints it under his name. It says the most important thing to remember is that inflation is not an act of God, that inflation is not a catastrophe of the elements or a disease that comes like the plague. Inflation is a policy — a deliberate policy of people who resort to inflation because they consider it to be a lesser evil than unemployment. In the not very long run, the passage says, such a policy defeats its own purpose and brings about the very consequences it is supposed to avoid.",
    ],
    figure: {
      src: "/images/blog/mises-inflation-as-policy-quote-inflation.jpg",
      alt: "Quote card: Ludwig von Mises saying inflation is a policy, not an act of God, a catastrophe of the elements, or a plague.",
      caption: "Inflation as policy — the line the X Article prints under his name.",
      credit: "Inline image from the GoldSilverHQ X Article on Ludwig von Mises and inflation.",
      width: 850,
      height: 400,
      layout: "breakout",
    },
  },
  {
    heading: "",
    paragraphs: [
      "The note then says the same thing in plainer words. Inflation is not a plague and not a storm. Someone decides to expand the stock of money. Someone decides that today’s deficit, war bill, or stimulus will be paid with tomorrow’s thinner purchasing power. A deficit is spending beyond what taxes bring in. A war bill is the cost of fighting, presented for payment. A stimulus is spending or credit meant to lift activity now. The shared move is the method of payment: not an extra stock of goods, but a larger stock of money, so that each unit buys less later.",
      "Sound money — money that is hard to create at will — was, for Mises, a way to limit that temptation. The issuer cannot meet a deficit, a war bill, or a stimulus simply by adding units. That is a constraint on the method, not a promise that no deficit, war, or slump will appear. Calling inflation a policy also changes what a later rise in prices is evidence of. If prices are weather, a higher level is a misfortune. If prices are the surface of a larger stock of money, the higher level is a record of the earlier decision. Someone decided.",
    ],
  },
  {
    heading: "When control becomes compulsion",
    paragraphs: [
      "He was just as blunt about the state. Power without competence or restraint is not a neutral helper. Expanding government control over prices, production, and credit does not stay “technical.” It becomes compulsion.",
    ],
    figure: {
      src: "/images/blog/mises-inflation-as-policy-quote-state.jpg",
      alt: "Quote card: Ludwig von Mises on worship of the state as worship of force, and the danger of incompetent or corrupt government.",
      caption: "The state as force — the second graphic the X Article places under his name.",
      credit: "Inline image from the GoldSilverHQ X Article on Ludwig von Mises and inflation.",
      width: 850,
      height: 400,
      layout: "breakout",
    },
  },
  {
    heading: "",
    paragraphs: [
      "A ceiling, a quota, or a directed loan can be written as if it only measured. The article’s point is that it does not stay a measurement. A price that may not rise has to be enforced against the seller who would have charged more. A production mandate has to be enforced against the plan that would have made something else. Directed credit has to be enforced against the lender who would have lent elsewhere. Enforcement is the compulsion.",
      "The article prints a second passage under his name. The state, it says, is essentially an apparatus of compulsion and coercion. The characteristic feature of its nature is the enforcement of its commands by beating, killing, and imprisonment. Those who ask for more government interference are asking ultimately for more compulsion and less freedom.",
      "The same logic applies to creeping controls. Price caps, production mandates, and credit allocation rarely stay temporary. Each fix invites the next. More interference means more force and less room for voluntary exchange. Temporary is the promise that makes the first control easier to accept. The first rule changes the prices, the output, or the loans people would have chosen. The gap that remains is then treated as a reason for a second rule. Voluntary exchange is the trade both sides accept. The note’s claim is that this sequence moves the arrangement toward compulsion, not that every statute is a beating.",
    ],
    figure: {
      src: "/images/blog/mises-inflation-as-policy-quote-interference.jpg",
      alt: "Quote card: Ludwig von Mises saying that asking for more government interference is asking for more compulsion and less freedom.",
      caption: "More interference, more compulsion — the third graphic from the X Article.",
      credit: "Inline image from the GoldSilverHQ X Article on Ludwig von Mises and inflation.",
      width: 850,
      height: 400,
      layout: "breakout",
    },
  },
  {
    heading: "Prices as the method of calculation",
    paragraphs: [
      "A third passage on the article’s page turns from the state to the market. Social cooperation and the division of labor, it says, can be achieved only by the market. There is no other system that could be substituted for the market economy. The market is the only method of economic calculation.",
      "In his view, civilization depends on peaceful cooperation through markets and property, not on worship of the apparatus that can override both. Money prices are information. Distort the money, and you distort the signals. Remove the signals, and central plans become guesswork. A money price reports what others will give up for what someone offers. If the unit those prices are written in is being expanded, the signal mixes two stories: what the good is worth relative to other goods, and what the unit itself is becoming. Plans that read the mix as if it were only about goods are the plans the cheap-credit warning already described.",
      "Take the signals away and a plan can still list tons, hours, and rations. Without prices formed in exchange, the list stipulates. It does not calculate. That is why readers who care about gold, silver, and scarce money still read him. He connects the unit of account to the possibility of rational economic life. A unit of account is what the prices are counted in. Scarce money, in this note, means a unit that is hard to multiply, so the prices written in it can keep doing the job of information. The connection is a claim about calculation. It is not a shopping list.",
    ],
  },
  {
    heading: "The spine of the note",
    paragraphs: ["On his birthday the article asks for the spine, not for jargon."],
    list: [
      "**29 September 1881.** Born in Lemberg, then Austria-Hungary, now Lviv. Died in **1973**.",
      "**1912.** *The Theory of Money and Credit* treats money as a good demanded for its purchasing power, not a veil over the real economy.",
      "**1949.** *Human Action* treats markets, prices, and cooperation as the result of purposeful choice.",
      "**Boom and bust.** Expanding credit and the money stock can make interest look artificially cheap. Plans that depend on that cheapness unravel when the expansion slows or stops.",
      "**Inflation.** Not a plague and not a storm. Someone expands the stock of money so that a deficit, a war bill, or a stimulus is paid with thinner purchasing power.",
      "**The state.** Control over prices, production, and credit becomes compulsion. Creeping controls rarely stay temporary.",
      "**Calculation.** Money prices are information. Distort the money and the signals distort. Remove them and central plans become guesswork.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "Paper that can be printed without limit invites abuse. Hard money narrows that path. That is the note’s last claim, stated as his view: a unit that is difficult to create leaves less room for paying today’s bills by thinning tomorrow’s purchasing power.",
      "The dates are few. Born **29 September 1881**. The money book in **1912**. The treatise on human action in **1949**. Died in **1973**. Between those marks the article keeps one argument: inflation as policy, the cycle as the cost of artificial expansion, the state as force when it replaces voluntary exchange, and the unit of account as a condition of economic calculation.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2104952749670481920).",
    ],
  },
];

const spanishSilverFirstGlobalMoney: Section[] = [
  {
    heading: "",
    paragraphs: [
      "In **1545**, silver was found in a red, cone-shaped mountain high in the Andes. Spanish miners rushed to claim it. They called it Cerro Rico, the \"Rich Mountain,\" and the mining town that grew at its foot became [Potosí](/history/silver/potosi), in what is now Bolivia.",
      "That mountain did more than enrich a crown. It filled a city where almost nothing grew, stamped a coin that merchants on four continents could recognize by weight and feel, and left a name English speakers still use for their unit of account. The story is about silver leaving a high Andean ridge and becoming money people trusted far from Spain.",
    ],
  },
  {
    heading: "A city above the tree line",
    paragraphs: [
      "Potosí sits more than **4,000 meters** above sea level. Almost nothing grows there. Yet within three decades it had more than **150,000** people — the largest city in the Americas at the time. Spaniards began to say *vale un Potosí*, \"it's worth a Potosí,\" about anything priceless.",
      "The reason was the silver. Historians estimate that in the second half of the **1500s**, at its peak, Cerro Rico may have produced around **60 percent** of all the silver mined in the world. Estimates vary. Even careful ones put this one mountain at the center of the world's silver supply for decades after the strike.",
      "A mining camp that large, that high, and that dependent on a single ore body was not a quiet village with a lucky seam. Food, timber, tools, and labor had to climb. The ore had to leave. The crown and the merchants who financed the work measured success in bars and coins that could travel. The mountain's fame was a claim about how much metal it yielded relative to everywhere else — not a claim that life there was easy.",
    ],
    figure: {
      src: "/images/blog/spanish-silver/potosi-panorama.jpg",
      alt: "1758 panorama of the Imperial Villa of Potosí with Cerro Rico rising behind the colonial city.",
      caption: "Villa Imperial de Potosí (1758) — Cerro Rico and the silver city above the tree line.",
      credit: "CC0 — Gaspar Miguel de Berrío panorama reproduction via Wikimedia Commons.",
      width: 1600,
      height: 1200,
      layout: "breakout",
      placement: 1,
      lightbox: true,
    },
  },
  {
    heading: "The mita and the mercury",
    paragraphs: [
      "That wealth came at a terrible human cost. From **1573**, Spain ran a forced labor draft called the *mita*. More than **200** Indigenous communities had to send **one in seven** adult men to work in the mines of Potosí and the mercury mines of Huancavelica. The tunnels were dangerous, and the mercury used to refine the ore poisoned workers and the land. The *mita* lasted until **1812**. No one knows how many people it killed.",
      "Mercury mattered because refining silver at that scale was not only pick and shovel. Amalgamation bound fine silver to mercury so the metal could be recovered from ore that simple smelting handled poorly. Huancavelica supplied the mercury; Potosí supplied the silver. The draft tied highland communities to both places. The record of how many died is incomplete. The statute that required the rotations is not. The *mita* is part of how Spanish American silver reached the world's tills — not a side note beside the coin story.",
    ],
  },
  {
    heading: "From bars to the piece of eight",
    paragraphs: [
      "The silver was turned into coins. By the **1570s** Potosí had its own mint, and its most famous product was the *real de a ocho*, a coin worth eight reales. English speakers called it the [piece of eight](/history/silver/piece-of-eight). It weighed about **27 grams** and was more than **90 percent** pure silver. Early pieces were rough \"cobs,\" cut from silver bars and struck by hand. Later ones were round and machine-made, stamped with the Columns of Hercules and the motto *PLUS ULTRA*, \"further beyond.\"",
      "A cob is a minting method before a machine-made round. Silver is cut from a bar, hammered, and struck with dies that do not always fill the irregular planchet. Merchants still weighed and tested. The later milled dollar was easier to recognize at a glance: round, lettered or milled edge, columns and waves that advertised Spanish America. *PLUS ULTRA* named an empire that had passed the old Columns of Hercules into the Atlantic and Pacific. The coin carried that motto into markets that did not speak Spanish.",
      "What made the piece of eight travel was not a slogan. It was a fairly steady silver content that traders learned to trust, plus a minting system that poured enough coins into Atlantic and Pacific trade that the type became familiar. When a coin is familiar, less bargaining goes into whether the metal is what it claims to be.",
    ],
    figure: {
      src: "/images/blog/spanish-silver/pillar-dollar.jpg",
      alt: "1771 Mexican pillar dollar of eight reales, obverse and reverse of the Spanish colonial silver coin.",
      caption: "Carlos III pillar dollar, 8 reales (Mexico, 1771) — the piece of eight.",
      credit: "Public domain (18th-century coin; copyright expired).",
      width: 1600,
      height: 802,
      layout: "float-start",
      placement: "start",
      lightbox: true,
    },
  },
  {
    heading: "Atlantic fleets and Pacific galleons",
    paragraphs: [
      "Then the coin went around the world. Treasure fleets carried silver across the Atlantic to Seville, and from there it spread through Europe. From **1565**, the Manila galleons crossed the Pacific between Acapulco in Mexico and Manila in the Philippines. They sailed west full of silver and came back with Chinese silk and porcelain.",
      "The Atlantic route answered Europe's demand for coin and for silver as a means of settling balances. The Pacific route answered China's. Spanish America sat between two oceans of demand. Mexican and Peruvian silver did not have to choose one theater. Different cargoes left different ports, but the metal story is the same: New World silver was mined for export as money, not only for local wages.",
      "Seville received fleets and registered treasure. Manila received silver that paid for Asian goods. The piece of eight was one face of that flow — a minted unit that could leave a chest and enter a shop without being melted first, though melting and reminting happened often enough once the metal reached a new jurisdiction.",
    ],
  },
  {
    heading: "China as the great buyer",
    paragraphs: [
      "China was the biggest buyer. It needed silver for trade and for taxes, and it paid well. Chinese merchants tested the coins and stamped them with small \"chop marks\" to show they were good. By some estimates, as much as a **third** of the silver mined in Spanish America ended up in Asia. Traders in Canton, Amsterdam, London, and Boston all knew what a piece of eight was worth, because the silver inside it was steady and well known.",
      "A chop mark is a private assay mark: a punch that says this piece has been tested and accepted. It does not make the coin Spanish law in China. It makes the coin acceptable to the merchant who punched it and to others who trust that punch. The global reach of Spanish silver was not only imperial shipping. It was also local verification in markets that used the metal without using Madrid's courts.",
      "One-third is an estimate, not a ledger line. The point of the estimate is direction: a large share of the American silver output left the Spanish commercial system for Asia. Europe felt the inflow too. The same mountain could feed both.",
    ],
    figure: {
      src: "/images/blog/spanish-silver/pillar-dollar.jpg",
      alt: "Spanish pillar dollar whose Columns of Hercules design later shaped dollar symbolism in Atlantic trade.",
      caption: "Columns and waves on the milled dollar — a type Asian markets learned to price by feel and chop.",
      credit: "Public domain (18th-century coin; copyright expired).",
      width: 1600,
      height: 802,
      layout: "float-end",
      placement: "start",
      lightbox: true,
    },
  },
  {
    heading: "The American colonies and the dollar",
    paragraphs: [
      "It was also the everyday money of the American colonies. When the new United States picked a money unit in **1785**, it chose the dollar. In **1786**, Congress set the dollar's silver content to match the Spanish coins people were already using.",
      "The Coinage Act of **1792** made it law. A U.S. dollar would have \"the value of a Spanish milled dollar as the same is now current,\" with about **24 grams** of pure silver. Even the **$** sign most likely grew out of a merchants' shorthand for pesos. Americans still call a quarter \"two bits,\" because a bit was one real, an eighth of a Spanish dollar.",
      "The Spanish coins did not disappear once the U.S. began minting its own. They stayed legal tender in the United States until **1857**. For decades after independence, the minted Spanish dollar and the new American dollar shared tills. The statute that named the Spanish milled dollar as the reference was recognizing a coin people already counted in — not inventing a unit from a blank page.",
      "\"Two bits\" survives as speech long after the real stopped being everyday change. Language kept a fraction of the Spanish dollar when the coin itself had left ordinary circulation. That habit is a small reminder of how deep the piece of eight sat in North American money talk.",
    ],
    figure: {
      src: "/images/blog/spanish-silver/early-us-coinage.jpg",
      alt: "1795 Flowing Hair silver dollar, obverse and reverse side by side.",
      caption: "Flowing Hair dollar (1795) — early U.S. silver coined to the Spanish milled-dollar inheritance.",
      credit: "Public domain — National Numismatic Collection, Smithsonian (U.S. government work).",
      width: 1600,
      height: 806,
      layout: "inset",
      placement: 2,
      lightbox: true,
    },
  },
  {
    heading: "What \"first global money\" means here",
    paragraphs: [
      "Calling Spanish silver the world's first global money is a claim about reach and recognition, not about perfection. Other metals and other coins moved before 1545. What changed after Cerro Rico was scale: one American mountain at the center of world silver supply for a long stretch of the sixteenth century, a minted eight-real piece that Atlantic and Pacific traders could price, and an Asian demand strong enough to pull a large share of that metal across the Pacific.",
      "The human cost of the *mita*, the mercury, and the mines belongs in the same account as the fleets and the chops. The coin's familiarity in Canton and Boston does not erase how the ore was won. The dated story is both: a mountain, a draft, a mint, two oceans, and a later republic that wrote the Spanish dollar into its first coinage law.",
    ],
  },
  {
    heading: "The dates in order",
    paragraphs: ["Strike, draft, mint, oceans, then the dollar's name."],
    list: [
      "**1545.** Silver is found at Cerro Rico. Potosí grows at the mountain's foot.",
      "**1565.** Manila galleons begin the Acapulco–Manila run — silver west, Asian goods east.",
      "**1570s.** Potosí has its own mint; the *real de a ocho* becomes the famous product.",
      "**1573.** The *mita* draft begins for Potosí and Huancavelica; it lasts until 1812.",
      "**Second half of the 1500s.** At peak, estimates put Cerro Rico near 60 percent of world silver output.",
      "**1785–1786.** The United States chooses the dollar and matches its silver content to Spanish coins already in use.",
      "**1792.** The Coinage Act ties the U.S. dollar to the Spanish milled dollar (~24 grams pure silver).",
      "**1857.** Spanish coins cease to be legal tender in the United States.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "A mountain in the Andes gave the world a coin merchants could trust from Seville to Canton, and the world's best-known currency still carries the name English speakers gave to that Spanish silver: the dollar.",
      "Cerro Rico, Potosí, the *mita*, the piece of eight, the Manila galleon, and the Coinage Act of 1792 are one continuous metal story — not separate legends.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2104667282366402560).",
    ],
  },
];

const sweden1931LeftGold: Section[] = [
  {
    heading: "",
    paragraphs: [
      "Late in the evening of Sunday, **27 September 1931**, Sweden's finance minister, Felix Hamrin, spoke for the government. The Riksbank, he said, was relieved of its legal duty to convert banknotes into gold on demand. He explained how the country had reached that point. Then he added the sentence that would make the night famous. The bank's policy should now be aimed, using all means available, at preserving the domestic [purchasing power](/sound-money/inflation-purchasing-power) of the Swedish krona.",
      "While that duty stood, a Riksbank note was a claim the bank was legally bound to meet in gold when the note was presented. Ending the duty meant the bank no longer had to pay gold for its notes on demand. The krona could still circulate. It was no longer a ticket the law required the Riksbank to redeem in metal. The sentence Hamrin added named what would stand in place of that ticket: what the krona still bought inside Sweden.",
    ],
  },
  {
    heading: "What the gold duty had been",
    paragraphs: [
      "A gold parity is the official rate the currency is supposed to hold against gold. While convertibility is in force, that rate is a rule the bank is expected to honor when notes are presented. Foreign reserves — gold and foreign claims the bank can use — are the stock that makes the rule believable. If holders think the stock is too thin, they present claims sooner. The drain is the test of the rule.",
      "Sweden had an emergency exit written into the constitution, the same kind of exit it had used in wartime. The Board of the Riksbank asked the government for permission to suspend convertibility under that clause. By Sunday the government had little real choice about that first half. The reserves meant to defend gold parity were nearly gone. What was not inevitable was the second half: floating the krona, and naming domestic purchasing power as the new guide.",
    ],
  },
  {
    heading: "Eight days after Britain",
    paragraphs: [
      "Eight days earlier, Britain had left the gold standard. Speculators turned on the krona. Foreign reserves drained. A large gold-standard currency had stepped off, and a smaller one was still promising metal. Holders of the krona asked whether the Swedish parity would be next. They sold it, or they presented claims, while the bank was still paying. The reserve fell because the rule was still being honored, and because that honor looked temporary.",
      "By Sunday evening the reserves argument was no longer a forecast. Leaving gold, in that narrow sense, recognized a payment the bank could not keep making. A float answers whether gold will still be paid at the old rate. The market prints a krona price each day, and the bank no longer holds one against gold. Hamrin's second sentence answered the question a float leaves open: what the bank would aim at instead.",
    ],
  },
  {
    heading: "The draft from the night before",
    paragraphs: [
      "That language did not appear from nowhere. On Saturday, **26 September**, Hamrin asked the economist Gustav Cassel to draft a statement on Sweden's monetary position. Cassel worked into the night and sent his proposal by messenger. Eli Heckscher also shaped the thinking around the government line. Berg and Jonung later traced the famous purchasing-power sentence to that weekend of advice.",
      "The full story of who wrote which words remains debated. A messenger draft, a second economist's influence, and a minister's speech do not leave one manuscript with a single hand on every clause. The public result does not wait on that debate. In the finance minister's voice, gold payment had stopped, and domestic purchasing power was the aim that replaced it.",
      "Sweden became the first country to make stabilization of the domestic price level the official goal of monetary policy, and in the interwar years the only country that did so. A price level is a picture of what money buys, taken as a height rather than a speed of change from year to year. Stabilizing it means resisting a fall as well as a rise. On that Sunday the domestic price level took the place the gold parity had occupied: the stated purpose of the bank's policy.",
    ],
  },
  {
    heading: "From one sentence to guidelines",
    paragraphs: [
      "The one-sentence goal of **27 September** was not yet a finished program. Through the winter and spring, the Riksbank's board, three leading economists, and the Banking Committee of the Riksdag turned it into guidelines. Parliament confirmed them in **May 1932**.",
      "Deflation was to be resisted as strongly as inflation. A falling price level was not a harmless correction beside a rising one treated as the only danger. The September sentence had said policy should preserve purchasing power. The May guidelines read that preservation in both directions. The krona was not to buy steadily less, and a shrinking price level was not, by itself, to count as success.",
      "Some recovery in wholesale prices could be accepted if the cost of living was not lifted much. Wholesale prices are what merchants and factories see. The cost of living is what households see. The guideline allowed a repair in the first when it did not become a large rise in the second. It separated a wholesale recovery from a jump in the household bill.",
      "Policy was not to be chained to a single index figure. An index is a constructed number — a basket, weights, a base period — and the guidelines refused to make one print the whole result. The aim stayed the domestic price level, watched with judgment. Interest rates should stay as low as the purchasing-power aim allowed. A low rate was a preference inside the aim. Where preserving purchasing power required something higher, the price aim won. The guideline names that constraint. It does not name a percent.",
    ],
  },
  {
    heading: "Who holds the instruments",
    paragraphs: [
      "In **June 1933** the Riksdag added another piece: the choice of instruments for reaching the goal should rest with the Riksbank. Parliament had confirmed the aim. The June addition put the tools with the bank, so the goal was an operating rule rather than a sentence reopened in every session.",
      "After the announcement, the bank began compiling a weekly consumer price index, so it could watch the domestic price level at short intervals. The weekly index sits beside the refusal to chain policy to a single figure. It is a short-interval picture of household prices. The guidelines still ask for judgment. The September night had named the aim. The index was how the bank proposed to see, often enough, whether domestic buying power was holding.",
    ],
  },
  {
    heading: "What happened to the krona",
    paragraphs: [
      "The krona was written down sharply after the break with gold — on the order of **thirty percent** in the Riksbank's later account. The krona bought less foreign money, and less gold, than under the old parity. The September aim was still the domestic side. The write-down is what the foreign price of the krona did once the parity was no longer defended.",
      "Foreign reserves that had stood near **SEK 300 million** fell toward **SEK 30 million** within three months. The stock meant to make gold payment credible was already nearly gone on the Sunday of the announcement. The later fall is the reserve account of the months that followed. Near and toward are the caution in that later account. They are not a claim that either stock was exact to the krona.",
      "In **July 1933** Sweden pegged the krona to sterling and joined the sterling area. Britain had already left gold, so the pound Sweden pegged to was itself off the metal standard. The krona's foreign rate would be managed with sterling rather than restored to a gold parity. That peg was not then treated as a contradiction of the purchasing-power aim. It was a practical exchange-rate choice inside a program that still started from domestic prices.",
      "Sweden, by many contemporary and later measures, weathered the **1930s** strains better than most. People at the time, and people looking back, often placed it among the countries that came through with less damage than the worst cases.",
    ],
  },
  {
    heading: "A later target, a different design",
    paragraphs: [
      "The price-stability idea faded in the postwar decades when other goals took the lead. Fading means a change in what the bank was asked to put first. It leaves the Sunday-night sentence in the record.",
      "The idea returned as orthodoxy in the **1990s**. In **1993** the Riksbank defined its modern target as **two percent** annual inflation — a rate of change, with prices rising two percent a year on the definition the bank adopted. That is a different design from the **1930s** price-level experiment. A price-level goal looks at the height of prices and treats a fall as something to resist. An inflation target looks at the speed of change, and in the 1993 design a steady low rise is the aim. The same bank that had been told, on a Sunday night in 1931, to preserve domestic purchasing power later named a modern inflation number. The number is a later design, and it still belongs to the institution that lived through the night convertibility ended.",
    ],
  },
  {
    heading: "The dates in order",
    paragraphs: ["Sunday night, then a program, then a peg, then a later target."],
    list: [
      "**Eight days before 27 September 1931.** Britain leaves the gold standard. Speculators turn on the krona. Foreign reserves drain.",
      "**26 September 1931.** Hamrin asks Gustav Cassel for a draft. Cassel works into the night and sends it by messenger. Eli Heckscher also shapes the thinking around the government line.",
      "**27 September 1931.** Hamrin relieves the Riksbank of the duty to convert banknotes into gold on demand, and aims policy at the domestic purchasing power of the krona. The reserves meant to defend gold parity are nearly gone.",
      "**May 1932.** Parliament confirms the guidelines: resist deflation as strongly as inflation; allow some wholesale-price recovery if the cost of living is not lifted much; refuse a single index figure; keep interest rates as low as the purchasing-power aim allows.",
      "**Within three months.** The Riksbank's later account puts the krona's write-down on the order of thirty percent, and reserves near SEK 300 million falling toward SEK 30 million.",
      "**June 1933.** The Riksdag leaves the choice of instruments with the Riksbank.",
      "**July 1933.** Sweden pegs the krona to sterling and joins the sterling area.",
      "**1993.** The Riksbank defines a target of two percent annual inflation, a different design from the 1930s price-level experiment.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "On this day in **1931**, Sweden left gold on a Sunday night and told the public what would replace it: the domestic value of the krona in people's hands.",
      "The reserves had already forced the suspension. Sweden chose the sentence about purchasing power. Guidelines, instruments, the sterling peg, and the 1993 target of two percent inflation came later. That 1993 target was a different design from the price-level aim of the Sunday night.",
      "It is a dated account of one Sunday's announcement, and of the program built on the sentence.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2104261329636712450).",
    ],
  },
];

/** Blog: Greenspan 1966 essay to the 2011 print-money line — longer than the X Article. */
const greenspan1966PrintMoney: Section[] = [
  {
    heading: "",
    paragraphs: [
      "In August **2011**, Standard & Poor's had just downgraded U.S. credit. Alan Greenspan sat on NBC's Meet the Press. He was no longer Chairman of the Federal Reserve. He was the man who had run the place for nearly two decades, answering the question hanging over every Treasury holder in the room.",
      "Could America default?",
    ],
  },
  {
    heading: "Print money, zero default",
    paragraphs: [
      "The article dates the appearance as NBC's Meet the Press, **7 August 2011**, and labels him former Fed Chairman. The sentence it prints under his name is this: \"The United States can pay any debt it has because we can always print money to do that. So, there is zero probability of default.\"",
      "Print money. Zero default. Said calmly, as if it were plumbing.",
      "A default, in the narrow sense of that sentence, is a failure to pay a debt in the unit the debt is written in. Treasury debt is a promise to pay dollars. Greenspan treats the dollar as a unit the United States can create. If the issuer can create the unit, running out of dollars need not be why a payment fails. The sentence does not say what those dollars will buy.",
      "That line lands harder when you know what the same man wrote forty-five years earlier.",
    ],
  },
  {
    heading: "A private essay in 1966",
    paragraphs: [
      "In July **1966**, Greenspan was a private economist in Ayn Rand's Objectivist circle. He was not a public official. He was not a central banker. He published an essay called \"Gold and Economic Freedom\" in *The Objectivist* newsletter. Rand reprinted it the next year in *Capitalism: The Unknown Ideal*.",
      "He did not hedge. The line the article places there is his: \"Gold and economic freedom are inseparable.\"",
      "Inseparable joins the two. The freedom to hold, trade, and plan sits, in that sentence, with a money that is gold or tied to gold. The essay's title already pairs them. What follows in the note is the mechanism, then a warning about savings.",
    ],
  },
  {
    heading: "The brake is metal",
    paragraphs: [
      "Further in, he named the mechanism. Hard money plus free banking keeps credit honest. Expand too far, and gold drains away. The brake is metal, not a speech.",
      "Hard money, in that picture, is a unit that cannot be multiplied at will. Free banking, as the essay uses it, is a banking system that is not told by a central office how far credit may run. The two together are the constraint. A bank that expands credit too far loses gold. Depositors and rivals present claims. Metal leaves. The loss is the signal to stop. No chairman has to announce a pause. The drain announces it.",
      "The article prints this sentence from the essay, under his name and the title *Gold and Economic Freedom*, **1966**: \"Thus, under the gold standard, a free banking system stands as the protector of an economy's stability and balanced growth.\"",
      "The protector in that sentence is the arrangement: gold as the standard, and banks free enough that a gold drain can punish an expansion. A speech can describe the brake. The essay says the brake is the metal leaving.",
    ],
  },
  {
    heading: "The essay's stark word",
    paragraphs: [
      "Then he named what happens to savings when that constraint disappears. The article points at the essay's own stark word, and prints it on a graphic.",
    ],
    figure: {
      src: "/images/blog/greenspan-1966-print-money-quote-confiscation.jpg",
      alt: "Quote card on a dark ground with a gold dollar-sign seal, printing Alan Greenspan’s 1966 lines on the gold standard, savings, confiscation through inflation, and deficit spending.",
      caption:
        "The 1966 essay’s stark word — confiscation — on the graphic from the X Article.",
      credit:
        "Inline image from the GoldSilverHQ X Article on Alan Greenspan’s 1966 gold essay.",
      width: 1199,
      height: 765,
      layout: "breakout",
    },
  },
  {
    heading: "",
    paragraphs: [
      "The graphic opens with his sentence: \"In the absence of the gold standard, there is no way to protect savings from confiscation through inflation.\" It goes on that there is no safe store of value. Further down the same card he writes: \"Deficit spending is simply a scheme for the confiscation of wealth. Gold stands in the way of this insidious process. It stands as a protector of property rights.\"",
      "Confiscation is the stark word. It usually means a taking by law. Here he applies it to inflation. Savings lose [purchasing power](/sound-money/inflation-purchasing-power). The unit still has the same name. It buys less. Deficit spending, in the same passage, is spending beyond what taxes bring in, covered by creating claims. He calls that a scheme, and he writes that gold stands in the way of it.",
      "Read those lines again, as the article asks. Gold as a wall. Paper that can be printed without limit as a door that never closes. When money is tied to gold, banks cannot flood the system forever. When gold is cut loose, governments can cover deficits by creating claims faster than goods. Savers lose purchasing power quietly — not in a crash announcement, but in the thinning of every paycheck and every account balance. That was the young essayist's argument. Gold as constraint. Paper as temptation.",
    ],
  },
  {
    heading: "The system under his feet",
    paragraphs: [
      "Then the world under his feet changed.",
      "In August **1971**, Nixon closed the [gold window](/history/20th-century/bretton-woods-nixon-1971). Foreign official holders could no longer redeem dollars for gold at a fixed price. Bretton Woods was finished. The dollar became a pure fiat note — still called a dollar, no longer a claim on metal sitting in a vault.",
      "Redeem meant a foreign treasury or central bank could present dollars and take gold at the posted official price. Closing the window ended that channel. Fiat, in the article's phrase, is the note that remains after the claim on metal is gone. The essay of **1966** had described what follows when gold is cut loose. **1971** was that cut for the dollar's official gold link.",
    ],
  },
  {
    heading: "A chair in a post-gold system",
    paragraphs: [
      "By the time Greenspan took the Fed chair in **1987**, that fight was already over. He did not inherit a gold standard. He inherited the operating desk of a post-gold system — and ran it until early **2006**.",
      "The Sunday interview in **2011** sits after that run. He is no longer the chairman. He is the former chairman, asked about default after a downgrade, having already spent the chairmanship inside the system the **1966** essay had described.",
    ],
  },
  {
    heading: "The job, the system, the question",
    paragraphs: [
      "So why do the **1966** essay and the **2011** print-money answer feel like they belong to different men?",
      "Because the job changed. The money system changed. The question changed.",
      "In **1966** he was writing a critique from outside: what happens when paper escapes gold. In **2011** he was describing a technical feature of the system he had already managed. Debts written in a government's own currency can be met by creating more of that currency. Formal default, in the narrow sense, can be avoided.",
      "The essay asks what savers lose when the gold constraint is gone. The Sunday answer asks whether the Treasury can fail to pay in dollars. The article's reading is that the question moved.",
    ],
  },
  {
    heading: "Inflation is a different question",
    paragraphs: [
      "That is not the same claim as \"printing has no cost.\" Inflation is a different question from technical default. The **1966** essay was already about that difference. The Meet the Press line answered a narrower one: can the Treasury fail to pay in dollars? His answer was no — because dollars can be made.",
      "Technical default is the missed payment in the unit named on the bond. Inflation is the thinning of what that unit buys after the payment is made. A creditor can receive every dollar the contract names and still command fewer goods. The essay calls that thinning a confiscation when it comes from money created to cover deficits. The Sunday line answers the missed payment. It does not say the new units leave savings untouched.",
    ],
  },
  {
    heading: "Three frames",
    paragraphs: [
      "Same name across forty-five years. Young Objectivist essayist. Fed Chair of a fiat central bank. Former Chair on Sunday television after a downgrade. Three frames, one through-line: paper money can dodge formal default and still erode what savers hold.",
      "July **1966** is the outsider, writing that gold is the wall. **1987** to early **2006** is the chair of a system in which that wall is already gone. **7 August 2011** is the former chair, after a downgrade, saying dollars can be made. Dodging formal default is the Sunday claim. Eroding what savers hold is the essay's claim.",
    ],
  },
  {
    heading: "The dates in order",
    paragraphs: ["Essay, window, chair, Sunday answer."],
    list: [
      "**July 1966.** Greenspan, a private economist in Ayn Rand's circle, publishes \"Gold and Economic Freedom\" in *The Objectivist*. He writes that gold and economic freedom are inseparable, that free banking under a gold standard protects stability, and that without the gold standard savings cannot be protected from confiscation through inflation.",
      "**The next year.** Rand reprints the essay in *Capitalism: The Unknown Ideal*.",
      "**August 1971.** Nixon closes the gold window. Foreign official holders can no longer redeem dollars for gold at a fixed price. Bretton Woods ends. The dollar remains a dollar without that metal claim.",
      "**1987 to early 2006.** Greenspan chairs the Federal Reserve. He inherits the operating desk of a post-gold system, not a gold standard.",
      "**August 2011.** S&P downgrades U.S. credit. On Meet the Press, **7 August**, the former chairman says the United States can pay any debt it has because it can always print money, so there is zero probability of default.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "The essay named the cost. The television answer named the escape hatch. Both can be true at once. That is the story.",
      "The cost is on the graphic: savings confiscated through inflation when the gold standard is gone. The escape hatch is the Sunday sentence: a debt in dollars can be paid by making dollars. Forty-five years separate the newsletter and the studio. The job changed. The money system changed. The question changed.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2105187582904500224).",
    ],
  },
];

/** Blog: 1813 holey dollar and dump — longer than the X Article. */
const australia1813HoleyDollar: Section[] = [
  {
    heading: "",
    paragraphs: [
      "In **1813**, New South Wales was short of everyday cash. The silver that did show up was mostly Spanish dollars — big silver coins used across the world's trading ports, sometimes nicknamed [pieces of eight](/history/silver/piece-of-eight). They arrived with ships. They left with ships. Merchants and sailors knew those coins were good money far from Sydney. So the colony's best silver kept walking out the door.",
      "A port that lives by ships has a coin problem an inland market does not. The same piece that pays a shop in Sydney will pay a shop in another port, because the stamp is Spanish and the weight is already known. Sailors and merchants do not have to learn a local name. They trust the coin they already carry. When a colony's small change is made of coins the world accepts, those coins are always one departure from leaving. Everyday cash is whatever is still in the till after the ship has sailed. In New South Wales, too much of that silver did not stay.",
      "Governor Lachlan Macquarie did not wait for a new mint from London. He kept the silver by spoiling it on purpose.",
    ],
    figure: {
      src: "/images/blog/australia-1813-holey-dollar-ring-and-dump.jpg",
      alt: "Silver holey dollar, a ring with a round hole stamped FIVE SHILLINGS and New South Wales 1813, beside the small centre plug, the dump, stamped FIFTEEN PENCE.",
      caption:
        "The ring and the plug — five shillings around the hole, fifteen pence on the dump.",
      credit:
        "Inline image from the GoldSilverHQ X Article on Australia's holey dollar.",
      width: 820,
      height: 820,
      layout: "inset",
    },
  },
  {
    heading: "Spoil the export shape",
    paragraphs: [
      "Spoiling, here, did not mean melting the silver into bars or locking it in a chest forever. It meant changing the shape so the coin no longer looked like the Spanish dollar a sailor would pocket for the next voyage. A whole dollar is a familiar object. A ring with a hole, and the small plug cut from the middle, are not. The metal is still silver. The marks are no longer the marks of a coin that moves from port to port under a Spanish name. That is the device. Keep the silver. Ruin it as export money.",
    ],
  },
  {
    heading: "Counted, sealed, still not street money",
    paragraphs: [
      "Britain had already arranged, through the East India Company, for about ten thousand pounds' worth of Spanish dollars to be bought in India and shipped to New South Wales on the government's account. Roughly forty thousand of those coins reached Sydney in late **1812**. The National Museum of Australia dates the Samarang's landing to **26 November**. That December a committee at Government House counted the boxes, found nearly thirty-nine thousand nine hundred and nine dollars, and sealed them again. The silver was in the colony. Keeping it there was another problem.",
      "The shipment answers one question and leaves the next one open. London, through the Company, had put Spanish silver on a government account and sent it to Sydney. These were not loose private coins that a merchant could claim and carry out the next morning without a count. A committee at Government House opened the boxes, counted, and sealed them. Nearly thirty-nine thousand nine hundred and nine is the count this note uses — the article's figure, not a round forty thousand standing in for it. Roughly forty thousand is the size of what reached Sydney. The December count is what the committee found in the boxes. Sealing them again means the silver was received and then shut up. Receipt is not circulation. A coin in a sealed box pays no wages and settles no shop bill. The colony had silver in hand. It did not yet have a silver coin that people would spend locally and leave behind.",
    ],
  },
  {
    heading: "One punch, two coins",
    paragraphs: [
      "Macquarie hired William Henshall — a convict transported for forgery, a man who knew metal — to punch a hole through each Spanish dollar and stamp both pieces for New South Wales. In a basement workshop they called the Factory, Henshall worked a drop hammer. The outer ring became the holey dollar, worth five shillings. The centre plug became the dump, worth fifteen pence. One Spanish coin turned into two colonial coins. Once New South Wales marks sat on the metal, it no longer looked like Spanish money anyone would gladly carry back to sea.",
      "The hire is part of the story, and the article tells it plainly. Henshall was not an engraver sent out from London with a new mint. He was a convict, transported for forgery: a man punished for working metal the wrong way, then set to work metal on the governor's orders. The note does not dress that up. It names the skill. He knew metal. The tool was a drop hammer in a basement called the Factory. A drop hammer falls. It punches. The punch is the policy.",
      "What the punch produced was two denominations from one coin. The outer ring — the holey dollar — was rated at five shillings. The centre plug — the dump — was rated at fifteen pence. The article names those two values and stops there. It does not say the ring and the plug were meant to add up to the Spanish dollar's old price in some other port. The point of the cut is the cut. A ring stamped for New South Wales, and a plug stamped for New South Wales, are local pieces. A whole Spanish dollar is a coin a sailor already understands. After the hammer, he is holding something that has to be explained.",
      "The names followed the shapes. Holey dollar is the ring: a dollar with a hole, the Spanish coin emptied at the centre and restamped. Dump is the plug that came out of that hole, a small thick disc of the same silver. One punch, two pieces, two ratings. Five shillings on the ring. Fifteen pence on the plug. Colonial stamps on both. The silver did not leave the colony as a familiar Spanish dollar, because that dollar was no longer in one piece.",
    ],
  },
  {
    heading: "The day the law called them money",
    paragraphs: [
      "On **30 September 1813**, the proclamation took effect. The holey dollar and the dump became legal tender. Melting them or shipping them out was an offence. Government pay and private contracts after that date were meant to run on the new silver, unless the parties said otherwise. Counterfeiting and clipping were punishable. Henshall was still punching rings and plugs — Museums of History NSW notes the coins were not ready for general issue until **January 1814** — but **30 September** is the day the law called them money.",
      "Legal tender is a legal status, not a pile of finished coins on a counter. The proclamation said these pieces were money in New South Wales. It also said what you could not do with them. Melting them turned them back toward raw silver, which could leave in another form. Shipping them out returned them to the sea the punch was meant to close. Both were offences. Counterfeiting and clipping were punishable, the ordinary defense of a coin once a government has put its name on it. Clipping takes metal from the edge. A holey dollar has already lost its centre on purpose. The law still had to say that further theft from the ring was a crime.",
      "The dates are easy to blur, and the article keeps them apart. **30 September 1813** is the day the proclamation took effect. **January 1814** is when Museums of History NSW says the coins were ready for general issue. Between those dates Henshall was still at the drop hammer. The law ran ahead of the finished stock. Government pay and private contracts after the proclamation were meant to run on the new silver, unless the parties said otherwise. That exception is narrow. It is not a claim that every bargain in the colony switched overnight. It is the rule the article records: the new silver was the money those payments were meant to use, with room for the parties to name something else.",
    ],
  },
  {
    heading: "Both lives in the silver",
    paragraphs: [
      "Look at a surviving holey dollar and you can still read both lives in the silver. Spanish titles sit on the outer rim. **FIVE SHILLINGS** sits around the hole. The dump, the plug that came out of that hole, carries its own stamp: fifteen pence, and New South Wales. Australia's first distinctive coins were born on paper that day. One punch. Two denominations. Silver that stayed.",
      "The rim is the first life. It is still a Spanish dollar's edge: titles from the coin Henshall punched, the writing a merchant in another port would once have trusted without asking. The inner legend is the second life. Five shillings is the colonial rating, cut into the ring around the hole the hammer made. The dump is the missing centre, now its own coin, with fifteen pence and the name of the colony on it. Nothing in that reading requires a new mint building. It requires the old coin, a punch, and a date on which the law agreed to call both pieces money.",
    ],
  },
  {
    heading: "The dates in order",
    paragraphs: ["Shipment, punch, proclamation, then general issue."],
    list: [
      "**Late 1812.** Roughly forty thousand Spanish dollars reach Sydney on the government's account, bought in India through the East India Company. The National Museum of Australia dates the Samarang's landing to 26 November.",
      "**That December.** A committee at Government House counts the boxes, finds nearly thirty-nine thousand nine hundred and nine dollars, and seals them again. The silver is in the colony. It is not yet money in the street.",
      "**1813.** Macquarie hires William Henshall, a convict transported for forgery, to punch each Spanish dollar in a basement workshop called the Factory. A drop hammer makes the ring — the holey dollar, five shillings — and the centre plug — the dump, fifteen pence.",
      "**30 September 1813.** The proclamation takes effect. The holey dollar and the dump are legal tender. Melting them or shipping them out is an offence. Government pay and private contracts are meant to run on the new silver unless the parties say otherwise. Counterfeiting and clipping are punishable.",
      "**January 1814.** Museums of History NSW notes the coins were not ready for general issue until then. Henshall was still punching after the proclamation. 30 September remains the day the law called them money.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "On this day in **1813**, Macquarie's holey dollar and dump became legal tender in New South Wales. The silver had arrived the year before, counted and sealed. The hammer made two coins out of one. The proclamation gave them a status, and it closed the easy way out. General issue waited until the new year. The day the law spoke was **30 September**.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2105337579369627661).",
    ],
  },
];

/** Blog: statutory $42.22 gold-certificate rate — longer site essay than the X Article. */
const usGoldBookedAt4222: Section[] = [
  {
    heading: "",
    paragraphs: [
      "Walk into the official ledgers of the United States and the gold still sits at about forty-two dollars and twenty-two cents a fine troy ounce. Not four thousand. Not whatever the spot printed this morning. Forty-two twenty-two — the statutory gold-certificate price written into U.S. law, and used for those certificates since 1973.",
      "The surprise is the gap between two kinds of number. Anyone who watches the market sees a price that moves by the hour. The ledger does not. It keeps a legal rate for a particular claim, the gold certificate, and it has kept that rate since the early 1970s. The metal in the vaults is the same metal people mean when they say gold. The dollar figure on the certificate line is not the dollar figure on a dealer’s screen.",
    ],
  },
  {
    heading: "A certificate, not a ticket",
    paragraphs: [
      "A fine troy ounce is the old precious-metals weight — a little over thirty-one grams. “Book” here does not mean a novel. It means the accounting books: the dollar figure the Treasury assigns when it issues gold certificates against metal it holds. Those certificates are book-entry claims between the Treasury and the Federal Reserve. They are not tickets the public can cash for bars at a window.",
      "That distinction does most of the work. A book-entry claim is a line between two parts of the government. The Treasury holds metal. It issues certificates against that metal. The Federal Reserve holds the certificates. Nothing in that arrangement is a promise that a person can walk up, hand over dollars, and leave with a bar at $42.22. The public’s price is the market price. The certificate’s price is the statute. Both can be stated on the same day without either one cancelling the other. Those certificates, and the $42.22 rate still attached to them, are what [official gold book value](/markets/official-gold-book-value) is counting.",
    ],
  },
  {
    heading: "The rate Congress wrote in 1973",
    paragraphs: [
      "The number itself is a relic of the last official revaluation. In 1973, after Nixon had already closed the [gold window](/history/20th-century/bretton-woods-nixon-1971) in August 1971 — ending foreign official redemption of dollars for U.S. gold at a fixed price — Congress set the certificate valuation at $42 and two-ninths per fine troy ounce. That works out to $42.2222…, usually rounded in conversation to $42.22. The statute still uses that rate for outstanding gold certificates. The market price of gold is a different dial entirely. It floats. The book rate does not.",
      "Under Bretton Woods, dollars had been tied, for foreign official holders, to gold at $35 an ounce. That tie was not a shop price for coins in a drawer. It was the rate at which foreign official holders could present dollars and receive U.S. gold. When that link broke in August 1971, the market price of gold was free to rise, fall, and rise again. The certificate book rate did not follow it around. Once Congress wrote $42 and two-ninths into the valuation of outstanding certificates in 1973, that rate stayed. One dial is a law. The other is a trade.",
    ],
  },
  {
    heading: "The same ounces, two prices",
    paragraphs: [
      "So what happens when you run the same official ounces through both dials?",
    ],
    figure: {
      src: "/images/blog/us-gold-booked-at-42-22-book-vs-market.jpg",
      alt: "Chart of U.S. official gold reserves comparing an $11.04 billion book value at $42.22 with a market value near $1.15 trillion.",
      caption:
        "Official book value of $11.04 billion at $42.22, beside a market value near $1.15 trillion at $4,385 an ounce.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the $42.22 statutory gold price.",
      width: 1600,
      height: 1200,
      layout: "breakout",
    },
  },
  {
    heading: "Eleven billion, or about $1.15 trillion",
    paragraphs: [
      "America’s alleged official stockpile is about 261.5 million fine troy ounces — the figure long cited for Treasury gold. Multiply by $42.22 and the books show roughly eleven billion dollars. The chart that travels with the short piece prints that book column as $11.04 billion, fixed by Congress at $42.22 per ounce in 1973. Mark the same ounces to a recent spot near $4,385 and the market value jumps to about $1.15 trillion. Same metal. Two stories: one frozen in 1973 law, one written every day by buyers and sellers.",
      "Read the multiplication slowly, because the size of the gap is the point and the arithmetic is ordinary. Start with the ounces the Treasury is long said to hold: about 261.5 million fine troy ounces. Apply the statutory certificate rate, $42.22. The product is on the order of eleven billion dollars — $11.04 billion on the chart. Apply a recent market print near $4,385 to those same ounces and the product is about $1.15 trillion. Nothing in the second product creates new bars. Nothing in the first product makes the bars disappear. The ounce count is held still. Only the dollar label changes.",
      "That gap is not a trading tip. It is a measurement of how far the unit of account drifted from the metal after convertibility ended. Under the old official link, a foreign treasury’s dollar had a stated gold price. After the window closed, that statement no longer described a redemption. The certificate line kept a statutory dollar figure. The market kept moving. The distance between them is what the two columns show.",
    ],
  },
  {
    heading: "Debt on the other side",
    paragraphs: ["Now fold in the debt side of the ledger."],
    figure: {
      src: "/images/blog/us-gold-booked-at-42-22-debt-per-ounce.jpg",
      alt: "Card showing $153,400 of U.S. debt for every official gold ounce, from $40.07 trillion divided by 261.5 million ounces.",
      caption:
        "About $153,400 of federal debt for each alleged official ounce — $40.07 trillion divided by 261.5 million ounces.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the $42.22 statutory gold price.",
      width: 420,
      height: 420,
      layout: "inset",
    },
  },
  {
    heading: "About $153,400 of debt per ounce",
    paragraphs: [
      "Divide roughly $40 trillion of U.S. federal debt by those 261.5 million alleged ounces and you get about $153,400 of debt for every official ounce on the books. The card beside the short piece prints the same division with a slightly tighter debt total: $40.07 trillion divided by 261.5 million ounces, landing on $153,400. The ounces are the claimed reserve. The debt is the claim on future taxpayers and future dollars. The ratio does not tell you what gold should cost. It shows how large the paper promises have grown beside the metal the government still counts at a 1973 certificate price.",
      "The division is a ratio, not a recommendation. Take the stock of federal debt, on the order of $40 trillion in the note and $40.07 trillion on the card. Divide by the alleged official ounces, 261.5 million. The result, about $153,400, is debt per ounce. It answers a narrow question: if you spread that debt evenly across the ounces the government claims, how many dollars of debt sit on each ounce? It does not answer what a buyer should pay, and it does not say the statute ought to be rewritten. The article is explicit on that limit. The ratio shows scale. Paper promises on one side. A 1973 certificate price on the other.",
    ],
  },
  {
    heading: "Not a storefront sticker",
    paragraphs: [
      "None of this means the bars in Fort Knox, West Point, Denver, and the New York Fed’s vaults are “worth” only eleven billion in any everyday sense. Physical gold trades near the market. The $42.22 figure is an accounting convention for gold certificates — a legal yardstick left over from the era when the dollar’s gold link was being unwound, not a storefront sticker.",
      "An accounting convention can be exact and still be a poor guide to a bar on a counter. The statute names one rate for certificates outstanding between the Treasury and the Federal Reserve. Buyers and sellers name another rate whenever a trade prints. Confusing the two is how a reader comes away thinking the United States “prices its gold at forty-two dollars” the way a dealer posts a quote. The dealer’s quote moves. The certificate rate does not. The vaults named in the note — Fort Knox, West Point, Denver, and the New York Fed — hold metal that trades near the market. The eleven-billion-dollar line is what the certificates say when the 1973 rate is applied. It is not a claim that the bars would clear at that price.",
    ],
  },
  {
    heading: "The figures in order",
    paragraphs: ["The figures, in the order the ledgers and the note use them."],
    list: [
      "**Weight.** A fine troy ounce is the old precious-metals weight, a little over thirty-one grams. The official stock cited here is about 261.5 million of those ounces.",
      "**1971.** In August 1971 the gold window closed. Foreign official holders could no longer redeem dollars for U.S. gold at a fixed price. Under Bretton Woods that fixed price, for those holders, had been $35 an ounce.",
      "**1973.** Congress set the gold-certificate valuation at $42 and two-ninths per fine troy ounce. That is $42.2222…, usually said as $42.22. The statute still uses that rate for outstanding certificates.",
      "**Book column.** Ounces times $42.22 comes to roughly eleven billion dollars. The chart prints $11.04 billion.",
      "**Market column.** The same ounces at a recent spot near $4,385 come to about $1.15 trillion.",
      "**Debt column.** Roughly $40 trillion of federal debt, $40.07 trillion on the card, divided by 261.5 million alleged ounces, is about $153,400 of debt per official ounce.",
      "**What the ratio is not.** It does not say what gold should cost. It does not turn the certificate rate into a storefront sticker. The bars are not “worth” only eleven billion in everyday trade. Physical gold trades near the market.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "The United States still reports a vast gold stock. It still values the certificates against that stock at a statutory rate from 1973. The market long since left that rate behind. Debt, counted in dollars that are no longer redeemable for gold at a fixed price, grew into the tens of trillions. Put the alleged ounces under that debt and the per-ounce burden lands north of a hundred and fifty thousand dollars.",
      "Vaults full of metal. Ledgers still stamped $42.22. A market that marks the same ounces in the trillions.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2105592919012810752).",
    ],
  },
];

/** Blog: 1 October 1877 — BEP becomes the only printer of U.S. notes. Longer than the X Article. */
const governmentOnlyMoneyPrinter1877: Section[] = [
  {
    heading: "",
    paragraphs: [
      "On **1 October 1877**, the greenback stopped leaving private presses. That morning the Bureau of Engraving and Printing — the Treasury office that engraved and printed federal securities — took over the entire production of United States Notes and National Bank Notes. For years those notes had been a shared job. Private banknote companies cut plates and ran presses. The Bureau sealed, trimmed, or finished what Washington still would not do alone. On this day the shared shop ended. The printer of America's paper money was the government itself.",
      "A plate, a press, and a finish bench are three different pieces of work. Cutting a plate is drawing the note into steel. Running a press is putting ink on paper. Sealing, trimming, and finishing are what happens after a sheet already exists. For years the United States split those pieces. Private companies did the early work. The Bureau did what the Treasury had not yet taken in full. **1 October** is the morning that split ended for United States Notes and National Bank Notes. One office held the plate, the press, and the finish.",
    ],
    figure: {
      src: "/images/blog/government-only-money-printer-1877-bep-facade.jpg",
      alt: "Colorized photograph of the historic Bureau of Engraving and Printing, a red-brick building with arched windows and a central tower.",
      caption:
        "Historic Bureau of Engraving and Printing facade, colorized — the Treasury office that took the presses.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the government becoming the only money printer.",
      width: 1200,
      height: 675,
      layout: "breakout",
    },
  },
  {
    heading: "One office, not a finish shop",
    paragraphs: [
      "The name of that office is part of the fact. It is the Bureau of Engraving and Printing, inside the Treasury, not a private firm that happened to work in Washington. Its job, as this note states it, was to engrave and print federal securities. Notes are securities of a particular kind: paper the law treats as money. Taking over their entire production means the Bureau no longer only received a sheet someone else had printed and then sealed it. It made the sheet.",
    ],
  },
  {
    heading: "Two kinds of paper, one printing question",
    paragraphs: [
      "The greenback was the everyday name for the federal paper that had flooded the Union during the Civil War — Legal Tender notes, also called United States Notes, that the law required creditors to take. How that paper was authorized, and how it traded below gold until specie payments returned, is the story of [greenbacks and the Civil War](/history/america/greenbacks-civil-war). This note starts later. It asks who printed the notes once the war was over, not why Congress first required creditors to take them.",
      "National Bank Notes were different in form but not in the printing question that mattered on **1 October**. They were notes issued by federally chartered banks, secured by United States bonds deposited with the Treasury, and designed to circulate as a uniform currency. A greenback is a federal note. A National Bank Note carries a bank's name and still depends on bonds left with the Treasury. The issuer on the face is not the same. The question of this day is the same for both: who engraves, inks, and finishes the paper.",
      "Both classes of paper had to be engraved, inked, and finished somewhere. For more than a decade after the war, that somewhere still meant a mix of private New York banknote firms and the growing Bureau on the Potomac. The war had ended. The notes had not gone back to a single government shop. Private firms in New York still had a hand in the work, and the Bureau in Washington was growing into the rest. A uniform currency on the face of a National Bank Note did not yet mean a single printer.",
    ],
    figure: {
      src: "/images/blog/government-only-money-printer-1877-national-bank-note-1875.jpg",
      alt: "Series 1875 one-thousand-dollar National Bank Note of Salem, a large engraved note with an allegorical figure at the center and a red seal.",
      caption:
        "Series 1875 $1,000 National Bank Note of Salem — private company names still beside Bureau credits.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the government becoming the only money printer.",
      width: 1200,
      height: 675,
      layout: "breakout",
    },
  },
  {
    heading: "The margins of a shared year",
    paragraphs: [
      "A Series **1875** one-thousand-dollar National Bank Note from Salem is a picture of the shared years, not of the morning they ended. The short piece points to the margins. Private company names sit beside Bureau credits. That is a snapshot of the arrangement just before the door closed: more than one shop still named on the paper. The denomination and the city are the ones the caption uses — a thousand dollars, Salem — and the point of the note is the credit line. It shows who printed. It is not a price.",
    ],
  },
  {
    heading: "The Bureau took the work in pieces",
    paragraphs: [
      "The Bureau had been absorbing that work in pieces. In **July 1869** it began engraving and printing the faces and seals of United States Notes of the Series of **1869** — a big step from finishing toward full production. Finishing is what you do to a note someone else has already printed. Engraving the face is drawing it. Printing the face is running it. Seals are the marks that say the Treasury has touched the sheet. Taking faces and seals of the Series of **1869**, in **July 1869**, moved the Bureau from the end of the line toward the start, for United States Notes.",
      "National Bank Notes stayed longer in private hands. Companies printed them, and the Bureau finished them, until about **1875**, when the Bureau also began printing the faces. The note keeps that \"about.\" It does not pin the National Bank Note faces to a single day inside **1875**. It says the Bureau began that printing then, after years in which private companies printed and the Bureau finished. Even that step left the arrangement incomplete.",
      "Plates, presses, and contracts still threaded through private shops. A face printed in a government bureau can still depend on a plate cut elsewhere, a press run under a contract, a shop that has not yet given up the work. Incomplete means the chain was not yet inside one office. Congress closed the gap on **3 March 1877**.",
      "The statute told the Treasury to engrave and print notes, bonds, and other securities at the Department itself whenever that work could be done as cheaply, as safely, and as perfectly as by private firms. Cost, safety, and quality — not ideology alone — were the legal test. The statute, in this telling, does not say private printing is wrong as a creed. It says the Department is to do the work when it can match private firms on those three counts. Notes, bonds, and other securities are the list. United States Notes and National Bank Notes are the paper this story follows to **1 October**. By autumn the Bureau was ready to meet the test.",
    ],
  },
  {
    heading: "Sherman, Hayes, and the day the calendar locked",
    paragraphs: [
      "Secretary of the Treasury John Sherman held the office under President Rutherford B. Hayes. The calendar day that locked the change was **1 October**. From that date the Bureau of Engraving and Printing produced all United States Notes and all National Bank currency without outside help. The private firms that had engraved America's money for a generation lost the federal note contract they had shared. The greenback's face, ink, and press sat inside one bureau.",
      "A statute in March is an instruction. A date in October is the day the instruction is met. **3 March 1877** is Congress telling the Treasury to take the work when cost, safety, and quality allow it. **1 October** is the day the Bureau, under Sherman, produced those notes without outside help. Without outside help is the phrase that ends the shared shop. Not a smaller contract. Not a finish bench beside a private press. All United States Notes. All National Bank currency. One bureau. The private firms are not named one by one here. They had engraved America's money for a generation, and they lost the federal note contract they had shared.",
    ],
    figure: {
      src: "/images/blog/government-only-money-printer-1877-john-sherman.jpg",
      alt: "Colorized engraved portrait of John Sherman, a bearded man in a dark suit and tie, from a Bureau of Engraving and Printing plate.",
      caption:
        "John Sherman — Bureau of Engraving and Printing engraved portrait, colorized. He was Treasury secretary on 1 October 1877.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the government becoming the only money printer.",
      width: 757,
      height: 983,
      layout: "inset",
    },
  },
  {
    heading: "The plate, the press, and the statute",
    paragraphs: [
      "That mattered for more than payroll. Whoever engraves the note controls the plate. Whoever runs the press controls the supply of paper that the law calls money. Before **1877** the United States had already decided what its notes would say and what they would be worth in statute. After **1 October** it also decided, without a private partner, who would put those notes into the world.",
      "Payroll is the small version of the change: whose wages, whose contract. The larger version is the plate and the press. A plate is the engraved original. A press multiplies it into sheets. United States Notes were already legal tender — creditors had to take them. National Bank Notes were already designed as a uniform currency, secured by bonds at the Treasury. Those decisions about words and legal worth were on the books before **1877**. What **1 October** added was the hand: no private partner between the statute and the sheet.",
      "The National Bank Note of **1875** still carries the story in its margins — private company names beside Bureau credits — a snapshot of the shared years just before the door closed. On this day the door closed for good on shared production of those notes.",
    ],
  },
  {
    heading: "The dates in order",
    paragraphs: ["The work moved in this order."],
    list: [
      "**Civil War.** Greenbacks — Legal Tender notes, also called United States Notes — flood the Union. The law requires creditors to take them. National Bank Notes are a different form: federally chartered banks issue them, United States bonds at the Treasury secure them, and they are designed to circulate as a uniform currency.",
      "**More than a decade after the war.** Engraving, ink, and finish still mix private New York banknote firms with the Bureau of Engraving and Printing on the Potomac.",
      "**July 1869.** The Bureau begins engraving and printing the faces and seals of United States Notes of the Series of 1869. That is a step from finishing toward full production.",
      "**About 1875.** National Bank Notes, printed by companies and finished by the Bureau, reach the point where the Bureau also begins printing the faces. Plates, presses, and contracts still run through private shops. A Series 1875 National Bank Note — the thousand-dollar Salem note — still shows private company names beside Bureau credits.",
      "**3 March 1877.** Congress tells the Treasury to engrave and print notes, bonds, and other securities at the Department when that work can be done as cheaply, as safely, and as perfectly as by private firms. The legal test is cost, safety, and quality.",
      "**1 October 1877.** Under Secretary John Sherman, during the presidency of Rutherford B. Hayes, the Bureau produces all United States Notes and all National Bank currency without outside help. The shared federal note contract ends.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "Money is a promise on paper. Printing is the hand that makes the promise physical. On **1 October 1877**, that hand became a government hand alone: one bureau, one printer, and the paper money of the United States no longer leaving a contractor's press.",
      "The promise and the hand are different facts. The promise is what the note says and what a creditor must accept, or what a bond at the Treasury secures. The hand is who engraves the plate and who runs the press. That hand stayed shared — private firms and the Bureau — until the statute of **3 March** and the day of **1 October**. After that day those notes no longer left a contractor's press.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2105579156780052480).",
    ],
  },
];

/** Blog: 21 February 1857 — foreign silver loses U.S. legal tender. Longer than the X Article. */
const foreignSilverLegalTender1857: Section[] = [
  {
    heading: "",
    paragraphs: [
      "A silver dollar in an American pocket did not have to be American. For decades after the Revolution it was often Spanish, or Mexican and struck to the same idea. People called it a [piece of eight](/history/silver/piece-of-eight). That was the coin, not a nickname for something else. Eight reales of silver made the dollar.",
      "Cut one, and the pieces had names a shopkeeper used. One real was an eighth of the dollar, twelve and a half cents, a bit. Two reales were a quarter, two bits. A half real was a sixteenth, six and a quarter cents. The stamp was foreign. The names were the ones a till already knew.",
      "Legal tender is narrower than a coin that passes. For a long time the United States treated this silver as money the law would recognize. This note is the day that recognition ended, and the smaller rates the offices used on the way out.",
    ],
  },
  {
    heading: "The dollar, named in Spanish silver",
    paragraphs: [
      "On **8 August 1786**, Congress adopted the dollar as the money unit of the United States and rooted it in that Spanish silver. The resolve fixed the dollar at 375 grains and 64 hundredths of a grain of fine silver. Fine silver is the pure metal inside the weight, not the whole coin with its alloy. The unit the United States chose already had a weight people could hold.",
      "That date is the start of the American name, not the start of the coin. The silver was already in pockets. Congress pointed at it and said this weight is the dollar. The card set into the short piece marks the same day. What this note follows is that 1786 line.",
    ],
    figure: {
      src: "/images/blog/foreign-silver-legal-tender-1857-aug-8-1786.jpg",
      alt: "August 8 card: in 1786 Congress adopts the dollar as the monetary unit, rooted in the Spanish silver piece of eight.",
      caption:
        "8 August 1786 — the dollar adopted, and rooted in the Spanish piece of eight.",
      credit:
        "Inline image from the GoldSilverHQ X Article on foreign silver losing legal tender.",
      width: 1968,
      height: 1008,
      layout: "breakout",
    },
  },
  {
    heading: "A coin that was already old",
    paragraphs: [
      "The piece of eight was already old. Mexico City struck it with two crowns and the sea between them, and on the other side the arms of Spain with an 8 beside the shield. A dollar of **1770** from that mint still reads. The date is under the waves. The 8 is by the shield. That 8 is the eight reales. A coin of that year was already old when Congress named the dollar, and people could still pass it.",
    ],
  },
  {
    heading: "The first American dollar, sized on the Spanish one",
    paragraphs: [
      "The first dollar coin the United States issued was sized on this Spanish coin. It was the Flowing Hair dollar, minted in **1794** and **1795**. Its size and its weight followed the Spanish dollar. The American piece was new. The measure it followed was not.",
    ],
    figure: {
      src: "/images/blog/foreign-silver-legal-tender-1857-flowing-hair.jpg",
      alt: "Flowing Hair silver dollar of 1794, Liberty with unbound hair and fifteen stars on the face, a small eagle in a wreath on the back.",
      caption:
        "The Flowing Hair dollar — minted in 1794 and 1795, sized and weighed on the Spanish dollar.",
      credit:
        "Inline image from the GoldSilverHQ X Article on foreign silver losing legal tender.",
      width: 1405,
      height: 1422,
      layout: "inset",
    },
  },
  {
    heading: "A weight written down in 1792",
    paragraphs: [
      "On **2 April 1792**, Congress had already defined that dollar as 371 and a quarter grains of pure silver, inside a coin of 416 grains. The number came from Spanish dollars then passing from hand to hand. Pure silver is the fine metal. The larger number is the coin as struck, alloy included, so the piece would hold together. The statute did not invent a new weight from a blank page. It measured coins that were already moving.",
      "A United States silver dollar dated **1843** shows Liberty seated, the date under her, and an eagle on the back with the words ONE DOL. The piece shown is a proof of that design — a carefully struck example of the type, not a shop price.",
      "**1786** and **1792** are not the same sentence. The first fixed the dollar at 375 grains and 64 hundredths of a grain of fine silver. The second defined it as 371 and a quarter grains of pure silver, inside a coin of 416 grains. Both come from Spanish silver then passing from hand to hand.",
    ],
  },
  {
    heading: "Foreign coin, written in as money",
    paragraphs: [
      "On **9 February 1793**, foreign gold and silver coins became legal tender at rates written into the statute. A Spanish milled dollar passed at one hundred cents if it still weighed at least seventeen pennyweights and seven grains, which is 415 grains. Its parts passed in proportion. A creditor who was offered that coin, at that weight, was being offered something the law called a dollar.",
      "Other foreign silver was on a clock. Three years after the mint began striking gold and silver, foreign gold coins, and foreign silver other than Spanish milled dollars and their parts, would cease to be legal tender. The Spanish dollar was the coin the law kept. One dated **1821** shows a king's head and an 8 for the eight reales.",
    ],
  },
  {
    heading: "Still on the books in 1843",
    paragraphs: [
      "It stayed on the books. On **3 March 1843**, Congress again set the currency of foreign gold and silver coins. The Mint's report the next year said the Spanish dollar of that older design, and the dollars of Mexico, Peru, and Bolivia, were current at one dollar if they were at least 897 thousandths fine and at least 415 grains. 897 thousandths is the share of silver in the alloy: 897 parts in a thousand. A light coin, or a coin that was not that fine, was not the dollar the report described.",
      "A dollar of the Mexican republic showed an eagle on a cactus and the name of the republic. The stamp is not the king's head of 1821, and it is not the Mexico City piece of 1770. The report still put it with the dollars of Peru and Bolivia when the fineness and the weight were there.",
      "Wear had lightened the small pieces. A two-reales coin was still the fourth of the dollar. At the government offices and the banks, the worn fractions were already being refused at those old names. A coin that had lost silver in a pocket was no longer the fraction a shop had been using. That refusal was already happening before Congress closed the book.",
    ],
  },
  {
    heading: "21 February 1857",
    paragraphs: [
      "On **21 February 1857**, the arrangement ended. That day's Coinage Act repealed every former act authorizing the currency of foreign gold or silver coins and declaring them a legal tender for debts. Spanish and Mexican silver dollars, pieces of eight, lost that standing with every other foreign gold or silver coin.",
      "The earlier statutes had said these coins were current, at stated weights and rates. The act of this day took those authorizations off the books. Foreign gold and foreign silver were in the same sentence. The Spanish and Mexican dollars did not keep the exception they had held since 1793.",
    ],
    figure: {
      src: "/images/blog/foreign-silver-legal-tender-1857-coinage-act-1857.jpg",
      alt: "Card stating that Spanish and Mexican silver dollars, pieces of eight, were U.S. legal tender until the Coinage Act of 21 February 1857.",
      caption:
        "21 February 1857 — the Coinage Act ends legal tender for foreign gold and silver coins.",
      credit:
        "Inline image from the GoldSilverHQ X Article on foreign silver losing legal tender.",
      width: 1200,
      height: 599,
      layout: "breakout",
    },
  },
  {
    heading: "What the offices could still take",
    paragraphs: [
      "The act still named what the offices could take in. At the Treasury and its offices, and at the post offices and the land offices, the fourth of a Spanish dollar or of a Mexican dollar, the piece of two reales, was receivable at twenty cents. The eighth, one real, at ten cents. The sixteenth, a half real, at five cents.",
      "Twenty was not twenty-five. Ten was not twelve and a half. Five was not six and a quarter. The old names were the cut of a dollar: a quarter, an eighth, a sixteenth. The rates the offices could use on the way out were lower. A two-reales piece that a shop had called a quarter was receivable at those offices at twenty cents. The eighth came in at ten, not at a bit. The sixteenth came in at five, not at six and a quarter.",
      "Once received, those coins were not to be paid out again. They were to be recoined at the mint. Taking them in was not the same as leaving them in circulation. The old stamp was not supposed to go back out over the counter.",
    ],
  },
  {
    heading: "Two years at the old names, in cents",
    paragraphs: [
      "For two years from the passage of the act, and no longer, the mint could pay out its new cents for those same pieces at the old names: twenty-five cents, twelve and a half, and six and a quarter. Then that rate closed. The cents were the new small ones. An **1858** Flying Eagle cent, dated inside that window, is the coin the mint could hand back. That mint window is not the office rate. The offices took the fractions at twenty, ten, and five, and did not pay the coins out again. The mint, for two years only, could hand back cents at the old names.",
      "The statute set no such price on the whole piece of eight. A foreign gold or silver coin was no longer legal tender for a debt. The fractions had a temporary rate. The whole dollar did not.",
    ],
  },
  {
    heading: "The dates in order",
    paragraphs: ["The silver was named, kept, and then released."],
    list: [
      "**8 August 1786.** Congress adopts the dollar and roots it in Spanish silver, at 375 grains and 64 hundredths of a grain of fine silver.",
      "**1770.** A Mexico City dollar of that year still shows the date under the waves and an 8 by the shield.",
      "**2 April 1792.** The dollar is 371 and a quarter grains of pure silver, inside a coin of 416 grains.",
      "**1794 and 1795.** The Flowing Hair dollar is the first dollar coin the United States issues, sized on the Spanish dollar.",
      "**9 February 1793.** Foreign gold and silver become legal tender at statutory rates. A Spanish milled dollar of at least 415 grains passes at one hundred cents. It is the foreign silver coin the law keeps.",
      "**3 March 1843.** Congress sets foreign gold and silver again. The next year's Mint report holds the older Spanish dollar, and the dollars of Mexico, Peru, and Bolivia, current at one dollar if they are at least 897 thousandths fine and at least 415 grains.",
      "**21 February 1857.** The Coinage Act repeals legal tender for foreign gold and silver coins. Offices may take the fractions at twenty, ten, and five cents, and may not pay them out again. For two years the mint may pay new cents at the old names.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "A shopkeeper could still be handed a Spanish dollar or a Mexican one. He did not have to take it as money. On **21 February 1857**, Congress stopped calling it legal tender.",
      "Eight reales were still eight reales. What changed was the duty. A creditor no longer had to take the Spanish or Mexican dollar. The small pieces could still be turned in, at the rates the act wrote down, and then recoined. The whole piece of eight had no such price.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2106666104315695104).",
    ],
  },
];

/** Blog: 1792 Philadelphia mint and the first U.S. silver dollars. Longer than the X Article. */
const philadelphiaMint1792: Section[] = [
  {
    heading: "",
    paragraphs: [
      "For years after the Revolution, a silver dollar in an American pocket was usually Spanish. A shopkeeper knew the [piece of eight](/history/silver/piece-of-eight) by its weight. Congress wanted a coin struck in a building the United States owned, with the silver inside it fixed by law.",
      "The want is two facts, and they are easy to fold into one. A building the country owned is a mint, not a foreign workshop and not a private press. Silver fixed by law is a weight written down, so the coin is a measure and not only a name. The Spanish dollar already had a weight a shopkeeper trusted. The statute was a decision to strike an American coin to a stated weight in an American house.",
    ],
  },
  {
    heading: "A weight, not a name",
    paragraphs: [
      "That law passed on **2 April 1792**. It put a mint in Philadelphia and defined the dollar as a weight, not a name. Each dollar was to hold 371 and a quarter grains of pure silver, inside a coin of 416 grains. The rest was copper, so the piece would survive a pocket. Hold one, and you were holding the money.",
      "Pure silver is the fine metal: 371 and a quarter grains of it. The coin of 416 grains is that silver plus the copper that makes a piece strong enough to pass from hand to hand. The difference is not a second dollar. It is the alloy. The statute's claim is plain. The dollar is the weight of silver inside the coin. The name on the face is how you recognize it. The metal is what you are holding.",
    ],
    figure: {
      src: "/images/blog/philadelphia-mint-1792-mint-philadelphia.jpg",
      alt: "Colorized photograph of the first U.S. Mint in Philadelphia, a three-story brick building with a chimney, on a street corner.",
      caption: "The first U.S. Mint, Philadelphia. Colorized.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the first United States mint.",
      width: 1024,
      height: 1008,
      layout: "breakout",
    },
  },
  {
    heading: "An astronomer, not a politician",
    paragraphs: [
      "George Washington did not hand the mint to a politician. He named David Rittenhouse, the clockmaker and astronomer who had built his own instruments and measured the sky from outside Philadelphia. The card set with that paragraph dates the appointment to **13 April 1792**, and calls him the first director of the mint.",
    ],
    figure: {
      src: "/images/blog/philadelphia-mint-1792-rittenhouse-1.jpg",
      alt: "Card for 13 April 1792, when Washington appointed David Rittenhouse the first director of the United States Mint, beside a portrait of Rittenhouse.",
      caption:
        "13 April 1792 — Washington appoints David Rittenhouse, on the card embedded in the X Article.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the first United States mint.",
      width: 988,
      height: 1199,
      layout: "inset",
    },
  },
  {
    heading: "",
    paragraphs: [
      "The other picture in that pair is the painted portrait the note returns to at his death. White hair, a telescope beside him, one hand on a sheet of figures. Charles Willson Peale painted him in **1796**. The article sets the painting here, next to the appointment, and names the painter later.",
    ],
    figure: {
      src: "/images/blog/philadelphia-mint-1792-rittenhouse-2.jpg",
      alt: "Painted portrait of David Rittenhouse, white-haired, seated at a table with papers, a telescope beside him.",
      caption:
        "David Rittenhouse — the portrait Charles Willson Peale painted in 1796, telescope and figures beside him.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the first United States mint.",
      width: 959,
      height: 1199,
      layout: "inset",
    },
  },
  {
    heading: "A brick house on Seventh Street",
    paragraphs: [
      "Rittenhouse took the post in **1792**. On **31 July** he laid the cornerstone of a plain three-story brick house on Seventh Street, between Market and Arch. Offices faced the street. The furnaces and the presses sat in rooms at the back. It could have been any house on the block. It was the first mint the country had.",
      "The cornerstone date is **31 July 1792**. The law that created the mint was **2 April**. The appointment card says **13 April**. Three dates, one summer: a statute, a director, a stone in a wall. Nothing in that sequence says the coins were already in the street.",
    ],
  },
  {
    heading: "Copper first",
    paragraphs: [
      "Copper came out first. Cents and half cents were struck in **1793**. A silver dollar was a harder job. The mint needed dies cut deep enough for a coin as wide as the Spanish one, and it needed an engraver who could sink them.",
      "A cent is a small disc. A dollar as wide as the Spanish piece is a broad disc, and the die has to bite that width. The mint had a house in 1792 and copper coins in 1793. The dollar waited on the die.",
    ],
  },
  {
    heading: "The man who cut the steel",
    paragraphs: [
      "Robert Scot was that engraver. Born in Edinburgh, he had already cut plates in America for paper money, maps, and portraits. On **23 November 1793**, he became chief engraver. The early dies were his work: steel sunk by hand, one punch and one line at a time.",
      "A plate for paper is a surface cut to print. A die for a coin is steel sunk so a press can drive the design into metal. Scot arrived with the hand for that cutting. The office date in the note is **23 November 1793**. The card embedded after that paragraph marks **2 October 1745** as his birth, and calls him the first chief engraver.",
    ],
    figure: {
      src: "/images/blog/philadelphia-mint-1792-scot-1.jpg",
      alt: "2 October card marking 1745, the birth of Robert Scot in Edinburgh, later chief engraver of the United States Mint.",
      caption:
        "2 October 1745 — Robert Scot is born in Edinburgh, on the card embedded in the X Article.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the first United States mint.",
      width: 1200,
      height: 608,
      layout: "breakout",
    },
  },
  {
    heading: "",
    paragraphs: [
      "The same embed sets the coin beside the birthday. One picture is the face Scot cut for the dollar. The other is the back.",
    ],
  },
  {
    heading: "",
    paragraphs: [
      "Liberty's hair is loose. The date is under the neck. On the back, the words run around the eagle.",
    ],
  },
  {
    heading: "Liberty, unbound",
    paragraphs: [
      "For the dollar he cut a head of Liberty with her hair loose. Collectors later named that look Flowing Hair. It is not a picture of a real woman. It is liberty with her hair unbound, ringed by fifteen stars, one for each state then in the Union. On the back he put a small eagle inside a wreath, and the words UNITED STATES OF AMERICA.",
      "The name came later. The article is careful about that. Scot cut a head. Collectors, afterward, called the hair flowing. Nothing in the design is a portrait of a person who sat for it. Fifteen stars is a count of states, not a decoration added for balance. The back is a small eagle in a wreath, and the country's name. That is the whole of what the note claims for the die.",
    ],
  },
  {
    heading: "A press one size too small",
    paragraphs: [
      "The press could not quite do what the die asked. The biggest screw press in the house still could not strike a coin that wide hard enough in a single blow. On **15 October 1794**, chief coiner Henry Voigt turned over 1,758 silver dollars. They went to Rittenhouse. They were the first silver dollars the United States had minted. The strike was soft, and dollar coinage stopped. The mint put its silver into half dollars instead.",
      "A screw press drives the die into the blank by turning a screw. One blow is one strike. A coin as wide as the Spanish dollar asked for more force than that press could put into a single turn, and the weakness stayed in the metal. Soft, here, is not a judgment of the design. It is the article's word for a strike that did not fully take. Voigt's delivery is a count and a date: **1,758** dollars, **15 October 1794**, handed to the director. Then dollar coinage stopped. The silver did not sit idle. It went into half dollars, a smaller piece the press could finish.",
    ],
    figure: {
      src: "/images/blog/philadelphia-mint-1792-flowing-hair-1794-1.jpg",
      alt: "1794 Flowing Hair silver dollar, Liberty with unbound hair and the date under her neck, the first dollar the United States minted.",
      caption:
        "1794 — the Flowing Hair dollar. On 15 October, Henry Voigt turned over 1,758 of them.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the first United States mint.",
      width: 1405,
      height: 1422,
      layout: "inset",
    },
  },
  {
    heading: "",
    paragraphs: [
      "The second picture in that embed is the other side of the coin the card is talking about: the first dollars, struck at the Philadelphia house, 1,758 of them on that first day of dollar coinage.",
    ],
    figure: {
      src: "/images/blog/philadelphia-mint-1792-flowing-hair-1794-2.jpg",
      alt: "Reverse of the 1794 silver dollar shown with the note on the first United States dollars.",
      caption: "The reverse shown with the 1794 dollar in the X Article.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the first United States mint.",
      width: 375,
      height: 372,
      layout: "inset",
    },
  },
  {
    heading: "One of them is in the Smithsonian",
    paragraphs: [
      "One of them is in the Smithsonian. The date, **1794**, is under Liberty's neck. The loose hair is there. So is the weakness the press left in the metal: Scot's die never fully bit. People at the time could see it. The 1,758 pieces were specimens, not a river of new coin. Over the years a great many were melted. A 1794 dollar you can still hold is scarce.",
      "A specimen, in the article's word, is an example, not a flood of coins filling every shop. People at the time could see that the die had not fully bitten. Melting, over the years, took a great many of the 1,758. Scarce means a 1794 dollar you can still hold. It is not a claim about a price.",
    ],
  },
  {
    heading: "Who stayed, and who left",
    paragraphs: [
      "Rittenhouse was already sick. He left the mint in **1795** and died in **June 1796**. That is the year Peale painted him, white-haired, a telescope beside him, one hand on a sheet of figures. Scot stayed at the bench until **1823**. The brick house on Seventh Street struck the nation's coin until a larger mint opened in **1833**.",
      "Rittenhouse was gone from the office in 1795, and dead the next June. Scot was still cutting in 1823. The same brick building kept striking until 1833, when a larger mint opened. The article keeps those dates apart.",
    ],
  },
  {
    heading: "The dates in order",
    paragraphs: ["Statute, house, copper, then a soft silver dollar."],
    list: [
      "**2 April 1792.** Congress puts a mint in Philadelphia and defines the dollar as 371 and a quarter grains of pure silver, inside a coin of 416 grains. The rest is copper.",
      "**13 April 1792.** The card in the article dates Washington's appointment of David Rittenhouse, clockmaker and astronomer, as the first director.",
      "**31 July 1792.** Rittenhouse lays the cornerstone of a three-story brick house on Seventh Street, between Market and Arch. Offices in front. Furnaces and presses in the back.",
      "**1793.** Cents and half cents are struck. On 23 November, Robert Scot becomes chief engraver. The card beside that fact marks his birth as 2 October 1745, in Edinburgh.",
      "**15 October 1794.** Chief coiner Henry Voigt turns over 1,758 silver dollars to Rittenhouse. They are the first silver dollars the United States has minted. The strike is soft. Dollar coinage stops. Silver goes into half dollars.",
      "**1795 and June 1796.** Rittenhouse leaves the mint, then dies. Peale paints him that year. Scot stays until 1823. The brick house strikes coin until a larger mint opens in 1833.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "Nothing about the start looked grand. An astronomer, a Scotsman cutting steel, a press one size too small, a doorway on an ordinary street. What came off that press on an October afternoon was still a piece of silver of a known weight, with the name of a country that had decided to mint its own.",
      "Known weight is the 1792 sentence: 371 and a quarter grains of pure silver, in a coin of 416 grains. The name is the one Scot cut into the back, around a small eagle in a wreath. The afternoon is **15 October 1794**, and the count is 1,758. The press was too small for a clean blow. The coins were still silver of a stated weight, with the country's own stamp. A brick house, and a dollar you could hold.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2106665525073854464).",
    ],
  },
];

/** Blog: 5 October 1551 — Edward VI's Tower indenture returns silver near sterling. Longer than the X Article. */
const edwardVi1551Silver: Section[] = [
  {
    heading: "",
    paragraphs: [
      "On **5 October 1551**, inside the walls of the Tower of London, the men who ran the royal mint signed a new agreement with the crown. The paper was dry. It was full of carats, ounces, and pennyweights. It also ended seven years in which England's kings had quietly been making their coins out of less and less silver.",
      "That agreement is a mint indenture. The crown sets the metal a coin must carry. The officers who run the presses bind themselves to strike it that way. A carat is the gold measure in this paper. Ounces and pennyweights are the silver measures. Together they are the recipe for the piece.",
      "Those seven years run from the first cut in the silver to this October day. A shilling still carried its old name. The silver inside it did not stay the same.",
    ],
  },
  {
    heading: "A boy king, and his father's coins",
    paragraphs: [
      "The king was Edward VI. He was thirteen, a week short of his fourteenth birthday, and he had inherited the mess from his father.",
      "Thirteen, and a week short of fourteen, is his age on this October day. The earlier standard was his father's. The coins already in people's purses were the ones that mint had been filling with copper. The painting set with him is Edward VI, painted by William Scrots around **1550**.",
    ],
    figure: {
      src: "/images/blog/edward-vi-1551-silver-edward-portrait.jpg",
      alt: "Portrait of Edward VI as a boy, in an embroidered crimson doublet, white collar, and black cap with a white feather, painted by William Scrots around 1550.",
      caption: "Edward VI, painted by William Scrots around 1550.",
      credit:
        "Inline image from the GoldSilverHQ X Article on Edward VI putting silver back into the coin.",
      width: 623,
      height: 623,
      layout: "inset",
    },
  },
  {
    heading: "Palaces, two wars, and an empty fortune",
    paragraphs: [
      "Henry VIII had spent heavily on palaces and even more heavily on war with France and Scotland. By the early **1540s** the fortune his own father had piled up was gone. The mint offered a way out.",
      "Palaces are the buildings. The wars named beside them are with France and with Scotland, and that spending is the heavier of the two. The fortune was the pile Henry's own father had left. By the early 1540s it was gone. What the crown still had, as a tool, was the mint.",
    ],
  },
  {
    heading: "Sterling, then the first cut",
    paragraphs: [
      "A coin was supposed to carry its value in its metal. For centuries English silver coins had been sterling, 925 parts silver in every 1,000, the rest copper for strength. From **1544** Henry's mint began cutting that silver and filling the gap with copper, while the face value stayed the same. Every pound of silver could now be stretched into more coins, and the crown kept the difference.",
      "Sterling is that old recipe: 925 parts silver in every 1,000, and copper for the rest, so the coin holds its shape in a purse. From 1544 a coin that said twelve pence still said twelve pence, and it held less silver than the old piece of that name. A pound of silver, mixed with more copper, made more coins. The crown kept the difference.",
    ],
  },
  {
    heading: "Three quarters, then half, then a third",
    paragraphs: [
      "The cuts kept coming. Silver went to three parts in four, then half, then a third. Gold slipped too, from about 23 carats down to 20.",
      "Each step is less silver in the same kind of coin. Gold moved from about 23 carats down to 20. About belongs to the 23. Twenty-four carats would be pure gold. Twenty-three is a small step under pure. Twenty is a larger step under it.",
    ],
  },
  {
    heading: "Old Coppernose",
    paragraphs: [
      "The shilling, a twelve-pence coin that people of the time also called a testoon, showed the trick most plainly. Its thin silver skin wore off fastest on the highest point of the design, the king's nose. Copper glowed through, and Henry got the nickname that has followed him ever since: Old Coppernose.",
      "A testoon and a shilling are the same coin here: twelve pence on the face. Wear takes the high points first. On Henry's portrait the high point was the nose. When the silver skin there was gone, copper showed through. Old Coppernose names the king by that coin.",
    ],
    figure: {
      src: "/images/blog/edward-vi-1551-silver-testoon.jpg",
      alt: "Henry VIII's debased silver shilling, the testoon, with a crowned bearded profile facing right.",
      caption: "Henry VIII's debased shilling, the testoon.",
      credit:
        "Inline image from the GoldSilverHQ X Article on Edward VI putting silver back into the coin.",
      width: 1200,
      height: 1200,
      layout: "inset",
    },
  },
  {
    heading: "The debasement outlived Henry",
    paragraphs: [
      "Henry died in **1547**. The debasement did not die with him. The men governing for the boy king needed money too. They improved the gold a little and kept squeezing the silver, until early in **1551** a new shilling held only a quarter silver.",
      "Debasement is that cutting: less fine metal, the same face. Henry's death left it standing. The men governing in Edward's name improved the gold a little and kept squeezing the silver. Early in 1551 a new shilling held only a quarter silver, below the third already reached.",
    ],
  },
  {
    heading: "A pretty little shilling",
    paragraphs: [
      "The preacher Hugh Latimer had already said what ordinary people thought. Preaching in front of the young king in **March 1549**, he said:",
      "\"We have now a pretty little shilling, indeed a very pretty one. I have but one, I think, in my purse, and the last day I had put it away almost for an old groat.\"",
      "A groat was a fourpenny piece. Latimer's joke was that the new twelve-pence shilling looked so poor he had nearly handed it over as a coin worth a third as much. \"The fineness of the silver I cannot see,\" he added. He later complained that he had been accused of speaking seditiously for it.",
      "March 1549 comes before this indenture. A groat is four pence and a shilling is twelve, so four is a third of twelve. Fineness is the share of silver. He said he could not see it.",
    ],
  },
  {
    heading: "Good coins in chests",
    paragraphs: [
      "Prices had been climbing all through these years, and people treated the new coins with suspicion. Older, better coins tended to stay in chests rather than in shops.",
      "The better coins, closer to the old sterling, tended to stay in chests. The poorer silver is what still went from hand to hand.",
    ],
  },
  {
    heading: "Nine pence, then six",
    paragraphs: [
      "By **1551** the council, led by John Dudley, Earl of Warwick, decided the game was over. That year it cut the official value of the base shilling twice, first to nine pence and then to six. People holding those coins took the loss.",
      "Cutting the official value added no silver to the coin. It changed the number the law would treat the coin as. Twelve pence became nine, then six. Nine is three-quarters of twelve. Six is half. The metal in the hand was the same metal. Holders of the base shilling took the loss.",
    ],
  },
  {
    heading: "A commission, then an indenture",
    paragraphs: [
      "Then came the new standard, set out in a commission dated **1 October** and the Tower indenture of **5 October**.",
      "The commission is dated 1 October. The indenture is 5 October, inside the Tower. One paper states the standard. The other binds the mint to strike it.",
    ],
  },
  {
    heading: "Eleven ounces, and nearly pure gold",
    paragraphs: [
      "Silver went back to 11 ounces 1 pennyweight fine. Put plainly, out of every twelve ounces of coin metal, a little over eleven were pure silver, about 92 parts in 100, a hair under the old sterling. Gold went back to nearly pure, 23 carats 3½ grains, for a heavy sovereign worth thirty shillings. Alongside it came a sovereign of 22-carat \"crown gold\", a slightly harder alloy, worth twenty shillings.",
      "Old sterling was 925 parts silver in every 1,000. The new line is about 92 parts in 100, a hair under that. Gold at 23 carats 3½ grains is the fineness named for a heavy sovereign worth thirty shillings. The second sovereign is 22-carat crown gold, a slightly harder alloy, worth twenty shillings. The gold coin set with that standard is a half sovereign of Edward VI.",
    ],
    figure: {
      src: "/images/blog/edward-vi-1551-silver-half-sovereign.jpg",
      alt: "Gold half sovereign of Edward VI, the young king facing and crowned on one side, a crowned shield on the other.",
      caption: "A gold half sovereign of Edward VI.",
      credit:
        "Inline image from the GoldSilverHQ X Article on Edward VI putting silver back into the coin.",
      width: 1200,
      height: 964,
      layout: "inset",
    },
  },
  {
    heading: "The first silver crown",
    paragraphs: [
      "The new silver came in new sizes. There was a half crown, a shilling and a sixpence, and soon a threepence. Biggest of all was a five-shilling piece called the crown. It was the first crown England ever struck in silver; until then the name had belonged to a gold coin. On one side the boy king rides an armored horse. Under the horse, in the plain numbers we still write today, is the date: **1551**.",
      "Soon is the word on the threepence. The largest piece is the crown, five shillings, and the first crown England struck in silver. Until then that name had belonged to a gold coin. Under the horse the date is 1551, in plain numerals.",
    ],
    figure: {
      src: "/images/blog/edward-vi-1551-silver-silver-crown.jpg",
      alt: "Edward VI's silver crown of 1551, the king in armor on horseback with the date under the horse, and a crowned shield on the other side.",
      caption: "Edward VI's silver crown, dated 1551.",
      credit:
        "Inline image from the GoldSilverHQ X Article on Edward VI putting silver back into the coin.",
      width: 1200,
      height: 1200,
      layout: "inset",
    },
  },
  {
    heading: "What the indenture left standing",
    paragraphs: [
      "The repair was not complete. The smallest change, pennies and halfpennies, stayed base. Old copper-heavy shillings kept passing from hand to hand at their reduced rate. Edward died in **1553**, at fifteen. It took his half-sister Elizabeth's great recoinage of **1560–61** to call the last of the base coins in, stamp a greyhound or a portcullis on them to mark their new, lower values, and melt them down.",
      "Pennies and halfpennies stayed on the poor mix. The old copper-heavy shillings kept passing at the reduced rate. Edward died in 1553, at fifteen. The calling-in waited for Elizabeth. In 1560–61 the last base coins were called in, stamped with a greyhound or a portcullis to mark their new, lower values, and melted.",
    ],
  },
  {
    heading: "The dates in order",
    paragraphs: ["The silver was cut, called down, and then put back."],
    list: [
      "**1544.** Henry's mint begins cutting silver and filling the gap with copper. The face value stays the same. English silver had been sterling: 925 parts in every 1,000.",
      "**The cuts that follow.** Silver goes to three parts in four, then half, then a third. Gold slips from about 23 carats down to 20. The testoon wears through at the king's nose.",
      "**1547.** Henry dies. The men governing for Edward improve the gold a little and keep squeezing the silver.",
      "**March 1549.** Hugh Latimer, preaching before the young king, says he had almost put his shilling away as an old groat.",
      "**Early 1551.** A new shilling holds only a quarter silver. The council under John Dudley, Earl of Warwick, cuts that base shilling to nine pence, then to six.",
      "**1 October and 5 October 1551.** A commission, then the Tower indenture. Silver returns to 11 ounces 1 pennyweight fine. A heavy sovereign of 23 carats 3½ grains is worth thirty shillings. A 22-carat crown-gold sovereign is worth twenty shillings. The silver crown, the first struck in silver, carries 1551 under the horse.",
      "**1553.** Edward dies at fifteen. Pennies, halfpennies, and the old base shillings are still in circulation at the reduced rate.",
      "**1560–61.** Elizabeth's recoinage calls in the last base coins, stamps a greyhound or a portcullis on them, and melts them down.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "The turn came on that October day in **1551**. A boy king's mint once again put the silver back into the shilling, and stamped the year on the coin for anyone to see.",
      "The shilling of the new standard was silver again: 11 ounces 1 pennyweight fine, about 92 parts in 100, a hair under sterling. The year under the horse was 1551.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2107028037153804288).",
    ],
  },
];

/** Blog: 7 October 1862 — Bannock City, later Idaho City, runs on gold dust. Longer than the X Article. */
const idahoCity1862GoldDust: Section[] = [
  {
    heading: "",
    paragraphs: [
      "On **7 October 1862**, a party of miners laid out a town beside a creek in the mountains of what is now southern Idaho. They called it Bannock City. Within about a year it had more people than Portland, Oregon, and most of them paid for their flour, boots, and whiskey with a pinch of gold.",
      "Laid out means the streets and lots were marked. The creek is not named. The payment is the fact that matters: a pinch of gold, not a paper note and not a minted coin, settled the bill for flour, boots, and whiskey.",
    ],
  },
  {
    heading: "The gravel, two months earlier",
    paragraphs: [
      "The gold had turned up two months earlier. On **2 August**, prospectors led by George Grimes and Moses Splawn found rich gravel in the Boise Basin, a bowl of forested hills northeast of today's city of Boise. Grimes was killed in the hills within days. The others carried their gold back to Walla Walla, in Washington Territory, and that fall they returned with a much bigger party.",
      "Rich gravel means loose gold already in the creek beds. Walla Walla is where they carried the news, and the bigger party is the one that came back that fall.",
    ],
  },
  {
    heading: "A week of prospecting, then a town",
    paragraphs: [
      "The newcomers did well. A week of prospecting brought in $2,000, and most men could count on $8 to $20 a day. On **7 October**, J. Marion More, one of the discovery party, founded the town.",
      "The $2,000 is one week's take for the party. The $8 to $20 is what most men could count on in a day. More is named as one of the discovery party.",
    ],
  },
  {
    heading: "Winter, flour sacks, and rockers",
    paragraphs: [
      "By December a full rush was on, and winter did not stop it. Men packed gravel in flour sacks down to whatever water still ran and washed it in rockers, wooden boxes rocked like a cradle so the heavy gold settled out. By the end of **January 1863**, some 4,000 miners were in the basin.",
      "A rocker is that wooden box. Rock it, and the heavy gold stays while lighter sand washes on. Flour sacks are how they carried the gravel to water that had not frozen. Some 4,000 is the count given for the end of January. The picture with that winter is an illustration of men at rockers beside a half-frozen creek. The article marks it as an illustration, not a photograph from 1862.",
    ],
    figure: {
      src: "/images/blog/idaho-city-1862-gold-dust-rockers-1862.jpg",
      alt: "Illustration of miners in winter coats working wooden rockers beside a half-frozen creek in a snowy mountain basin.",
      caption:
        "Miners working rockers beside a half-frozen creek in the Boise Basin, winter 1862. AI-generated illustration.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the Idaho boomtown that ran on gold dust.",
      width: 2048,
      height: 1152,
      layout: "breakout",
    },
  },
  {
    heading: "Idaho City, and a larger town than Portland",
    paragraphs: [
      "In **March 1863** Congress created Idaho Territory, and that December the town was renamed Idaho City, so it would stop being confused with Bannack, another gold camp in what is now Montana. By then more than 6,000 people lived there. Idaho City had passed Portland as the largest community in the Pacific Northwest.",
      "March is the territory. December 1863 is the new name. Bannack, spelled with an a, is the other camp. Bannock City, with an o, is this one. More than 6,000 is the count the account gives for the renamed town, and that count is what put it ahead of Portland. The street in the picture is Main Street around 1920, long after the rush had faded.",
    ],
    figure: {
      src: "/images/blog/idaho-city-1862-gold-dust-main-street-1920.jpg",
      alt: "Colorized photograph of a wide dirt main street in Idaho City lined with wooden false-front buildings and a few horses.",
      caption:
        "Main Street in Idaho City around 1920, long after the rush had faded. University of Washington Libraries (public domain), colorized.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the Idaho boomtown that ran on gold dust.",
      width: 767,
      height: 436,
      layout: "breakout",
    },
  },
  {
    heading: "Gold dust, not greenbacks",
    paragraphs: [
      "What they mined was placer gold: loose flakes and grains that streams had worn out of the rock and buried in their gravel. Washed and dried, it was called gold dust, and in Idaho City the dust was the money.",
      "The paper \"greenbacks\" the Union had begun printing in **1862** to pay for the Civil War were trusted less than gold. So every banker, storekeeper, and saloon kept a small brass balance on the counter, and customers carried their dust in buckskin pouches closed with a drawstring. Thomas Donaldson, who came to Boise as a federal land officer in **1869**, described how a purchase went. The [greenbacks and the Civil War](/history/america/greenbacks-civil-war) are that paper.",
      "Placer gold is the loose metal in the gravel, not a vein. Washed and dried, it is dust. A balance is a small scale. A drawstring pouch is how a customer carried it. Donaldson is a witness from 1869, a federal land officer in Boise, writing about a counter that was already the town's habit.",
    ],
  },
  {
    heading: "Blow on the pan",
    paragraphs: [
      "\"The buyer or weigher turned the dust into the pans of the scales and then blew smartly on the mass to weed out all valueless light stuff.\"",
      "Dishonest weighers, he added, blew harder than they needed to, so bits of the seller's gold scattered off the pan. The scales usually sat on a scrap of carpet. Donaldson saw one strip, about fifteen inches square, give up nearly $100 in gold that had fallen or blown off the pans in a single year.",
      "The blow is the step that separates dust from grit. A harder blow is the cheat: gold leaves the pan with the grit. The carpet is where that gold landed. Fifteen inches square, and nearly $100 in one year, is the strip Donaldson saw. The illustration with the scales shows dust on a brass pan at a store counter. The article marks that picture as an illustration.",
    ],
    figure: {
      src: "/images/blog/idaho-city-1862-gold-dust-dust-on-scale.jpg",
      alt: "Illustration of a gloved hand pouring gold dust onto a brass balance scale on a wooden store counter.",
      caption:
        "Gold dust on the scale at an Idaho City store counter. AI-generated illustration.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the Idaho boomtown that ran on gold dust.",
      width: 2048,
      height: 1152,
      layout: "breakout",
    },
  },
  {
    heading: "The same counter, a generation later",
    paragraphs: [
      "The next picture is not Idaho City. It is a store counter in Dawson, Yukon, in **1899**. A customer's dust goes onto a brass scale. The article's point is that Idaho City's counters had worked the same way a generation earlier.",
      "Dawson is the later camp. 1899 is a generation after 1862. The photograph is by Larss and Duclos. The comparison is the article's: same gesture, dust onto a brass scale, on a counter.",
    ],
    figure: {
      src: "/images/blog/idaho-city-1862-gold-dust-dawson-gold-dust.jpg",
      alt: "Colorized 1899 photograph of a man in a shop pouring gold dust from a pouch onto a brass scale while another man watches.",
      caption:
        "Paying with Gold Dust: a customer's dust goes onto the brass scale at a store counter in Dawson, Yukon, in 1899. Idaho City's counters had worked the same way a generation earlier. Larss & Duclos, University of Washington Libraries (public domain), colorized.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the Idaho boomtown that ran on gold dust.",
      width: 768,
      height: 630,
      layout: "breakout",
    },
  },
  {
    heading: "Less than the mint's price for pure gold",
    paragraphs: [
      "Dust was never worth the full price of gold. The U.S. Mint paid $20.67 for an ounce of pure gold, but creek gold came mixed with silver and grit. Donaldson recalled that dust was accepted at $16 an ounce, and the silvery dust from the Owyhee mines to the southwest at only $10. Greenbacks were taken at 75 to 80 cents on the dollar against gold coin, and from **1863 to 1868** territorial taxes were collected in gold coin or its equivalent.",
      "$20.67 is pure gold at the mint. $16 is this creek dust, and $10 is the silvery Owyhee dust to the southwest. A greenback dollar was taken as less than a gold-coin dollar.",
    ],
  },
  {
    heading: "Bogus dust",
    paragraphs: [
      "A money you weigh invites cheating. Crooks stretched their dust with particles of iron and lead, and fake dust was common enough to get its own name: \"bogus.\" Local legend says Bogus Basin, in the hills above Boise, is named for a gang of counterfeiters who worked there. Merchants answered by raising their prices.",
      "Iron and lead are the metals the account names in the stretched dust. \"Bogus\" is the name it gives that fake dust. The basin's name is given as local legend, not as a record that has been proved, and this note keeps it as legend. Raising prices is how merchants answered a money they weighed by hand.",
    ],
  },
  {
    heading: "Ditches, a nozzle, and fires after dark",
    paragraphs: [
      "None of it slowed the digging. Miners dug some eighty miles of ditches to bring water to their claims, and near town a hydraulic giant, a big metal nozzle that blasted gravel banks apart with water from a high ditch, was already at work. In the spring of **1864**, five or six hundred new miners arrived every week. Crews worked day and night while the snowmelt lasted, and from Idaho City you could see more than thirty fires burning on the claims after dark.",
      "Eighty miles is the ditch figure. A hydraulic giant is the nozzle. The water comes from a high ditch, so the force is the height of that ditch. Five or six hundred new miners a week is the spring of 1864. More than thirty fires is what you could see from town after dark, while the snowmelt lasted. The photograph of water jets is Idaho City around 1920, the same kind of work, years after that first spring.",
    ],
    figure: {
      src: "/images/blog/idaho-city-1862-gold-dust-hydraulic-1920.jpg",
      alt: "Colorized photograph of placer miners directing jets of water from a large metal nozzle into a gravel bank at Idaho City.",
      caption:
        "Placer mining with water jets at Idaho City, around 1920. Public domain, colorized.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the Idaho boomtown that ran on gold dust.",
      width: 1536,
      height: 960,
      layout: "breakout",
    },
  },
  {
    heading: "An assay office in Boise",
    paragraphs: [
      "Every ounce still had to be valued somewhere, and for years the dust went out by express and steamer to the mint in San Francisco. In **1869** Congress voted $75,000 for a federal assay office in Boise, where the government melted miners' gold, tested how pure it was, and put an honest value on it. It opened in **1872**.",
      "Express and steamer is the route to San Francisco before Boise had its own office. $75,000 is the sum Congress voted in 1869. An assay office melts the gold and tests how pure it is. The office opened in 1872. The picture is an 1884 lithograph of that building on Main Street in Boise.",
    ],
    figure: {
      src: "/images/blog/idaho-city-1862-gold-dust-assay-office.jpg",
      alt: "Colorized 1884 lithograph of the United States Assay Office, a two-story building with a flag, on a Boise street with horses and wagons.",
      caption:
        "The U.S. Assay Office on Main Street in Boise, in an 1884 lithograph. Public domain, colorized.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the Idaho boomtown that ran on gold dust.",
      width: 1664,
      height: 1200,
      layout: "breakout",
    },
  },
  {
    heading: "The easy gold, and the first winter",
    paragraphs: [
      "By then the easy gold in the creeks was mostly gone. But in that first winter after **7 October 1862**, the town's wealth moved around in buckskin bags, and every purchase ended the same way: a little pile of gold on a brass pan, and someone leaning in to blow.",
      "\"By then\" is 1872, when the assay office opened. The first winter is the one after the town was laid out: buckskin bags, a brass pan, and someone leaning in to blow.",
    ],
  },
  {
    heading: "The dates in order",
    paragraphs: ["The find, the town, the dust on the counter, and the office that came later."],
    list: [
      "**2 August 1862.** Grimes and Splawn find rich gravel in the Boise Basin. Grimes is killed in the hills within days. The others carry the gold to Walla Walla.",
      "**7 October 1862.** The party lays out Bannock City. J. Marion More, of the discovery party, founds the town. A week of prospecting had brought in $2,000. Most men could count on $8 to $20 a day.",
      "**December 1862.** A full rush is on. Men wash gravel in rockers wherever water still runs.",
      "**End of January 1863.** Some 4,000 miners are in the basin.",
      "**March 1863.** Congress creates Idaho Territory.",
      "**December 1863.** The town is renamed Idaho City, so it will not be confused with Bannack. More than 6,000 people live there. It has passed Portland.",
      "**1863 to 1868.** Territorial taxes are collected in gold coin or its equivalent. Greenbacks are taken at 75 to 80 cents on the dollar against gold coin.",
      "**1869.** Donaldson is in Boise as a federal land officer, and he describes the scales, the blow, and a carpet that gave up nearly $100 in a year. The same year, Congress votes $75,000 for an assay office in Boise.",
      "**Spring 1864.** Five or six hundred new miners arrive every week. Some eighty miles of ditches are in use, and a hydraulic giant is already at work near town.",
      "**1872.** The assay office opens. The easy gold in the creeks is mostly gone.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "For that first winter the money was the dust itself. You carried it in a pouch, someone else weighed it, and a breath decided how much grit left the pan.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2107770779764961280).",
    ],
  },
];

/** Blog: Coinage Act of 1792, Section 19, and the later exit of silver from the coin. Longer than the X Article. */
const coinageAct1792Section19: Section[] = [
  {
    heading: "",
    paragraphs: [
      "In the spring of **1792**, Congress wrote a death sentence into a law about money. The crime was not treason or murder. It was shaving the silver out of the nation's coins.",
      "A death sentence in a coinage statute is the fact. The crime named at the start is shaving silver out of the coins. Treason and murder are the crimes it was not.",
    ],
  },
  {
    heading: "Back almost eighteen centuries",
    paragraphs: [
      "To see why the lawmakers were that harsh, you have to go back almost eighteen centuries, to Rome. The coin that starts the story is the denarius.",
      "Almost eighteen centuries before 1792 is the distance the article gives. The [Roman denarius](/history/ancient/rome-denarius-aureus) is the silver coin that distance points to.",
    ],
    figure: {
      src: "/images/blog/coinage-act-1792-section-19-denarius-octavian.jpg",
      alt: "Silver denarius of Octavian, later Augustus, showing a bare-headed profile on one side and a standing figure on the other.",
      caption:
        "Silver denarius of Octavian, later Emperor Augustus. The Metropolitan Museum of Art (CC0).",
      credit:
        "Inline image from the GoldSilverHQ X Article on the death penalty for debasing the coin.",
      width: 495,
      height: 417,
      layout: "inset",
    },
  },
  {
    heading: "A coin that was the metal",
    paragraphs: [
      "The denarius was Rome's everyday silver coin. It paid soldiers, settled market debts, and carried the emperor's face to every corner of the empire. Under Augustus, a denarius was about 95 to 98 percent pure silver. If you held one, you held the metal itself.",
      "Everyday means soldiers' pay and market debts, not a rare piece kept in a box. The emperor's face is what traveled with the coin. About 95 to 98 percent pure is the figure given for a denarius under Augustus. The metal itself is the point of that percentage: the coin and the silver were nearly the same thing.",
    ],
  },
  {
    heading: "Less metal, same face",
    paragraphs: [
      "Then the bills came in. Armies on long frontiers, payments to troops, and the cost of running an empire kept rising, and the treasury struggled to keep up. So emperor after emperor found a quieter way out. They debased the coin. Debasing means putting less precious metal into each coin, mixing in cheaper copper, while keeping the same face and the same official value. Every coin looked like money. Each held a little less of what made it money.",
      "The bills named are armies, troop payments, and the cost of the empire. The quieter way is the debasement: less precious metal, more copper, the same face, the same official value. Looked like money, and held less of what made it money, is the article's pair of sentences. The card set in after that explanation puts an Augustan denarius beside a later coin, so the loss of silver is visible.",
    ],
    figure: {
      src: "/images/blog/coinage-act-1792-section-19-denarius-warning.jpg",
      alt: "Card titled Rome's Denarius comparing a silver denarius of Augustus with a later, debased antoninianus.",
      caption:
        "Rome's denarius, on the card embedded in the X Article: an Augustan silver coin beside a later antoninianus.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the death penalty for debasing the coin.",
      width: 800,
      height: 391,
      layout: "breakout",
    },
  },
  {
    heading: "The antoninianus",
    paragraphs: [
      "By around **270 AD** the denarius had been pushed aside by a newer coin, the antoninianus. Romans treated it as a double denarius, worth two of the old coins. Under Gallienus and Claudius II, it held about 5 percent silver or less. Many were bronze coins with a thin silver wash on the surface, a bright skin that wore off in the hand and showed the copper beneath.",
      "Around 270 is the date given for the change of coin. A double denarius means the new coin was treated as worth two of the old ones. About 5 percent silver or less is the figure for the reigns of Gallienus and Claudius II. A silver wash is a thin skin of silver on bronze. It wore off in the hand, and the copper showed.",
    ],
    figure: {
      src: "/images/blog/coinage-act-1792-section-19-antoninianus-gallienus.jpg",
      alt: "Bronze antoninianus of Gallienus with a thin silver wash, radiate crown on the portrait and a standing figure on the reverse.",
      caption:
        "Antoninianus of Gallienus, struck at Rome. Yale University Art Gallery (CC0).",
      credit:
        "Inline image from the GoldSilverHQ X Article on the death penalty for debasing the coin.",
      width: 449,
      height: 253,
      layout: "inset",
    },
  },
  {
    heading: "One batch at a time",
    paragraphs: [
      "The coin had gone from almost pure silver to mostly copper in about three centuries. Nobody passed a law announcing it. It happened one batch of coins at a time.",
      "About three centuries is the span from the Augustan denarius to that later coin. No announcing law is the article's contrast. One batch at a time is how the change is described.",
    ],
  },
  {
    heading: "A fixed weight, and a penalty",
    paragraphs: [
      "The men who built the American republic had read their Roman history. When Congress passed the Coinage Act of 1792 and set up a national mint, it defined the dollar by a fixed weight of silver. Then it guarded that weight with the harshest penalty in the whole act.",
      "Read their Roman history is why the article puts Rome before Philadelphia. The Coinage Act of 1792 sets up the mint and defines the dollar by a fixed weight of silver. The [early U.S. coinage](/history/america/early-us-coinage) is that statute and the coins that followed. The harshest penalty in the act is the one the next lines quote.",
    ],
  },
  {
    heading: "Section 19",
    paragraphs: [
      "Section 19 said that if any officer or employee of the Mint debased the gold or silver coins \"with a fraudulent intent,\" or embezzled the metal entrusted to them for coining, they \"shall be deemed guilty of felony, and shall suffer death.\"",
      "The persons named are an officer or an employee of the Mint. The acts named are debasing the gold or silver coins, and embezzling the metal entrusted for coining. The intent named is fraudulent. The penalty named is felony, and death. The page in the picture is Section 19 as printed in the U.S. Statutes at Large, volume 1, page 250.",
    ],
    figure: {
      src: "/images/blog/coinage-act-1792-section-19-section-19.jpg",
      alt: "Printed excerpt of Section 19 of the Coinage Act of 1792 from the Statutes at Large, ending in the words shall suffer death.",
      caption:
        "Section 19 of the Coinage Act of 1792, as printed in the U.S. Statutes at Large, vol. 1, p. 250: \"…shall be deemed guilty of felony, and shall suffer death.\" Library of Congress (public domain).",
      credit:
        "Inline image from the GoldSilverHQ X Article on the death penalty for debasing the coin.",
      width: 1297,
      height: 415,
    },
  },
  {
    heading: "The small brick mint",
    paragraphs: [
      "Think about what that meant for the workers at the small brick mint in Philadelphia. The silver that passed through their hands belonged to the public. Shaving a little from each coin was the very trick that had hollowed out Rome's money. In the new republic it could cost a man his life.",
      "Small and brick is how the article describes that mint. The silver belonged to the public. Shaving a little from each coin is the trick just named in Rome. Cost a man his life is the penalty, applied to a Mint worker who did it with fraudulent intent. The picture is the mint in Philadelphia, colorized.",
    ],
    figure: {
      src: "/images/blog/coinage-act-1792-section-19-philadelphia-mint.jpg",
      alt: "Colorized photograph of the early United States Mint in Philadelphia, a two-story brick building with a cupola, seen from the street.",
      caption: "US Mint in Philadelphia, colorized.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the death penalty for debasing the coin.",
      width: 1024,
      height: 1008,
      layout: "inset",
    },
  },
  {
    heading: "Ninety percent, for a long time",
    paragraphs: [
      "For most of the next 170 years, American dimes, quarters, and half dollars stayed silver coins. From **1837** on, the standard was 90 percent silver, 10 percent copper.",
      "Most of the next 170 years is the span the article gives after 1792. Dimes, quarters, and half dollars are the coins named. From 1837, the standard is 90 percent silver and 10 percent copper.",
    ],
  },
  {
    heading: "23 July 1965",
    paragraphs: [
      "Then, in the early 1960s, the market price of silver rose toward the point where the metal in a coin was worth almost as much as the coin itself. People began holding on to silver coins, and change grew scarce in shops and banks. On **23 July 1965**, President Lyndon B. Johnson signed the Coinage Act of 1965.",
      "The early 1960s are when the article places the rise in the market price of silver. Almost as much as the coin itself is how close that metal value came. Holding on to the coins is what people did, and change grew scarce in shops and banks. 23 July 1965 is the day Johnson signed the new act.",
      "Silver left the dime and the quarter entirely. In its place came clad coins. Clad means layered, like a sandwich: two outer layers of copper-nickel bonded to a core of pure copper. Look at the edge of a quarter today and you can still see the copper stripe. The half dollar kept some silver for a while. From 1965 to 1970 it was 40 percent silver, and after that it went clad as well.",
      "Left entirely means the dime and the quarter. Clad is the sandwich: copper-nickel, pure copper, copper-nickel. The copper stripe is the edge you can still see. The half dollar is the exception in the article: 40 percent silver from 1965 to 1970, and clad after that. The card with that act shows the layered coin and the date.",
    ],
    figure: {
      src: "/images/blog/coinage-act-1792-section-19-coinage-act-1965.jpg",
      alt: "Card for the Coinage Act of 1965 showing a clad quarter with a visible copper core, dated July 23, 1965.",
      caption:
        "The Coinage Act of 1965, on the card embedded in the X Article: a clad coin and the date 23 July 1965.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the death penalty for debasing the coin.",
      width: 1000,
      height: 496,
      layout: "breakout",
    },
  },
  {
    heading: "No one was charged",
    paragraphs: [
      "No Mint officer went to the gallows over it. Nobody was charged at all. Section 19 had been written to stop a worker who stole metal from the public with a fraudulent intent. In 1965 the change came from Congress, out in the open, and it was signed into law.",
      "The gallows is the death penalty in Section 19. Nobody charged is the article's statement about 1965. The distinction it draws is the one in the statute: a worker, fraudulent intent, metal stolen from the public, against a change Congress made in the open and signed into law.",
    ],
  },
  {
    heading: "Same face, less silver",
    paragraphs: [
      "The old silver dimes and quarters slowly disappeared from circulation and into drawers, jars, and collections. The new coins kept the same faces, the same sizes, and the same names. A dime still said ONE DIME.",
      "Drawers, jars, and collections are where the article says the old silver coins went. Same faces, same sizes, same names are what the new coins kept. ONE DIME is the legend the article quotes.",
      "Rome's coins kept the emperor's face long after the silver was gone. America's quarter kept Washington's.",
      "The emperor's face is the Roman half of that last comparison. Washington's face is the American half. The silver was already gone from the metal.",
    ],
  },
  {
    heading: "The dates in order",
    paragraphs: ["Rome's silver, the 1792 penalty, and the statute that took the silver out."],
    list: [
      "**Under Augustus.** A denarius is about 95 to 98 percent pure silver.",
      "**Around 270 AD.** The antoninianus has pushed the denarius aside. Under Gallienus and Claudius II it holds about 5 percent silver or less. Many pieces are bronze with a silver wash.",
      "**About three centuries.** The coin goes from almost pure silver to mostly copper, one batch at a time, with no law announcing it.",
      "**Spring 1792.** The Coinage Act defines the dollar by a fixed weight of silver. Section 19 makes fraudulent debasing, or embezzling the metal, a felony punished by death.",
      "**1837.** The standard for the silver coin becomes 90 percent silver and 10 percent copper.",
      "**Early 1960s.** The market price of silver rises toward the metal value of the coin. People hold silver coins. Change grows scarce.",
      "**23 July 1965.** Johnson signs the Coinage Act of 1965. Silver leaves the dime and the quarter. Clad coins replace them. The half dollar is 40 percent silver through 1970, then clad.",
      "**After that.** No Mint officer is charged. The old silver coins leave circulation for drawers, jars, and collections. A dime still says ONE DIME.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "Section 19 pointed at a worker who cheated the metal in his hands. The later change pointed at a statute everyone could read. The faces on the coins stayed. The silver did not.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2107766694064111616).",
    ],
  },
];

/** Blog: 31 December 1974 — private gold holding returns, and COMEX gold futures open the same day. Longer than the X Article. */
const goldFuturesSameDay1974: Section[] = [
  {
    heading: "",
    paragraphs: [
      "On **31 December 1974**, an American could buy a bar of gold, pay for it, and take it home. For 41 years that had been against the law. On the same day, trading opened in New York in something new: gold futures on the Commodity Exchange, better known as COMEX.",
      "Forty-one years is the span from the ban to this December day. A bar is metal you pay for and carry out. A futures market is the new trading, in New York, on COMEX.",
    ],
  },
  {
    heading: "A promise for 100 ounces",
    paragraphs: [
      "A futures contract is a promise to buy or sell a set amount of gold at a price fixed today, for delivery on a later date. On COMEX the amount was 100 ounces. Traders can buy and sell those promises all day, and most are closed out before any metal moves.",
      "Closed out means a later trade ends the promise on the books. One hundred ounces is the COMEX size. A bar moving from one holder to another is the rarer ending.",
    ],
  },
  {
    heading: "A bank crisis, then every bank shut",
    paragraphs: [
      "The ban began in a bank crisis. By **4 March 1933**, the day Franklin D. Roosevelt took office, banks in 37 states were closed or limiting withdrawals, and people were trading paper money for gold. Two days later Roosevelt shut every bank in the country.",
      "Limiting withdrawals means a bank would hand a depositor only part of the balance. Two days after 4 March is **6 March**, and that shutdown covered every bank, past the 37 states.",
    ],
  },
  {
    heading: "Executive Order 6102",
    paragraphs: [
      "On **5 April** he signed Executive Order 6102. Everyone had to hand in gold coin, gold bullion, and gold certificates by **1 May**. A gold certificate was paper money the Treasury promised to swap for gold coin on demand. People could keep up to $100 in gold coins and certificates, rare coins prized by collectors, and gold for use in industry, a profession, or art. The official price was $20.67 an ounce. Breaking the order could cost a $10,000 fine, ten years in prison, or both.",
      "A gold certificate was a swap: paper for gold coin, on demand. The exceptions sit in one sentence: up to $100, rare collector coins, and gold for industry, a profession, or art. The [1933 gold recall](/history/20th-century/1933-gold-recall) is that order and the turn-in.",
    ],
  },
  {
    heading: "A card for the day the ban ended",
    paragraphs: [
      "The card set into the article is dated **31 December 1974**. It states the two facts that day turned on. Gold ownership was legal again in the United States. A 100-ounce gold contract began trading on COMEX. A gold coin sits beside the lines.",
      "The card is dated the day the ban ended. The 100-ounce line on it is the COMEX contract: a set amount, a price fixed in the trade, delivery on a later date.",
    ],
    figure: {
      src: "/images/blog/gold-futures-same-day-1974-ownership-card.jpg",
      alt: "Card dated December 31, 1974, with a United States gold coin, stating that gold ownership was legal again and that a 100-ounce gold contract began trading on COMEX.",
      caption:
        "31 December 1974 — gold ownership legal again, and a 100-ounce gold contract begins trading on COMEX.",
      credit:
        "Inline image from the GoldSilverHQ X Article on gold futures opening the day Americans could hold gold again.",
      width: 671,
      height: 377,
      layout: "breakout",
    },
  },
  {
    heading: "Thirty-five dollars, and the gap",
    paragraphs: [
      "In **January 1934** the Gold Reserve Act moved the nation's monetary gold to the Treasury, and Roosevelt set a new price of $35 an ounce. Those who had turned in their gold at $20.67 did not get the difference.",
      "Monetary gold is the gold counted as money. The new official price is $35. The turn-in price was $20.67. The article says the people who had handed gold in did not receive the difference.",
    ],
  },
  {
    heading: "A line with no source",
    paragraphs: [
      "A line often credited to Herbert Hoover, the president Roosevelt replaced, has been passed around ever since. It has no documented source.",
      "Hoover is the president Roosevelt replaced. A documented source would be a record that he said the line. The article says that record is missing, and it leaves the sentence out. This note does the same.",
    ],
  },
  {
    heading: "Old certificates, then the gold window",
    paragraphs: [
      "The rules eased slowly. In **1964** collectors were allowed to own old gold certificates again, though they could no longer be swapped for gold. In **1971** Richard Nixon closed the \"gold window,\" the promise that foreign governments could trade their dollars for American gold at the official price.",
      "The 1964 change let collectors hold the old certificates. The swap of those certificates for gold coin stayed shut. The gold window was the later promise, to foreign governments, dollars for American gold at the official price. The [Nixon shock](/history/20th-century/bretton-woods-nixon-1971) is the 1971 closing.",
    ],
  },
  {
    heading: "A warning on the day Ford was sworn in",
    paragraphs: [
      "Not everyone in Washington wanted Americans to have gold again. On **9 August 1974**, the day Gerald Ford was sworn in, Federal Reserve Chairman Arthur Burns warned Treasury Secretary William Simon that private ownership \"could well add to the uncertainties affecting financial markets.\" He said it might become desirable to seek repeal. Five days later Ford signed Public Law 93-373. From **31 December 1974** at the latest, no law could stop Americans from buying, holding or selling gold.",
      "Burns chaired the Federal Reserve. Simon was Treasury secretary. Repeal would have asked Congress to take the permission back before it started. Five days after 9 August is **14 August**, the day Public Law 93-373 was signed. The latest date in that law is 31 December 1974.",
      "The portrait with that month is Gerald Ford's first official portrait, August 1974.",
    ],
    figure: {
      src: "/images/blog/gold-futures-same-day-1974-ford-portrait.jpg",
      alt: "Color portrait of Gerald Ford in a dark suit and patterned tie, standing before an American flag.",
      caption:
        "Gerald Ford's first official portrait, August 1974, the month he signed the law that ended the ban.",
      credit:
        "Inline image from the GoldSilverHQ X Article on gold futures opening the day Americans could hold gold again.",
      width: 810,
      height: 810,
      layout: "inset",
    },
  },
  {
    heading: "End on time, and sell",
    paragraphs: [
      "On **18 November**, Simon set out the choices for Ford. Asking Congress for a delay, he wrote, \"could be construed abroad as a shift in the U.S. position that gold should be phased out of a central role in the international monetary system.\" Any strain from private buying \"could be reduced or offset by limited sales of gold from Treasury stocks.\" Ford initialed both: the ban would end on time, and the Treasury would sell.",
      "A delay would have pushed the date past 31 December. Simon wrote that a request for one could be read abroad as a change in the U.S. position on gold's role. The other line is the sales from Treasury stocks. Initialed both means Ford marked both: the ban ends on time, and the Treasury sells.",
    ],
  },
  {
    heading: "Two million ounces, and a cable",
    paragraphs: [
      "On **3 December**, Simon told Congress the Treasury would auction 2 million ounces on **6 January**. The next day the State Department sent cable 1974STATE265855 to every American embassy and consulate. Drafted at the Treasury and sent under Henry Kissinger's name, it reports that \"SIMON STRESSED US CONVICTION THAT ROLE OF GOLD IN MONETARY SYSTEM SHOULD BE FURTHER REDUCED.\" It also says the Treasury \"DOES NOT HAVE ANY SPECIFIC PRICE OBJECTIVE IN MIND.\"",
      "The next day is **4 December**. Drafted at the Treasury means the words were written there. Sent under Kissinger's name means the State Department put his name on the sending. The two sentences the article quotes are the reduced role of gold, and the lack of any specific price objective.",
    ],
    figure: {
      src: "/images/blog/gold-futures-same-day-1974-state-cable.jpg",
      alt: "Excerpt of State Department cable 1974STATE265855, dated December 4, 1974, with the cable number highlighted.",
      caption:
        "State Department cable 1974STATE265855, December 4, 1974, as published in WikiLeaks PlusD (excerpt).",
      credit:
        "Inline image from the GoldSilverHQ X Article on gold futures opening the day Americans could hold gold again.",
      width: 1288,
      height: 832,
      layout: "breakout",
    },
  },
  {
    heading: "What London's dealers expected",
    paragraphs: [
      "On **10 December**, the U.S. Embassy in London cabled what London's big gold dealers expected from American ownership. Cable 1974LONDON16154 reads:",
      "\"EACH OF THE DEALERS EXPRESSED THE BELIEF THAT THE FUTURES MARKET WOULD BE OF SIGNIFICANT PROPORTION AND PHYSICAL TRADING WOULD BE MINISCULE BY COMPARISON.\" Large futures trading, they expected, would create \"A HIGHLY VOLATILE MARKET,\" and the price swings \"WOULD DIMINISH THE INITIAL DEMAND FOR PHYSICAL HOLDING AND MOST LIKELY NEGATE LONG-TERM HOARDING BY U.S. CITIZENS.\"",
      "That was the dealers' forecast, passed on to Washington.",
      "Significant proportion is their size for futures: large. Miniscule, the cable's spelling, is their size for trading in the metal: small beside the futures. Volatile is their word for wide swings. The article calls the whole of it a forecast, passed on to Washington. It is what the dealers expected in December.",
    ],
  },
  {
    heading: "Four exchanges, and one published count",
    paragraphs: [
      "On **31 December**, gold futures opened on four American exchanges. COMEX alone traded 2,550 contracts on the first day, the New York Times reported. The rush for bars and coins was brief. Dealers saw a burst of interest that faded within days, while futures volume held up.",
      "The article gives four American exchanges and names COMEX. The 2,550 contracts are the New York Times figure for that one exchange, each contract the 100-ounce promise. Futures volume is trading in those promises. It held up after the burst in bars and coins had faded.",
    ],
  },
  {
    heading: "The January auction",
    paragraphs: [
      "In London, gold had touched $197.50 on **30 December**. On **6 January**, the morning price was $173. That day the Treasury held its auction. It offered 2 million ounces and drew bids for less than half. It sold 753,600 ounces at an average of $165.65, and the lowest bid it accepted was $153. In June it sold another 500,000 ounces, almost all of what it offered.",
      "Bids for less than half means the bids covered under half of the 2 million ounces offered. The sale was 753,600 ounces, average $165.65, lowest accepted bid $153. June is a second sale: 500,000 ounces, almost all of what was offered then.",
    ],
  },
  {
    heading: "The dates in order",
    paragraphs: ["The ban, the slow easing, the statute, and the day futures opened."],
    list: [
      "**4 March 1933.** Roosevelt takes office. Banks in 37 states are closed or limiting withdrawals. Two days later every bank is shut.",
      "**5 April 1933.** Executive Order 6102 calls in gold coin, bullion, and gold certificates by 1 May, at $20.67 an ounce.",
      "**January 1934.** The Gold Reserve Act. Monetary gold moves to the Treasury. The official price becomes $35.",
      "**1964.** Collectors may hold old gold certificates again. They can no longer be swapped for gold.",
      "**1971.** Nixon closes the gold window for foreign governments.",
      "**9 August 1974.** Ford is sworn in. Burns warns Simon about private ownership. Five days later Ford signs Public Law 93-373.",
      "**18 November 1974.** Ford initials both of Simon's lines: the ban ends on time, and the Treasury will sell.",
      "**3–4 December 1974.** Simon tells Congress of a 2 million ounce auction on 6 January. Cable 1974STATE265855 goes out the next day.",
      "**10 December 1974.** London cable 1974LONDON16154: dealers expect a large futures market and small physical trading beside it.",
      "**31 December 1974.** Gold bars can be taken home. Futures open on four American exchanges. COMEX trades 2,550 contracts.",
      "**6 January 1975.** London morning price $173. The Treasury sells 753,600 ounces at an average of $165.65.",
      "**June 1975.** Another 500,000 ounces, almost all of what was offered.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "Americans had their gold back. The same week, they had a market that could trade it 100 ounces at a time without a bar changing hands, and a Treasury selling its own.",
      "One hundred ounces at a time is the contract. Without a bar changing hands is a promise closed out before metal moves. Selling its own is the Treasury auction Ford had initialed in November.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2107386819281084416).",
    ],
  },
];

const franceTradedDollarsForGold: Section[] = [
  {
    heading: "",
    paragraphs: [
      "On **4 February 1965**, Charles de Gaulle faced the press at the Élysée Palace in Paris and said out loud what Paris had been hinting for years. World trade, he argued, should rest on \"an unquestionable monetary basis\" that \"does not bear the stamp of any country in particular.\" There was only one candidate. Gold, he said, \"has no nationality.\"",
      "The sentence was spoken in a press room. The practice it described was already underway: France was turning dollar reserves into American gold, and it was moving a large share of that gold out of foreign vaults and back to Paris.",
    ],
  },
  {
    heading: "Which country's stamp",
    paragraphs: [
      "Everyone in the room knew which country's stamp he meant. Since the war, the dollar had been the one currency tied to gold. A foreign central bank could hand dollars to the U.S. Treasury and receive gold at **$35** an ounce. That exchange was called the \"gold window.\" Most banks never used it. They kept their dollars as reserves, which meant America could pay for imports, bases abroad, and investment with money the rest of the world simply held on to.",
      "A reserve, in that arrangement, was a stack of dollars. Those dollars were a claim on Treasury gold at a price written in advance, **$35** an ounce. Presenting the claim and taking the metal was using the window. Leaving the dollars on the books left the claim on paper and left the metal in the United States. De Gaulle's line named the metal. The photograph beside the speech is de Gaulle at the microphones in Cologne, in the early 1960s.",
    ],
    figure: {
      src: "/images/blog/france-traded-dollars-for-gold-de-gaulle.jpg",
      alt: "Charles de Gaulle in a dark overcoat speaking into a cluster of microphones, with a crowd behind him.",
      caption:
        "Charles de Gaulle at the microphones in Cologne, early 1960s. Anefo / Nationaal Archief (CC0).",
      credit:
        "Inline image from the GoldSilverHQ X Article on France trading its dollars for gold.",
      width: 1053,
      height: 1053,
      layout: "inset",
    },
  },
  {
    heading: "A deficit without tears",
    paragraphs: [
      "De Gaulle's favorite economist, Jacques Rueff, had a name for the habit of holding the dollars. He called it \"a deficit without tears.\" His finance minister, Valéry Giscard d'Estaing, is usually credited with the more famous phrase: the dollar gave America an \"exorbitant privilege,\" the rare luxury of paying the world in money it printed itself.",
      "A deficit without tears is Rueff's name for spending that other countries settle by holding the paper, so the metal does not have to move. An exorbitant privilege, in the phrase usually credited to Giscard, is the same arrangement from the side of the country that issues the paper: it can pay abroad in money of its own making. The portrait with that argument is Giscard on **20 July 1964**, arriving at Schiphol airport near Amsterdam as France's finance minister.",
    ],
    figure: {
      src: "/images/blog/france-traded-dollars-for-gold-giscard.jpg",
      alt: "Valéry Giscard d'Estaing in a dark suit and glasses, stepping from an aircraft doorway onto airstairs.",
      caption:
        "Valéry Giscard d'Estaing, France's finance minister, arriving at Schiphol airport near Amsterdam, July 20, 1964. Anefo / Nationaal Archief (CC0).",
      credit:
        "Inline image from the GoldSilverHQ X Article on France trading its dollars for gold.",
      width: 1200,
      height: 979,
      layout: "inset",
    },
  },
  {
    heading: "The January program",
    paragraphs: [
      "France had not waited for the speech. In early **January 1965** Paris announced it would turn **$150 million** of its dollar reserves into American gold, the first half of a **$300 million** program. After that, it promised to convert every month's surplus. U.S. figures show the Treasury sold France **$884 million** in gold in **1965** and another **$601 million** in **1966**. At **$35** an ounce, that comes to close to **790 tonnes**, then about **530**.",
      "The January announcement is the public start: **$150 million** first, inside a **$300 million** plan, and then each month's surplus converted. The Treasury figures are the sales that followed, **$884 million** in 1965 and **$601 million** in 1966. The tonne counts are that same pair of sales restated at the official **$35**: close to 790 tonnes, then about 530.",
    ],
  },
  {
    heading: "Vide-Gousset",
    paragraphs: [
      "Buying the gold was only half the job. Much of France's gold sat in New York, in the vault of the Federal Reserve Bank, and some in London. In **September 1963** the Banque de France had quietly begun bringing it home, under a code name with a wink: Vide-Gousset, an old French word for a pickpocket. The bars crossed the Atlantic on French Line ocean liners to Le Havre, and later on Air France flights. By a count later published by a former senior Banque de France official, about **3,300 tonnes** came home from New York and London between **1963 and 1966**, in **44 sailings** and **129 flights**.",
      "Vide-Gousset began in September 1963, before the Élysée speech. New York and London are the vaults the gold was leaving. Le Havre is the port at the end of the liner route. The flights came later. The count of about 3,300 tonnes, 44 sailings, and 129 flights is the later published count, from a former senior Banque de France official. The map draws those routes: by liner from New York to Le Havre, by air from New York and London to Paris.",
    ],
    figure: {
      src: "/images/blog/france-traded-dollars-for-gold-gold-routes.jpg",
      alt: "Map of the North Atlantic with ship and air routes from New York to Le Havre and from New York and London to Paris, marked 1963 to 1966.",
      caption:
        "How the gold came home, 1963–1966: by liner from New York to Le Havre, by air from New York and London to Paris. Routes schematic. Map: Natural Earth data (public domain), modern borders.",
      credit:
        "Inline image from the GoldSilverHQ X Article on France trading its dollars for gold.",
      width: 2000,
      height: 1025,
      layout: "breakout",
    },
  },
  {
    heading: "The cruiser that stayed home",
    paragraphs: [
      "Later retellings put the French Navy on the job. The record Giscard later gave is plainer. De Gaulle, impatient with the slow pace, suggested sending the cruiser Colbert to New York to collect the gold. Giscard talked him out of it. The gold kept coming by liner and plane.",
      "Colbert is the ship in that recollection. The suggestion was made. Giscard talked de Gaulle out of sending it. The bars continued on the liners and the flights already counted. The building in the photograph is the Banque de France on rue Croix-des-Petits-Champs in Paris. The bank's main gold vault, La Souterraine, lies deep beneath its headquarters.",
    ],
    figure: {
      src: "/images/blog/france-traded-dollars-for-gold-banque-de-france.jpg",
      alt: "The Banque de France on rue Croix-des-Petits-Champs, a pale stone facade with columns and the bank's name across the frieze.",
      caption:
        "The Banque de France on rue Croix-des-Petits-Champs in Paris. The bank's main gold vault, La Souterraine, lies deep beneath its headquarters. Photo: Boubloub, Wikimedia Commons (CC0).",
      credit:
        "Inline image from the GoldSilverHQ X Article on France trading its dollars for gold.",
      width: 2000,
      height: 1673,
      layout: "breakout",
    },
  },
  {
    heading: "Leaving the London Gold Pool",
    paragraphs: [
      "France pulled back in another place too. Since **1961**, eight central banks, France among them, had run the London Gold Pool, a shared stockpile of gold they sold into the London market to keep the price there close to the official **$35**. On **11 June 1967**, the Banque de France quietly stopped contributing. The public found out only in November, days after Britain devalued the pound. Buyers stampeded, and the pool shut down in **March 1968**. That same year, after the May unrest, France itself had to sell gold to defend the franc.",
      "The pool was a shared stockpile. Eight central banks sold gold in London so the market price stayed close to the official price. France's quiet stop is 11 June 1967. The public date is November, days after the pound was devalued. The shutdown is March 1968. After the May unrest that same year, France sold gold to defend the franc. The size of that sale is not given.",
    ],
  },
  {
    heading: "The summer the dollars piled up",
    paragraphs: [
      "The gold window stayed open, but Washington pressed central banks not to use it. By the summer of **1971**, unwanted dollars were piling up in European central banks. Late on Friday, **6 August**, the U.S. announced a **$191 million** gold sale to France, gold Paris needed to repay the International Monetary Fund. Days later, Britain asked for protection on part of its own dollar reserves. Accounts of the size differ, but the message was clear.",
      "The window was still officially open, and Washington was asking central banks to leave it unused. The 6 August sale is a named one: **$191 million** in gold for France, to repay the International Monetary Fund. Britain's request, days later, was for protection on part of its dollar reserves. Accounts of that size differ, so no single figure is settled here.",
    ],
  },
  {
    heading: "The Sunday broadcast",
    paragraphs: [
      "Richard Nixon took his advisers to Camp David. On Sunday evening, **15 August 1971**, he went on television: \"I have directed Secretary Connally to suspend temporarily the convertibility of the dollar into gold.\" The window never reopened.",
      "Camp David is where the advisers went. Connally is the secretary named in the sentence. Temporarily is the word in the broadcast. The window never reopened. That Sunday broadcast is the [Nixon shock](/history/20th-century/bretton-woods-nixon-1971). Three and a half weeks later, on **9 September 1971**, Nixon took the new economic program to Congress. Vice President Spiro Agnew sits behind him in the photograph.",
    ],
    figure: {
      src: "/images/blog/france-traded-dollars-for-gold-nixon-congress.jpg",
      alt: "Richard Nixon at a podium addressing Congress, with Vice President Spiro Agnew seated behind him.",
      caption:
        "Nixon takes his new economic program to Congress on September 9, 1971, three and a half weeks after closing the gold window. Vice President Spiro Agnew sits behind him. United Press International, U.S. House of Representatives collection (public domain).",
      credit:
        "Inline image from the GoldSilverHQ X Article on France trading its dollars for gold.",
      width: 804,
      height: 804,
      layout: "inset",
    },
  },
  {
    heading: "A line in a monthly release",
    paragraphs: [
      "Fifty-five years on, a reserve holder is again trading paper claims for metal, without a press conference. U.S. Treasury data show mainland China's holdings of Treasuries, the bonds the U.S. government sells to borrow, fell from **$684.4 billion** at the end of **2025** to **$618.0 billion** in **July 2026**. In the first nine months of **2026**, the People's Bank of China reported adding **3.32 million ounces** of gold, about **103 tonnes**, its **23rd** straight month of reported additions.",
      "The fifty-five years run from the 1971 closing to this comparison. Treasuries are the bonds in the first pair of figures: **$684.4 billion** at the end of 2025, **$618.0 billion** in July 2026. The gold line is the People's Bank of China's report for the first nine months of 2026: **3.32 million ounces**, about **103 tonnes**, a 23rd straight month. The two lines sit side by side as paper claims and metal, published in a data release, with no press conference attached.",
    ],
  },
  {
    heading: "The dates in order",
    paragraphs: [
      "The speech, the shipments, the pool, the Sunday broadcast, and the later reserve figures.",
    ],
    list: [
      "**4 February 1965.** De Gaulle at the Élysée. Gold, he said, \"has no nationality.\"",
      "**Early January 1965.** Paris announces that **$150 million** of dollar reserves will be turned into American gold, the first half of a **$300 million** program, and that each month's surplus will be converted after that.",
      "**1965 and 1966.** The Treasury sells France **$884 million** in gold, then **$601 million**. At **$35** an ounce, that is close to **790 tonnes**, then about **530**.",
      "**September 1963 through 1966.** Vide-Gousset. About **3,300 tonnes** come home from New York and London, in **44 sailings** and **129 flights**.",
      "**11 June 1967.** The Banque de France stops contributing to the London Gold Pool. The public learns in November, days after Britain devalues the pound.",
      "**March 1968.** The pool shuts down. After the May unrest that year, France sells gold to defend the franc.",
      "**6 August 1971.** The United States announces a **$191 million** gold sale to France, gold Paris needed to repay the International Monetary Fund. Days later Britain asks for protection on part of its dollar reserves. Accounts of that size differ.",
      "**15 August 1971.** Nixon directs Secretary Connally to suspend temporarily the convertibility of the dollar into gold. The window never reopens.",
      "**9 September 1971.** Nixon takes the program to Congress. Vice President Spiro Agnew sits behind him.",
      "**End of 2025 to July 2026.** Mainland China's Treasury holdings fall from **$684.4 billion** to **$618.0 billion**. In the first nine months of 2026 the People's Bank of China reports adding **3.32 million ounces** of gold, about **103 tonnes**.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "De Gaulle needed ocean liners, cargo planes, and a code name. Today the same trade turns up as a line in a monthly data release.",
      "The liners, the flights, and Vide-Gousset are the method of the 1960s. The monthly data release is the later form of the same trade: one country's Treasury holdings, and a central bank's reported gold, printed as figures.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2108101796191236096).",
    ],
  },
];

const pesetaBornAsRealSilver: Section[] = [
  {
    heading: "",
    paragraphs: [
      "On **19 October 1868**, three weeks after a revolution chased Queen Isabella II into France, Spain's new finance minister signed a decree that made the peseta the country's money. It lasted more than 130 years. It began as a fixed weight of silver and gold, and it ended at **166.386** pesetas to one euro.",
      "**19 October 1868** is the day of the signature. The three weeks are the gap since the queen left the country. More than 130 years is the life of the name. The beginning is a weight of silver and a weight of gold. The end is a locked conversion: **166.386** pesetas for one euro.",
      "A holder of the first coins could read the metal on the piece itself. A holder of the last pesetas had a rate against the euro.",
    ],
  },
  {
    heading: "A professor inherits the treasury",
    paragraphs: [
      "The minister was Laureano Figuerola, a Catalan economics professor and free trader who had taken over the treasury on **8 October**. The uprising had begun with a navy mutiny at Cádiz in September. After the queen's army lost at Alcolea on **28 September**, crowds filled Madrid's Puerta del Sol, and on **30 September** Isabella crossed the border. A provisional government under General Francisco Serrano took charge, and Figuerola inherited the treasury, along with a country full of coins bearing the deposed queen's face.",
      "**8 October** is the day Figuerola took the treasury. The mutiny started at Cádiz. Alcolea, on **28 September**, is where the queen's army lost, and **30 September** is when Isabella crossed into France. Serrano headed the provisional government. The coins still in pockets carried her face.",
      "A photograph of that government in **1869** places Figuerola at the far left, with Prim, Serrano, Sagasta, and the rest of the cabinet. Jean Laurent took the picture.",
    ],
    figure: {
      src: "/images/blog/peseta-born-as-real-silver-provisional-cabinet.jpg",
      alt: "Group portrait of Spain's Provisional Government in 1869, men in dark coats seated and standing around a table.",
      caption:
        "The Provisional Government in 1869, with Figuerola at far left alongside Prim, Serrano, Sagasta and the rest of the cabinet. Photograph by Jean Laurent.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the peseta that was born as real silver.",
      width: 2138,
      height: 1090,
      layout: "breakout",
    },
  },
  {
    heading: "Why the queen's face had to leave the coins",
    paragraphs: [
      "His decree said plainly why the coins had to go. The money of every era, it argued, carries the stamp of whoever rules. Since Spain now had \"no power but the Nation,\" the new coins \"should show to the eye only the figure of the homeland and the arms of Spain,\" with the Bourbon lilies wiped from the shield \"forever.\"",
      "The argument is that a coin shows who rules. The phrase for the new authority is \"no power but the Nation.\" The instruction for the design is visual: the figure of the homeland, and the arms of Spain. The Bourbon lilies were to come off the shield, and the decree said \"forever.\"",
    ],
  },
  {
    heading: "The same weight as a French franc",
    paragraphs: [
      "Since the country had to pay for new coins anyway, Figuerola used the moment to rebuild the whole system. He adopted the coin standards that France, Belgium, Italy and Switzerland had signed on **23 December 1865**, the pact known as the Latin Monetary Union. Spain did not formally join and kept its \"freedom of action.\" A peseta was struck to the same weight and fineness as a French franc.",
      "New coins were going to be paid for anyway, because the queen's face had to go. Figuerola used that expense to change the standard. The pact is **23 December 1865**, signed by France, Belgium, Italy, and Switzerland. Spain stayed outside formal membership, kept the words \"freedom of action,\" and still matched a French franc in weight and fineness.",
      "The map that goes with that choice shows Spain beside the four founding members, and it marks two cities: Cádiz, where the revolt began, and Paris, where the 1865 convention was signed.",
    ],
    figure: {
      src: "/images/blog/peseta-born-as-real-silver-latin-union-map.jpg",
      alt: "Map of Spain, France, Belgium, Italy, and Switzerland, with Cádiz and Paris marked.",
      caption:
        "Spain and the four founding members of the Latin Monetary Union, with Cádiz, where the revolt began, and Paris, where the 1865 convention was signed.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the peseta that was born as real silver.",
      width: 1600,
      height: 1200,
      layout: "breakout",
    },
  },
  {
    heading: "What the decree fixed",
    paragraphs: [
      "The decree then wrote the unit down as a list of weights, fineness, and rules about who had to accept which coins.",
      "One peseta equals **100** céntimos. The silver five-peseta coin is **25 grams**, at **900** parts silver per **1,000**. Gold coins run from **5** to **100** pesetas, also **900** fine, and the **100**-peseta piece weighs **32.258 grams**.",
      "Gold coins, and the silver five pesetas, are legal tender in any amount. Anyone can bring metal to the mint and have it coined free of charge. Those are the full-weight pieces: unlimited acceptance, and coinage open to metal the public brought in.",
      "Smaller silver coins hold less silver, **835** per **1,000**. The state alone strikes them. They are capped at **6** pesetas per inhabitant. Nobody has to take more than **50** pesetas of them in one payment. The small coins are a limited tender, with less silver in each piece, and a ceiling on how many the mint may strike.",
      "The system becomes mandatory on **31 December 1870**. Until that day the decree is the rule on paper. From that day the new coins are the money the country is required to use.",
      "The printed page is the Gaceta de Madrid for **20 October 1868**, page 7, the day after the signature. Article 1 reads: \"In all Spanish dominions the monetary unit shall be the peseta.\"",
    ],
    figure: {
      src: "/images/blog/peseta-born-as-real-silver-gaceta-decree.jpg",
      alt: "Printed page of the Gaceta de Madrid for 20 October 1868, showing the decree that makes the peseta the monetary unit.",
      caption:
        "The decree as printed in the Gaceta de Madrid, October 20, 1868, page 7: \"Article 1. In all Spanish dominions the monetary unit shall be the peseta.\"",
      credit:
        "Inline image from the GoldSilverHQ X Article on the peseta that was born as real silver.",
      width: 1885,
      height: 1223,
      layout: "breakout",
    },
  },
  {
    heading: "An old name on a new coin",
    paragraphs: [
      "The name was old. \"Peseta\" had long been the everyday word for a coin worth a fifth of a peso. The big five-peseta silver piece took over the old peso's nickname, the duro, \"the hard one,\" and Spaniards kept counting in duros until **2002**. Its reverse said exactly what it held: \"LEY 900 MILESIMAS, 40 PIEZAS EN KILOG,\" meaning **900** fine, **40** coins to the kilogram.",
      "A fifth of a peso is what the word peseta had already meant in daily speech. The peso was the silver coin whose wider story is [how Spanish silver became the world's first global money](/blog/spanish-silver-first-global-money). The five-peseta piece inherited that coin's nickname, the duro. \"The hard one\" is what the nickname means. Counting in duros lasted until **2002**.",
      "The reverse did not leave the contents to a nickname. **900** fine and **40** coins to the kilogram are the same **25 grams** the decree had already set for the five-peseta piece. A coin of **1870**, one of the first under the new system, shows seated Hispania on the front and the arms of Spain on the back.",
    ],
    figure: {
      src: "/images/blog/peseta-born-as-real-silver-five-pesetas-1870.jpg",
      alt: "Both sides of a silver five-peseta coin of 1870: seated Hispania, and the crowned arms of Spain.",
      caption:
        "A silver 5 pesetas of 1870, one of the first issues under the new system: seated Hispania on the front, the arms of Spain on the back.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the peseta that was born as real silver.",
      width: 1999,
      height: 1000,
      layout: "breakout",
    },
  },
  {
    heading: "Fifteen and a half to one",
    paragraphs: [
      "The trouble was the fixed ratio underneath. The system valued one kilogram of gold at **15.5** kilograms of silver. After **1873** the world price of silver began to slide, and by **1876** the market ratio was about **18 to one**. The Latin Monetary Union's members stopped coining silver freely in **1878** and drifted toward gold. Spain had already stopped private silver coinage in **1876**, and it ignored its own currency board's advice to adopt the gold standard.",
      "**15.5** kilograms of silver to one kilogram of gold is the legal ratio. By **1876** the market stood near **18 to one**. In **1878** the Union's members stopped free coinage of silver and drifted toward gold.",
      "With silver overvalued at the mint, gold coins disappeared from circulation. People spent the overvalued silver and kept the gold. A legal ratio the market has left behind is the subject of [bimetallism](/history/silver/bimetallism).",
    ],
  },
  {
    heading: "Paper fills the gap",
    paragraphs: [
      "Paper filled the gap. In **1874** the Bank of Spain won the sole right to issue banknotes. In the summer of **1883**, after foreign investment dried up following the Paris stock market crash of **1882**, the Bank stopped paying gold for its notes. It never started again. The peseta now floated.",
      "**1874** is the year the Bank of Spain became the only issuer of banknotes. In the summer of **1883**, after the Paris crash of **1882** dried up foreign investment, gold payment for the notes stopped and did not resume.",
      "By **1898**, with the war against the United States paid for with heavy borrowing, a British pound cost almost **40** pesetas, against about **25** at the old franc parity.",
    ],
  },
  {
    heading: "The duro outlasts the gold link",
    paragraphs: [
      "The silver duro outlived the gold link by more than half a century. In **1939**, as the Civil War ended, the state stripped silver coins of their legal tender status. On **1 January 1999**, the peseta was locked at **166.386** to the euro, and after **28 February 2002**, it was no longer legal tender.",
      "More than half a century runs from the end of gold payment to the day silver coin lost legal tender. **1939** is when the Civil War ended and that status was stripped. **1 January 1999** locks the name at **166.386** to one euro. After **28 February 2002** the peseta no longer paid a debt.",
    ],
  },
  {
    heading: "The dates in order",
    paragraphs: [
      "The revolution, the decree, the ratio, the paper, and the euro lock.",
    ],
    list: [
      "**September 1868.** A navy mutiny at Cádiz. On 28 September the queen's army loses at Alcolea. On 30 September Isabella II crosses into France.",
      "**8 October 1868.** Figuerola takes the treasury under Serrano's provisional government.",
      "**19 October 1868.** The decree makes the peseta the country's money. New coins are to show the homeland and the arms of Spain.",
      "**20 October 1868.** The Gaceta de Madrid, page 7, prints Article 1: the peseta is the monetary unit in all Spanish dominions.",
      "**23 December 1865.** France, Belgium, Italy, and Switzerland sign the Latin Monetary Union. Spain stays outside, keeps its freedom of action, and matches the franc in weight and fineness.",
      "**The weights.** 100 céntimos to the peseta. Silver five pesetas: 25 grams, 900 fine. Gold from 5 to 100 pesetas, 900 fine. The 100-peseta piece weighs 32.258 grams.",
      "**Legal tender.** Gold coins and the silver five pesetas pass in any amount, and metal brought to the mint is coined free of charge. Smaller silver is 835 fine, struck only by the state, capped at 6 pesetas per inhabitant, and limited to 50 pesetas in one payment.",
      "**31 December 1870.** The system becomes mandatory. A five pesetas of 1870 shows seated Hispania and the arms of Spain. The reverse reads LEY 900 MILESIMAS, 40 PIEZAS EN KILOG. The duro nickname lasts until 2002.",
      "**1873 to 1878.** After 1873 silver's world price slides. By 1876 the market is about 18 to one, against 15.5 kilograms of silver per kilogram of gold. Spain stops private silver coinage in 1876. The Union stops free silver coinage in 1878. People spend the silver and keep the gold.",
      "**1874 and 1883.** The Bank of Spain becomes the only banknote issuer in 1874. In the summer of 1883, after the Paris crash of 1882, it stops paying gold for its notes. The peseta floats.",
      "**1898.** War against the United States, paid for with heavy borrowing. A pound costs almost 40 pesetas, against about 25 at the franc parity.",
      "**1939.** The Civil War ends. Silver coins lose legal tender. The duro has outlived the gold link by more than half a century.",
      "**1 January 1999.** The peseta is locked at 166.386 to the euro. After 28 February 2002 it is no longer legal tender.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "Figuerola's duro had told its owner exactly what it held: **25 grams**, **900** fine, **40** to the kilogram. None of the paper pesetas that came after it could say the same.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2112258595009994752).",
    ],
  },
];

const collectedGold1933Revalued: Section[] = [
  {
    heading: "",
    paragraphs: [
      "In the spring of **1933**, an American could still walk into a bank with a $20 gold certificate — paper money that promised gold coin on demand — and expect metal in return. Within ten months, that same gold was in the hands of the United States Treasury, and the government had raised its official price from **$20.67** to **$35** an ounce.",
      "The certificate was paper. The promise on it was gold coin, payable when the holder asked. Ten months later that gold was Treasury gold, and the official ounce had moved from **$20.67** to **$35**.",
      "The order of those two steps is the whole story. First Washington collected the gold at the old price. Only then did it change the price.",
    ],
  },
  {
    heading: "A banking panic, then a holiday",
    paragraphs: [
      "The country was in a banking panic. By the day Franklin D. Roosevelt took office, **4 March 1933**, banks in dozens of states had closed or limited withdrawals, and people were trading paper for gold while they still could. Two days later Roosevelt declared a national bank holiday and shut every bank in the country.",
      "**4 March 1933** is the day he took office. Dozens of states already had banks closed or paying out only part of a withdrawal. Two days later, **6 March**, the holiday shut every bank in the country. While a window was still open, people were trading paper for gold.",
    ],
  },
  {
    heading: "The April order",
    paragraphs: [
      "On **5 April 1933** he signed Executive Order 6102, \"Forbidding the Hoarding of Gold Coin, Gold Bullion and Gold Certificates.\" Everyone had to deliver their gold coin, bullion and gold certificates on or before **1 May 1933**, to a Federal Reserve Bank or to any member bank of the Federal Reserve System. In return they received, in the order's words, \"an equivalent amount of any other form of coin or currency.\" The official price behind that exchange was **$20.67** an ounce, the rate set by the Gold Act of **1900**. That order is the [1933 gold recall](/history/20th-century/1933-gold-recall).",
      "**5 April** is the signature. **1 May** is the last day to deliver the gold. The return was other coin or other currency, priced at **$20.67** an ounce, the Gold Act of 1900 rate. The printed notice is that order in the form people were shown.",
    ],
    figure: {
      src: "/images/blog/collected-gold-1933-revalued-turn-in-notice.jpg",
      alt: "A 1933 printed notice headed GOLD, ordering Americans to deliver gold coin, gold bullion, and gold certificates by May 1.",
      caption:
        "The 1933 notice ordering Americans to deliver their gold coin, bullion and gold certificates by 1 May 1933. U.S. Government Printing Office.",
      credit:
        "Inline image from the GoldSilverHQ X Article on how America collected gold in 1933, then revalued it.",
      width: 671,
      height: 377,
      layout: "breakout",
    },
  },
  {
    heading: "Narrow exceptions",
    paragraphs: [
      "There were exceptions, and they were narrow. A person could keep up to **$100** in gold coin and certificates in total. Coins with a recognised special value to collectors of rare and unusual coins were exempt. So was gold needed for \"legitimate and customary use in industry, profession or art\" — the dentist, the jeweller and the sign-maker. Wilfully breaking the order could bring a fine of up to **$10,000**, up to ten years in prison, or both.",
      "**$100** covers coin and certificates together. Coins of recognised special value to collectors of rare and unusual coins could be kept. So could gold for the dentist, the jeweller, and the sign-maker. Wilful breaking could mean up to **$10,000**, up to ten years, or both.",
      "A **$20** gold certificate of the series of **1928** had been redeemable in gold coin on demand. Under the April order, paper like that had to be handed in.",
    ],
    figure: {
      src: "/images/blog/collected-gold-1933-revalued-gold-certificate.jpg",
      alt: "A Series of 1928 twenty-dollar gold certificate with an orange seal and a promise to pay the bearer in gold coin.",
      caption:
        "A $20 gold certificate, series of 1928. Paper like this, once redeemable in gold coin on demand, had to be handed in under the 1933 order. National Museum of American History / Smithsonian.",
      credit:
        "Inline image from the GoldSilverHQ X Article on how America collected gold in 1933, then revalued it.",
      width: 1200,
      height: 1055,
      layout: "breakout",
    },
  },
  {
    heading: "The dollar pushed down in stages",
    paragraphs: [
      "Through the autumn of **1933** the administration pushed the dollar down in stages. From October, the Reconstruction Finance Corporation — a government lending agency — bought gold at prices raised step by step. Paying more dollars for the same ounce meant each dollar was worth less gold.",
      "From October the Reconstruction Finance Corporation, a government lending agency, raised step by step the price at which it took gold. More dollars for the same ounce meant less gold in each dollar. The public had already turned gold in at **$20.67**.",
    ],
  },
  {
    heading: "Title moves to the Treasury",
    paragraphs: [
      "Then, in January **1934**, Congress locked the new arrangement into law. The Gold Reserve Act, signed on **30 January**, vested title to all monetary gold in the United States — not only the gold handed in by the public, but also the gold coin and bullion held by the Federal Reserve Banks themselves. The Federal Reserve received credits on the Treasury's books, payable in a new form of gold certificate that the public could not redeem for gold. Ownership of the nation's monetary gold had moved, by law, to the Treasury.",
      "Title covered the public's gold and the Federal Reserve Banks' own coin and bullion. The Federal Reserve got credits, payable in gold certificates the public could not redeem. The Treasury held the monetary gold.",
    ],
  },
  {
    heading: "A lighter dollar",
    paragraphs: [
      "The next day, **31 January 1934**, Roosevelt issued Proclamation 2072. It fixed the weight of the gold dollar at **15 5/21 grains**, nine-tenths fine. In plain terms, a dollar was now defined as **59.06 percent** of its former weight in gold — **25.8 grains** before. Turn that definition around, and one troy ounce of gold was worth **$35** instead of **$20.67**.",
      "Proclamation 2072, issued the next day, set the gold dollar at **15 5/21 grains**, nine-tenths fine. That weight is **59.06 percent** of the old **25.8 grains**. Turned around, a troy ounce is **$35** instead of **$20.67**.",
    ],
  },
  {
    heading: "One hundred ounces",
    paragraphs: [
      "Do the arithmetic on a small parcel and the mechanism becomes clear. One hundred ounces handed in during **1933** brought **$2,067** in other money. After **31 January 1934**, those same 100 ounces stood on the Treasury's books at **$3,500**. The **$1,433** difference did not go back to the person who had surrendered the gold. The White House said so at the time: the \"profit\" from reducing the gold content of the dollar \"accrues to the United States Treasury.\"",
      "The same hundred ounces are **$2,067** at the turn-in and **$3,500** on the books after **31 January 1934**. The **$1,433** stayed with the Treasury. The White House called it a profit from reducing the gold content of the dollar.",
    ],
  },
  {
    heading: "A profit without a new ounce",
    paragraphs: [
      "Across the whole national stock, that bookkeeping profit came to about **$2.8 billion**. The government's gold, valued at roughly **$4.2 billion** at the old price, was worth about **$7.0 billion** at the new one — without a single new ounce being mined.",
      "About **$2.8 billion** is the gap between roughly **$4.2 billion** at the old price and about **$7.0 billion** at the new one. No new ounce was mined. The ounces were the ones already in hand.",
    ],
  },
  {
    heading: "Where the windfall went",
    paragraphs: [
      "Congress had decided where most of that windfall would go. Two billion dollars became the Exchange Stabilization Fund, controlled by the Secretary of the Treasury with the President's approval, to deal in gold and foreign exchange to stabilise \"the exchange value of the dollar.\" The revaluation had paid for a permanent Treasury fund to defend the new dollar. The balance went into the Treasury's general fund.",
      "Two billion dollars of that profit became the Exchange Stabilization Fund. The Secretary of the Treasury controlled it, with the President's approval, to deal in gold and foreign exchange and to stabilise the exchange value of the dollar. The balance went into the Treasury's general fund. The revaluation had paid for a standing fund to defend the new dollar.",
    ],
  },
  {
    heading: "The direction reversed",
    paragraphs: [
      "From **1 February 1934** the Treasury stood ready, through the Federal Reserve Bank of New York acting as its agent, to take gold delivered to United States mints and assay offices at **$35** a fine troy ounce, less mint and handling charges. The direction of travel had reversed. Before **1933**, the citizen could demand gold for paper. After **1934**, the government turned gold into dollars — at a price it had set after the gold was already in its vaults.",
      "The Federal Reserve Bank of New York was the Treasury's agent. Delivery was at mints and assay offices, at **$35** a fine troy ounce less mint and handling charges. The old demand — gold for paper — had become a government price, set after the metal was already in the vaults.",
      "The **$20** coin of that year is the Saint-Gaudens double eagle, struck in the year gold coinage ended. What happened to those coins after they were struck is a separate note, [the $20 gold coin America melted, then hunted for decades](/blog/1933-double-eagle).",
    ],
    figure: {
      src: "/images/blog/collected-gold-1933-revalued-double-eagle.jpg",
      alt: "A 1933 Saint-Gaudens double eagle, the standing Liberty design, dated MCMXXXIII.",
      caption:
        "A 1933 Saint-Gaudens double eagle, a $20 gold coin struck in the year gold coinage ended. National Numismatic Collection.",
      credit:
        "Inline image from the GoldSilverHQ X Article on how America collected gold in 1933, then revalued it.",
      width: 1200,
      height: 607,
      layout: "breakout",
    },
  },
  {
    heading: "Three decades at $35",
    paragraphs: [
      "That **$35** price then held as America's official gold price for more than three decades, until the link between the dollar and gold for foreign governments was ended in **1971**. But the decisive move had been made in ten months in **1933** and **1934**, and it was a sequence, not a single act: close the banks, collect the metal at **$20.67**, take legal title to all of it, and only then announce that an ounce was worth **$35**.",
      "That **$35** held until **1971**, when the link for foreign governments ended. The person who had turned gold in during 1933 did not get a window back. The sequence was already finished: banks closed, metal collected at **$20.67**, title taken, and only then an ounce at **$35**.",
    ],
  },
  {
    heading: "The dates in order",
    paragraphs: [
      "The panic, the turn-in at the old price, the title, and the new ounce.",
    ],
    list: [
      "**4 March 1933.** Roosevelt takes office. Banks in dozens of states have closed or limited withdrawals.",
      "**6 March 1933.** A national bank holiday shuts every bank.",
      "**5 April 1933.** Executive Order 6102. Gold coin, bullion, and gold certificates are due by 1 May, exchanged at $20.67 an ounce.",
      "**1 May 1933.** Last day to deliver. Up to $100 in coin and certificates may be kept. Rare collector coins, and gold for industry, profession, or art, are exempt. Wilful breaking: up to $10,000, ten years, or both.",
      "**October 1933.** The Reconstruction Finance Corporation takes gold at prices raised step by step.",
      "**30 January 1934.** The Gold Reserve Act vests title to all monetary gold in the United States. The Federal Reserve receives credits the public cannot redeem for gold.",
      "**31 January 1934.** Proclamation 2072. The gold dollar is 15 5/21 grains, nine-tenths fine — 59.06 percent of the old 25.8 grains. An ounce is $35.",
      "**One hundred ounces.** $2,067 at the turn-in; $3,500 on the Treasury's books. The $1,433 difference accrues to the Treasury.",
      "**The stock.** About $2.8 billion of bookkeeping profit. Roughly $4.2 billion becomes about $7.0 billion, with no new ounce mined. Two billion dollars goes to the Exchange Stabilization Fund. The balance goes to the general fund.",
      "**1 February 1934.** The Treasury, through the Federal Reserve Bank of New York, takes gold at mints and assay offices at $35 a fine troy ounce, less charges.",
      "**1971.** The official $35 price has held for more than three decades. The dollar–gold link for foreign governments ends.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "Close the banks. Collect the metal at $20.67. Take legal title to all of it. Only then announce that an ounce is worth $35. The gold was in the vaults before the price moved, and the difference stayed with the Treasury.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2111435694715338752).",
    ],
  },
];

const johnLawBanqueRoyale1720: Section[] = [
  {
    heading: "",
    paragraphs: [
      "On **10 October 1720**, the French government announced that the notes of the Banque Royale, the royal bank in Paris, would stop being money on **1 November**. People still holding them could trade them in for government bonds or company shares, but they could no longer pay for bread with them. It was the end of the boldest money experiment Europe had yet seen, and of the man behind it, a Scottish gambler named John Law.",
      "**1 November** is the day the notes would cease to be money. Bonds and company shares were what a holder could still take in exchange. Bread is the everyday purchase named for what the paper could no longer buy. The portrait is John Law.",
    ],
    figure: {
      src: "/images/blog/john-law-banque-royale-1720-opening-portrait.jpg",
      alt: "Colorized portrait of John Law in a long curled wig, a dark coat, and a white cravat.",
      caption:
        "Portrait of John Law, placed with the announcement that the Banque Royale notes would stop being money.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the Scottish gambler who tried to replace France's gold with paper.",
      width: 2608,
      height: 3353,
      layout: "inset",
    },
  },
  {
    heading: "A goldsmith's son, and an idea about paper",
    paragraphs: [
      "Law was born in Edinburgh in **1671** into a family of goldsmiths and bankers. In **1694** he killed a man in a sword duel in London, was sentenced to death, and escaped to the Continent. For the next twenty years he moved from city to city, gambling with great skill and writing about money. His big idea was simple: a country short of gold and silver could grow richer by using paper instead.",
      "The London duel of 1694 ends in a death sentence and an escape to the Continent. Twenty years of gambling and of writing about money follow. The idea he carried into France was that paper could do the work where gold and silver were short.",
    ],
  },
  {
    heading: "A crown short of coin",
    paragraphs: [
      "France was the place for that trial. When Louis XIV died in **1715** he left debts of about **2.8 billion livres**, roughly ten years of the crown's income, and too little coin in circulation. The new regent, Philippe d'Orléans, listened to Law. In **May 1716** he let him open a private bank in Paris. From **1717** its notes could be used to pay taxes, and in **December 1718** it became the Banque Royale, backed by the king.",
      "**2.8 billion livres** is the debt left at the king's death, set here at about ten years of the crown's income. Too little coin means too little gold and silver money in circulation. Philippe d'Orléans is the regent. May 1716 is the private bank. From 1717 the notes pay taxes. December 1718 makes it the Banque Royale, with the king behind it.",
    ],
  },
  {
    heading: "Payable in silver coin",
    paragraphs: [
      "Every note carried the same promise: \"La Banque promet payer au Porteur à vüe … en Especes d'Argent.\" The bank promises to pay the bearer on demand, in silver coin.",
      "The bearer is the person holding the note. On demand is the moment that person asks. Especes d'Argent is silver coin. The plate is a Banque Royale note for **100 livres**, dated **1 January 1720**, and its text makes that promise.",
    ],
    figure: {
      src: "/images/blog/john-law-banque-royale-1720-banque-note.jpg",
      alt: "A Banque Royale note for 100 livres dated 1 January 1720, with a crowned coat of arms and a promise of payment in silver coin.",
      caption:
        "A Banque Royale note for 100 livres, dated 1 January 1720. The text promises payment \"en Especes d'Argent\", in silver coin.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the Scottish gambler who tried to replace France's gold with paper.",
      width: 2600,
      height: 1689,
      layout: "breakout",
    },
  },
  {
    heading: "The Mississippi Company",
    paragraphs: [
      "Law also built a trading company, first called the Company of the West and later the Company of the Indies, but known to everyone as the Mississippi Company. It held the monopoly on French Louisiana, where it founded New Orleans in **1718**. In **1719** it took over the royal mints, the collection of almost all taxes, and the national debt. Its shares had been issued at **500 livres**. Traded in the open air on the narrow rue Quincampoix in Paris, they reached **1,000 livres** in **July 1719**, **3,000** in **August**, and about **10,000** in **January 1720**.",
      "Company of the West, then Company of the Indies: the name in the street was the Mississippi Company. The longer account of the bank and the company is [John Law and the Mississippi Bubble](/history/banks-paper/john-law). French Louisiana is the monopoly, and New Orleans is the city founded there in 1718. In 1719 the same company took the royal mints, almost all tax collection, and the national debt. The shares started at 500 livres. Rue Quincampoix is the narrow street where Paris traded them in the open air, up to about 10,000 livres by January 1720. The engraving shows that street in 1720.",
    ],
    figure: {
      src: "/images/blog/john-law-banque-royale-1720-rue-quincampoix.jpg",
      alt: "Colorized engraving of a crowded Paris street in 1720, people packed between tall buildings to trade shares in the open.",
      caption:
        "Rue Quincampoix in 1720, where Paris crowded in to trade Mississippi shares. Engraving by Antoine Humblot, Rijksmuseum (CC0). Colorized.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the Scottish gambler who tried to replace France's gold with paper.",
      width: 1664,
      height: 1184,
      layout: "breakout",
    },
  },
  {
    heading: "The notes that bought the shares",
    paragraphs: [
      "The bank printed the notes that bought the shares, and the company used the money to take over the king's debts. On **5 January 1720**, Law became Controller-General of Finances, the most powerful money job in France.",
      "Controller-General of Finances, from 5 January 1720, is the office the account calls the most powerful money job in France.",
    ],
  },
  {
    heading: "A limit on gold and silver",
    paragraphs: [
      "Then people started turning their paper back into gold and silver, and Law turned on metal itself. On **27 February 1720**, it became illegal to own more than **500 livres** in gold or silver coin, and any payment over **100 livres** had to be made in notes. On **11 March** came the full plan: from **1 May**, nobody but goldsmiths could keep gold coin or gold bars, and most silver coin would follow at the start of **1721**.",
      "People were asking for the metal the notes had named. The February rule capped gold or silver coin at 500 livres and forced notes on any payment over 100 livres. The March plan, from 1 May, left gold coin and gold bars to goldsmiths alone. Most silver coin was to follow at the start of 1721.",
    ],
  },
  {
    heading: "Half the face value, then a retreat",
    paragraphs: [
      "The notes kept multiplying. About **1.1 billion livres** were out in early **March 1720**. By the end of **May** it was **2.2 billion**. On **21 May**, Law ordered the value of notes and shares cut in steps, the notes to half their face value by **December**. The uproar was so loud that the decree was cancelled six days later, and people were allowed to hold coin again. Law was dismissed, then called back within days.",
      "From about 1.1 billion livres in early March to 2.2 billion by the end of May is the multiplication. The 21 May order walked the notes down, by steps, to half their face value in December, and did the same in steps for the shares. Six days later that decree was cancelled, coin could be held again, and Law, dismissed, was called back within days.",
    ],
  },
  {
    heading: "The bank stops paying",
    paragraphs: [
      "It was too late. In **July** the bank began paying out small notes in coin, and people were crushed to death in the crowds. On **17 July** it stopped paying for good. Over the summer the government said the notes would be phased out, and on **10 October** it brought the end forward to **1 November**. About **1.2 billion livres** in notes were still in circulation. At market prices they were worth about **160 million livres** in silver, counted at **1719** coin values.",
      "Small notes, paid in coin, drew crowds in which people were crushed to death. 17 July is the day the bank stopped paying for good. The summer plan was a phase-out. 10 October moved the end to 1 November. About 1.2 billion livres of notes were still out, and at market prices they came to about 160 million livres in silver, using 1719 coin values. The chart sets that face value, from 1719 to 1721, against what the notes were worth in silver.",
    ],
    figure: {
      src: "/images/blog/john-law-banque-royale-1720-notes-vs-silver.jpg",
      alt: "Chart of Banque Royale notes from 1719 to 1721, comparing the face value in circulation with what the notes were worth in silver.",
      caption:
        "Banque Royale notes, 1719 to 1721: the face value of the notes in circulation against what they were worth in silver. Data: François R. Velde, Federal Reserve Bank of Chicago (2003).",
      credit:
        "Inline image from the GoldSilverHQ X Article on the Scottish gambler who tried to replace France's gold with paper.",
      width: 1600,
      height: 1000,
      layout: "breakout",
    },
  },
  {
    heading: "Out of Paris",
    paragraphs: [
      "The shares fell with the notes, to about **2,000 livres** in **September** and **1,000** in **December**. In mid-December Law slipped out of Paris, and by **22 December** he was in Brussels. He lived by gambling in one city after another and died poor in Venice on **21 March 1729**.",
      "About 2,000 livres in September and 1,000 in December is the fall in the shares. Mid-December is the exit from Paris, and 22 December is Brussels. After that he lived by gambling, city to city, and on 21 March 1729 he died poor in Venice. The Dutch satire of 1720, \"The Inventor of the Wind Trade on His Triumphal Car,\" mocks Law and his Mississippi shares.",
    ],
    figure: {
      src: "/images/blog/john-law-banque-royale-1720-wind-trade.jpg",
      alt: "Colorized Dutch satire of 1720 showing a bewigged man riding a fantastical car through a crowd, titled The Inventor of the Wind Trade on His Triumphal Car.",
      caption:
        "\"The Inventor of the Wind Trade on His Triumphal Car\", a Dutch satire of 1720 mocking Law and his Mississippi shares. Library of Congress (public domain). Colorized.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the Scottish gambler who tried to replace France's gold with paper.",
      width: 1168,
      height: 1696,
      layout: "inset",
    },
  },
  {
    heading: "The paper that was left",
    paragraphs: [
      "The cleanup took years. When the government checked the leftover paper in **1721** and **1722**, about **511,000** people came forward with some **2.5 billion livres** in paper. France stayed wary of paper money for a long time afterwards.",
      "The check is the count for 1721 and 1722: about 511,000 people, and some 2.5 billion livres of paper.",
      "The English banker Henry Thornton named the flaw in **1802**: \"He forgot that there might be no bounds to the demand for paper; that the increasing quantity would contribute to the rise of commodities: and the price of commodities require, and seem to justify, a still further increase.\"",
      "Thornton, an English banker, wrote that in 1802: a demand for paper without bounds, and prices that seem to justify still more of it.",
    ],
  },
  {
    heading: "The dates in order",
    paragraphs: ["From the private bank in Paris to the day the notes stopped being money."],
    list: [
      "**1671.** John Law is born in Edinburgh, into a family of goldsmiths and bankers.",
      "**1694.** He kills a man in a sword duel in London, is sentenced to death, and escapes to the Continent.",
      "**1715.** Louis XIV dies, leaving debts of about 2.8 billion livres and too little coin. Philippe d'Orléans, the regent, listens to Law.",
      "**May 1716.** A private bank opens in Paris. From 1717 its notes can pay taxes. In December 1718 it is the Banque Royale.",
      "**1718.** The Mississippi Company founds New Orleans. In 1719 it takes the mints, almost all taxes, and the national debt. Shares are issued at 500 livres.",
      "**July 1719–January 1720.** On rue Quincampoix the shares reach 1,000 livres, then 3,000, then about 10,000.",
      "**5 January 1720.** Law becomes Controller-General of Finances. The bank's notes are buying the shares.",
      "**27 February 1720.** Owning more than 500 livres in gold or silver coin becomes illegal. Payments over 100 livres must be in notes.",
      "**11 March 1720.** From 1 May, only goldsmiths may keep gold coin or gold bars. Most silver coin is to follow at the start of 1721.",
      "**21 May 1720.** With about 2.2 billion livres of notes out, Law orders a step-down to half face value by December. The decree is cancelled six days later.",
      "**17 July 1720.** After the payout of small notes in coin, and deaths in the crowds, the bank stops paying.",
      "**10 October 1720.** Notes still out, about 1.2 billion livres, are worth about 160 million livres in silver at 1719 values. They stop being money on 1 November.",
      "**22 December 1720.** Law is in Brussels. The shares are about 1,000 livres by December, down from about 2,000 in September.",
      "**21 March 1729.** He dies poor in Venice.",
      "**1721–1722.** About 511,000 people bring in some 2.5 billion livres of leftover paper.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "Every one of Law's notes had promised silver. In the end, silver was the one thing his bank could not pay.",
      "Payment to the bearer, on demand, in silver coin, is the line on the notes. The bank stops that payment on 17 July 1720. On 1 November the notes stop being money.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2108961807880867840).",
    ],
  },
];

const doubleEagle1933: Section[] = [
  {
    heading: "",
    paragraphs: [
      "On **9 October 1934**, two $20 gold coins were added to the national coin collection at the Smithsonian in Washington. They came from the Philadelphia Mint on the order of Nellie Tayloe Ross, the Director of the U.S. Mint. Both were dated 1933. They were meant to be the only ones of their kind left in the world.",
      "A double eagle is the $20 gold piece. The two that arrived were shiny, they carried the date 1933, and they were sent so that no others of that date would remain. The chart with that opening lists what was later paid for the ones that did get out of the Mint, from the $20 face value to $18.9 million.",
    ],
    figure: {
      src: "/images/blog/1933-double-eagle-price-ladder.jpg",
      alt: "Chart of prices paid for 1933 double eagles that left the Mint, from the $20 face value up to $18.9 million.",
      caption:
        "Prices paid for 1933 double eagles that got out of the Mint, from $20 face value to $18.9 million.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the $20 gold coin America melted, then hunted for decades.",
      width: 1600,
      height: 1000,
      layout: "breakout",
    },
  },
  {
    heading: "Struck, then locked in the vault",
    paragraphs: [
      "The Philadelphia Mint had struck **445,500** of these double eagles between **15 March** and **19 May 1933**. The timing could not have been worse. On **6 March**, two days after Franklin D. Roosevelt took office, the Treasury told the Mint to pay out gold only under license. On **5 April**, Roosevelt's Executive Order 6102 told Americans to hand in their gold coins, gold bars, and gold certificates by **1 May**. That order is the [1933 gold recall](/history/20th-century/1933-gold-recall).",
      "**445,500** is the number struck in those two months. The 6 March instruction limited gold leaving the Mint to a license. The 5 April order named gold coins, gold bars, and gold certificates, and it set 1 May as the day. The new coins never went out the door. They sat in sealed vaults while Washington decided what to do with them.",
    ],
    figure: {
      src: "/images/blog/1933-double-eagle-gold-notice.jpg",
      alt: "A 1933 printed notice telling Americans to turn in gold coin, gold bullion, and gold certificates by May 1.",
      caption:
        "The 1933 notice telling Americans to turn in their gold coin, bullion and gold certificates by May 1.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the $20 gold coin America melted, then hunted for decades.",
      width: 671,
      height: 377,
      layout: "breakout",
    },
  },
  {
    heading: "The order to melt",
    paragraphs: [
      "The answer came with the Gold Reserve Act of **January 1934**, which took gold coins out of American life for good. On **4 August 1934**, Ross ordered every branch of the Mint to start melting the gold coins on hand. Two of the 1933s were set aside for the Smithsonian. The rest waited their turn. Between **February and June 1937**, the furnaces in Philadelphia turned the stored double eagles into gold bars.",
      "The 4 August order covered every branch, not Philadelphia alone. The two set aside were kept out of the melt for the Smithsonian. What remained of the stored 1933s became bars in Philadelphia from February through June 1937. Ross directed the Mint from 1933 to 1953.",
    ],
    figure: {
      src: "/images/blog/1933-double-eagle-nellie-tayloe-ross.jpg",
      alt: "Black-and-white portrait of Nellie Tayloe Ross seated in a dark dress with a light collar.",
      caption: "Nellie Tayloe Ross, Director of the U.S. Mint from 1933 to 1953.",
      credit:
        "Inline image from the GoldSilverHQ X Article on the $20 gold coin America melted, then hunted for decades.",
      width: 1264,
      height: 1552,
      layout: "inset",
    },
  },
  {
    heading: "The ones that had already left",
    paragraphs: [
      "But some had already slipped out. In **February 1937**, a coin dealer named James Macallister paid **$500** for a 1933 double eagle from a Philadelphia jeweler, Israel Switt. He sold it the next day for **$1,600**. By the end of that year he had bought five, all from Switt, who kept changing his story about where they came from.",
      "These were already outside while the stored coins were still waiting for the furnace. **$500** is what Macallister paid. **$1,600** is what he received the next day. Five is the number he had bought from Switt by the end of 1937.",
      "Years later Switt told the Secret Service in a sworn statement: \"My first recollection of having bought and sold 1933 double eagles was about the beginning of February 1937.\" That was the same month the melting began.",
      "Nobody in Washington noticed for seven years. In **March 1944**, after one of the coins turned up in an upcoming auction, the Secret Service opened an investigation. Within two years agents had seized or collected eight coins, and a ninth surfaced in **1952**. Every one was melted. Investigators came to believe the coins had left through the Mint's cashier, George McCann, with Switt as the middleman. Switt admitted selling them but said he could not remember how he got them. By then it was too late to prosecute.",
      "The seven years are the gap before that March 1944 investigation. Eight coins were seized or collected within two years, and the ninth surfaced in 1952. All nine were melted. Investigators came to believe the path out was McCann, the cashier, with Switt as the middleman. Switt admitted the sales and said he could not remember how the coins reached him. It was too late to prosecute.",
    ],
  },
  {
    heading: "The coin that left for Egypt",
    paragraphs: [
      "One coin had already escaped. Shortly before the investigation began, a dealer sold a 1933 double eagle to King Farouk of Egypt, who owned more than **8,500** coins. His ministers asked the U.S. Treasury for an export license, and the Treasury, not yet aware of the theft, granted it. The coin left the country on **29 February 1944**.",
      "More than 8,500 is the size given for Farouk's collection. The license request came from his ministers. The Treasury granted it because it did not yet know of the theft, and **29 February 1944** is the day the coin left the country. The two pieces held back in 1934 were still the ones for the national collection. The plate is the Smithsonian's own 1933 double eagle, front and back, designed by Augustus Saint-Gaudens.",
    ],
    figure: {
      src: "/images/blog/1933-double-eagle-smithsonian-coin.jpg",
      alt: "The Smithsonian's 1933 double eagle, front and back, the Saint-Gaudens design, on a blue ground.",
      caption:
        "The Smithsonian's own 1933 double eagle, front and back, designed by Augustus Saint-Gaudens. National Numismatic Collection, photo by Jaclyn Nash (public domain).",
      credit:
        "Inline image from the GoldSilverHQ X Article on the $20 gold coin America melted, then hunted for decades.",
      width: 3200,
      height: 1617,
      layout: "breakout",
    },
  },
  {
    heading: "Cairo, a hotel suite, then an auction room",
    paragraphs: [
      "Washington spent years asking for it back. Farouk was overthrown in **1952**, and his collection went up for auction in Cairo in **1954**. The 1933 double eagle was in the catalog, then pulled from the sale at Washington's request. After that, it vanished.",
      "It came back on **8 February 1996**, in a suite at the Waldorf-Astoria hotel in New York. A British dealer, Stephen Fenton, and an American dealer, Jay Parrino, had come to sell a 1933 double eagle. The buyer had gone to the government, and Secret Service agents were waiting next door. They seized the coin and arrested both men. Fenton said the coin came from Farouk's collection.",
      "The criminal charges were dropped, and in **2001** Fenton and the government settled. The coin would be sold, with the money split between Fenton and the U.S. Treasury. First, the Treasury formally issued it as money, which made it the only 1933 double eagle ever lawfully released.",
      "On **30 July 2002**, it sold at auction in New York for **$7,590,020**. The last **$20** of that paid the coin's face value. In **2021** the buyer revealed himself as the shoe designer Stuart Weitzman, and on **8 June** Sotheby's sold the coin again for **$18,872,250**, a record for any coin.",
      "The last **$20** of the **$7,590,020** was the face value. Weitzman is the 2002 buyer, named in 2021. The later figure, **$18,872,250**, is what the sale reached, a record for any coin. The photograph is Franklin D. Roosevelt and King Farouk at Great Bitter Lake, Egypt, on **13 February 1945**, a year after the coin went to Cairo.",
    ],
    figure: {
      src: "/images/blog/1933-double-eagle-roosevelt-farouk.jpg",
      alt: "Franklin D. Roosevelt and King Farouk of Egypt seated together outdoors, with naval officers standing behind them.",
      caption:
        "Franklin D. Roosevelt and King Farouk of Egypt at Great Bitter Lake, Egypt, 13 February 1945, a year after the coin went to Cairo. National Archives (public domain).",
      credit:
        "Inline image from the GoldSilverHQ X Article on the $20 gold coin America melted, then hunted for decades.",
      width: 2919,
      height: 2174,
      layout: "breakout",
    },
  },
  {
    heading: "Eleven more, then a table in Pittsburgh",
    paragraphs: [
      "The hunt never quite ended. In **2004** Switt's family handed ten more 1933 double eagles to the Mint to be checked. The Mint confirmed they were real and kept them. A jury sided with the government in **2011**, and in **2017** the Supreme Court declined to hear the family's appeal. Another owner, who had bought one on the open market, gave up an eleventh coin.",
      "On **28 August 2026**, the Mint put all eleven on display together for the first time, at a coin show in Pittsburgh. Of the **445,500** coins struck in 1933, fourteen are known to survive: two at the Smithsonian, eleven with the Mint, and one in private hands. That one is still the only 1933 double eagle anyone can legally own.",
      "Fourteen is that surviving count. Two are the Smithsonian pair from 1934. Eleven are the coins the Mint kept. The one in private hands is the coin issued as money in 2001, and it remains the only 1933 double eagle anyone can legally own.",
    ],
  },
  {
    heading: "The dates in order",
    paragraphs: [
      "The two coins for the Smithsonian, the melt, the coins that left, the one that came back, and the eleven in Pittsburgh.",
    ],
    list: [
      "**9 October 1934.** Two 1933 double eagles join the Smithsonian's national coin collection, sent by Nellie Tayloe Ross.",
      "**15 March–19 May 1933.** Philadelphia strikes 445,500 double eagles.",
      "**6 March 1933.** Two days after Roosevelt takes office, the Treasury tells the Mint to pay out gold only under license.",
      "**5 April 1933.** Executive Order 6102. Gold coins, gold bars, and gold certificates are to be handed in by 1 May.",
      "**January 1934.** The Gold Reserve Act takes gold coins out of American life.",
      "**4 August 1934.** Ross orders every Mint branch to begin melting gold coins on hand. Two 1933 double eagles are set aside for the Smithsonian.",
      "**February–June 1937.** Philadelphia melts the stored double eagles into bars. In February, James Macallister pays Israel Switt $500 for one and sells it the next day for $1,600. By the end of the year he has bought five, all from Switt.",
      "**29 February 1944.** A 1933 double eagle sold to King Farouk leaves the country under an export license. The Treasury was not yet aware of the theft.",
      "**March 1944.** A coin listed for auction starts a Secret Service investigation. Within two years, eight coins are seized or collected. A ninth surfaces in 1952. All nine are melted.",
      "**13 February 1945.** Roosevelt and Farouk at Great Bitter Lake, Egypt, a year after the coin went to Cairo.",
      "**1952.** Farouk is overthrown. In 1954 his collection is auctioned in Cairo. The coin is in the catalog, pulled at Washington's request, and then vanishes.",
      "**8 February 1996.** At the Waldorf-Astoria in New York, agents seize a 1933 double eagle and arrest Stephen Fenton and Jay Parrino. Fenton says the coin came from Farouk's collection.",
      "**2001.** The charges are dropped. Fenton and the government settle. The Treasury issues the coin as money, the only 1933 double eagle ever lawfully released, and the sale proceeds are to be split.",
      "**30 July 2002.** The coin sells in New York for $7,590,020. The last $20 pays the face value. In 2021 Stuart Weitzman identifies himself as the buyer. On 8 June, Sotheby's sells the coin for $18,872,250, a record for any coin.",
      "**2004.** Switt's family turns ten more 1933 double eagles over to the Mint. The Mint keeps them. A jury sides with the government in 2011. In 2017 the Supreme Court declines to hear the appeal. Another owner gives up an eleventh coin.",
      "**28 August 2026.** At a coin show in Pittsburgh, the Mint displays all eleven together for the first time. Fourteen 1933 double eagles are known: two at the Smithsonian, eleven with the Mint, and one in private hands.",
    ],
  },
  {
    heading: "Close",
    paragraphs: [
      "Two coins were held back in 1934 so the date would survive in a public collection. Of the 445,500 struck, fourteen are known today. One of them is still the only 1933 double eagle anyone can legally own.",
      "A shorter version of this note first appeared as an [X Article](https://x.com/i/article/2108617063258308608).",
    ],
  },
];

const sovietGoldReserves1991Collapse: Section[] = [
  {
    heading: "",
    paragraphs: [
      "At the end of 1991, the former Soviet Union's official gold reserve was 290 tons. Two years earlier, industry estimates had put that reserve somewhere between 2,000 and 2,500 tons.",
      "Mikhail Gorbachev resigned as Soviet president on 25 December 1991. On 2 January 1992, Russia freed most prices. The drained reserve and the price jump belong to the same collapse. They do not share one cause.",
    ],
  },
  {
    heading: "The gap between the estimates and the books",
    paragraphs: [
      "Before 1991, the Soviet state kept gold production, stocks, and sales secret. Outsiders used estimates.",
      "An IMF working paper of December 1991, by Gary O'Callaghan, recorded the industry view. Reserves at the end of 1989 were placed at some 2,300 tons. The range, including possible error, was put at 2,000 to 2,500 tons. A large part of the total was likely held outside Gosbank, the state bank.",
      "In September 1993 the IMF published a later official series in Occasional Paper 105. Table 3 gives year-end reserves of 784.0 tons in 1989, 484.6 tons in 1990, and 290.0 tons in 1991. The 1991 figure is marked as data from the Russian authorities.",
      "The same table lists exports of 245.5 tons in 1989, 474.6 tons in 1990, and 319.1 tons in 1991. Mine production was 304.0 tons in 1989 and 302.0 tons in 1990.",
      "On 28 September 1991, the Los Angeles Times reported Grigory Yavlinsky, then deputy chairman of the committee managing the Soviet economy. He said the Soviet Union held only 240 tons in gold reserves, worth about $2.7 billion. He said it had sold 470 tons the previous year, and had pawned 110 tons with little prospect of recovery.",
      "Other statements differed. The IMF noted a Yavlinsky figure, reported by Reuters on 16 October 1991, of 390 tons in October 1991, of which 150 tons had been swapped. Nikolai Ryzhkov said the reserve was 784 tons at the end of 1989. Alexander Doumnov of Gosbank said the bank had 375 tons in mid-1991. The IMF wrote that it was not clear whether Yavlinsky meant total stocks, or a second reserve outside Gosbank, perhaps at the Finance Ministry.",
    ],
  },
  {
    heading: "Where the gold went",
    paragraphs: [
      "The gold left mainly because the state needed foreign exchange.",
      "The IMF notes that on 22 February 1991 it was revealed that the Soviet Union had placed 234 tons of gold on the market in 1990 to pay for food imports. Yavlinsky tied the sales to falling oil exports and earlier import orders.",
      "The Los Angeles Times reported that the Soviet Union had spent all of its $15 billion in foreign currency reserves the previous year. The government was about $4 billion overdrawn at its foreign banks.",
      "A swap is not the same as a sale. In a swap, gold is pledged against cash, often with a claim to recover it later. Yavlinsky said the 110 tons had been pawned, and that recovery looked unlikely.",
      "The 1993 IMF paper warned about the books. Reserve data for 1967 to 1991 probably exclude gold that had been swapped. Export data for later years apparently include swaps as well as outright sales.",
      "A fall in the reserve can mix metal sold, metal pledged, and metal counted by one office but not another. The 290 tons are the official reserve reported by the Russian authorities, not a vault count outsiders could check at the time.",
    ],
  },
  {
    heading: "What ruble savers met in 1992",
    paragraphs: [
      "Gorbachev's resignation ended the union. It did not settle the ruble.",
      "Effective 2 January 1992, Russia carried out a comprehensive price liberalization. IMF Occasional Paper 104 records the decree signed on 3 December 1991, with implementation postponed to 2 January 1992.",
      "Rosstat's consumer price index shows the jump. In January 1992 the index stood at 345.3 percent of the previous month, a rise of 245.3 percent. For December 1992 against December 1991, the index stood at 2,608.8, a rise of 2,508.8 percent.",
      "IMF tables drawn from Goskomstat use other indices. Its hybrid consumer price index rose 245 percent in January 1992 and 2,509 percent within the year. Its national urban index rose 296.0 percent in January and 2,318 percent within the year.",
      "Household ruble balances lost purchasing power with those prices. IMF staff calculations put real household balances of cash and deposits at 17.7 in December 1992, with 1987 equal to 100. In January 1992 that real index was about 25 to 29, against about 94 to 108 in December 1991. The range depends on how 71.9 billion rubles of deposits, frozen until April 1992, were counted.",
      "Interest did not repair the loss. Household interest earnings were 93 billion rubles in 1992, no more than 5 percent of the increase in nominal household balances, the IMF said.",
      "Russia later rebuilt a much larger gold stock. Interfax, citing the Bank of Russia, reported 72.8 million troy ounces on 1 October 2026, about 2,260 tons, valued at $301.6 billion. On 30 November 2026, the bank reported gold at $259.058 billion of international reserves of $687.134 billion, or 37.7 percent.",
      "Today's reserve books, including Russia's, are set out in [Central-bank gold reserves](/markets/central-bank-gold-reserves). Hard money and state-issued money are compared in [Hard money vs fiat](/sound-money/hard-money-vs-fiat). Another collapse of purchasing power, in Germany in 1923, is set out in [Weimar’s mark and what purchasing power means](/blog/weimar-purchasing-power-note).",
    ],
  },
  {
    heading: "What the missing gold does not explain",
    paragraphs: [
      "The strongest counterargument concerns cause.",
      "The reserve fell sharply in 1990 and 1991. Consumer prices then exploded in 1992. That timing invites a simple story: the gold vanished, so the ruble failed. The evidence does not support that as the main mechanism.",
      "The IMF described a widening gap between money incomes and goods, under fixed official prices. Shortages grew, and control over prices slipped. It discussed a larger monetary overhang as one reason the January jump was so large. In December 1991, money amounted to about three-fourths of annualized GDP.",
      "When most prices were freed, that accumulated money met prices that could finally rise. Fiscal strain and the break-up of central control belong in the same account. Gold sales showed the hard-currency shortage. They did not set ruble prices in 1992.",
      "The gold numbers themselves were contested. Officials disagreed about totals, swaps, and stocks held outside Gosbank or perhaps at the Finance Ministry. Reserve data probably excluded swapped gold, while later export data apparently included swaps.",
      "What remains solid is narrower. By the end of 1991 the official reserve was 290 tons. Outside estimates for the end of 1989 had been far higher. In 1992, consumer prices rose 2,508.8 percent from December to December. Missing gold explains a drained reserve. It does not, by itself, explain that loss of purchasing power.",
      "If a state can sell, swap, or reassign its gold while prices are still controlled, what does the reserve figure tell a saver about the money in hand?",
    ],
  },
  {
    heading: "Sources",
    paragraphs: [
      "Sources: [IMF Working Paper WP/91/120, December 1991](https://www.elibrary.imf.org/view/journals/001/1991/120/article-A001-en.xml); [IMF Occasional Paper 105, September 1993](https://www.elibrary.imf.org/display/book/9781557752819/ch003.xml); [Los Angeles Times, 28 September 1991](https://www.latimes.com/archives/la-xpm-1991-09-28-mn-2830-story.html); [BBC On This Day, 25 December 1991](https://www.bbc.com/onthisday/low/dates/stories/december/25/newsid_2542000/2542749.stm); [IMF Occasional Paper 104, June 1993](https://www.elibrary.imf.org/display/book/9781557752956/ch002.xml); [Rosstat consumer price indices, updated 14 February 2012](https://web.archive.org/web/20121102150434/http://www.gks.ru/free_doc/new_site/prices/potr/2011/I-ipc.htm); [Bank of Russia international reserves, 30 November 2026](https://www.cbr.ru/eng/hd_base/mrrf/mrrf_m/); [Interfax, 20 October 2026](https://interfax.com/newsroom/top-stories/119622/); [Interfax, 7 December 2026](https://interfax.com/newsroom/top-stories/120194/).",
    ],
  },
];

const france1945FrancDevaluationGoldRevaluation: Section[] = [
  {
    heading: "",
    paragraphs: [
      "On 26 December 1945, France made its currency cheaper in dollars and its gold more expensive in francs. The two moves happened together, but they were not the same thing.",
      "The first move was a devaluation. A notice in the Journal Officiel, France's official gazette, set a new parity of 119.10669 francs to one U.S. dollar and 480 francs to one pound sterling. The official buying rate for the dollar became 118.9 francs, and the selling rate 119.3. The old buying and selling rates had been 49.53 and 49.72 francs. The Federal Reserve Bulletin of August 1946 put the result plainly: a devaluation of the franc of approximately 58 percent.",
      "In plain terms, one dollar now cost more than twice as many francs. Anyone holding francs could buy fewer dollars, and fewer imported goods priced in dollars, than before.",
    ],
  },
  {
    heading: "Devaluation and revaluation are different",
    paragraphs: [
      "A devaluation lowers what a currency buys abroad. A gold revaluation changes the price at which a central bank records the gold it already owns.",
      "France did the second through a convention signed on 24 December 1945 between the Bank of France and the government. A law of 26 December 1945 approved it. The Bank's gold was now valued at 134,027.90 francs per kilogram of fine gold. The previous rate, set on 29 February 1940, had been 47,605.45 francs.",
      "Before the change, the gold reserve stood at 65.2 billion francs. The new rate raised it by 118.2 billion francs, to 183.4 billion. No new gold entered the vault for that increase. The same metal was simply counted at a higher franc price.",
      "The United States had used the same bookkeeping in 1934, when it lifted its official gold price from $20.67 to $35 an ounce. That episode is told in [How America Collected Gold in 1933, Then Revalued It](/blog/collected-gold-1933-revalued).",
    ],
  },
  {
    heading: "Where the 118 billion francs went",
    paragraphs: [
      "The gain was real on paper and useful to the state. It was also assigned in advance.",
      "At the same moment, 400 tons of gold moved from the Bank of France to the Exchange Stabilization Fund. At the new price, that gold was worth 53.6 billion francs. That left the Bank with a gold reserve of 129.8 billion francs. A contemporary French statistical chronicle counted the reserve before the change at 1,350 tons, and afterwards at 950 tons.",
      "The convention of 24 December 1945 set out how the gain would be used. The chronicle gives the split in exact figures:",
      "53.6 billion francs paid for the 400 tons transferred to the Exchange Stabilization Fund.",
      "40 billion francs cancelled negotiable Treasury bills on the Bank's books. The Bank had received those bills for gold it handed to the fund under agreements of 29 February 1940 and 20 September 1945.",
      "10.7 billion francs covered exchange guarantees in financial agreements with other countries. The Federal Reserve Bulletin rounds this item to 11 billion francs. It names the central banks involved: Argentina, Belgium, Denmark, Sweden, Switzerland and Czechoslovakia.",
      "14 billion francs went to the credit of the Treasury's account at the Bank of France.",
      "The Federal Reserve Bulletin adds what the fund's gold was for. It was being spent mainly to meet overseas obligations, especially imports from the United States. A further transfer of 35 billion francs of gold to the fund followed under an agreement of 11 April 1946.",
    ],
  },
  {
    heading: "Who gained and who paid",
    paragraphs: [
      "The state gained room to manoeuvre. Cancelling 40 billion francs of Treasury bills wiped out debt the government owed, through those bills, to its own central bank. The Treasury also received 14 billion francs in its account. The Exchange Stabilization Fund received gold it could spend abroad.",
      "Foreign central banks with guaranteed franc balances were protected from the fall in the franc. Their balances were written up, so the devaluation did not shrink what those balances were worth to them.",
      "Holders of francs were on the other side. A devaluation of about 58 percent meant their money bought fewer foreign goods. Nothing in the allocation sent the book gain back to savers.",
      "The state went further than the exchange rate. A law of 25 December 1945 authorized the government to requisition gold, foreign exchange and foreign securities owned by French individuals or corporations. The stated purpose was again to meet overseas payments. In 1946, decrees requisitioned French-owned liquid assets in pounds and dollars, gold deposits held abroad by French nationals, and foreign securities.",
      "There was one more quiet effect. Writing the gold up in francs made the Bank's reserve look larger, even as 400 tons left it. The National Bank of Belgium noted the result. On 27 December 1945, the gold cover of the note issue was only 23 percent, despite the revaluation.",
    ],
  },
  {
    heading: "The case for the change",
    paragraphs: [
      "The strongest argument for the devaluation is that the old rate no longer matched French prices.",
      "The National Bank of Belgium set out the background in February 1946. Note circulation had grown from 108.8 billion francs in December 1938 to a peak of 632.9 billion in October 1944. It put a provisional index of regulated wholesale prices at 447 in October 1945, with 1938 equal to 100. It judged that the old rates, 200 francs to the pound and 49.625 francs to the dollar, held back exports. The new parities, it wrote, did not look excessive given French prices and wages.",
      "That argument explains why the old rate was hard to defend. It does not turn the revaluation into new wealth. A higher franc price for gold did not add one kilogram to the reserve. It gave the state a larger franc figure to spend, cancel debt with, and hand to its exchange fund.",
      "The new parity also did not settle the franc's value. The French statistical chronicle reported that pound and dollar notes traded on the black market at twice their legal value. By the end of June 1946, it added, some circles already spoke of another devaluation.",
      "Twenty years later, France was again moving between dollars and gold, this time by turning dollar reserves into American metal. That story is told in [Why France exchanged US dollars for gold in 1965](/blog/france-traded-dollars-for-gold). The wider postwar system behind both episodes is covered in the [Nixon Shock Explained page on Bretton Woods and 1971](/history/20th-century/bretton-woods-nixon-1971).",
      "What does a central bank's gold figure show when the state can change the price written beside it?",
    ],
  },
  {
    heading: "Sources",
    paragraphs: [
      "Sources: [Federal Reserve Bulletin, August 1946](https://fraser.stlouisfed.org/files/docs/publications/FRB/1940s/frb_081946.pdf); [Federal Reserve Bulletin, August 1946, full text](https://fraser.stlouisfed.org/title/federal-reserve-bulletin-62/august-1946-21140/fulltext); [Federal Reserve Bulletin, January 1946](https://fraser.stlouisfed.org/files/docs/publications/FRB/1940s/frb_011946.pdf); [National Bank of Belgium Bulletin, February 1946](https://www.nbb.be/doc/ts/publications/economicreview/1946/1946.02.01-BULL.pdf); [Journal de la Société de statistique de Paris, 1946](https://www.numdam.org/item/JSFS_1946__87__274_0.pdf).",
    ],
  },
];

const bodies: Record<string, Section[]> = {
  "blog/soviet-gold-reserves-1991-collapse": sovietGoldReserves1991Collapse,
  "blog/france-1945-franc-devaluation-gold-revaluation": france1945FrancDevaluationGoldRevaluation,
  "blog/peseta-born-as-real-silver": pesetaBornAsRealSilver,
  "blog/collected-gold-1933-revalued": collectedGold1933Revalued,
  "blog/john-law-banque-royale-1720": johnLawBanqueRoyale1720,
  "blog/1933-double-eagle": doubleEagle1933,
  "blog/france-traded-dollars-for-gold": franceTradedDollarsForGold,
  "blog/idaho-city-1862-gold-dust": idahoCity1862GoldDust,
  "blog/coinage-act-1792-section-19": coinageAct1792Section19,
  "blog/gold-futures-same-day-1974": goldFuturesSameDay1974,
  "blog/edward-vi-1551-silver": edwardVi1551Silver,
  "blog/foreign-silver-legal-tender-1857": foreignSilverLegalTender1857,
  "blog/philadelphia-mint-1792": philadelphiaMint1792,
  "blog/government-only-money-printer-1877": governmentOnlyMoneyPrinter1877,
  "blog/us-gold-booked-at-42-22": usGoldBookedAt4222,
  "blog/australia-1813-holey-dollar": australia1813HoleyDollar,
  "blog/greenspan-1966-print-money": greenspan1966PrintMoney,
  "blog/mises-inflation-as-policy": misesInflationAsPolicy,
  "blog/spanish-silver-first-global-money": spanishSilverFirstGlobalMoney,
  "blog/sweden-1931-left-gold": sweden1931LeftGold,
  "blog/interest-costs-vs-us-gold": interestCostsVsUsGold,
  "blog/september-1971-official-gold-price": september1971OfficialGoldPrice,
  "blog/china-1934-silver-appeal": china1934SilverAppeal,
  "blog/when-exchanges-change-the-silver-rules": exchangesChangeSilverRules,
  "blog/ltcm-1998-consortium": ltcm1998Consortium,
  "blog/newton-1717-guinea": newton1717Guinea,
  "banks-paper/john-law": johnLaw,
  "20th-century/panic-1907-fed": panic1907,
  "20th-century/weimar-1923": weimar,
  "20th-century/bretton-woods-nixon-1971": nixon,
  "20th-century/classical-gold-standard-end": classicalGold,
  "20th-century/1933-gold-recall": goldRecall1933,
  "sound-money/what-is-sound-money": whatIsSoundMoney,
  "sound-money/hard-money-vs-fiat": hardMoneyVsFiat,
  "sound-money/inflation-purchasing-power": inflation,
  "sound-money/backed-money": backedMoney,
  "gold-silver/bars-vs-coins": barsVsCoins,
  "gold-silver/premium-over-spot": premiumOverSpot,
  "gold-silver/storage": storage,
  "gold-silver/spotting-fakes": spottingFakes,
  "gold-silver/beginner-checklist": beginnerChecklist,
  "gold-silver/buying-online": buyingOnline,
  "banks-paper/warehouses-to-public-banks": warehouses,
  "banks-paper/bank-of-amsterdam": amsterdam,
  "banks-paper/bank-of-england": england,
  "banks-paper/assignats": assignats,
  "ancient/why-markets-chose-gold-silver": whyMarkets,
  "ancient/lydia-first-coins": lydia,
  "ancient/greece-silver-trade": greece,
  "ancient/rome-denarius-aureus": rome,
  "ancient/solidus-continuity": solidus,
  "america/early-us-coinage": earlyUs,
  "america/jackson-and-the-bank": jackson,
  "america/greenbacks-civil-war": greenbacks,
  "america/crime-of-1873": crime1873,
  "america/road-back-gold": roadBack,
  "silver/potosi": potosi,
  "silver/piece-of-eight": pieceOfEight,
  "silver/bimetallism": bimetallism,
  "silver/silver-thursday": silverThursday,
  "silver/monetary-and-industry": silverIndustry,
  "markets/official-gold-book-value": officialGoldBookValue,
  "markets/central-bank-gold-reserves": centralBankGoldReserves,
  "markets/gold-silver-ratio": goldSilverRatio,
  "markets/physical-silver-demand-by-country": physicalSilverDemandByCountry,
};

export function getBody(cluster: string, slug: string): Section[] | null {
  return bodies[`${cluster}/${slug}`] ?? null;
}

/** Every article body keyed by `cluster/slug`. */
export function listBodies(): [string, Section[]][] {
  return Object.entries(bodies);
}

/** Pillar hub /history — rendered by the history index route. */
export const historyHubBody: Section[] = [
  {
    heading: "",
    paragraphs: [
      "In the autumn of **1923**, a German mark could buy less by the hour than it had bought that morning. Half a century later, on **15 August 1971**, the United States closed the last official promise that foreign governments could still turn dollars into gold at a fixed price. Those two dates are not the beginning of money. They are late chapters in a much older argument: what a unit is, who may create it, and what happens when the stop fails.",
      "Coins get clipped. Banks write receipts that begin as claims on metal and end as notes people are told to trust. Legislatures rename mint ratios, suspend convertibility, or recall gold from private hands. Crowds form at doors that cannot pay.",
    ],
  },
  {
    heading: "From metal in the hand to paper that floats",
    paragraphs: [
      "The story does not start with a modern central bank. Traders settled in gold and silver by weight; a stamp cut the cost of checking that metal; a warehouse ticket began to pay a debt while the bullion stayed in the vault. Paper is late. Fiat — money that exists by law and habit rather than by redeemability into a known weight — is later still.",
      "Lydia, Greece, and Rome turned the stamp into a fiscal tool long before any national bank. Centuries later the receipt becomes a note: Amsterdam’s public bank, the Bank of England’s war charter, [John Law’s **1720** System](/history/banks-paper/john-law), and the French [assignats](/history/banks-paper/assignats). Each broke under its own laws, in its own century.",
    ],
  },
  {
    heading: "One republic, one white metal, one crowded century",
    paragraphs: [
      "Inside the United States the fight was often a statute fight: what the dollar is. From the **1792** coinage law through Jackson’s bank war, Civil War greenbacks, the silver question after **1873**, and a gold definition in **1900**, Congress kept rewriting the unit — then handed off before the Fed. Silver has its own gravity. A mountain at [Potosí](/history/silver/potosi) poured the metal into Atlantic and Pacific trade; a global coin, mint-ratio fights, and the **1980** squeeze followed. None of that is a footnote to gold.",
      "The crowded modern century opens with a private rescue after **1907**, a new central bank, and classical gold’s wartime end. [Weimar **1923**](/history/20th-century/weimar-1923) shows what happens when the printing press outruns the stop. The **1933** US gold recall, Bretton Woods, and the [**1971** gold-window close](/history/20th-century/bretton-woods-nixon-1971) close the official promise — similar mechanisms in different years, under different laws.",
    ],
  },
];

/** Pillar hub /sound-money — rendered by the sound-money index route. */
export const soundMoneyHubBody: Section[] = [
  {
    heading: "",
    paragraphs: [
      "People argue about gold and paper money with a handful of words, and they rarely mean the same thing by them. One person says “backed” and means a note you can swap for metal at a bank counter. Another means gold sitting in a central-bank vault that nobody can ask for. Until the words are pinned down, the argument goes in circles.",
      "The oldest of those words names money the issuer cannot simply create more of. For most of history the limit was the metal: an ounce of gold takes real work to dig out and refine. Later the limit was a statute, when a paper note could be exchanged for a fixed weight of gold or silver. Ask whether the issuer can add to the supply by decision alone, and most of the other questions sort themselves out.",
    ],
  },
  {
    heading: "Money nobody can simply make more of",
    paragraphs: [
      "A banknote that pays for groceries on Monday works as money today. It says nothing about next week. [Sound money](/sound-money/what-is-sound-money) is that gap: a currency accepted everywhere can still lose value if whoever issues it is free to expand the supply.",
      "The English is old. A sound coin rang true when dropped on a counter. A clipped or plated coin gave a dull note. Merchants tested coins that way because forgers, and sometimes rulers, shaved off metal. The worry has always been a coin worth less than it claims.",
    ],
  },
  {
    heading: "Mined, or made by law",
    paragraphs: [
      "[Hard money vs fiat](/sound-money/hard-money-vs-fiat) is a question of cost. Gold has to be mined, and no vote adds an ounce to the world’s stock. **Fiat** money exists because a government says so and people keep accepting it. The word is Latin for “let it be done.” A treasury can issue a new note with a signature.",
      "Some fiat currencies have held steady for years. Roman emperors had cut the silver in the denarius to a few percent by the 270s AD. The same note can also change category overnight. When the United States stopped exchanging dollars for gold in August 1971, the notes in people’s wallets looked exactly as before. Only the law stood behind them.",
    ],
  },
  {
    heading: "What money buys over the years",
    paragraphs: [
      "[Inflation and purchasing power](/sound-money/inflation-purchasing-power) is the loss in ordinary terms: how much bread or rent an hour of work pays for, across decades. Rising prices are what people notice. The change is in the currency. Hyperinflation is the extreme. The economist Phillip Cagan drew the line in 1956 at prices rising by half or more in a single month.",
      "Prices also rise for reasons that have nothing to do with the unit, such as war, drought, or a failed harvest. A hard unit cannot stop a harvest from failing. What it removes is an issuer adding to the supply whenever the budget runs short.",
    ],
  },
  {
    heading: "Gold in the vault, or gold you can claim",
    paragraphs: [
      "No word in these arguments gets stretched further than “backed.” [Backed money](/sound-money/backed-money) separates the two uses. A note is **redeemable** if you can hand it in and receive a known weight of metal. Gold in a vault that no holder has a right to claim is something else. Redeemability can be tested at a bank window. A slogan cannot.",
      "Governments hold gold for many reasons, and holding it does not make their notes convertible. Only the law does that, by giving the holder the right to ask. In the twentieth century that right was taken away in stages. Most of Europe’s warring governments suspended it in **1914**. Franklin Roosevelt’s Executive Order 6102 told Americans to hand in their gold coin in **1933**. Richard Nixon stopped exchanging dollars for gold with foreign governments in **1971**. Washington kept the gold. The US Treasury still reports about 261 million troy ounces.",
    ],
  },
  {
    heading: "Where the words were tested",
    paragraphs: [
      "In November **1923** one US dollar cost 4.2 trillion German paper marks. In **1933** Americans turned in their gold coin at $20.67 an ounce, and a year later Washington revalued gold at $35. On 15 August **1971** the last official link between the dollar and gold was cut. [Sound Money History](/history) tells each of these stories with the laws and the numbers.",
      "Two questions explain most of what happened. Who could create more money? And could a holder still walk into a bank with a note and walk out with metal?",
    ],
  },
];

export const practiceHubBody: Section[] = [
  {
    heading: "",
    paragraphs: [
      "A one-ounce coin on a table is metal you can weigh. The number on a dealing screen is a paper ounce. Between them sit fabrication, a premium, a place the object lives, and a later buyer who has to believe the stamp. Form, premium, storage, authenticity, and the size of a first holding are the mechanics of that gap.",
      "Why those two metals kept winning in trade is older: [why markets chose gold and silver](/history/ancient/why-markets-chose-gold-silver) — portability, durability, divisibility, recognizability. Hard, fiat, and backed have to hold still when a stamp or a vault invoice is in front of you; those words live under [Sound Money](/sound-money). Weimar, the Fed, and **1971** are in [Sound Money History](/history). A Treasury book value of **$42.22** is an accounting line, not a bid for a cast bar. Official book rates and country offtake sit under [Markets](/markets).",
    ],
  },
  {
    heading: "The object",
    paragraphs: [
      "[Gold bars vs coins](/gold-silver/bars-vs-coins) compares objects. A bar is weight and fineness with a maker’s stamp. Larger bars spread minting and assay over more ounces, so the gap above the screen is often lower, and the metal packs tighter. Resale of a large bar can mean a counterparty who will assay, or who already trusts the brand and serial. A bullion coin carries a face value far below the metal. The extra cost often buys recognizability: a stranger can name the type without a laboratory. Small minted bars sit closer to coins. “Bars versus coins” is empty until the size is named. Proofs and scarce dates are a different market — metal with a story, rather than metal as metal.",
    ],
  },
  {
    heading: "The gap",
    paragraphs: [
      "[Premium over spot](/gold-silver/premium-over-spot) is the screen against the object. Spot is a paper ounce. The piece in hand was cast or struck, shipped, insured, and sold by someone who must later bid for it. The difference is fabrication, distribution, and the bid–ask of a physical book. A coin can carry a large premium and still be a clean product. A bar can sit near spot and still be hard to resell. The number that matters later is the bid, not only the ask. A thin product with a fat ask and a poor bid is expensive twice.",
    ],
  },
  {
    heading: "The place",
    paragraphs: [
      "[Storing gold and silver](/gold-silver/storage) is access, cost, and counterparty. Home keeps the metal near. Fire, theft, forgetfulness, and a safe that advertises itself sit with the household. There is no vault fee and no auditor. A vault is distant, and the risk sits with the operator. Allocated storage, done properly, identifies bars or coins; the paperwork names what is owned. Pooled or unallocated accounts are easier to run and easier to confuse with a bank deposit. If you cannot point to a bar list, you have a claim, not a pile. A seller who will “store it for you” and never ship has moved the custody question into another costume.",
    ],
  },
  {
    heading: "Copies, and a first holding",
    paragraphs: [
      "[Spotting fakes](/gold-silver/spotting-fakes) is a filter. Counterfeits exist, especially of popular coins and of small bars with famous stamps. The first defense is a counterparty you can still find in a year, a product common enough to be known, and weight and dimensions against the published spec. Weigh it. Measure it. Look at the edge, the reeding, and the stamp. None of that is conclusive. A price far below everyone else is a warning, not a bargain. A wrong test can damage a good piece. If a fake would matter, use a professional.",
      "First ounces are four decisions: what form, from whom, where the metal lives, and what gets written down. The [Beginner checklist](/gold-silver/beginner-checklist) is that sequence. Name the form and the size before the quote. Know the premium and the bid. Choose the place before a parcel moves. Keep invoices, serials, and a note of location that is not only the same drawer. If the channel is a screen, [Buying online](/gold-silver/buying-online) is the dealer’s identity, whether the payment is final, the shipping, and the empty box.",
    ],
  },
];

/** Pillar hub /markets — rendered by the markets index route. */
export const marketsHubBody: Section[] = [
  {
    heading: "",
    paragraphs: [
      "The U.S. Treasury still values its gold at **$42.22** an ounce, a price written into law in **1973** and never updated. On **9 October 2026** the LBMA Gold Price PM was **$4,186.30**. Both numbers are correct, and they answer different questions. Many of the figures quoted about gold and silver work that way: a price, a ratio, or a country ranking that means something precise and gets repeated as if it meant something else.",
      "The live [desk](/desk) shows prices and ratios as they move. The articles here take a few of those numbers apart — where each comes from, who publishes it, and what it counts.",
    ],
  },
  {
    heading: "The numbers behind the headlines",
    paragraphs: [
      "[Official gold book value](/markets/official-gold-book-value) explains the **$42.22**: how the official price climbed from $35 to its last statutory level after the **1971** gold-window close, why the Treasury still counts its roughly **261.5 million** ounces at that rate, and what you get when you divide a market price by it.",
      "[Central-bank gold reserves](/markets/central-bank-gold-reserves) covers the tonnes held, gold’s share of reserves, gold measured against GDP, and dated purchases and sales — China’s published stock, Poland’s buying, Canada’s reserve table that now reads **Gold: 0**, and the Bank of England’s gold auctions of **1999–2002**.",
      "The [gold–silver ratio](/markets/gold-silver-ratio) is gold’s price divided by silver’s. The same phrase, ounces of silver per ounce of gold, is also used for mine output and for metal in London vaults, and those three counts give very different answers: near **68**, near **7**, and near **3** in 2026. The article also dates the famous lows, about **17** in January **1980** and the “30:1” of late April **2011**.",
      "[Physical silver demand by country](/markets/physical-silver-demand-by-country) ranks countries by bars and coins bought in **2024** — the United States first at **64.9 million ounces**, India close behind at **59.8** — and sets beside it the **2025** tables for industrial use, jewelry, coin minting, and recycled scrap. China tops the factory table and barely registers on the bar-and-coin one.",
    ],
  },
  {
    heading: "Official gold beside the federal debt",
    paragraphs: [
      "The Treasury’s gold report for **31 August 2026** counts **261,498,926.241** fine troy ounces, booked at **$11,041,059,957.90**. On **7 October 2026** total public debt outstanding was **$40,284,036,147,367.19**. Beside that debt the book value is **0.027 percent**, and the market value at the **24 September 2026** LBMA Gold Price PM of **$4,266.40** is **2.769 percent**. The table on [official gold book value](/markets/official-gold-book-value) holds the debt and the ounces fixed and changes only the share. The gold is not earmarked to repay the debt.",
    ],
  },
  {
    heading: "Official sales, and the cap on them",
    paragraphs: [
      "On **26 September 1999** the Washington Agreement on Gold capped signatories’ sales at about **400 tonnes** a year and **2,000 tonnes** over five years. Switzerland sold **1,300 tonnes** from **1 May 2000** to **30 March 2005**, and about **1,290 tonnes** remained. Brown’s Bottom — **17** United Kingdom auctions from **July 1999** to **March 2002** — sold about **395 tonnes** at an average near **$275** an ounce. The central-bank gold reserves article dates all three.",
    ],
  },
  {
    heading: "China’s Treasuries and gold in 2026",
    paragraphs: [
      "Treasuries and gold sit on China’s reserve book with different end dates. TIC Table 5 prints mainland holdings of **$684.4 billion** at the end of **December 2025** and **$618.0 billion** at the end of **July 2026**. Reported official gold moved from about **2,306 tonnes** at the end of **2025** to about **2,410 tonnes** at the end of **September 2026**, about **+104 tonnes**. Part of the **$66.4 billion** Treasury difference is a lower bond price — the 10-year was **4.18 percent** on **31 December 2025** and **4.75 percent** on **31 July 2026** — rather than sales.",
    ],
  },
  {
    heading: "Where the numbers come from",
    paragraphs: [
      "Prices are the London (**LBMA**) and U.S. futures (**COMEX**) figures shown on the desk. Reserve figures come from IMF statistics, national central banks, and World Gold Council compilations. Silver demand comes from the World Silver Survey, researched by Metals Focus for the Silver Institute; mine output from the U.S. Geological Survey and the same survey. Every figure carries its date and source, because a July number and an August number from different books do not mix.",
      "Mine supply is ounces leaving the ground in a year, and it is a separate count again. The desk’s [Stocks & flows](/desk) tab shows mine output and above-ground metal beside these articles. No page here names a miner or a stock; the mine figures are geology, not picks.",
      "How $35 became $42.22, and what closed in **1971**, is told in [Sound Money History](/history). The Sunday evening the window closed, **15 August 1971**, is [Bretton Woods and Nixon 1971](/history/20th-century/bretton-woods-nixon-1971). Whether the cost of mining should limit money is taken up in [hard money vs fiat](/sound-money/hard-money-vs-fiat), and silver’s double life as money and industrial metal in [monetary history and industry](/history/silver/monetary-and-industry).",
    ],
  },
  {
    heading: "A July print and an October print",
    paragraphs: [
      "They are not one snapshot. The gold-to-GDP table uses the LBMA Gold Price PM of **$4,026.60** on **31 July 2026**, matched to gold books through that month. The debt comparison uses **7 October 2026** and the **24 September 2026** afternoon price. China’s Treasury figure in that pair stops in July; the gold figure runs through September. The opening **9 October 2026** LBMA Gold Price PM of **$4,186.30** does not revise either earlier London price. Each figure keeps the date on the document that printed it.",
    ],
  },
];

/** Cluster hub /history/20th-century — rendered by the cluster route from Cluster.sections. */
export const twentiethCenturyHubBody: Section[] = [
  {
    heading: "",
    paragraphs: [
      "In October **1907**, New York trust companies faced a run, and J. P. Morgan’s group organized private support because no Federal Reserve yet existed to do it. Sixty-four years later, on **15 August 1971**, the United States closed the last official promise that foreign governments could still turn dollars into gold at **$35** an ounce — the **gold window**.",
      "Between those two dates the rules of money changed faster, and more violently, than in the centuries before. A private rescue became a central bank. A peacetime gold standard ended in a war. A German mark stopped working as money. American citizens handed in their gold. A postwar system tied the world to the dollar and the dollar to gold, then let go. Most readers still live inside what that century built.",
    ],
  },
  {
    heading: "From a private rescue to a central bank",
    paragraphs: [
      "Congress answered **1907** with emergency currency legislation in **1908** and the Federal Reserve Act in **1913**. [The Panic of 1907 and the Fed](/history/20th-century/panic-1907-fed) follows that road: a trust-banking liquidity crisis, bankers improvising a lender of last resort, and the political fight that turned the improvisation into law. The Fed came after **1907**, not before it.",
      "A year after the new bank opened, war broke the older order around it. Before **1914**, major currencies were convertible into gold at fixed rates in peacetime, and gold moved between London, Paris, Berlin, and New York when the rates slipped. In the summer of **1914** the belligerents blocked gold exports and protected their notes. [The end of the classical gold standard](/history/20th-century/classical-gold-standard-end) tells how that machine stopped, and why the “returns to gold” of the **1920s** reused the name without rebuilding it.",
    ],
  },
  {
    heading: "Paper without a stop",
    paragraphs: [
      "Germany’s mark collapsed in **1923** under war debts, reparations, and extreme paper issue. By that autumn it no longer did the daily work of money: it bought less by the hour, and wages paid at noon were spent before supper. [Weimar 1923](/history/20th-century/weimar-1923) is that collapse, with its own causes, dates, and institutions. It was not a little inflation that got out of hand.",
      "Ten years later the United States left gold by a different road. In **1933** it recalled private monetary gold, and it later revalued official gold from **$20.67** to **$35** an ounce for the government’s own accounts. [The 1933 gold recall](/history/20th-century/1933-gold-recall) is the moment American citizens lost their monetary gold rights — nearly four decades before **1971**.",
    ],
  },
  {
    heading: "Thirty-five dollars an ounce",
    paragraphs: [
      "At Bretton Woods in **1944** the Allies rebuilt a **gold-exchange** system. Other countries pegged to the dollar and held dollars as reserves, and those dollars were supposed to be convertible into gold at **$35** an ounce for official holders. The promise held while the United States had gold to spare and the rest of the world wanted dollars more than metal. Through the **1960s** the strain showed.",
      "[Bretton Woods and Nixon 1971](/history/20th-century/bretton-woods-nixon-1971) follows the system from its founding to the Sunday evening of **15 August 1971**, when the window closed for foreign official holders.",
    ],
  },
  {
    heading: "",
    paragraphs: [
      "Paper had lost trust before. [John Law’s System](/history/banks-paper/john-law) broke in France in **1720**, and the revolutionary [assignats](/history/banks-paper/assignats) died in the **1790s**. **1971** did not invent paper money. The older chapters of [Sound Money History](/history) begin with coins and warehouse receipts.",
    ],
  },
];

/** Cluster hub /history/america — rendered by the cluster route from Cluster.sections. */
export const americaHubBody: Section[] = [
  {
    heading: "",
    paragraphs: [
      "What is a dollar? Congress kept answering. In **1792** it said gold and silver both, at a fixed ratio. Andrew Jackson answered by killing a national bank. The Civil War answered with **greenbacks** — paper dollars made legal tender for the war — that floated below gold in New York until resumption. After **1873** the country argued over silver as if the Mint’s list of coins were a crime. In **1900** a statute defined the dollar in gold alone.",
      "In the young republic, the unit was argued out in public law. Congress named a **mint ratio** (the official exchange between gold and silver coins), chartered or killed a bank, made paper legal tender, dropped a silver dollar from free coinage, then defined the dollar in gold. Markets answered with **Gresham’s pattern** — when law prices two monies wrong, the overvalued “bad” money stays in the till and the undervalued “good” money leaves — and with gold premiums and drains on the Treasury’s reserve.",
    ],
  },
  {
    heading: "Fifteen to one",
    paragraphs: [
      "The [Coinage Act of 1792](/history/america/early-us-coinage) wrote both metals into law at **fifteen to one**: **bimetallism**, gold and silver legal at a fixed ratio. The Spanish dollar, the silver coin Americans already carried, shaped the weight of the new silver dollar. When the mint ratio and the world ratio drifted apart, the undervalued metal left the country or went to the melting pot. Gold was the metal the law undervalued, and gold coin was the one that went missing.",
      "In **1834** Congress cut the gold in the ten-dollar eagle and moved the ratio to roughly **16:1**. Gold coin came back into domestic use. The general mechanics of two metals under one law are told in the silver chapter’s [bimetallism](/history/silver/bimetallism) article. The American arithmetic starts here.",
    ],
  },
  {
    heading: "A bank war before any central bank",
    paragraphs: [
      "[Jackson and the Bank](/history/america/jackson-and-the-bank) is the fight over the Second Bank of the United States: the **1832** veto, federal deposits moved to state “pet banks,” the Specie Circular that demanded gold or silver for public land, and the Panic of **1837**. When the Second Bank’s federal charter ran out, the country went on without a federally chartered central bank for the rest of the century.",
      "Jackson’s war was over a charter and the government’s deposits. It was not an argument about the Federal Reserve, which did not exist until **1913**.",
    ],
  },
  {
    heading: "Paper dollars for a war",
    paragraphs: [
      "Union finance after **1862** needed more than taxes and bonds could raise. [Greenbacks and the Civil War](/history/america/greenbacks-civil-war) follows the legal-tender notes Congress issued to pay for it. They spent at face value in shops but floated below gold in New York, where a gold premium quoted the market’s doubt every trading day.",
      "The Resumption Act set a date: **1 January 1879**. By then the premium was gone, and the Treasury resumed paying coin for its notes. War paper had been a suspension, not a permanent theory of money.",
    ],
  },
  {
    heading: "The silver question",
    paragraphs: [
      "The [Crime of 1873](/history/america/crime-of-1873) was a Coinage Act that left the standard silver dollar off the list of coins the Mint would strike freely for anyone who brought metal. Officials called it a clarification toward gold. When silver prices fell and western mines kept producing, farmers and miners called it a crime against the debtor.",
      "Free silver became a movement. The Bland–Allison Act and the Sherman Silver Purchase Act required the Treasury to purchase silver without restoring free coinage. William Jennings Bryan carried the cause into the **1896** presidential campaign and lost.",
    ],
  },
  {
    heading: "Back to gold",
    paragraphs: [
      "A Treasury that buys silver and pays gold needs enough gold. In the early **1890s** holders who doubted the reserve presented their claims, and gold outflows became ordinary public-finance news. The panic year **1893** brought repeal of the Sherman purchases; the Cleveland administration sold bonds for gold to defend what was left.",
      "[The road back toward the gold standard](/history/america/road-back-gold) runs from resumption in **1879**, through that strain, to the Gold Standard Act of **1900**, which defined the dollar as **25.8 grains** of gold nine-tenths fine. Seven years later a run on New York trust companies opened the next argument: the [Panic of 1907](/history/20th-century/panic-1907-fed), and the central bank Congress built in answer to it.",
    ],
  },
  {
    heading: "Jackson’s bank is not the Fed",
    paragraphs: [
      "The American arguments over credit and paper are easy to fold into one. They were not one. Jackson’s bank war was a charter-and-deposit fight in the **1830s**. Greenbacks were Civil War legal tender. The Fed was a **1913** answer to the trust-company panic of **1907**. They share a question — who may create money, and on what promise — but not an institution or a century.",
      "The same goes for the metal. **1873** was a Mint list. **1900** was a gold definition. **1971**, when the gold window closed for foreign governments, belongs to a different world. The [twentieth century](/history/20th-century) picks up where the Gold Standard Act left off.",
    ],
  },
];

/** Cluster hub /history/silver — rendered by the cluster route from Cluster.sections. */
export const silverHubBody: Section[] = [
  {
    heading: "",
    paragraphs: [
      "A mountain in the Andes poured silver into the world’s payments for centuries. A Spanish coin priced cargo from the Caribbean to East Asia. Governments tried to freeze gold and silver together in one unit at a fixed **mint ratio**. In **1980** a concentrated private position met an exchange rule book and broke. Later the same metal went into photographic film, electronics, and solar cells.",
      "Gold gets the famous stories. Silver did much of the paying, and its history runs on its own clock: early-modern empire, the mint statutes of the nineteenth century, a futures market in the twentieth, and factories that still buy the metal today.",
    ],
  },
  {
    heading: "The silver mountain",
    paragraphs: [
      "From the **1540s**, Cerro Rico above [Potosí](/history/silver/potosi) fed a chain of mine, mint, fleet, and Seville. Part of the flow went west across the Pacific on the Manila galleon, toward Asian markets that wanted silver more than Europe’s goods. The story is not only a European price rise. It is a two-ocean redistribution of monetary metal, driven by forced labor at the mine and by demand on the far side of the world.",
      "Mercury amalgamation raised recovery from poorer ores, and output in the later sixteenth and early seventeenth centuries reached a scale contemporaries treated as a wonder. Spain needed the silver to pay armies and service debts. Europe needed a money metal already priced in every port. China, after abandoning earlier experiments with paper, took silver as the unit that actually arrived in trade. The mountain did not choose where its ore went. Ships, taxes, and trade balances did.",
    ],
  },
  {
    heading: "A coin the world could read",
    paragraphs: [
      "That silver reached most of its users as the [piece of eight](/history/silver/piece-of-eight): roughly **27 grams** of Spanish American silver, a **typed coin** whose stamp named a trusted weight and fineness. Merchants who could not read Spanish could read the coin. It settled trade in the Caribbean, in Canton, and in the ports between, and for generations it was the silver many counterparties actually held when the ounces from Potosí arrived.",
      "The early United States defined its dollar with that coin in mind. [Early U.S. coinage](/history/america/early-us-coinage) follows the inheritance arithmetic from the Spanish dollar to the Coinage Act of **1792**.",
    ],
  },
  {
    heading: "Two metals under one law",
    paragraphs: [
      "**Bimetallism** made gold and silver both legal money at a fixed mint ratio. The trouble is that the market ratio moves and the statute does not. When the two drift apart, the metal the law undervalues leaves circulation — Gresham’s pattern — and a country that meant to use both ends up using one. [Bimetallism](/history/silver/bimetallism) follows that arithmetic through Europe’s turn to gold, the Latin Monetary Union, and the United States.",
      "America’s loudest version of the fight came after the [Crime of 1873](/history/america/crime-of-1873), when a coinage law dropped the standard silver dollar and free silver became a political movement. The statute politics sit with the rest of the American story; the mechanism is the same.",
    ],
  },
  {
    heading: "Silver Thursday",
    paragraphs: [
      "In **1979–80** Nelson Bunker Hunt and William Herbert Hunt, with partners, built a position in silver bullion and futures large enough to matter in a market much thinner than gold’s. Inflation fear after the **1970s** and distrust of paper claims ran through the public record of their motives. In January **1980** the nearby price printed near **$50** an ounce.",
      "Then the exchange changed its rules: higher margins and limits on **new long** (buy) contracts. The brokers who had financed the position asked for more capital, and forced selling did the rest. On **27 March 1980** the market broke. [Silver Thursday](/history/silver/silver-thursday) follows the position, the rule book, and the unwind — January was the run, March the collapse.",
    ],
  },
  {
    heading: "Money in memory, metal in factories",
    paragraphs: [
      "Over the twentieth century silver left most of the world’s coins, but not its buyers. Photography needed it, then electronics, then photovoltaic cells. [Silver: monetary history and industry](/history/silver/monetary-and-industry) follows the metal’s second life: remembered as money, measured in fabrication surveys as an industrial input.",
      "Those are different measurements. A mint ratio is a law. A market gold–silver ratio is a pair of prices on a named date. Industrial fabrication is metal flowing into products. Current survey figures and the ratio itself are covered under [Markets](/markets).",
    ],
  },
  {
    heading: "Not one lesson about printing",
    paragraphs: [
      "Potosí is early-modern supply under empire. **1873** is a U.S. Mint list and the free-silver politics that followed. **1980** is a private concentration in futures and bullion, and an exchange changing its rules. Each is a different century and a different failure — not one crisis, and not one lesson about “printing.”",
      "The American side of the silver fight continues in the [America chapter](/history/america). The rest of the story of money, from Lydia’s first coins to **1971**, starts at [Sound Money History](/history).",
    ],
  },
];

/** Cluster hub /history/banks-paper — rendered by the cluster route from Cluster.sections. */
export const banksPaperHubBody: Section[] = [
  {
    heading: "",
    paragraphs: [
      "In seventeenth-century London, a merchant could leave coin with a goldsmith and walk out with a note. He could come back later for the same weight of metal. More often he signed the note over to someone else, and it paid a debt while the coin stayed in the strongroom. Paper money begins there: as a receipt for metal, a claim check.",
      "Over the next two centuries the receipt turned into something else. Notes circulated because a bank or a state said they would, and the window that once paid metal became optional, delayed, or shut. Along the way, paper lost the public’s trust more than once — in Paris in **1720**, and again in revolutionary France in the **1790s**.",
    ],
  },
  {
    heading: "A receipt, then a note",
    paragraphs: [
      "A warehouse receipt is not yet a currency. It is a named claim on a named pile of metal. Banking, in the sense these histories use the word, starts when the receipt itself is used to pay. The metal stays in the vault; the paper moves. Counterparties accept the note because they trust the warehouse, not because a statute has declared the paper to be money.",
      "Convertibility is the test. If the holder can still get coin at the window, the note is a convenient claim. If the window closes, limits payout, or pays in more paper, the note has become a bank or state liability whose value depends on policy and confidence.",
    ],
  },
  {
    heading: "Goldsmiths and a public bank",
    paragraphs: [
      "Late-medieval and early-modern Europe stored metal with people whose business was to keep it. Italian deposit banks already knew the warehouse model. London goldsmiths issued running-cash notes that merchants endorsed onward. As long as redemption was ordinary, the paper was a ticket, not a rival unit. Once the ticket paid a debt, the issuer had a float — metal it held but did not have to hand back today. [From warehouses to public banks](/history/banks-paper/warehouses-to-public-banks) follows that handoff.",
      "In **1609** Amsterdam created the **Wisselbank** (exchange bank) to take in mixed coin, credit a standard bank guilder, and let merchants settle by book entry (**giro**). For a long time its reputation was that it did not lend: a **florin banco** was a claim on metal in the vault. Bank money usually traded at a premium — the **agio** — over worn street coin. Later the bank made concealed advances to the city and the Dutch East India Company. When that lending became public in the **1780s–1790s**, the agio collapsed. [The Bank of Amsterdam](/history/banks-paper/bank-of-amsterdam) tells how a public bank lost its name.",
    ],
  },
  {
    heading: "A war loan that became English money",
    paragraphs: [
      "[The Bank of England](/history/banks-paper/bank-of-england) was not a copy of Amsterdam. In **1694**, during the Nine Years’ War, a private corporation was chartered to lend to the Crown and to issue notes. Subscribers put up about **£1.2 million** as a war loan. Over the eighteenth century those notes became the ordinary paper of London: national money grown from war finance, not from a city warehouse ticket.",
      "In **1797**, with France at war with Britain, the Bank stopped paying gold for its notes — the **Restriction**. Gold payout returned in the **1820s** with **resumption**. The notes kept circulating through both.",
    ],
  },
  {
    heading: "Paris, 1720",
    paragraphs: [
      "France after Louis XIV carried heavy public debts. [John Law](/history/banks-paper/john-law), a Scottish financier with the Regent’s ear, fused a note-issuing bank with a colonial trading company. In **1716** he founded the Banque Générale, later the Banque Royale, alongside the company that became the Compagnie des Indes. Notes supported demand for shares; rising shares supported confidence in notes. Through **1719** privileges widened and prices soared while coin drained out of circulation. In **1720** the System broke, and both legs failed together.",
    ],
  },
  {
    heading: "Paper on confiscated land",
    paragraphs: [
      "Seven decades later, revolutionary France issued [assignats](/history/banks-paper/assignats): paper supposedly secured by confiscated church and émigré lands, the biens nationaux. The land was real. The quantity of paper rose far faster than any land was sold to retire it. By **1795–96** the assignat was not a unit anyone wanted to hold.",
      "The Revolution needed a till. The wars needed a larger one. The biens nationaux were the advertised limit. The press was the actual one.",
    ],
  },
  {
    heading: "",
    paragraphs: [
      "The twentieth-century end of the story — Weimar, the **1933** gold recall, and the **1971** gold-window close — is told in the [20th-century chapter](/history/20th-century). The coins that came before any receipt are in [ancient money](/history/ancient).",
    ],
  },
];

/** Cluster hub /history/ancient — rendered by the cluster route from Cluster.sections. */
export const ancientHubBody: Section[] = [
  {
    heading: "",
    paragraphs: [
      "Before any mint, traders settled in gold and silver by weight. Then, in Lydia in western Anatolia, in the seventh century BCE, someone punched a mark into a lump of **electrum** — a natural gold–silver mix — and the cost of checking metal fell. The metal came first. The stamp came second.",
      "From Lydia the stamp spread to the Greek cities and to Rome, and it became a tool of states: a way to pay fleets and armies, and, when spending outran the mines, a way to lighten the coin. The history of sound money does not begin with a gold window closing in **1971**. It begins here, with metal in the hand and a mark that said what it was.",
    ],
  },
  {
    heading: "Why two metals kept winning",
    paragraphs: [
      "Many things have been money in a local range: cattle, grain, shells, copper. For high-value, long-distance settlement, gold and silver kept winning. The selection was a trade result, not a decree that invented money from nothing. A king can name a unit. He cannot force a distant counterparty to accept a unit that fails in the hand.",
      "Portability is value per weight. Durability is survival across a generation: gold does not rot; silver tarnishes but does not disappear. Divisibility is the ability to make change without destroying the good — metal can be cut and recast. Recognizability is how cheaply a stranger can tell the stuff from a look-alike. Scarcity sits under all four. A metal that could be planted like wheat would not stay a unit for long. [Why markets chose gold and silver](/history/ancient/why-markets-chose-gold-silver) follows those properties through the record.",
    ],
  },
  {
    heading: "What a stamp does",
    paragraphs: [
      "A coin is a piece of metal plus a mark. The mark is a claim about weight and fineness. It is not the money itself. The invention of coinage was a cut in the cost of verification, not the birth of monetary metal.",
      "The stamp does not abolish trust. It moves it. You no longer weigh every lump in a market of strangers; you decide whether the issuer’s type is honest enough for the trade. Early Lydian pieces carried a punch and, later, a type, and Croesus is the name attached to separating gold and silver issues. [Lydia and the first coins](/history/ancient/lydia-first-coins) tells that beginning. When a type was trusted, coin travelled farther than anonymous metal. When it was debased, people went back to weighing, or hoarded the better pieces.",
    ],
  },
  {
    heading: "Owls, fleets, and a lighter denarius",
    paragraphs: [
      "Greek city-states turned mines and mints into a commercial network. Athens’ Laurion silver and the owl tetradrachm are the familiar face: a recognized weight of silver that could move across the Aegean without a letter of introduction. Control of a mine was fiscal power; Laurion silver helped pay for a fleet. [Greece: silver and trade](/history/ancient/greece-silver-trade) follows that network.",
      "Rome ran gold and silver together — the aureus and the denarius, with bronze for small change. Debasement of the silver coin was gradual, then obvious, and in the third-century crisis the coinage became a fiscal instrument. The lesson is fiscal, not moral: when spending outruns metal, the coin gets lighter. [Rome: denarius, aureus, slow debasement](/history/ancient/rome-denarius-aureus) tells how.",
    ],
  },
  {
    heading: "A gold coin that held its weight",
    paragraphs: [
      "Constantine’s solidus, struck from the early fourth century, was a gold coin of tightly held weight and fineness. It outlasted the western empire and carried on for centuries as the Byzantine nomisma. [Constantine’s solidus: gold that kept its weight](/history/ancient/solidus-continuity) follows that unit while the state around it changed.",
    ],
  },
  {
    heading: "Paper comes later",
    paragraphs: [
      "A coin is metal you can hold. A warehouse receipt is a claim on metal someone else is holding. Banking begins when that claim check pays a debt and the metal stays in the vault — a handoff that belongs to a later Europe and to [banks and paper](/history/banks-paper). Lydia’s punch is a mark on metal. Amsterdam’s florin banco is a ledger credit against a vault. John Law’s **1720** notes fused bank paper with company shares. Each is a different machine.",
      "The Nixon gold-window close of **1971** is a late chapter in the same long argument, not its beginning. The whole run of it, from these coins onward, starts at [Sound Money History](/history).",
    ],
  },
];
