import { formatFakeBalance } from "@/lib/auth/format-balance";
import type { AuthHeaderState } from "@/lib/auth/queries";

export function isSignedOut(auth: AuthHeaderState): boolean {
  return auth.kind === "signed_out";
}

export function shouldShowSignOut(auth: AuthHeaderState): boolean {
  return auth.kind === "signed_in";
}

export function getBalanceLabel(auth: AuthHeaderState): string | null {
  if (auth.kind !== "signed_in" || !auth.profile) {
    return null;
  }

  return formatFakeBalance(auth.profile.balance_cents);
}

export function isMissingProfile(auth: AuthHeaderState): boolean {
  return auth.kind === "signed_in" && auth.profile === null;
}
