"use client";

import { ArrowRight, Lock, LogIn } from "lucide-react";
import Link from "next/link";
import { useActionState, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatFakeBalance } from "@/lib/auth/format-balance";
import { formatFakeShares, previewShareCents } from "@/lib/fake-money";
import {
  type BuyFormState,
  type BuySide,
  buyMarketShares,
} from "@/lib/markets/actions";
import { isMarketBuyable } from "@/lib/markets/is-market-buyable";
import type { Market } from "@/lib/markets/types";
import { cn } from "@/lib/utils";

type MarketBuyFormProps = {
  market: Market;
  signedIn: boolean;
  balanceCents?: number;
  yesSharesCents?: number;
  noSharesCents?: number;
};

function BuyMessage({ state }: { state: BuyFormState }) {
  if (!state) {
    return null;
  }

  if ("error" in state) {
    return (
      <p
        className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
        role="alert"
      >
        {state.error}
      </p>
    );
  }

  return (
    <p
      className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-800 dark:text-emerald-200"
      role="status"
    >
      {state.message}
    </p>
  );
}

function BuyShell({ children }: { children: React.ReactNode }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Buy shares</CardTitle>
        <p className="text-sm text-muted-foreground">
          Spend fake money to buy Yes or No shares. One fake cent buys one share
          cent.
        </p>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export function MarketBuyForm({
  market,
  signedIn,
  balanceCents = 0,
  yesSharesCents = 0,
  noSharesCents = 0,
}: MarketBuyFormProps) {
  const buyable = isMarketBuyable(market);
  const buyAction = buyMarketShares.bind(null, market.id);
  const [state, formAction, pending] = useActionState<BuyFormState, FormData>(
    buyAction,
    null,
  );

  const initialSide: BuySide =
    state && "side" in state && state.side ? state.side : "yes";
  const initialAmount =
    state && "amount" in state && state.amount ? state.amount : "";

  const [side, setSide] = useState<BuySide>(initialSide);
  const [amount, setAmount] = useState(initialAmount);

  useEffect(() => {
    if (state && "success" in state) {
      setAmount("");
    }
  }, [state]);

  const previewCents = previewShareCents(amount);
  const exceedsBalance = previewCents !== null && previewCents > balanceCents;
  const hasPosition = yesSharesCents > 0 || noSharesCents > 0;

  if (!signedIn) {
    return (
      <BuyShell>
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Sign in to buy shares with your workshop fake balance.
          </p>
          <Button asChild size="sm">
            <Link href="/login">
              <LogIn className="size-4" aria-hidden />
              Sign in
            </Link>
          </Button>
        </div>
      </BuyShell>
    );
  }

  if (!buyable) {
    return (
      <BuyShell>
        <p className="inline-flex items-center gap-2 rounded-lg border bg-muted/50 px-3 py-2 text-sm text-muted-foreground">
          <Lock className="size-4" aria-hidden />
          This market is not open for buying.
        </p>
      </BuyShell>
    );
  }

  return (
    <BuyShell>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-lg border bg-muted/40 px-3 py-2.5 text-sm">
          <p>
            <span className="text-muted-foreground">Available balance </span>
            <span className="font-medium tabular-nums">
              {formatFakeBalance(balanceCents)}
            </span>
          </p>
          {hasPosition ? (
            <p className="tabular-nums">
              <span className="text-muted-foreground">Your position </span>
              <span className="font-medium text-emerald-700 dark:text-emerald-300">
                Yes {formatFakeShares(yesSharesCents)}
              </span>
              <span className="text-muted-foreground"> · </span>
              <span className="font-medium text-rose-700 dark:text-rose-300">
                No {formatFakeShares(noSharesCents)}
              </span>
            </p>
          ) : null}
        </div>

        <BuyMessage state={state} />

        <form action={formAction} className="space-y-4">
          <fieldset className="space-y-2" disabled={pending}>
            <legend className="text-sm font-medium">Outcome</legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(["yes", "no"] as const).map((option) => {
                const active = side === option;
                return (
                  <label
                    key={option}
                    className={cn(
                      "flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-semibold transition-colors",
                      "focus-within:ring-3 focus-within:ring-ring/50",
                      active
                        ? option === "yes"
                          ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
                          : "border-rose-500/60 bg-rose-500/10 text-rose-800 dark:text-rose-200"
                        : "border-border bg-background text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <input
                      type="radio"
                      name="side"
                      value={option}
                      checked={active}
                      onChange={() => setSide(option)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden
                      className={cn(
                        "size-2 rounded-full",
                        option === "yes" ? "bg-emerald-500" : "bg-rose-500",
                      )}
                    />
                    Buy {option === "yes" ? "Yes" : "No"}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="space-y-2">
            <label htmlFor="amount" className="text-sm font-medium">
              Fake dollars
            </label>
            <div className="relative">
              <span
                aria-hidden
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground"
              >
                $
              </span>
              <input
                id="amount"
                name="amount"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                placeholder="10.00"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                disabled={pending}
                aria-invalid={exceedsBalance}
                aria-describedby="amount-hint"
                className="flex h-10 w-full rounded-lg border border-input bg-background pl-7 pr-3 py-2 text-sm tabular-nums outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive/60 aria-invalid:ring-destructive/20 dark:bg-input/30"
                required
              />
            </div>
            <p id="amount-hint" className="text-xs text-muted-foreground">
              Examples: 1, 1.50, 10.00
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-lg border border-dashed bg-muted/30 px-3 py-2.5 text-sm">
            <span className="text-muted-foreground">You receive</span>
            {previewCents !== null ? (
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 font-medium tabular-nums",
                  side === "yes"
                    ? "text-emerald-700 dark:text-emerald-300"
                    : "text-rose-700 dark:text-rose-300",
                )}
              >
                {formatFakeShares(previewCents)}
                <ArrowRight className="size-3.5" aria-hidden />
                {side === "yes" ? "Yes" : "No"} shares
              </span>
            ) : (
              <span className="text-muted-foreground">
                Enter an amount above
              </span>
            )}
          </div>

          {exceedsBalance ? (
            <p className="text-sm text-destructive" role="alert">
              That is more than your available fake balance.
            </p>
          ) : null}

          <Button
            type="submit"
            className="w-full"
            size="lg"
            disabled={pending || exceedsBalance}
          >
            {pending ? "Buying…" : "Buy shares"}
          </Button>
        </form>
      </div>
    </BuyShell>
  );
}
