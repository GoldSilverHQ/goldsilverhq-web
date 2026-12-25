export function metalRatio(gold: string, silver: string) {
  const parse = (s: string) =>
    /^\d+(?:[.,]\d+)?$/.test(s.trim()) ? Number(s.replace(",", ".")) : NaN;
  const g = parse(gold),
    s = parse(silver);
  const result = g / s;
  return g > 0 && s > 0 && Number.isFinite(result) && result > 0 ? result : null;
}
