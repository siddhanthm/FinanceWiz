import type {
  StockProvider,
  SearchResult,
  StockQuote,
  ChartDataPoint,
  ChartRange,
  Financials,
  IRLink,
} from "./types";

const BASE_URL = "https://www.alphavantage.co/query";

function getApiKey(): string {
  const key = process.env.ALPHA_VANTAGE_API_KEY;
  if (!key) throw new Error("ALPHA_VANTAGE_API_KEY is not set");
  return key;
}

async function avFetch(params: Record<string, string>): Promise<unknown> {
  const url = new URL(BASE_URL);
  url.searchParams.set("apikey", getApiKey());
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(k, v);
  }
  const res = await fetch(url.toString(), { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`Alpha Vantage request failed: ${res.status}`);
  const json = (await res.json()) as Record<string, unknown>;
  if (json["Information"] || json["Note"]) {
    throw new Error(
      `Alpha Vantage rate limit or API restriction: ${json["Information"] ?? json["Note"]}`
    );
  }
  return json;
}

// Maps ChartRange to Alpha Vantage outputsize / interval
function rangeToParams(range: ChartRange): {
  function: string;
  interval?: string;
  outputsize: string;
} {
  switch (range) {
    case "1W":
    case "1M":
      return { function: "TIME_SERIES_DAILY", outputsize: "compact" };
    case "3M":
    case "YTD":
    case "1Y":
      return { function: "TIME_SERIES_DAILY", outputsize: "full" };
    case "3Y":
    case "5Y":
      return { function: "TIME_SERIES_WEEKLY", outputsize: "full" };
  }
}

function filterByRange(
  points: ChartDataPoint[],
  range: ChartRange
): ChartDataPoint[] {
  const now = new Date();
  const cutoffs: Record<ChartRange, Date> = {
    "1W": new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
    "1M": new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000),
    "3M": new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000),
    YTD: new Date(now.getFullYear(), 0, 1),
    "1Y": new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000),
    "3Y": new Date(now.getTime() - 3 * 365 * 24 * 60 * 60 * 1000),
    "5Y": new Date(now.getTime() - 5 * 365 * 24 * 60 * 60 * 1000),
  };
  const cutoff = cutoffs[range];
  return points.filter((p) => new Date(p.date) >= cutoff);
}

export class AlphaVantageProvider implements StockProvider {
  async searchSymbols(query: string): Promise<SearchResult[]> {
    const data = (await avFetch({ function: "SYMBOL_SEARCH", keywords: query })) as {
      bestMatches?: Array<{
        "1. symbol": string;
        "2. name": string;
        "3. type": string;
        "4. region": string;
        "8. currency": string;
      }>;
    };

    return (data.bestMatches ?? []).map((m) => ({
      ticker: m["1. symbol"],
      name: m["2. name"],
      exchange: m["4. region"],
      type: m["3. type"],
    }));
  }

  async getQuote(ticker: string): Promise<StockQuote> {
    const data = (await avFetch({ function: "GLOBAL_QUOTE", symbol: ticker })) as {
      "Global Quote"?: Record<string, string>;
    };

    const q = data["Global Quote"] ?? {};

    // Alpha Vantage doesn't provide all fields in one call; overview fills the gaps
    let overview: Record<string, string> = {};
    try {
      overview = (await avFetch({ function: "OVERVIEW", symbol: ticker })) as Record<
        string,
        string
      >;
    } catch (err) {
      console.warn(`[getQuote] OVERVIEW fetch failed for ${ticker}:`, err);
    }

    const price = parseFloat(q["05. price"] ?? "0");
    const prevClose = parseFloat(q["08. previous close"] ?? "0");

    const parseNum = (v: string | undefined) =>
      v && v !== "None" && v !== "-" ? parseFloat(v) : null;

    return {
      ticker,
      name: overview["Name"] ?? ticker,
      price,
      change: parseFloat(q["09. change"] ?? "0"),
      changePercent: parseFloat((q["10. change percent"] ?? "0%").replace("%", "")),
      open: parseFloat(q["02. open"] ?? "0"),
      high: parseFloat(q["03. high"] ?? "0"),
      low: parseFloat(q["04. low"] ?? "0"),
      previousClose: prevClose,
      volume: parseInt(q["06. volume"] ?? "0", 10),
      avgVolume: parseInt(overview["200DayMovingAverage"] ?? "0", 10),
      marketCap: parseNum(overview["MarketCapitalization"]) || null,
      peRatio: parseNum(overview["PERatio"]),
      eps: parseNum(overview["EPS"]),
      week52High: parseNum(overview["52WeekHigh"]) || null,
      week52Low: parseNum(overview["52WeekLow"]) || null,
      dividendYield: parseNum(overview["DividendYield"]),
      beta: parseNum(overview["Beta"]),
      marketStatus: "closed", // Alpha Vantage doesn't expose real-time market status
      timestamp: q["07. latest trading day"] ?? new Date().toISOString(),
    };
  }

  async getChartData(ticker: string, range: ChartRange): Promise<ChartDataPoint[]> {
    const params = rangeToParams(range);
    const data = (await avFetch({ ...params, symbol: ticker })) as Record<
      string,
      unknown
    >;

    const seriesKey = Object.keys(data).find(
      (k) => k.startsWith("Time Series") || k.startsWith("Weekly")
    );
    if (!seriesKey) return [];

    const series = data[seriesKey] as Record<string, Record<string, string>>;

    const points: ChartDataPoint[] = Object.entries(series).map(([date, values]) => ({
      date,
      open: parseFloat(values["1. open"]),
      high: parseFloat(values["2. high"]),
      low: parseFloat(values["3. low"]),
      close: parseFloat(values["4. close"]),
      volume: parseInt(values["5. volume"] ?? "0", 10),
    }));

    // Alpha Vantage returns newest first; reverse to chronological
    points.reverse();

    return filterByRange(points, range);
  }

  async getFinancials(ticker: string): Promise<Financials> {
    const [income, cashflow] = await Promise.all([
      avFetch({ function: "INCOME_STATEMENT", symbol: ticker }),
      avFetch({ function: "CASH_FLOW", symbol: ticker }),
    ]);

    const inc = income as {
      annualReports?: Array<Record<string, string>>;
      quarterlyReports?: Array<Record<string, string>>;
    };
    const cf = cashflow as {
      annualReports?: Array<Record<string, string>>;
      quarterlyReports?: Array<Record<string, string>>;
    };

    function toRevenuePeriods(
      reports: Array<Record<string, string>> | undefined,
      key: string,
      labelType: "annual" | "quarterly"
    ) {
      return (reports ?? []).map((r) => ({
        period:
          labelType === "annual"
            ? `FY${new Date(r.fiscalDateEnding).getFullYear()}`
            : `${new Date(r.fiscalDateEnding).getFullYear()}-Q${Math.ceil(
                (new Date(r.fiscalDateEnding).getMonth() + 1) / 3
              )}`,
        value: parseFloat(r[key] ?? "0"),
      }));
    }

    return {
      ticker,
      currency: "USD",
      annualRevenue: toRevenuePeriods(inc.annualReports, "totalRevenue", "annual"),
      quarterlyRevenue: toRevenuePeriods(inc.quarterlyReports, "totalRevenue", "quarterly"),
      annualEPS: toRevenuePeriods(inc.annualReports, "eps", "annual"),
      quarterlyEPS: toRevenuePeriods(inc.quarterlyReports, "eps", "quarterly"),
      annualFreeCashFlow: toRevenuePeriods(cf.annualReports, "operatingCashflow", "annual"),
      quarterlyFreeCashFlow: toRevenuePeriods(
        cf.quarterlyReports,
        "operatingCashflow",
        "quarterly"
      ),
      annualGrossMargin: (inc.annualReports ?? []).map((r) => ({
        period: `FY${new Date(r.fiscalDateEnding).getFullYear()}`,
        value:
          parseFloat(r.totalRevenue ?? "0") > 0
            ? (parseFloat(r.grossProfit ?? "0") / parseFloat(r.totalRevenue)) * 100
            : 0,
      })),
      quarterlyGrossMargin: [],
      annualOperatingIncome: toRevenuePeriods(
        inc.annualReports,
        "operatingIncome",
        "annual"
      ),
      quarterlyOperatingIncome: toRevenuePeriods(
        inc.quarterlyReports,
        "operatingIncome",
        "quarterly"
      ),
      annualNetIncome: toRevenuePeriods(inc.annualReports, "netIncome", "annual"),
      quarterlyNetIncome: toRevenuePeriods(inc.quarterlyReports, "netIncome", "quarterly"),
    };
  }

  async getIRLinks(ticker: string): Promise<IRLink[]> {
    // Alpha Vantage doesn't provide IR links.
    // This returns a curated static list for common tickers and a fallback.
    const knownLinks: Record<string, IRLink[]> = {};
    return (
      knownLinks[ticker.toUpperCase()] ?? [
        {
          label: "Investor Relations",
          url: `https://www.google.com/search?q=${ticker}+investor+relations`,
          type: "investor-relations",
        },
        {
          label: "SEC Filings (EDGAR)",
          url: `https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&company=${ticker}&type=10-K&dateb=&owner=include&count=10`,
          type: "sec-filings",
        },
      ]
    );
  }
}
