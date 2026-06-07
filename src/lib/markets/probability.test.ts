import { describe, expect, it } from "vitest";

import {
  buildFlatProbabilitySeries,
  buildLedgerProbabilitySeries,
  buildMarketProbabilityData,
  computeYesChancePercent,
  NEUTRAL_YES_CHANCE,
} from "@/lib/markets/probability";

describe("computeYesChancePercent", () => {
  it("returns neutral 50% when totals are empty", () => {
    expect(computeYesChancePercent(0, 0)).toBe(NEUTRAL_YES_CHANCE);
  });

  it("calculates Yes chance from aggregate positions", () => {
    expect(computeYesChancePercent(7500, 2500)).toBe(75);
  });
});

describe("buildFlatProbabilitySeries", () => {
  it("renders a flat current-state line", () => {
    const points = buildFlatProbabilitySeries(
      "2026-01-01T00:00:00.000Z",
      62,
      "2026-06-01T00:00:00.000Z",
    );

    expect(points).toHaveLength(2);
    expect(points[0]?.yesChance).toBe(62);
    expect(points[1]?.yesChance).toBe(62);
  });
});

describe("buildLedgerProbabilitySeries", () => {
  it("reconstructs Yes/No activity from ledger entries", () => {
    const points = buildLedgerProbabilitySeries(
      [
        {
          created_at: "2026-02-01T12:00:00.000Z",
          entry_type: "buy_yes",
          description: "Buy Yes shares",
          amount_cents: -1000,
        },
        {
          created_at: "2026-02-02T12:00:00.000Z",
          entry_type: "buy_no",
          description: "Buy No shares",
          amount_cents: -1000,
        },
      ],
      "2026-01-01T00:00:00.000Z",
    );

    expect(points).not.toBeNull();
    expect(points?.at(-1)?.yesChance).toBe(50);
  });

  it("returns null when ledger history is unavailable", () => {
    expect(
      buildLedgerProbabilitySeries([], "2026-01-01T00:00:00.000Z"),
    ).toBeNull();
  });
});

describe("buildMarketProbabilityData", () => {
  const createdAt = "2026-01-01T00:00:00.000Z";
  const now = "2026-06-01T00:00:00.000Z";

  it("uses aggregate positions when available", () => {
    const data = buildMarketProbabilityData({
      marketCreatedAt: createdAt,
      yesTotal: 8000,
      noTotal: 2000,
      ledgerEntries: null,
      now,
    });

    expect(data.yesChancePercent).toBe(80);
    expect(data.source).toBe("positions");
    expect(data.isHistorical).toBe(false);
    expect(data.caption).toContain("Current market balance");
  });

  it("uses neutral 50% baseline when aggregates are unavailable", () => {
    const data = buildMarketProbabilityData({
      marketCreatedAt: createdAt,
      yesTotal: null,
      noTotal: null,
      ledgerEntries: null,
      now,
    });

    expect(data.yesChancePercent).toBe(NEUTRAL_YES_CHANCE);
    expect(data.source).toBe("neutral");
    expect(data.points).toHaveLength(2);
    expect(data.caption).toContain("neutral 50%");
  });

  it("prefers ledger history when enough side information exists", () => {
    const data = buildMarketProbabilityData({
      marketCreatedAt: createdAt,
      yesTotal: null,
      noTotal: null,
      ledgerEntries: [
        {
          created_at: "2026-02-01T12:00:00.000Z",
          entry_type: "buy_yes",
          description: "Buy Yes shares",
          amount_cents: -3000,
        },
        {
          created_at: "2026-02-02T12:00:00.000Z",
          entry_type: "buy_yes",
          description: "Buy Yes shares",
          amount_cents: -1000,
        },
      ],
      now,
    });

    expect(data.source).toBe("ledger");
    expect(data.isHistorical).toBe(true);
    expect(data.yesChancePercent).toBe(100);
  });
});
