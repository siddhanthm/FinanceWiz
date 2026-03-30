import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatPercent } from "@/lib/utils";
import type { StockQuote } from "@/types/stock";

interface StockHeaderProps {
  quote: StockQuote;
}

export function StockHeader({ quote }: StockHeaderProps) {
  const isPositive = quote.changePercent >= 0;

  return (
    <div className="space-y-1">
      <div className="flex items-center gap-2">
        <h1 className="text-2xl font-bold">{quote.ticker}</h1>
        <Badge
          variant={quote.marketStatus === "open" ? "success" : "secondary"}
          className="text-xs"
        >
          {quote.marketStatus === "open"
            ? "Market Open"
            : quote.marketStatus === "pre"
            ? "Pre-Market"
            : quote.marketStatus === "after"
            ? "After Hours"
            : "Market Closed"}
        </Badge>
      </div>
      <p className="text-muted-foreground">{quote.name}</p>
      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-bold">{formatCurrency(quote.price)}</span>
        <Badge variant={isPositive ? "success" : "danger"} className="text-sm">
          {isPositive ? "▲" : "▼"} {formatCurrency(Math.abs(quote.change))}{" "}
          ({formatPercent(quote.changePercent)})
        </Badge>
      </div>
    </div>
  );
}
