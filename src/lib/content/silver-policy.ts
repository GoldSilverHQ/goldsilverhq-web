export const policySources = {
  free: "https://www.presidency.ucsb.edu/documents/1896-democratic-party-platform",
  speech:
    "https://www.loc.gov/static/programs/national-recording-preservation-board/documents/WilliamJenningsBryan.pdf",
  act1934: "https://www.govinfo.gov/content/pkg/STATUTE-48/pdf/STATUTE-48-Pg1178.pdf",
  order:
    "https://www.presidency.ucsb.edu/documents/executive-order-6814-requiring-the-delivery-all-silver-the-united-states-for-coinage",
  mint: "https://fraser.stlouisfed.org/files/docs/publications/usmint/usmint_1958_annual-report.pdf#page=61",
} as const;

export const silverCases = [
  [
    "A U.S. silver dollar",
    "Exempt",
    "§2(a) covered coins. The same exemption applied to a Mexican silver peso.",
  ],
  [
    "A 100 oz investment bar",
    "Delivery required",
    "An unlicensed .999 bar held as savings, refined before 1933, fell under the general rule. The 500 oz exception had conditions. A small stack alone did not qualify.",
  ],
  [
    "A silversmith’s 100 oz",
    "Exempt",
    "§2(d) covered silver held for industrial, professional or artistic use. Assume the smith’s entire qualifying stock, including scrap and sweepings, totals 100 fine troy ounces. The aggregate limit was 500.",
  ],
  [
    "A family’s silver spoons",
    "Exempt",
    "§2(f) protected articles genuinely kept for their usual purpose. The reason for holding them mattered. Casting investment bullion into the shape of spoons was no guarantee.",
  ],
  [
    "A foreign central bank’s bar",
    "Exempt",
    "§2(e) explicitly protected silver owned on the effective date by a foreign central bank, a recognized foreign government or the Bank for International Settlements.",
  ],
] as const;
export function mintComparison(marketRatio: number) {
  return 16 / marketRatio;
}
