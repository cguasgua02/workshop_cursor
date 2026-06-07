import { describe, expect, it } from "vitest";

import { summarizePositions } from "@/lib/markets/positions-summary";
import type { PositionWithMarket } from "@/lib/markets/types";

function makePosition(
  yesSharesCents: number,
  noSharesCents: number,
): PositionWithMarket {
  return {
    id: `${yesSharesCents}-${noSharesCents}`,
    user_id: "user",
    market_id: "market",
    yes_shares_cents: yesSharesCents,
    no_shares_cents: noSharesCents,
    created_at: "2026-01-01T00:00:00.000Z",
    updated_at: "2026-01-01T00:00:00.000Z",
    markets: {} as PositionWithMarket["markets"],
  };
}

describe("summarizePositions", () => {
  it("returns an all-zero summary for no positions", () => {
    expect(summarizePositions([])).toEqual({
      marketsHeld: 0,
      totalSharesCents: 0,
      yesSharesCents: 0,
      noSharesCents: 0,
    });
  });

  it("aggregates markets held and Yes/No exposure", () => {
    const summary = summarizePositions([
      makePosition(1000, 500),
      makePosition(0, 2500),
    ]);

    expect(summary).toEqual({
      marketsHeld: 2,
      totalSharesCents: 4000,
      yesSharesCents: 1000,
      noSharesCents: 3000,
    });
  });
});
