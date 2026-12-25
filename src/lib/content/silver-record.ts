export const silverLaws = [
  {
    year: 1878,
    title: "Bland–Allison Act",
    unit: "$2–4 million",
    rule: "Congress set a monthly spending range. When silver got cheaper, the same dollars bought more ounces.",
    source: "https://www.govinfo.gov/content/pkg/STATUTE-20/pdf/STATUTE-20-Pg25.pdf",
  },
  {
    year: 1890,
    title: "Sherman Silver Purchase Act",
    unit: "4.5 million ounces",
    rule: "Congress specified a monthly weight, subject to the amount offered and a price ceiling. The cost moved with the market.",
    source: "https://www.govinfo.gov/content/pkg/STATUTE-26/pdf/STATUTE-26-Pg289.pdf",
  },
] as const;
export const silverSteps = [
  {
    year: 1964,
    heading: "A dollar in coin or a dollar in bullion?",
    text: "In March, the Treasury switched from handing out silver dollars to redeeming silver certificates in bullion. You could still claim metal. You could no longer insist on getting it as a silver dollar.",
    source:
      "https://www.usmint.gov/learn/history/historical-documents/treasury-publishes-procedures-exchanging-silver-certificates-for-silver-bullion",
  },
  {
    year: 1965,
    heading: "The denomination stayed. The metal changed.",
    text: "The new circulating dime and quarter contained no silver. The half dollar kept some, falling from 90% to 40% silver by weight. A clerk still counted two halves as one dollar.",
    source:
      "https://www.usmint.gov/learn/history/historical-documents/first-striking-of-half-dollars-from-new-coinage-material",
  },
  {
    year: 1968,
    heading: "The promise on the paper expired",
    text: "June 24 was the last day to redeem silver certificates for silver. The paper remained legal tender. Washington had separated two rights a holder once enjoyed together — spending the dollar and claiming its metal.",
    source:
      "https://www.usmint.gov/learn/history/historical-documents/treasury-publishes-procedures-exchanging-silver-certificates-for-silver-bullion",
  },
] as const;
export function silverPurchases(price: number) {
  if (!Number.isFinite(price) || price < 0.5 || price > 1.25) return null;
  return { low: 2 / price, high: 4 / price, cost: 4.5 * price };
}
