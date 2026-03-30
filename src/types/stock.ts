// Re-export all stock types from the provider layer
export type {
  ChartRange,
  SearchResult,
  StockQuote,
  ChartDataPoint,
  FinancialPeriod,
  Financials,
  IRLink,
  IRLinkType,
  StockProvider,
} from "@/lib/stock-provider/types";

// UI-specific: which financial metric is selected
export type FinancialMetric =
  | "revenue"
  | "eps"
  | "freeCashFlow"
  | "grossMargin"
  | "operatingIncome"
  | "netIncome";

export type FinancialPeriodType = "annual" | "quarterly";
