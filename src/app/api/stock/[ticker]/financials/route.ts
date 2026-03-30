import { NextRequest, NextResponse } from "next/server";
import { stockProvider } from "@/lib/stock-provider";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ ticker: string }> }
) {
  const { ticker } = await params;

  try {
    const financials = await stockProvider.getFinancials(ticker.toUpperCase());
    return NextResponse.json(financials, {
      headers: { "Cache-Control": "public, max-age=3600" },
    });
  } catch (err) {
    console.error(`[/api/stock/${ticker}/financials]`, err);
    return NextResponse.json({ error: "Failed to fetch financials" }, { status: 502 });
  }
}
