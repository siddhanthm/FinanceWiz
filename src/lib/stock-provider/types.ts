// All time range options for price charts
export type ChartRange = "1W" | "1M" | "3M" | "YTD" | "1Y" | "3Y" | "5Y";

export interface SearchResult {
  ticker: string;
  name: string;
  exchange: string;
  type: string; // "Common Stock", "ETF", etc.
}

export interface StockQuote {
  ticker: string;
  name: string;
  price: number;
  change: number;       // absolute $ change
  changePercent: number; // percentage change
  open: number;
  high: number;
  low: number;
  previousClose: number;
  volume: number;
  avgVolume: number;
  marketCap: number | null;
  peRatio: number | null;
  eps: number | null;
  week52High: number | null;
  week52Low: number | null;
  dividendYield: number | null;
  beta: number | null;
  marketStatus: "open" | "closed" | "pre" | "after";
  timestamp: string; // ISO 8601
}

export interface ChartDataPoint {
  date: string;   // ISO 8601 date string
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface FinancialPeriod {
  period: string;   // e.g. "2024-Q1" or "FY2023"
  value: number;    // in raw dollars (not billions)
}

export interface Financials {
  ticker: string;
  currency: string;
  annualRevenue: FinancialPeriod[];
  quarterlyRevenue: FinancialPeriod[];
  annualEPS: FinancialPeriod[];
  quarterlyEPS: FinancialPeriod[];
  annualFreeCashFlow: FinancialPeriod[];
  quarterlyFreeCashFlow: FinancialPeriod[];
  annualGrossMargin: FinancialPeriod[];    // percentage (0–100)
  quarterlyGrossMargin: FinancialPeriod[];
  annualOperatingIncome: FinancialPeriod[];
  quarterlyOperatingIncome: FinancialPeriod[];
  annualNetIncome: FinancialPeriod[];
  quarterlyNetIncome: FinancialPeriod[];
}

export type IRLinkType =
  | "investor-relations"
  | "earnings"
  | "sec-filings"
  | "investor-day"
  | "press-release"
  | "annual-report";

export interface IRLink {
  label: string;
  url: string;
  type: IRLinkType;
}

// The contract that every stock data provider must implement
export interface StockProvider {
  searchSymbols(query: string): Promise<SearchResult[]>;
  getQuote(ticker: string): Promise<StockQuote>;
  getChartData(ticker: string, range: ChartRange): Promise<ChartDataPoint[]>;
  getFinancials(ticker: string): Promise<Financials>;
  getIRLinks(ticker: string): Promise<IRLink[]>;
}
