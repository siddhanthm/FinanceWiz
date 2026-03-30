export interface Watchlist {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface WatchlistItem {
  id: string;
  ticker: string;
  sortOrder: number;
  addedAt: string;
  watchlistId: string;
}

export interface WatchlistWithItems extends Watchlist {
  items: WatchlistItem[];
}

// Enriched watchlist item with live quote data for display
export interface WatchlistItemWithQuote extends WatchlistItem {
  price?: number;
  change?: number;
  changePercent?: number;
  marketCap?: number;
  peRatio?: number | null;
  name?: string;
}
