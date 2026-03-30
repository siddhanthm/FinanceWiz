import type {
  StockProvider,
  SearchResult,
  StockQuote,
  ChartDataPoint,
  ChartRange,
  Financials,
  IRLink,
} from "./types";

// TODO: Implement Finnhub provider
// Docs: https://finnhub.io/docs/api
// Key endpoints:
//   - GET /search?q={query}                      → searchSymbols
//   - GET /quote?symbol={ticker}                 → getQuote
//   - GET /stock/candle?symbol={ticker}&resolution={r}&from={ts}&to={ts} → getChartData
//   - GET /stock/financials-reported?symbol={ticker} → getFinancials

export class FinnhubProvider implements StockProvider {
  private readonly apiKey: string;
  private readonly baseUrl = "https://finnhub.io/api/v1";

  constructor() {
    this.apiKey = process.env.FINNHUB_API_KEY ?? "";
    if (!this.apiKey) throw new Error("FINNHUB_API_KEY is not set");
  }

  async searchSymbols(_query: string): Promise<SearchResult[]> {
    throw new Error("FinnhubProvider.searchSymbols not yet implemented");
  }

  async getQuote(_ticker: string): Promise<StockQuote> {
    throw new Error("FinnhubProvider.getQuote not yet implemented");
  }

  async getChartData(_ticker: string, _range: ChartRange): Promise<ChartDataPoint[]> {
    throw new Error("FinnhubProvider.getChartData not yet implemented");
  }

  async getFinancials(_ticker: string): Promise<Financials> {
    throw new Error("FinnhubProvider.getFinancials not yet implemented");
  }

  async getIRLinks(_ticker: string): Promise<IRLink[]> {
    throw new Error("FinnhubProvider.getIRLinks not yet implemented");
  }
}
