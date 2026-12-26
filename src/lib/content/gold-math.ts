// The 1925 price is per standard ounce, but the bar size is in fine ounces.
export const standardPrice = 3 + 17 / 20 + 10.5 / 240;
export const finePrice = (standardPrice * 12) / 11;
export const barPrice = 400 * finePrice;
export function goldParity(dollars: number) {
  const before = (dollars * 25.8 * 0.9) / 480;
  const after = dollars / 35;
  return { before, after, change: before - after };
}
