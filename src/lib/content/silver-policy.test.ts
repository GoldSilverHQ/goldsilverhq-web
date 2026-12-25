import { test } from "node:test";
import assert from "node:assert/strict";
import { mintComparison, silverCases } from "./silver-policy.ts";
test("at 16:1 the market and mint agree, at 32:1 bullion buys half as much", () => {
  assert.equal(mintComparison(16), 1);
  assert.equal(mintComparison(32), 0.5);
  assert.equal(mintComparison(8), 2);
});
test("the 1934 examples distinguish a saver and a foreign central bank", () => {
  assert.equal(silverCases.find(([name]) => name.includes("investment"))?.[1], "Delivery required");
  assert.equal(silverCases.find(([name]) => name.includes("central bank"))?.[1], "Exempt");
});
