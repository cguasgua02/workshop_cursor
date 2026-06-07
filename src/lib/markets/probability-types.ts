export const NEUTRAL_YES_CHANCE = 50;

export type ProbabilityPoint = {
  time: string;
  yesChance: number;
};

export type LedgerEntryForHistory = {
  created_at: string;
  entry_type: string;
  description: string;
  amount_cents: number;
};

export type MarketProbabilityData = {
  yesChancePercent: number;
  points: ProbabilityPoint[];
  source: "positions" | "neutral" | "ledger";
  isHistorical: boolean;
  caption: string;
};
