import { Coins } from "lucide-react";

import { cn } from "@/lib/utils";

export function FakeMoneyNote({
  children = "This workshop app does not use real money.",
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 rounded-lg border border-brand/30 bg-brand/10 px-3 py-1.5 text-xs font-medium text-[oklch(0.4_0.08_168)] dark:text-[oklch(0.84_0.1_168)]",
        className,
      )}
    >
      <Coins className="size-3.5 shrink-0" aria-hidden />
      {children}
    </p>
  );
}
