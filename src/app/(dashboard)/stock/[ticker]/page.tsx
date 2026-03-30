import type { Metadata } from "next";
import { StockHeader } from "@/components/stock/StockHeader";
import { PriceChartContainer } from "@/components/stock/PriceChartContainer";
import { FinancialsPanel } from "@/components/stock/FinancialsPanel";
import { MetricCard } from "@/components/stock/MetricCard";
import { IRLinksPanel } from "@/components/stock/IRLinksPanel";
import { AddToWatchlistButton } from "@/components/stock/AddToWatchlistButton";
import { stockProvider } from "@/lib/stock-provider";

interface StockPageProps {
  params: Promise<{ ticker: string }>;
}

export async function generateMetadata({ params }: StockPageProps): Promise<Metadata> {
  const { ticker } = await params;
  return {
    title: ticker.toUpperCase(),
    description: `Stock research for ${ticker.toUpperCase()} — price, charts, financials, and more.`,
  };
}

export default async function StockPage({ params }: StockPageProps) {
  const { ticker } = await params;
  const upperTicker = ticker.toUpperCase();

  const [quote, irLinks] = await Promise.all([
    stockProvider.getQuote(upperTicker),
    stockProvider.getIRLinks(upperTicker),
  ]);

  const keyMetrics = [
    { label: "Market Cap", value: quote.marketCap, type: "currency-large" as const },
    { label: "P/E Ratio", value: quote.peRatio, type: "number" as const },
    { label: "EPS", value: quote.eps, type: "currency" as const },
    { label: "52W High", value: quote.week52High, type: "currency" as const },
    { label: "52W Low", value: quote.week52Low, type: "currency" as const },
    { label: "Volume", value: quote.volume, type: "number-large" as const },
    { label: "Avg Volume", value: quote.avgVolume, type: "number-large" as const },
    { label: "Div Yield", value: quote.dividendYield, type: "percent" as const },
    { label: "Beta", value: quote.beta, type: "number" as const },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header row */}
      <div className="flex items-start justify-between gap-4">
        <StockHeader quote={quote} />
        <AddToWatchlistButton ticker={upperTicker} />
      </div>

      {/* Price chart */}
      <PriceChartContainer ticker={upperTicker} />

      {/* Key metrics grid */}
      <section>
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Key Metrics
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {keyMetrics.map((m) => (
            <MetricCard key={m.label} label={m.label} value={m.value} type={m.type} />
          ))}
        </div>
      </section>

      {/* Financials */}
      <FinancialsPanel ticker={upperTicker} />

      {/* Investor Relations */}
      <IRLinksPanel links={irLinks} />
    </div>
  );
}
