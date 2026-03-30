import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { stockProvider } from "@/lib/stock-provider";

const querySchema = z.object({
  q: z.string().min(1).max(50),
});

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const parsed = querySchema.safeParse({ q: searchParams.get("q") });
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid query parameter" }, { status: 400 });
  }

  try {
    const results = await stockProvider.searchSymbols(parsed.data.q);
    return NextResponse.json(results, {
      headers: { "Cache-Control": "public, max-age=60" },
    });
  } catch (err) {
    console.error("[/api/stock/search]", err);
    return NextResponse.json({ error: "Failed to search symbols" }, { status: 502 });
  }
}
