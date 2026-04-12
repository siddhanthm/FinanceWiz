"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from "recharts";
import type { FinancialPeriod } from "@/types/stock";

interface FinancialChartProps {
  data: FinancialPeriod[];
  formatter?: (value: number) => string;
  color?: string;
}

export function FinancialChart({
  data,
  formatter = (v) => v.toLocaleString(),
  color = "var(--color-chart-1)",
}: FinancialChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-52 items-center justify-center text-muted-foreground text-sm">
        No data available
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={[...data].reverse()} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
        <XAxis
          dataKey="period"
          tick={{ fontSize: 11 }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          tickFormatter={formatter}
          tick={{ fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          width={70}
        />
        <Tooltip
          formatter={(value: number) => [formatter(value)]}
          contentStyle={{
            background: "var(--color-popover)",
            border: "1px solid var(--color-border)",
            borderRadius: "6px",
            fontSize: 12,
          }}
        />
        <Bar dataKey="value" radius={[3, 3, 0, 0]}>
          {[...data].reverse().map((entry, idx) => (
            <Cell
              key={idx}
              fill={entry.value >= 0 ? color : "var(--color-chart-down)"}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
