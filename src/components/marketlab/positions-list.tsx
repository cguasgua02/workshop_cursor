import Link from "next/link";

import { MarketStatusBadge } from "@/components/marketlab/market-status-badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatFakeShares, totalShareCents } from "@/lib/fake-money";
import { formatCloseDate } from "@/lib/markets/format";
import type { PositionWithMarket } from "@/lib/markets/types";

export function PositionsList({
  positions,
}: {
  positions: PositionWithMarket[];
}) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Market</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Close date</th>
              <th className="px-4 py-3 text-right font-medium">Yes shares</th>
              <th className="px-4 py-3 text-right font-medium">No shares</th>
              <th className="px-4 py-3 text-right font-medium">Total shares</th>
              <th className="px-4 py-3 font-medium">
                <span className="sr-only">View market</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {positions.map((position) => {
              const totalShares = totalShareCents(
                position.yes_shares_cents,
                position.no_shares_cents,
              );

              return (
                <tr
                  key={position.id}
                  className="border-b transition-colors last:border-b-0 hover:bg-muted/30"
                >
                  <td className="px-4 py-4">
                    <Link
                      href={`/markets/${position.market_id}`}
                      className="font-medium text-foreground underline-offset-4 hover:underline"
                    >
                      {position.markets.title}
                    </Link>
                  </td>
                  <td className="px-4 py-4">
                    <MarketStatusBadge status={position.markets.status} />
                  </td>
                  <td className="px-4 py-4 text-muted-foreground">
                    {formatCloseDate(position.markets.close_date)}
                  </td>
                  <td className="px-4 py-4 text-right tabular-nums text-emerald-700 dark:text-emerald-300">
                    {formatFakeShares(position.yes_shares_cents)}
                  </td>
                  <td className="px-4 py-4 text-right tabular-nums text-rose-700 dark:text-rose-300">
                    {formatFakeShares(position.no_shares_cents)}
                  </td>
                  <td className="px-4 py-4 text-right font-medium tabular-nums">
                    {formatFakeShares(totalShares)}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <Button asChild size="sm" variant="outline">
                      <Link href={`/markets/${position.market_id}`}>
                        View market
                      </Link>
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
