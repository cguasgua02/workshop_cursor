import { describe, expect, it } from "vitest";

import {
  getBalanceLabel,
  isMissingProfile,
  isSignedOut,
  shouldShowSignOut,
} from "@/lib/auth/header-auth-state";
import type { AuthHeaderState } from "@/lib/auth/queries";

describe("header auth state", () => {
  it("treats signed-out users as unsigned", () => {
    const auth: AuthHeaderState = { kind: "signed_out" };

    expect(isSignedOut(auth)).toBe(true);
    expect(shouldShowSignOut(auth)).toBe(false);
    expect(getBalanceLabel(auth)).toBeNull();
    expect(isMissingProfile(auth)).toBe(false);
  });

  it("shows balance and sign-out for signed-in users with a profile", () => {
    const auth: AuthHeaderState = {
      kind: "signed_in",
      email: "trader@example.com",
      profile: {
        balance_cents: 100_000,
        first_name: "Ada",
        last_name: "Lovelace",
      },
    };

    expect(isSignedOut(auth)).toBe(false);
    expect(shouldShowSignOut(auth)).toBe(true);
    expect(getBalanceLabel(auth)).toBe("$1,000.00 fake");
    expect(isMissingProfile(auth)).toBe(false);
  });

  it("handles missing profile state for signed-in users", () => {
    const auth: AuthHeaderState = {
      kind: "signed_in",
      email: "trader@example.com",
      profile: null,
    };

    expect(shouldShowSignOut(auth)).toBe(true);
    expect(getBalanceLabel(auth)).toBeNull();
    expect(isMissingProfile(auth)).toBe(true);
  });
});
