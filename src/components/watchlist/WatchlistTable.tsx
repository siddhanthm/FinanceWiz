"use client";

import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import useSWR from "swr";
import { useWatchlists } from "@/hooks/useWatchlist";
import { formatCurrency, formatPercent, formatLargeNumber } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { WatchlistWithItems } from "@/types/watchlist";
import type { StockQuote } from "@/types/stock";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

interface WatchlistTableProps {
  watchlist: WatchlistWithItems;
}

function WatchlistRow({
  ticker,
  watchlistId,
}: {
  ticker: string;
  watchlistId: string;
}) {
  const router = useRouter();
  const { removeTicker } = useWatchlists();
  const { data: quote } = useSWR<StockQuote>(
    `/api/stock/${ticker}/quote`,
    fetcher,
    { refreshInterval: 30_000 }
  );

  const isPositive = (quote?.changePercent ?? 0) >= 0;

  return (
    <tr
      className="border-b hover:bg-muted/40 cursor-pointer transition-colors"
      onClick={() => router.push(`/stock/${ticker}`)}
    >
      <td className="px-4 py-3">
        <span className="font-semibold">{ticker}</span>
        {quote?.name && (
          <span className="ml-2 text-xs text-muted-foreground hidden md:inline">
            {quote.name}
          </span>
        )}
      </td>
      <td className="px-4 py-3 text-right tabular-nums">
        {quote ? formatCurrency(quote.price) : "—"}
      </td>
      <td className={cn("px-4 py-3 text-right tabular-nums", isPositive ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400")}>
        {quote ? formatPercent(quote.changePercent) : "—"}
      </td>
      <td className="px-4 py-3 text-right tabular-nums hidden lg:table-cell">
        {quote?.marketCap ? formatLargeNumber(quote.marketCap) : "—"}
      </td>
      <td className="px-4 py-3 text-right tabular-nums hidden lg:table-cell">
        {quote?.peRatio ? quote.peRatio.toFixed(1) : "—"}
      </td>
      <td className="px-4 py-3 text-right">
        <button
          onClick={(e) => {
            e.stopPropagation();
            removeTicker(watchlistId, ticker);
          }}
          className="p-1 rounded hover:text-destructive transition-colors opacity-0 group-hover:opacity-100"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </td>
    </tr>
  );
}

export function WatchlistTable({ watchlist }: WatchlistTableProps) {
  if (watchlist.items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-48 gap-2 text-center border rounded-lg">
        <p className="text-muted-foreground text-sm">
          This watchlist is empty. Search for a stock and add it.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b bg-muted/50">
            <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Symbol</th>
            <th className="px-4 py-2 text-right text-xs font-medium text-muted-foreground">Price</th>
            <th className="px-4 py-2 text-right text-xs font-medium text-muted-foreground">Change</th>
            <th className="px-4 py-2 text-right text-xs font-medium text-muted-foreground hidden lg:table-cell">Market Cap</th>
            <th className="px-4 py-2 text-right text-xs font-medium text-muted-foreground hidden lg:table-cell">P/E</th>
            <th className="px-4 py-2 w-10" />
          </tr>
        </thead>
        <tbody className="group">
          {watchlist.items.map((item) => (
            <WatchlistRow
              key={item.ticker}
              ticker={item.ticker}
              watchlistId={watchlist.id}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
