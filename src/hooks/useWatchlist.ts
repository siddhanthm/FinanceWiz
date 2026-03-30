"use client";

import useSWR, { mutate as globalMutate } from "swr";
import type { WatchlistWithItems } from "@/types/watchlist";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function useWatchlists() {
  const { data, error, isLoading } = useSWR<WatchlistWithItems[]>(
    "/api/watchlist",
    fetcher
  );

  async function createWatchlist(name: string) {
    const res = await fetch("/api/watchlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    if (!res.ok) throw new Error("Failed to create watchlist");
    await globalMutate("/api/watchlist");
    return res.json();
  }

  async function deleteWatchlist(id: string) {
    await fetch(`/api/watchlist/${id}`, { method: "DELETE" });
    await globalMutate("/api/watchlist");
  }

  async function addTicker(watchlistId: string, ticker: string) {
    const res = await fetch(`/api/watchlist/${watchlistId}/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ticker }),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error ?? "Failed to add ticker");
    }
    await globalMutate("/api/watchlist");
    return res.json();
  }

  async function removeTicker(watchlistId: string, ticker: string) {
    await fetch(`/api/watchlist/${watchlistId}/items/${ticker}`, {
      method: "DELETE",
    });
    await globalMutate("/api/watchlist");
  }

  return {
    watchlists: data ?? [],
    isLoading,
    error,
    createWatchlist,
    deleteWatchlist,
    addTicker,
    removeTicker,
  };
}
