import { describe, expect, it } from "vitest";

import {
  formatFakeShares,
  parseFakeDollarAmount,
  previewShareCents,
  totalShareCents,
} from "@/lib/fake-money";

describe("parseFakeDollarAmount", () => {
  it("accepts whole-dollar and two-decimal amounts", () => {
    expect(parseFakeDollarAmount("1")).toEqual({ ok: true, cents: 100 });
    expect(parseFakeDollarAmount("1.5")).toEqual({ ok: true, cents: 150 });
    expect(parseFakeDollarAmount("10.00")).toEqual({ ok: true, cents: 1000 });
  });

  it("rejects empty, non-numeric, and over-precision amounts", () => {
    expect(parseFakeDollarAmount("")).toEqual({
      ok: false,
      error: "Enter an amount in fake dollars.",
    });
    expect(parseFakeDollarAmount("abc")).toEqual({
      ok: false,
      error: "Use up to two decimal places, e.g. 1 or 1.50.",
    });
    expect(parseFakeDollarAmount("1.234")).toEqual({
      ok: false,
      error: "Use up to two decimal places, e.g. 1 or 1.50.",
    });
    expect(parseFakeDollarAmount("0")).toEqual({
      ok: false,
      error: "Enter a positive amount.",
    });
  });
});

describe("share helpers", () => {
  it("formats shares like fake balances", () => {
    expect(formatFakeShares(1000)).toBe("$10.00 fake");
  });

  it("totals yes and no share cents", () => {
    expect(totalShareCents(500, 250)).toBe(750);
  });
});

describe("previewShareCents", () => {
  it("maps a valid fake-dollar amount to matching share cents (1:1)", () => {
    expect(previewShareCents("10.00")).toBe(1000);
    expect(previewShareCents("1.5")).toBe(150);
  });

  it("returns null for empty or invalid input", () => {
    expect(previewShareCents("")).toBeNull();
    expect(previewShareCents("abc")).toBeNull();
    expect(previewShareCents("0")).toBeNull();
  });
});
