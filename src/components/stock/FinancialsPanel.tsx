"use client";

import { useState } from "react";
import useSWR from "swr";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { FinancialChart } from "./FinancialChart";
import { formatLargeNumber, formatPercent } from "@/lib/utils";
import type { Financials, FinancialPeriod } from "@/types/stock";
import type { FinancialMetric, FinancialPeriodType } from "@/types/stock";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

interface FinancialsPanelProps {
  ticker: string;
}

interface MetricConfig {
  key: FinancialMetric;
  label: string;
  annual: (f: Financials) => FinancialPeriod[];
  quarterly: (f: Financials) => FinancialPeriod[];
  formatter: (v: number) => string;
}

const METRICS: MetricConfig[] = [
  {
    key: "revenue",
    label: "Revenue",
    annual: (f) => f.annualRevenue,
    quarterly: (f) => f.quarterlyRevenue,
    formatter: formatLargeNumber,
  },
  {
    key: "eps",
    label: "EPS",
    annual: (f) => f.annualEPS,
    quarterly: (f) => f.quarterlyEPS,
    formatter: (v) => `$${v.toFixed(2)}`,
  },
  {
    key: "freeCashFlow",
    label: "Free Cash Flow",
    annual: (f) => f.annualFreeCashFlow,
    quarterly: (f) => f.quarterlyFreeCashFlow,
    formatter: formatLargeNumber,
  },
  {
    key: "grossMargin",
    label: "Gross Margin",
    annual: (f) => f.annualGrossMargin,
    quarterly: (f) => f.quarterlyGrossMargin,
    formatter: (v) => formatPercent(v, 1),
  },
  {
    key: "operatingIncome",
    label: "Operating Income",
    annual: (f) => f.annualOperatingIncome,
    quarterly: (f) => f.quarterlyOperatingIncome,
    formatter: formatLargeNumber,
  },
  {
    key: "netIncome",
    label: "Net Income",
    annual: (f) => f.annualNetIncome,
    quarterly: (f) => f.quarterlyNetIncome,
    formatter: formatLargeNumber,
  },
];

export function FinancialsPanel({ ticker }: FinancialsPanelProps) {
  const [periodType, setPeriodType] = useState<FinancialPeriodType>("annual");

  const { data: financials, isLoading } = useSWR<Financials>(
    `/api/stock/${ticker}/financials`,
    fetcher
  );

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base">Financials</CardTitle>
        <div className="flex gap-1">
          <Button
            variant={periodType === "annual" ? "secondary" : "ghost"}
            size="sm"
            className="h-7 text-xs"
            onClick={() => setPeriodType("annual")}
          >
            Annual
          </Button>
          <Button
            variant={periodType === "quarterly" ? "secondary" : "ghost"}
            size="sm"
            className="h-7 text-xs"
            onClick={() => setPeriodType("quarterly")}
          >
            Quarterly
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-64 w-full" />
        ) : financials ? (
          <Tabs defaultValue="revenue">
            <TabsList className="mb-4 flex-wrap h-auto gap-1">
              {METRICS.map((m) => (
                <TabsTrigger key={m.key} value={m.key} className="text-xs">
                  {m.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {METRICS.map((m) => (
              <TabsContent key={m.key} value={m.key}>
                <FinancialChart
                  data={
                    periodType === "annual"
                      ? m.annual(financials)
                      : m.quarterly(financials)
                  }
                  formatter={m.formatter}
                />
              </TabsContent>
            ))}
          </Tabs>
        ) : (
          <p className="text-sm text-muted-foreground">No financial data available</p>
        )}
      </CardContent>
    </Card>
  );
}
