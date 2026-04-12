"use client";

import { useState, useEffect } from "react";
import useSWR from "swr";
import type { SearchResult } from "@/types/stock";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function useStockSearch(query: string, debounceMs = 300) {
  const [debouncedQuery, setDebouncedQuery] = useState(query);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), debounceMs);
    return () => clearTimeout(timer);
  }, [query, debounceMs]);

  const shouldFetch = debouncedQuery.trim().length >= 1;

  const { data, error, isLoading } = useSWR<SearchResult[]>(
    shouldFetch ? `/api/stock/search?q=${encodeURIComponent(debouncedQuery)}` : null,
    fetcher,
    { keepPreviousData: true }
  );

  return {
    results: Array.isArray(data) ? data : [],
    isLoading: isLoading && shouldFetch,
    error,
  };
}
