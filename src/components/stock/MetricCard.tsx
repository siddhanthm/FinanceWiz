import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency, formatLargeNumber, formatPercent } from "@/lib/utils";

type MetricType = "currency" | "currency-large" | "number" | "number-large" | "percent";

interface MetricCardProps {
  label: string;
  value: number | null | undefined;
  type: MetricType;
}

function formatValue(value: number | null | undefined, type: MetricType): string {
  if (value === null || value === undefined || isNaN(value)) return "—";
  switch (type) {
    case "currency":
      return formatCurrency(value);
    case "currency-large":
      return formatLargeNumber(value);
    case "number":
      return value.toLocaleString("en-US", { maximumFractionDigits: 2 });
    case "number-large":
      return formatLargeNumber(value, false);
    case "percent":
      return formatPercent(value * 100);
  }
}

export function MetricCard({ label, value, type }: MetricCardProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="mt-1 text-base font-semibold tabular-nums">{formatValue(value, type)}</p>
      </CardContent>
    </Card>
  );
}
