"use client";

import { useId, useMemo, useState } from "react";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { formatYesChance } from "@/lib/markets/format";
import type { ProbabilityPoint } from "@/lib/markets/probability-types";
import { cn } from "@/lib/utils";

type RangeKey = "7d" | "30d" | "all";

const rangeLabels: Record<RangeKey, string> = {
  "7d": "7D",
  "30d": "30D",
  all: "All",
};

const chartWidth = 640;
const chartHeight = 220;
const padding = { top: 16, right: 16, bottom: 32, left: 40 };

function filterPointsByRange(
  points: ProbabilityPoint[],
  range: RangeKey,
  now: number,
): ProbabilityPoint[] {
  if (range === "all" || points.length === 0) {
    return points;
  }

  const days = range === "7d" ? 7 : 30;
  const cutoff = now - days * 24 * 60 * 60 * 1000;

  const filtered = points.filter(
    (point) => new Date(point.time).getTime() >= cutoff,
  );

  return filtered.length >= 2 ? filtered : points;
}

function buildLinePath(points: ProbabilityPoint[]): string {
  if (points.length === 0) {
    return "";
  }

  const times = points.map((point) => new Date(point.time).getTime());
  const minTime = Math.min(...times);
  const maxTime = Math.max(...times);
  const timeSpan = Math.max(maxTime - minTime, 1);
  const innerWidth = chartWidth - padding.left - padding.right;
  const innerHeight = chartHeight - padding.top - padding.bottom;

  return points
    .map((point, index) => {
      const x =
        padding.left +
        ((new Date(point.time).getTime() - minTime) / timeSpan) * innerWidth;
      const y =
        padding.top + innerHeight - (point.yesChance / 100) * innerHeight;

      return `${index === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`;
    })
    .join(" ");
}

function pointPosition(points: ProbabilityPoint[], index: number) {
  const times = points.map((point) => new Date(point.time).getTime());
  const minTime = Math.min(...times);
  const maxTime = Math.max(...times);
  const timeSpan = Math.max(maxTime - minTime, 1);
  const innerWidth = chartWidth - padding.left - padding.right;
  const innerHeight = chartHeight - padding.top - padding.bottom;
  const point = points[index];

  return {
    x:
      padding.left +
      ((new Date(point.time).getTime() - minTime) / timeSpan) * innerWidth,
    y: padding.top + innerHeight - (point.yesChance / 100) * innerHeight,
  };
}

export function ProbabilityChart({
  points,
  yesChancePercent,
  isHistorical,
  caption,
  stableNow,
}: {
  points: ProbabilityPoint[];
  yesChancePercent: number;
  isHistorical: boolean;
  caption: string;
  stableNow?: string;
}) {
  const [range, setRange] = useState<RangeKey>("all");
  const gradientId = useId();
  const now = useMemo(
    () => new Date(stableNow ?? Date.now()).getTime(),
    [stableNow],
  );

  const visiblePoints = useMemo(
    () => filterPointsByRange(points, range, now),
    [points, range, now],
  );

  const linePath = buildLinePath(visiblePoints);
  const innerHeight = chartHeight - padding.top - padding.bottom;
  const baseline = padding.top + innerHeight;
  const areaPath = linePath
    ? `${linePath} L ${(chartWidth - padding.right).toFixed(2)} ${baseline} L ${padding.left.toFixed(2)} ${baseline} Z`
    : "";
  const lastPoint =
    visiblePoints.length > 0
      ? pointPosition(visiblePoints, visiblePoints.length - 1)
      : null;

  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between gap-3 space-y-0">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Yes probability
          </p>
          <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">
            {formatYesChance(yesChancePercent)}
          </p>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            {caption}
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg border bg-background p-1">
          {(Object.keys(rangeLabels) as RangeKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setRange(key)}
              aria-pressed={range === key}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                range === key
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {rangeLabels[key]}
            </button>
          ))}
        </div>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          role="img"
          aria-label={
            isHistorical
              ? `Yes probability chart, currently ${formatYesChance(yesChancePercent)}`
              : `Current Yes balance at ${formatYesChance(yesChancePercent)}`
          }
          className="h-auto w-full min-w-[320px]"
        >
          <title>
            {isHistorical ? "Yes probability over time" : "Current Yes balance"}
          </title>

          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                className="text-emerald-500 dark:text-emerald-400"
                stopColor="currentColor"
                stopOpacity="0.28"
              />
              <stop
                offset="100%"
                className="text-emerald-500 dark:text-emerald-400"
                stopColor="currentColor"
                stopOpacity="0"
              />
            </linearGradient>
          </defs>

          {[0, 25, 50, 75, 100].map((tick) => {
            const y = padding.top + innerHeight - (tick / 100) * innerHeight;

            return (
              <g key={tick}>
                <line
                  x1={padding.left}
                  x2={chartWidth - padding.right}
                  y1={y}
                  y2={y}
                  className="stroke-border"
                  strokeWidth="1"
                  strokeDasharray={tick === 50 ? "0" : "4 4"}
                />
                <text
                  x={padding.left - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-muted-foreground text-[10px]"
                >
                  {tick}%
                </text>
              </g>
            );
          })}

          {areaPath ? <path d={areaPath} fill={`url(#${gradientId})`} /> : null}

          <path
            d={linePath}
            fill="none"
            className="stroke-emerald-500 dark:stroke-emerald-400"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {lastPoint ? (
            <circle
              cx={lastPoint.x}
              cy={lastPoint.y}
              r="4"
              className="fill-emerald-500 stroke-card dark:fill-emerald-400"
              strokeWidth="2"
            />
          ) : null}
        </svg>
      </CardContent>
    </Card>
  );
}
