import { describe, expect, it } from "vitest";

import {
  formatCloseDate,
  formatMarketStatus,
  formatYesChance,
} from "@/lib/markets/format";

describe("formatMarketStatus", () => {
  it("formats known statuses", () => {
    expect(formatMarketStatus("open")).toBe("Open");
    expect(formatMarketStatus("closed")).toBe("Closed");
    expect(formatMarketStatus("resolved")).toBe("Resolved");
  });
});

describe("formatCloseDate", () => {
  it("formats close dates", () => {
    expect(formatCloseDate("2026-12-31T18:00:00.000Z")).toMatch(/Dec/);
  });

  it("handles missing close dates", () => {
    expect(formatCloseDate(null)).toBe("No close date");
  });
});

describe("formatYesChance", () => {
  it("formats percentages", () => {
    expect(formatYesChance(50)).toBe("50%");
  });
});
