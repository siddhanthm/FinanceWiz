"use client";

import { useState } from "react";
import useSWR from "swr";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { PriceChart } from "./PriceChart";
import { RangeSelector } from "./RangeSelector";
import type { ChartDataPoint, ChartRange } from "@/types/stock";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

interface PriceChartContainerProps {
  ticker: string;
}

export function PriceChartContainer({ ticker }: PriceChartContainerProps) {
  const [range, setRange] = useState<ChartRange>("1Y");

  const { data, isLoading } = useSWR<ChartDataPoint[]>(
    `/api/stock/${ticker}/chart?range=${range}`,
    fetcher
  );

  // Determine chart color based on price trend
  const isPositive =
    data && data.length >= 2 ? data[data.length - 1].close >= data[0].close : true;
  const chartColor = isPositive ? "var(--color-chart-up)" : "var(--color-chart-down)";

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <span className="text-sm font-semibold">Price History</span>
        <RangeSelector value={range} onChange={setRange} />
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-[300px] w-full" />
        ) : (
          <PriceChart data={data ?? []} color={chartColor} />
        )}
      </CardContent>
    </Card>
  );
}
