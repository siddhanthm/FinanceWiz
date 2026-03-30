import { NextRequest, NextResponse } from "next/server";
import { stockProvider } from "@/lib/stock-provider";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ ticker: string }> }
) {
  const { ticker } = await params;

  try {
    const quote = await stockProvider.getQuote(ticker.toUpperCase());
    return NextResponse.json(quote, {
      headers: { "Cache-Control": "public, max-age=30" },
    });
  } catch (err) {
    console.error(`[/api/stock/${ticker}/quote]`, err);
    return NextResponse.json({ error: "Failed to fetch quote" }, { status: 502 });
  }
}
