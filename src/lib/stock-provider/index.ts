import type { StockProvider } from "./types";
import { AlphaVantageProvider } from "./alpha-vantage";

// Singleton — instantiated once per server process
export const stockProvider: StockProvider = new AlphaVantageProvider();

export type { StockProvider } from "./types";
export * from "./types";
