import { Badge } from "@/components/ui/badge";
import { formatMarketStatus } from "@/lib/markets/format";
import type { MarketStatus } from "@/lib/markets/types";

const statusVariant: Record<
  MarketStatus,
  "yes" | "warning" | "info" | "neutral"
> = {
  open: "yes",
  closed: "warning",
  resolved: "info",
};

export function MarketStatusBadge({ status }: { status: string }) {
  const variant =
    status in statusVariant ? statusVariant[status as MarketStatus] : "neutral";

  return (
    <Badge variant={variant} className="uppercase tracking-wide">
      <span
        aria-hidden
        className="size-1.5 rounded-full bg-current opacity-70"
      />
      {formatMarketStatus(status)}
    </Badge>
  );
}
