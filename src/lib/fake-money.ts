import { formatFakeBalance } from "@/lib/auth/format-balance";

const DOLLAR_AMOUNT_PATTERN = /^\d+(\.\d{1,2})?$/;

export type ParseFakeDollarResult =
  | { ok: true; cents: number }
  | { ok: false; error: string };

export function parseFakeDollarAmount(input: string): ParseFakeDollarResult {
  const trimmed = input.trim();

  if (!trimmed) {
    return { ok: false, error: "Enter an amount in fake dollars." };
  }

  if (!DOLLAR_AMOUNT_PATTERN.test(trimmed)) {
    return {
      ok: false,
      error: "Use up to two decimal places, e.g. 1 or 1.50.",
    };
  }

  const [wholePart, fractionPart = ""] = trimmed.split(".");
  const cents =
    BigInt(wholePart) * BigInt(100) + BigInt(fractionPart.padEnd(2, "0"));
  const centsNumber = Number(cents);

  if (!Number.isSafeInteger(centsNumber) || centsNumber <= 0) {
    return { ok: false, error: "Enter a positive amount." };
  }

  return { ok: true, cents: centsNumber };
}

export function formatFakeShares(shareCents: number): string {
  return formatFakeBalance(shareCents);
}

/**
 * Live buy preview: 1 fake cent spent = 1 share cent, so a valid amount maps
 * directly to the share cents received. Returns null while the input is empty
 * or invalid so the UI can hide the preview.
 */
export function previewShareCents(amountInput: string): number | null {
  const parsed = parseFakeDollarAmount(amountInput);

  return parsed.ok ? parsed.cents : null;
}

export function totalShareCents(
  yesSharesCents: number,
  noSharesCents: number,
): number {
  return yesSharesCents + noSharesCents;
}
