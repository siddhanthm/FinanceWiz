import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { stockProvider } from "@/lib/stock-provider";
import type { ChartRange } from "@/lib/stock-provider/types";

const VALID_RANGES: ChartRange[] = ["1W", "1M", "3M", "YTD", "1Y", "3Y", "5Y"];

const querySchema = z.object({
  range: z.enum(["1W", "1M", "3M", "YTD", "1Y", "3Y", "5Y"]).default("1Y"),
});

// Cache-Control values per range (less recent = cacheable longer)
const CACHE_MAX_AGE: Record<ChartRange, number> = {
  "1W": 300,   // 5 minutes
  "1M": 600,
  "3M": 900,
  YTD: 900,
  "1Y": 1800,
  "3Y": 3600,
  "5Y": 7200,
};

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ ticker: string }> }
) {
  const { ticker } = await params;
  const { searchParams } = request.nextUrl;

  const parsed = querySchema.safeParse({ range: searchParams.get("range") ?? "1Y" });
  if (!parsed.success) {
    return NextResponse.json(
      { error: `Invalid range. Must be one of: ${VALID_RANGES.join(", ")}` },
      { status: 400 }
    );
  }

  const { range } = parsed.data;

  try {
    const data = await stockProvider.getChartData(ticker.toUpperCase(), range);
    return NextResponse.json(data, {
      headers: { "Cache-Control": `public, max-age=${CACHE_MAX_AGE[range]}` },
    });
  } catch (err) {
    console.error(`[/api/stock/${ticker}/chart]`, err);
    return NextResponse.json({ error: "Failed to fetch chart data" }, { status: 502 });
  }
}
