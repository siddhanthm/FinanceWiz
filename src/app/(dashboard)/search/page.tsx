import type { Metadata } from "next";
import { SearchBar } from "@/components/stock/SearchBar";

export const metadata: Metadata = {
  title: "Search Stocks",
};

export default function SearchPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8">
      <h1 className="text-3xl font-bold tracking-tight">Stock Research</h1>
      <div className="w-full max-w-xl">
        <SearchBar autoFocus />
      </div>
    </div>
  );
}
