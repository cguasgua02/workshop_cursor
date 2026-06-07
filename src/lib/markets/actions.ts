"use server";

import { revalidatePath } from "next/cache";

import { formatFakeBalance } from "@/lib/auth/format-balance";
import { parseFakeDollarAmount } from "@/lib/fake-money";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export type BuySide = "yes" | "no";

export type BuyFormState =
  | {
      error: string;
      side?: BuySide;
      amount?: string;
    }
  | {
      success: true;
      message: string;
    }
  | null;

function parseBuySide(value: string): BuySide | null {
  if (value === "yes" || value === "no") {
    return value;
  }

  return null;
}

function mapBuyError(message: string): string {
  if (message.includes("Not authenticated")) {
    return "Sign in to buy shares with fake money.";
  }

  if (message.includes("Insufficient fake balance")) {
    return "Not enough fake balance for this purchase.";
  }

  if (message.includes("Market is not open")) {
    return "This market is not open for buying.";
  }

  if (message.includes("Market has closed")) {
    return "This market has passed its close date.";
  }

  if (message.includes("Market not found")) {
    return "Market not found.";
  }

  if (message.includes("Side must be yes or no")) {
    return "Choose Yes or No before buying.";
  }

  if (message.includes("positive integer cent")) {
    return "Enter a positive amount in fake dollars.";
  }

  return message;
}

export async function buyMarketShares(
  marketId: string,
  _prevState: BuyFormState,
  formData: FormData,
): Promise<BuyFormState> {
  const sideValue = String(formData.get("side") ?? "");
  const amount = String(formData.get("amount") ?? "").trim();
  const side = parseBuySide(sideValue);

  if (!side) {
    return {
      error: "Choose Yes or No before buying.",
      amount,
    };
  }

  const parsedAmount = parseFakeDollarAmount(amount);
  if (!parsedAmount.ok) {
    return {
      error: parsedAmount.error,
      side,
      amount,
    };
  }

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      error: "Sign in to buy shares with fake money.",
      side,
      amount,
    };
  }

  const { error } = await supabase.rpc("buy_market_shares", {
    p_market_id: marketId,
    p_side: side,
    p_amount_cents: parsedAmount.cents,
  });

  if (error) {
    return {
      error: mapBuyError(error.message),
      side,
      amount,
    };
  }

  revalidatePath(`/markets/${marketId}`);
  revalidatePath("/positions");
  revalidatePath("/", "layout");

  const sideLabel = side === "yes" ? "Yes" : "No";

  return {
    success: true,
    message: `Bought ${formatFakeBalance(parsedAmount.cents)} of ${sideLabel} shares with fake money.`,
  };
}
