import {
  type LedgerEntryForHistory,
  type MarketProbabilityData,
  NEUTRAL_YES_CHANCE,
  type ProbabilityPoint,
} from "@/lib/markets/probability-types";

export {
  type LedgerEntryForHistory,
  type MarketProbabilityData,
  NEUTRAL_YES_CHANCE,
  type ProbabilityPoint,
} from "@/lib/markets/probability-types";

export function computeYesChancePercent(
  yesTotal: number,
  noTotal: number,
): number {
  const total = yesTotal + noTotal;

  if (total <= 0) {
    return NEUTRAL_YES_CHANCE;
  }

  return Math.round((yesTotal / total) * 100);
}

export function buildFlatProbabilitySeries(
  marketCreatedAt: string,
  currentYesChance: number,
  endTime = "2000-01-01T00:00:00.000Z",
): ProbabilityPoint[] {
  return [
    { time: marketCreatedAt, yesChance: currentYesChance },
    { time: endTime, yesChance: currentYesChance },
  ];
}

function inferLedgerSide(entry: LedgerEntryForHistory): "yes" | "no" | null {
  const haystack = `${entry.entry_type} ${entry.description}`.toLowerCase();

  if (/\b(buy_yes|sell_yes|yes)\b/.test(haystack)) {
    return "yes";
  }

  if (/\b(buy_no|sell_no|no)\b/.test(haystack)) {
    return "no";
  }

  return null;
}

export function buildLedgerProbabilitySeries(
  entries: LedgerEntryForHistory[],
  marketCreatedAt: string,
): ProbabilityPoint[] | null {
  if (entries.length === 0) {
    return null;
  }

  const sorted = [...entries].sort(
    (left, right) =>
      new Date(left.created_at).getTime() -
      new Date(right.created_at).getTime(),
  );

  let yesTotal = 0;
  let noTotal = 0;
  const points: ProbabilityPoint[] = [
    { time: marketCreatedAt, yesChance: NEUTRAL_YES_CHANCE },
  ];

  for (const entry of sorted) {
    const side = inferLedgerSide(entry);
    const amount = Math.abs(entry.amount_cents);

    if (side === "yes") {
      yesTotal += amount;
    } else if (side === "no") {
      noTotal += amount;
    } else {
      continue;
    }

    points.push({
      time: entry.created_at,
      yesChance: computeYesChancePercent(yesTotal, noTotal),
    });
  }

  if (points.length < 2) {
    return null;
  }

  return points;
}

export function buildMarketProbabilityData(input: {
  marketCreatedAt: string;
  yesTotal: number | null;
  noTotal: number | null;
  ledgerEntries: LedgerEntryForHistory[] | null;
  now?: string;
}): MarketProbabilityData {
  const now = input.now ?? new Date().toISOString();
  const yesTotal = input.yesTotal;
  const noTotal = input.noTotal;
  const hasTotals = yesTotal !== null && noTotal !== null;
  const yesChance = hasTotals
    ? computeYesChancePercent(yesTotal, noTotal)
    : NEUTRAL_YES_CHANCE;
  const source = hasTotals ? "positions" : "neutral";

  const ledgerSeries = input.ledgerEntries
    ? buildLedgerProbabilitySeries(input.ledgerEntries, input.marketCreatedAt)
    : null;

  if (ledgerSeries && ledgerSeries.length >= 2) {
    const lastPoint = ledgerSeries.at(-1);

    return {
      yesChancePercent: lastPoint?.yesChance ?? yesChance,
      points: ledgerSeries,
      source: "ledger",
      isHistorical: true,
      caption: "Yes probability over time from market activity.",
    };
  }

  return {
    yesChancePercent: yesChance,
    points: buildFlatProbabilitySeries(input.marketCreatedAt, yesChance, now),
    source,
    isHistorical: false,
    caption:
      source === "neutral"
        ? "No Yes/No activity yet — showing a neutral 50% baseline."
        : "Current market balance (not historical price movement).",
  };
}
