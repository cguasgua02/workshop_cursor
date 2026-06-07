import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { MarketBuyForm } from "@/components/marketlab/market-buy-form";
import { PositionsList } from "@/components/marketlab/positions-list";
import { isMarketBuyable } from "@/lib/markets/is-market-buyable";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);

function readSource(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

describe("buy flow contracts", () => {
  it("exports buy and positions UI components", () => {
    expect(MarketBuyForm).toBeTypeOf("function");
    expect(PositionsList).toBeTypeOf("function");
  });

  it("keeps the client buy form free of server-only imports", () => {
    const source = readSource("components/marketlab/market-buy-form.tsx");

    expect(source).not.toContain("@/lib/supabase/server");
    expect(source).not.toContain("next/headers");
    expect(source).not.toContain("cookies(");
  });

  it("uses auth.uid via RPC instead of trusting client user ids", () => {
    const migration = readFileSync(
      path.resolve(
        root,
        "../supabase/migrations/20260606180000_buy_market_shares_rpc.sql",
      ),
      "utf8",
    );
    const actions = readSource("lib/markets/actions.ts");

    expect(migration).toContain("auth.uid()");
    expect(actions).toContain('supabase.rpc("buy_market_shares"');
    expect(actions).not.toMatch(/formData\.get\("user_id"\)/);
  });

  it("disables duplicate submissions while pending", () => {
    const source = readSource("components/marketlab/market-buy-form.tsx");

    expect(source).toContain("disabled={pending}");
    expect(source).toContain("Buying…");
  });

  it("revalidates balance and positions after a buy", () => {
    const actions = readSource("lib/markets/actions.ts");

    expect(actions).toMatch(/revalidatePath\(`\/markets\/\$\{marketId\}`\)/);
    expect(actions).toContain('revalidatePath("/positions")');
    expect(actions).toContain('revalidatePath("/", "layout")');
  });
});

describe("market buyability", () => {
  it("rejects closed markets and markets past close date", () => {
    expect(
      isMarketBuyable(
        { status: "open", close_date: "2099-01-01T00:00:00.000Z" },
        new Date("2026-01-01T00:00:00.000Z"),
      ),
    ).toBe(true);

    expect(
      isMarketBuyable(
        { status: "open", close_date: "2020-01-01T00:00:00.000Z" },
        new Date("2026-01-01T00:00:00.000Z"),
      ),
    ).toBe(false);

    expect(isMarketBuyable({ status: "closed", close_date: null })).toBe(false);
  });
});

describe("positions page contracts", () => {
  it("links positions back to market detail pages", () => {
    const list = readSource("components/marketlab/positions-list.tsx");
    const page = readSource("app/positions/page.tsx");

    expect(list).toMatch(/href=\{`\/markets\/\$\{position\.market_id\}`\}/);
    expect(page).toContain('href="/login"');
    expect(page).toContain("await fetchUserPositions()");
    expect(page).not.toMatch(/fetchUserPositions\([^)]*user/);
  });

  it("shows total shares from yes and no share cents", () => {
    const list = readSource("components/marketlab/positions-list.tsx");

    expect(list).toContain("totalShareCents");
    expect(list).toContain("formatFakeShares(totalShares)");
  });

  it("adds My Positions to the header navigation", () => {
    const header = readSource("components/marketlab/header.tsx");

    expect(header).toContain('href="/positions"');
    expect(header).toContain("My Positions");
  });
});

describe("signed-out buy state", () => {
  it("asks signed-out users to sign in on the buy form", () => {
    const source = readSource("components/marketlab/market-buy-form.tsx");

    expect(source).toContain('href="/login"');
    expect(source).toContain("Sign in to buy shares");
  });
});
