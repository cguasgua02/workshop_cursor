import { LogIn } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { PageShell } from "@/components/marketlab/page-shell";
import { PositionsEmptyState } from "@/components/marketlab/positions-empty-state";
import { PositionsList } from "@/components/marketlab/positions-list";
import { PositionsSummary } from "@/components/marketlab/positions-summary";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { summarizePositions } from "@/lib/markets/positions-summary";
import { fetchUserPositions } from "@/lib/markets/queries";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "My Positions | MarketLab",
  description: "View your fake-money Yes/No positions across markets.",
};

export default async function PositionsPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <PageShell currentPath="/positions">
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight">
              My Positions
            </h1>
            <p className="max-w-2xl text-muted-foreground">
              Sign in to see the markets where you hold fake-money shares.
            </p>
          </div>

          <Card className="p-6">
            <p className="text-sm text-muted-foreground">
              Your positions are private and only visible when you are signed
              in.
            </p>
            <Button asChild className="mt-4" size="sm">
              <Link href="/login">
                <LogIn className="size-4" aria-hidden />
                Sign in
              </Link>
            </Button>
          </Card>
        </div>
      </PageShell>
    );
  }

  const positions = await fetchUserPositions();
  const summary = summarizePositions(positions);

  return (
    <PageShell currentPath="/positions">
      <div className="space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">
            My Positions
          </h1>
          <p className="max-w-2xl text-muted-foreground">
            Markets where you hold Yes or No shares bought with fake money.
          </p>
        </div>

        {positions.length === 0 ? (
          <PositionsEmptyState />
        ) : (
          <div className="space-y-6">
            <PositionsSummary summary={summary} />
            <PositionsList positions={positions} />
          </div>
        )}
      </div>
    </PageShell>
  );
}
