import { ArrowLeft, CalendarClock, CircleDot } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { FakeMoneyNote } from "@/components/marketlab/fake-money-note";
import { MarketBuySection } from "@/components/marketlab/market-buy-section";
import { MarketStatusBadge } from "@/components/marketlab/market-status-badge";
import { PageShell } from "@/components/marketlab/page-shell";
import { ProbabilityChart } from "@/components/marketlab/probability-chart";
import { YesNoMeter } from "@/components/marketlab/yes-no-meter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCloseDate, formatMarketStatus } from "@/lib/markets/format";
import {
  fetchMarketById,
  fetchMarketProbabilityData,
} from "@/lib/markets/queries";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const market = await fetchMarketById(id);

  if (!market) {
    return { title: "Market not found | MarketLab" };
  }

  return {
    title: `${market.title} | MarketLab`,
    description: market.description,
  };
}

export default async function MarketDetailPage({ params }: PageProps) {
  const { id } = await params;
  const market = await fetchMarketById(id);

  if (!market) {
    notFound();
  }

  const probability = await fetchMarketProbabilityData(market);

  return (
    <PageShell currentPath={`/markets/${market.id}`}>
      <div className="space-y-6">
        <Link
          href="/markets"
          className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back to markets
        </Link>

        <Card className="p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-3">
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {market.title}
              </h1>
              <p className="max-w-3xl leading-7 text-muted-foreground">
                {market.description || "No description provided."}
              </p>
            </div>
            <MarketStatusBadge status={market.status} />
          </div>

          <dl className="mt-6 grid gap-4 border-t pt-6 sm:grid-cols-2">
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <CircleDot className="size-4" aria-hidden />
              </span>
              <div>
                <dt className="text-xs uppercase tracking-wide text-muted-foreground">
                  Status
                </dt>
                <dd className="mt-0.5 font-medium">
                  {formatMarketStatus(market.status)}
                </dd>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <CalendarClock className="size-4" aria-hidden />
              </span>
              <div>
                <dt className="text-xs uppercase tracking-wide text-muted-foreground">
                  Close date
                </dt>
                <dd className="mt-0.5 font-medium">
                  {formatCloseDate(market.close_date)}
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-6 border-t pt-6">
            <FakeMoneyNote>
              Yes and No shares are bought with fake money — this workshop app
              does not use real money.
            </FakeMoneyNote>
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Outcomes</CardTitle>
          </CardHeader>
          <CardContent>
            <YesNoMeter yesChancePercent={probability.yesChancePercent} />
          </CardContent>
        </Card>

        <ProbabilityChart
          points={probability.points}
          yesChancePercent={probability.yesChancePercent}
          isHistorical={probability.isHistorical}
          caption={probability.caption}
          stableNow={probability.points.at(-1)?.time}
        />

        <MarketBuySection market={market} />
      </div>
    </PageShell>
  );
}
