"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWatchlists } from "@/hooks/useWatchlist";
import { CreateWatchlistDialog } from "./CreateWatchlistDialog";
import { WatchlistTable } from "./WatchlistTable";
import { cn } from "@/lib/utils";

export function WatchlistView() {
  const { watchlists, deleteWatchlist } = useWatchlists();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedWatchlist =
    watchlists.find((w) => w.id === selectedId) ?? watchlists[0] ?? null;

  return (
    <div className="flex gap-6 h-full">
      {/* Sidebar */}
      <aside className="w-56 shrink-0 space-y-1">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold">My Watchlists</h2>
          <CreateWatchlistDialog />
        </div>
        {watchlists.length === 0 && (
          <p className="text-xs text-muted-foreground px-2">
            No watchlists yet. Create one to start tracking stocks.
          </p>
        )}
        {watchlists.map((wl) => (
          <div
            key={wl.id}
            className={cn(
              "group flex items-center justify-between rounded-md px-3 py-2 text-sm cursor-pointer hover:bg-accent transition-colors",
              selectedWatchlist?.id === wl.id && "bg-accent font-medium"
            )}
            onClick={() => setSelectedId(wl.id)}
          >
            <span className="truncate">{wl.name}</span>
            <button
              className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 hover:text-destructive"
              onClick={(e) => {
                e.stopPropagation();
                deleteWatchlist(wl.id);
                if (selectedId === wl.id) setSelectedId(null);
              }}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </aside>

      {/* Main content */}
      <div className="flex-1 min-w-0">
        {selectedWatchlist ? (
          <WatchlistTable watchlist={selectedWatchlist} />
        ) : (
          <div className="flex flex-col items-center justify-center h-64 gap-3 text-center">
            <p className="text-muted-foreground text-sm">
              Select or create a watchlist to get started.
            </p>
            <CreateWatchlistDialog />
          </div>
        )}
      </div>
    </div>
  );
}
