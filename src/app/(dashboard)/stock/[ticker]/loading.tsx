import { Skeleton } from "@/components/ui/skeleton";

export default function StockLoading() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header skeleton */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-10 w-40" />
        </div>
        <Skeleton className="h-9 w-36" />
      </div>

      {/* Chart skeleton */}
      <Skeleton className="h-80 w-full rounded-lg" />

      {/* Metrics skeleton */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {Array.from({ length: 9 }).map((_, i) => (
          <Skeleton key={i} className="h-20 rounded-lg" />
        ))}
      </div>

      {/* Financials skeleton */}
      <Skeleton className="h-96 w-full rounded-lg" />

      {/* IR links skeleton */}
      <Skeleton className="h-40 w-full rounded-lg" />
    </div>
  );
}
