"use client";

import { useState } from "react";
import { BookMarked, Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useWatchlists } from "@/hooks/useWatchlist";
import { cn } from "@/lib/utils";

interface AddToWatchlistButtonProps {
  ticker: string;
}

export function AddToWatchlistButton({ ticker }: AddToWatchlistButtonProps) {
  const { watchlists, addTicker, removeTicker } = useWatchlists();
  const [open, setOpen] = useState(false);

  function isInWatchlist(watchlistId: string) {
    const wl = watchlists.find((w) => w.id === watchlistId);
    return wl?.items.some((item) => item.ticker === ticker) ?? false;
  }

  async function toggleWatchlist(watchlistId: string) {
    if (isInWatchlist(watchlistId)) {
      await removeTicker(watchlistId, ticker);
    } else {
      await addTicker(watchlistId, ticker);
    }
  }

  const inAnyWatchlist = watchlists.some((w) =>
    w.items.some((item) => item.ticker === ticker)
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={inAnyWatchlist ? "secondary" : "outline"} size="sm" className="gap-2">
          <BookMarked className="h-4 w-4" />
          {inAnyWatchlist ? "Watching" : "Add to Watchlist"}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Add {ticker} to Watchlist</DialogTitle>
        </DialogHeader>
        {watchlists.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No watchlists yet. Create one from the Watchlist page.
          </p>
        ) : (
          <div className="space-y-1">
            {watchlists.map((wl) => {
              const added = isInWatchlist(wl.id);
              return (
                <button
                  key={wl.id}
                  onClick={() => toggleWatchlist(wl.id)}
                  className={cn(
                    "w-full flex items-center justify-between rounded-md px-3 py-2 text-sm hover:bg-accent transition-colors",
                    added && "bg-accent"
                  )}
                >
                  <span>{wl.name}</span>
                  {added && <Check className="h-4 w-4 text-primary" />}
                  {!added && <Plus className="h-4 w-4 text-muted-foreground" />}
                </button>
              );
            })}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
