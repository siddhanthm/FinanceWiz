import type { Metadata } from "next";
import { SearchBar } from "@/components/stock/SearchBar";

export const metadata: Metadata = {
  title: "Search Stocks",
};

export default function SearchPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Stock Research</h1>
        <p className="text-muted-foreground">
          Search for any stock to see price charts, financials, and AI analysis.
        </p>
      </div>
      <div className="w-full max-w-xl">
        <SearchBar autoFocus />
      </div>
      <div className="text-xs text-muted-foreground text-center max-w-md">
        Try searching for a ticker symbol (e.g. AAPL) or company name (e.g. Apple)
      </div>
    </div>
  );
}
