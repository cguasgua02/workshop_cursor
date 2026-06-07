import { ArrowLeft, SearchX } from "lucide-react";
import Link from "next/link";

import { PageShell } from "@/components/marketlab/page-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function MarketNotFound() {
  return (
    <PageShell currentPath="/markets">
      <Card className="mx-auto flex max-w-lg flex-col items-center p-12 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <SearchX className="size-6" aria-hidden />
        </span>
        <h1 className="mt-4 text-2xl font-semibold">Market not found</h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          That market does not exist or may have been removed.
        </p>
        <Button asChild className="mt-6" variant="outline">
          <Link href="/markets">
            <ArrowLeft className="size-4" aria-hidden />
            Back to markets
          </Link>
        </Button>
      </Card>
    </PageShell>
  );
}
