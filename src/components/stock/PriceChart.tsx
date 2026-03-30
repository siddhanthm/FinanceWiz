"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { formatCurrency, formatShortDate } from "@/lib/utils";
import type { ChartDataPoint } from "@/types/stock";

interface PriceChartProps {
  data: ChartDataPoint[];
  color?: string;
}

export function PriceChart({ data, color = "#3b82f6" }: PriceChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-muted-foreground text-sm">
        No chart data available
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis
          dataKey="date"
          tickFormatter={formatShortDate}
          tick={{ fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          minTickGap={40}
        />
        <YAxis
          tickFormatter={(v) => formatCurrency(v, "USD", 0)}
          tick={{ fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          width={75}
          domain={["auto", "auto"]}
        />
        <Tooltip
          formatter={(value: number) => [formatCurrency(value), "Close"]}
          labelFormatter={(label) => formatShortDate(label as string)}
          contentStyle={{
            background: "var(--color-popover)",
            border: "1px solid var(--color-border)",
            borderRadius: "6px",
            fontSize: 12,
          }}
        />
        <Line
          type="monotone"
          dataKey="close"
          stroke={color}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
