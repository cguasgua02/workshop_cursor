import { describe, expect, it } from "vitest";

import { isMarketBuyable } from "@/lib/markets/is-market-buyable";

describe("isMarketBuyable", () => {
  it("allows buying only for open markets", () => {
    expect(isMarketBuyable({ status: "open", close_date: null })).toBe(true);
    expect(isMarketBuyable({ status: "closed", close_date: null })).toBe(false);
    expect(isMarketBuyable({ status: "resolved", close_date: null })).toBe(
      false,
    );
  });

  it("rejects markets past their close date", () => {
    expect(
      isMarketBuyable(
        { status: "open", close_date: "2020-01-01T00:00:00.000Z" },
        new Date("2026-01-01T00:00:00.000Z"),
      ),
    ).toBe(false);
  });
});
