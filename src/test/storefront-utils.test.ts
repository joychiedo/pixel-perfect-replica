import { describe, expect, it } from "vitest";

import { calculateCartSubtotal, countCartItems, formatNaira } from "@/lib/storefront-utils";

describe("storefront cart totals", () => {
  it("counts each unit in the shopping bag", () => {
    expect(countCartItems({ "everyday-comfort-sandals": 2, "classic-soft-slides": 1 })).toBe(3);
  });

  it("calculates the subtotal from product prices and quantities", () => {
    expect(calculateCartSubtotal([
      { price: 32000, quantity: 2 },
      { price: 18500, quantity: 1 },
    ])).toBe(82500);
  });

  it("formats Nigerian Naira totals", () => {
    expect(formatNaira(82500)).toBe("₦82,500");
  });
});