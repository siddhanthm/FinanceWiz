import { NextRequest, NextResponse } from "next/server";
import { stockProvider } from "@/lib/stock-provider";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ ticker: string }> }
) {
  const { ticker } = await params;

  try {
    const links = await stockProvider.getIRLinks(ticker.toUpperCase());
    return NextResponse.json(links, {
      headers: { "Cache-Control": "public, max-age=86400" }, // 24h — rarely changes
    });
  } catch (err) {
    console.error(`[/api/stock/${ticker}/ir-links]`, err);
    return NextResponse.json({ error: "Failed to fetch IR links" }, { status: 502 });
  }
}
