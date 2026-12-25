import { calculatorPath, convertDollars, lastYear, money } from "@/lib/dashboard/cpi";
export function HomeFront() {
  return (
    <header className="mx-auto max-w-6xl px-4 pt-5">
      <div className="relative isolate overflow-hidden rounded-xl border border-line bg-[#100e0a]">
        <img
          src="/images/history/20th-century/1933-gold-recall.jpg"
          alt="Gold bars in the San Francisco Mint vault in 1935"
          fetchPriority="high"
          className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover object-[72%_center] sm:w-4/5"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0f0d09_5%,rgba(15,13,9,.94)_28%,rgba(15,13,9,.24)_75%),linear-gradient(0deg,#0a0805_0%,transparent_32%)] max-sm:bg-[linear-gradient(0deg,#0f0d09_10%,rgba(15,13,9,.87)_60%,rgba(15,13,9,.18)_100%)]" />
        <div className="px-6 pt-24 pb-5 sm:px-10 sm:py-10">
          <p className="text-[11px] font-semibold tracking-[.22em] text-gold-soft uppercase">
            GoldSilverHQ · Monetary history
          </p>
          <h1 className="mt-4 max-w-xl font-brand text-[2.6rem] font-semibold leading-[.99] tracking-tight text-[#fff7e6] sm:text-[4.3rem]">
            Gold, silver &amp; the
            <br />
            history of money
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-stone-100 sm:text-lg">
            The Fed calls 2% inflation price stability. How much of your dollar survives 35 years of
            it?{" "}
            <a
              className="text-gold-soft underline underline-offset-4"
              href="/sound-money/hard-money-vs-fiat"
            >
              Do the math →
            </a>
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a
              href="/history#timeline"
              className="btn-gold inline-flex min-h-11 items-center rounded-full px-5 font-semibold"
            >
              Explore the timeline →
            </a>
            <a href="#prices" className="py-2 text-[#fff7e6] hover:underline">
              Gold &amp; silver prices ↓
            </a>
          </div>
          <p className="mt-5 text-[11px] text-stone-300 sm:absolute sm:right-6 sm:bottom-4 sm:mt-0">
            San Francisco Mint · 1935 · NARA 296609 · Colorized
          </p>
        </div>
      </div>
      <nav
        aria-label="Tools and archive"
        className="mt-4 grid divide-y divide-line border-y border-line sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0"
      >
        <a href={calculatorPath + "#calculator"} className="group py-4 sm:pr-5">
          <span className="block text-xs text-muted">US inflation calculator</span>
          <span className="mt-1 block text-base group-hover:text-gold">
            {" "}
            $100 in 1971 ≈{" "}
            <span className="text-gold-soft">
              {money(convertDollars(100, 1971, lastYear)!.value)}
            </span>{" "}
            in {lastYear} ↗
          </span>
        </a>
        <div className="py-4 sm:px-6">
          <span className="block text-xs text-muted">Purchasing power · 1960–2025</span>
          <a className="mt-1 block hover:text-gold" href="/markets/silver-price-history">
            Silver vs. inflation →
          </a>
          <a className="block hover:text-gold" href="/markets/gold-price-history">
            Gold vs. inflation →
          </a>
        </div>
        <a href="/markets/gold-silver-ratio#calculator" className="py-4 hover:text-gold sm:px-6">
          <span className="block text-xs text-muted">Gold–silver ratio calculator</span>
          <span className="mt-1 block">How much silver for an ounce of gold? →</span>
        </a>
        <a href="/history/year" className="py-4 hover:text-gold sm:pl-6">
          <span className="block text-xs text-muted">Historical archive · 312–1980</span>
          <span className="mt-1 block">Search by year or topic →</span>
        </a>
      </nav>
      <div
        id="prices"
        className="flex scroll-mt-24 flex-wrap items-baseline justify-between gap-3 pt-7"
      >
        <h2 className="font-brand text-3xl font-semibold sm:text-4xl">Metals dashboard</h2>
        <a className="text-sm text-gold hover:underline" href="/silver-stocks">
          Silver stocks →
        </a>
      </div>
    </header>
  );
}
