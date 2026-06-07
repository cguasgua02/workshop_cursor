import type { Tables } from "@/lib/supabase/database.types";

export type {
  MarketProbabilityData,
  ProbabilityPoint,
} from "@/lib/markets/probability-types";

export type Market = Tables<"markets">;

export type Position = Tables<"positions">;

export type PositionWithMarket = Position & {
  markets: Market;
};

export type MarketStatus = "open" | "closed" | "resolved";

export type UserMarketPosition = Pick<
  Position,
  "yes_shares_cents" | "no_shares_cents"
>;
