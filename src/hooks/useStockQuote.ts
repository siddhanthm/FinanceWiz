"use client";

import useSWR from "swr";
import type { StockQuote } from "@/types/stock";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function useStockQuote(ticker: string) {
  const { data, error, isLoading, mutate } = useSWR<StockQuote>(
    `/api/stock/${ticker}/quote`,
    fetcher,
    { refreshInterval: 30_000 } // refresh every 30 seconds
  );

  return {
    quote: data,
    isLoading,
    error,
    refresh: mutate,
  };
}
