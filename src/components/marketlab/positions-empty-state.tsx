import { Wallet } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function PositionsEmptyState() {
  return (
    <Card className="flex flex-col items-center border-dashed bg-card/50 p-12 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-brand/10 text-brand">
        <Wallet className="size-6" aria-hidden />
      </span>
      <h2 className="mt-4 text-lg font-semibold">No positions yet</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
        Buy Yes or No shares in an open market using fake money. Your positions
        will show up here.
      </p>
      <Button asChild className="mt-6" variant="outline">
        <Link href="/markets">Browse markets</Link>
      </Button>
    </Card>
  );
}
