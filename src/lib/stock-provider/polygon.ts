import type {
  StockProvider,
  SearchResult,
  StockQuote,
  ChartDataPoint,
  ChartRange,
  Financials,
  IRLink,
} from "./types";

// TODO: Implement Polygon.io provider
// Docs: https://polygon.io/docs/stocks/getting-started
// Key endpoints:
//   - GET /v3/reference/tickers?search={query}   → searchSymbols
//   - GET /v2/snapshot/locale/us/markets/stocks/tickers/{ticker}  → getQuote
//   - GET /v2/aggs/ticker/{ticker}/range/{mult}/{span}/{from}/{to} → getChartData
//   - GET /vX/reference/financials?ticker={ticker}               → getFinancials

export class PolygonProvider implements StockProvider {
  private readonly apiKey: string;

  constructor() {
    this.apiKey = process.env.POLYGON_API_KEY ?? "";
    if (!this.apiKey) throw new Error("POLYGON_API_KEY is not set");
  }

  async searchSymbols(_query: string): Promise<SearchResult[]> {
    throw new Error("PolygonProvider.searchSymbols not yet implemented");
  }

  async getQuote(_ticker: string): Promise<StockQuote> {
    throw new Error("PolygonProvider.getQuote not yet implemented");
  }

  async getChartData(_ticker: string, _range: ChartRange): Promise<ChartDataPoint[]> {
    throw new Error("PolygonProvider.getChartData not yet implemented");
  }

  async getFinancials(_ticker: string): Promise<Financials> {
    throw new Error("PolygonProvider.getFinancials not yet implemented");
  }

  async getIRLinks(_ticker: string): Promise<IRLink[]> {
    throw new Error("PolygonProvider.getIRLinks not yet implemented");
  }
}
