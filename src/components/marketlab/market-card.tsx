import { ArrowRight, CalendarClock } from "lucide-react";
import Link from "next/link";

import { MarketStatusBadge } from "@/components/marketlab/market-status-badge";
import { Card } from "@/components/ui/card";
import { formatCloseDate } from "@/lib/markets/format";
import type { Market } from "@/lib/markets/types";

export function MarketCard({ market }: { market: Market }) {
  return (
    <Card className="group relative flex h-full flex-col p-5 transition-colors hover:border-brand/40">
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Yes / No market
        </span>
        <MarketStatusBadge status={market.status} />
      </div>

      <h2 className="mt-3 text-lg font-semibold leading-snug">
        <Link
          href={`/markets/${market.id}`}
          className="outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
        >
          {market.title}
        </Link>
      </h2>

      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-muted-foreground">
        {market.description || "No description provided."}
      </p>

      <div className="mt-5 flex items-center justify-between gap-3 border-t pt-4 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <CalendarClock className="size-4" aria-hidden />
          Closes {formatCloseDate(market.close_date)}
        </span>
        <span className="inline-flex items-center gap-1 font-medium text-foreground transition-transform group-hover:translate-x-0.5">
          View details
          <ArrowRight className="size-4" aria-hidden />
        </span>
      </div>
    </Card>
  );
}
