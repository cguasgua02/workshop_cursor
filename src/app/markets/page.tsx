import type { Metadata } from "next";

import { MarketCard } from "@/components/marketlab/market-card";
import { MarketEmptyState } from "@/components/marketlab/market-empty-state";
import { PageShell } from "@/components/marketlab/page-shell";
import { Badge } from "@/components/ui/badge";
import { fetchMarkets } from "@/lib/markets/queries";

export const metadata: Metadata = {
  title: "Markets | MarketLab",
  description: "Browse fictional Yes/No markets using fake money.",
};

const fakeMoneyChips = [
  "Spend fake cents to collect Yes or No shares.",
  "1 fake cent spent = 1 share cent.",
  "This workshop app does not use real money.",
];

export default async function MarketsPage() {
  const markets = await fetchMarkets();
  const openCount = markets.filter((market) => market.status === "open").length;

  return (
    <PageShell currentPath="/markets">
      <div className="space-y-8">
        <header className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-2">
              <h1 className="text-3xl font-semibold tracking-tight">Markets</h1>
              <p className="max-w-2xl text-muted-foreground">
                Browse fictional Yes/No markets using fake money. Pick a market
                to see details, outcomes, and current sentiment.
              </p>
            </div>
            {markets.length > 0 ? (
              <Badge variant="brand">
                {openCount} open · {markets.length} total
              </Badge>
            ) : null}
          </div>
          <div className="flex flex-wrap gap-2">
            {fakeMoneyChips.map((chip) => (
              <Badge key={chip} variant="neutral">
                {chip}
              </Badge>
            ))}
          </div>
        </header>

        {markets.length === 0 ? (
          <MarketEmptyState />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {markets.map((market) => (
              <MarketCard key={market.id} market={market} />
            ))}
          </div>
        )}
      </div>
    </PageShell>
  );
}
