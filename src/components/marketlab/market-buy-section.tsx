import { MarketBuyForm } from "@/components/marketlab/market-buy-form";
import { getAuthHeaderState } from "@/lib/auth/queries";
import { fetchUserMarketPosition } from "@/lib/markets/queries";
import type { Market } from "@/lib/markets/types";

export async function MarketBuySection({ market }: { market: Market }) {
  const auth = await getAuthHeaderState();

  if (auth.kind === "signed_out") {
    return <MarketBuyForm market={market} signedIn={false} />;
  }

  const position = await fetchUserMarketPosition(market.id);

  return (
    <MarketBuyForm
      market={market}
      signedIn
      balanceCents={auth.profile?.balance_cents ?? 0}
      yesSharesCents={position?.yes_shares_cents ?? 0}
      noSharesCents={position?.no_shares_cents ?? 0}
    />
  );
}
