import { indexAt } from "./cpi.ts";
export const goldSource =
  "https://thedocs.worldbank.org/en/doc/74e8be41ceb20fa0da750cda2f6b9e4e-0050012026/related/CMO-Historical-Data-Annual.xlsx";
export const prices = new Map<number, number>([
  [1960, 35],
  [1961, 35],
  [1962, 35],
  [1963, 35],
  [1964, 35],
  [1965, 35],
  [1966, 35],
  [1967, 35],
  [1968, 39],
  [1969, 41],
  [1970, 36],
  [1971, 41],
  [1972, 58],
  [1973, 97],
  [1974, 159],
  [1975, 161],
  [1976, 125],
  [1977, 148],
  [1978, 193],
  [1979, 307],
  [1980, 608],
  [1981, 460],
  [1982, 376],
  [1983, 423],
  [1984, 360],
  [1985, 318],
  [1986, 368],
  [1987, 446],
  [1988, 437],
  [1989, 381],
  [1990, 383],
  [1991, 362],
  [1992, 344],
  [1993, 360],
  [1994, 384],
  [1995, 384],
  [1996, 388],
  [1997, 331],
  [1998, 294],
  [1999, 279],
  [2000, 279],
  [2001, 271],
  [2002, 310],
  [2003, 364],
  [2004, 409],
  [2005, 445],
  [2006, 604],
  [2007, 697],
  [2008, 872],
  [2009, 973],
  [2010, 1225],
  [2011, 1569],
  [2012, 1670],
  [2013, 1411],
  [2014, 1266],
  [2015, 1161],
  [2016, 1249],
  [2017, 1258],
  [2018, 1269],
  [2019, 1392],
  [2020, 1770],
  [2021, 1800],
  [2022, 1801],
  [2023, 1943],
  [2024, 2388],
  [2025, 3442],
]);
// Same annual Pink Sheet as gold, nominal USD per troy ounce, one decimal.
export const silverPrices = new Map<number, number>([
  [1960, 0.9],
  [1961, 0.9],
  [1962, 1.1],
  [1963, 1.3],
  [1964, 1.3],
  [1965, 1.3],
  [1966, 1.3],
  [1967, 1.5],
  [1968, 2.1],
  [1969, 1.8],
  [1970, 1.8],
  [1971, 1.5],
  [1972, 1.7],
  [1973, 2.6],
  [1974, 4.7],
  [1975, 4.4],
  [1976, 4.4],
  [1977, 4.6],
  [1978, 5.4],
  [1979, 11.1],
  [1980, 20.8],
  [1981, 10.5],
  [1982, 7.9],
  [1983, 11.4],
  [1984, 8.1],
  [1985, 6.1],
  [1986, 5.4],
  [1987, 7],
  [1988, 6.5],
  [1989, 5.5],
  [1990, 4.8],
  [1991, 4.1],
  [1992, 3.9],
  [1993, 4.3],
  [1994, 5.3],
  [1995, 5.2],
  [1996, 5.2],
  [1997, 4.9],
  [1998, 5.6],
  [1999, 5.2],
  [2000, 5],
  [2001, 4.4],
  [2002, 4.6],
  [2003, 4.9],
  [2004, 6.7],
  [2005, 7.3],
  [2006, 11.6],
  [2007, 13.4],
  [2008, 15],
  [2009, 14.6],
  [2010, 20.2],
  [2011, 35.2],
  [2012, 31.1],
  [2013, 23.8],
  [2014, 19.1],
  [2015, 15.7],
  [2016, 17.1],
  [2017, 17.1],
  [2018, 15.7],
  [2019, 16.2],
  [2020, 20.5],
  [2021, 25.2],
  [2022, 21.8],
  [2023, 23.4],
  [2024, 28.3],
  [2025, 39.8],
]);
export type Metal = "gold" | "silver";
export function metalHistory(from: number, to: number, oz: number, metal: Metal) {
  const g = prices.get(from),
    s = silverPrices.get(from);
  if (
    !g ||
    !s ||
    !prices.has(to) ||
    !silverPrices.has(to) ||
    from >= to ||
    !Number.isFinite(oz) ||
    oz <= 0 ||
    oz > 1000000
  )
    return null;
  const initial = oz * (metal === "gold" ? g : s);
  const series = Array.from({ length: to - from + 1 }, (_, i) => {
    const year = from + i;
    return {
      year,
      gold: initial * (prices.get(year)! / g),
      silver: initial * (silverPrices.get(year)! / s),
      basket: initial * (indexAt(year) / indexAt(from)),
    };
  });
  const last = series.at(-1)!;
  return {
    series,
    nominal: (last[metal] / initial - 1) * 100,
    real: (last[metal] / last.basket - 1) * 100,
    last,
  };
}
export function goldHistory(from: number, to: number, oz: number) {
  return metalHistory(from, to, oz, "gold");
}
