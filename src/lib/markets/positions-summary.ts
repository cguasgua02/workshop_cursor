import type { PositionWithMarket } from "@/lib/markets/types";

export type PositionsSummary = {
  marketsHeld: number;
  totalSharesCents: number;
  yesSharesCents: number;
  noSharesCents: number;
};

export function summarizePositions(
  positions: PositionWithMarket[],
): PositionsSummary {
  return positions.reduce<PositionsSummary>(
    (summary, position) => ({
      marketsHeld: summary.marketsHeld + 1,
      totalSharesCents:
        summary.totalSharesCents +
        position.yes_shares_cents +
        position.no_shares_cents,
      yesSharesCents: summary.yesSharesCents + position.yes_shares_cents,
      noSharesCents: summary.noSharesCents + position.no_shares_cents,
    }),
    {
      marketsHeld: 0,
      totalSharesCents: 0,
      yesSharesCents: 0,
      noSharesCents: 0,
    },
  );
}
