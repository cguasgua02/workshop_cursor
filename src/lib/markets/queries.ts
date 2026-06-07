import {
  buildMarketProbabilityData,
  type LedgerEntryForHistory,
} from "@/lib/markets/probability";
import type {
  Market,
  MarketProbabilityData,
  PositionWithMarket,
  UserMarketPosition,
} from "@/lib/markets/types";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function fetchMarkets(): Promise<Market[]> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("markets")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export async function fetchMarketById(id: string): Promise<Market | null> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("markets")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

type PositionTotals = {
  yesTotal: number;
  noTotal: number;
};

async function fetchMarketPositionTotals(
  marketId: string,
): Promise<PositionTotals | null> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("positions")
    .select("yes_shares_cents, no_shares_cents")
    .eq("market_id", marketId);

  if (error || !data || data.length === 0) {
    return null;
  }

  // Positions are owner-scoped under RLS. Per-user rows must not drive public
  // market sentiment until a dedicated market-level aggregate exists.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    return null;
  }

  const yesTotal = data.reduce(
    (sum, row) => sum + (row.yes_shares_cents ?? 0),
    0,
  );
  const noTotal = data.reduce(
    (sum, row) => sum + (row.no_shares_cents ?? 0),
    0,
  );

  if (yesTotal + noTotal === 0) {
    return null;
  }

  return { yesTotal, noTotal };
}

async function fetchMarketLedgerEntries(
  marketId: string,
): Promise<LedgerEntryForHistory[] | null> {
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    return null;
  }

  const { data, error } = await supabase
    .from("ledger_entries")
    .select("created_at, entry_type, description, amount_cents")
    .eq("market_id", marketId)
    .order("created_at", { ascending: true });

  if (error || !data || data.length === 0) {
    return null;
  }

  return data;
}

export async function fetchUserMarketPosition(
  marketId: string,
): Promise<UserMarketPosition | null> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data, error } = await supabase
    .from("positions")
    .select("yes_shares_cents, no_shares_cents")
    .eq("market_id", marketId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function fetchUserPositions(): Promise<PositionWithMarket[]> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return [];
  }

  const { data, error } = await supabase
    .from("positions")
    .select("*, markets(*)")
    .order("updated_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []).filter(
    (position) =>
      position.yes_shares_cents + position.no_shares_cents > 0 &&
      position.markets,
  ) as PositionWithMarket[];
}

export async function fetchMarketProbabilityData(
  market: Market,
): Promise<MarketProbabilityData> {
  const totals = await fetchMarketPositionTotals(market.id);
  const ledgerEntries = await fetchMarketLedgerEntries(market.id);

  return buildMarketProbabilityData({
    marketCreatedAt: market.created_at,
    yesTotal: totals?.yesTotal ?? null,
    noTotal: totals?.noTotal ?? null,
    ledgerEntries,
  });
}
