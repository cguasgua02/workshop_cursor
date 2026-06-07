import { ArrowLeft, Compass } from "lucide-react";
import Link from "next/link";

import { PageShell } from "@/components/marketlab/page-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function NotFound() {
  return (
    <PageShell currentPath="/markets">
      <Card className="mx-auto flex max-w-lg flex-col items-center p-12 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-brand/10 text-brand">
          <Compass className="size-6" aria-hidden />
        </span>
        <h1 className="mt-4 text-2xl font-semibold">Page not found</h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          We could not find that page. Head back to the markets to keep
          exploring with fake money.
        </p>
        <Button asChild className="mt-6">
          <Link href="/markets">
            <ArrowLeft className="size-4" aria-hidden />
            Back to markets
          </Link>
        </Button>
      </Card>
    </PageShell>
  );
}
