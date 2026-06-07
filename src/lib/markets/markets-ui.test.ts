import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { MarketEmptyState } from "@/components/marketlab/market-empty-state";
import { ThemeToggle } from "@/components/marketlab/theme-toggle";
import { isMarketBuyable } from "@/lib/markets/is-market-buyable";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);

function readSource(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

describe("market list UI helpers", () => {
  it("exports an empty state component", () => {
    expect(MarketEmptyState).toBeTypeOf("function");
  });

  it("exports a theme toggle component", () => {
    expect(ThemeToggle).toBeTypeOf("function");
  });

  it("marks closed markets as not buyable", () => {
    expect(isMarketBuyable({ status: "closed", close_date: null })).toBe(false);
  });
});

describe("market page content rules", () => {
  it("does not reference workshop hero imagery on market pages", () => {
    const sources = [
      readSource("app/page.tsx"),
      readSource("app/markets/page.tsx"),
      readSource("app/markets/[id]/page.tsx"),
      readSource("components/marketlab/header.tsx"),
    ];

    for (const source of sources) {
      expect(source).not.toContain("quito.png");
      expect(source).not.toContain("hero2-bg.webp");
    }
  });
});
