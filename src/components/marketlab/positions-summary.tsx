import { Card } from "@/components/ui/card";
import { formatFakeShares } from "@/lib/fake-money";
import type { PositionsSummary as Summary } from "@/lib/markets/positions-summary";
import { cn } from "@/lib/utils";

function Stat({
  label,
  value,
  className,
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <Card className="p-4 sm:p-5">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className={cn("mt-1 text-2xl font-semibold tabular-nums", className)}>
        {value}
      </p>
    </Card>
  );
}

export function PositionsSummary({ summary }: { summary: Summary }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <Stat label="Markets held" value={String(summary.marketsHeld)} />
      <Stat
        label="Total shares"
        value={formatFakeShares(summary.totalSharesCents)}
      />
      <Stat
        label="Yes exposure"
        value={formatFakeShares(summary.yesSharesCents)}
        className="text-emerald-700 dark:text-emerald-300"
      />
      <Stat
        label="No exposure"
        value={formatFakeShares(summary.noSharesCents)}
        className="text-rose-700 dark:text-rose-300"
      />
    </div>
  );
}
