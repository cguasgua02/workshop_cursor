import { formatYesChance } from "@/lib/markets/format";
import { cn } from "@/lib/utils";

export function YesNoMeter({
  yesChancePercent,
  className,
}: {
  yesChancePercent: number;
  className?: string;
}) {
  const yes = Math.max(0, Math.min(100, yesChancePercent));
  const no = 100 - yes;

  return (
    <div className={cn("space-y-3", className)}>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
            Yes
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">
            {formatYesChance(yes)}
          </p>
        </div>
        <div className="rounded-lg border border-rose-500/30 bg-rose-500/5 p-4 text-right">
          <p className="text-xs font-medium uppercase tracking-wide text-rose-700 dark:text-rose-300">
            No
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">
            {formatYesChance(no)}
          </p>
        </div>
      </div>
      <div
        className="flex h-2.5 w-full overflow-hidden rounded-full bg-muted"
        role="img"
        aria-label={`Yes ${formatYesChance(yes)}, No ${formatYesChance(no)}`}
      >
        <div
          className="h-full bg-emerald-500 transition-all dark:bg-emerald-400"
          style={{ width: `${yes}%` }}
        />
        <div
          className="h-full bg-rose-500 transition-all dark:bg-rose-400"
          style={{ width: `${no}%` }}
        />
      </div>
    </div>
  );
}
