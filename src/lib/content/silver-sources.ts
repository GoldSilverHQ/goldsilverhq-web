export const recordUrl =
  "https://www.justice.gov/d9/press-releases/attachments/2020/09/29/jpm_dpa_fully_executed_0.pdf";
export const records = {
  orders: [
    "JPMorgan agreement · Appendix A, paragraphs 35, 37, 39, 44 and 48",
    recordUrl + "#page=45",
  ],
  inquiry: [
    "CFTC · Closure of the silver inquiry, 25 September 2013",
    "https://www.cftc.gov/PressRoom/PressReleases/6709-13",
  ],
  order: [
    "CFTC · Findings on trading and supervision, 29 September 2020",
    "https://www.cftc.gov/PressRoom/PressReleases/8260-20",
  ],
  resolution: [
    "DOJ · Payment breakdown, credits and dismissal",
    "https://www.justice.gov/criminal/criminal-vns/case/jpmorgan-chase-co-deferred-prosecution-agreement",
  ],
  court: [
    "Seventh Circuit · United States v. Nowak et al., 20 August 2025, via Justia",
    "https://law.justia.com/cases/federal/appellate-courts/ca7/23-2846/23-2846-2025-08-20.html",
  ],
  sentence: [
    "DOJ · Sentencing of Smith and Nowak, 22 August 2023",
    "https://www.justice.gov/archives/opa/pr/former-jp-morgan-precious-metals-traders-sentenced-prison",
  ],
  rules: [
    "COMEX · Silver futures, chapter 112",
    "https://www.cmegroup.com/rulebook/COMEX/1a/112.pdf",
  ],
  storage: [
    "CME · How delivery and warehouse warrants work",
    "https://www.cmegroup.com/content/dam/cmegroup/markets/metals/files/the-precious-metals-delivery-process.pdf",
  ],
  margin: [
    "CME · Clearing advisory 11-159, May 2011",
    "https://www.cmegroup.com/tools-information/lookups/advisories/clearing/files/Chadv11-159.pdf",
  ],
  london: [
    "LBMA · How London benchmarks are set",
    "https://www.lbma.org.uk/publications/the-otc-guide/precious-metal-benchmarks",
  ],
} satisfies Record<string, [string, string]>;
