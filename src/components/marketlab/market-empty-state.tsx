import { LineChart } from "lucide-react";

import { Card } from "@/components/ui/card";

export function MarketEmptyState() {
  return (
    <Card className="flex flex-col items-center border-dashed bg-card/50 p-12 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-brand/10 text-brand">
        <LineChart className="size-6" aria-hidden />
      </span>
      <h2 className="mt-4 text-lg font-semibold">No markets yet</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
        Browse fictional Yes/No markets using fake money. Markets will appear
        here once they are added to the database.
      </p>
    </Card>
  );
}
