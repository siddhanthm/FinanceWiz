"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ChartRange } from "@/types/stock";

const RANGES: ChartRange[] = ["1W", "1M", "3M", "YTD", "1Y", "3Y", "5Y"];

interface RangeSelectorProps {
  value: ChartRange;
  onChange: (range: ChartRange) => void;
}

export function RangeSelector({ value, onChange }: RangeSelectorProps) {
  return (
    <div className="flex gap-1">
      {RANGES.map((range) => (
        <Button
          key={range}
          variant={value === range ? "secondary" : "ghost"}
          size="sm"
          className={cn("h-7 px-2.5 text-xs", value === range && "font-semibold")}
          onClick={() => onChange(range)}
        >
          {range}
        </Button>
      ))}
    </div>
  );
}
