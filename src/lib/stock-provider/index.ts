import type { StockProvider } from "./types";
import { AlphaVantageProvider } from "./alpha-vantage";
import { PolygonProvider } from "./polygon";
import { FinnhubProvider } from "./finnhub";

type ProviderName = "alpha_vantage" | "polygon" | "finnhub";

function createProvider(name: ProviderName): StockProvider {
  switch (name) {
    case "alpha_vantage":
      return new AlphaVantageProvider();
    case "polygon":
      return new PolygonProvider();
    case "finnhub":
      return new FinnhubProvider();
    default: {
      const _exhaustive: never = name;
      throw new Error(`Unknown stock provider: ${_exhaustive}`);
    }
  }
}

const providerName =
  (process.env.STOCK_DATA_PROVIDER as ProviderName | undefined) ?? "alpha_vantage";

// Singleton — instantiated once per server process
export const stockProvider: StockProvider = createProvider(providerName);

export type { StockProvider } from "./types";
export * from "./types";
