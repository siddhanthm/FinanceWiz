import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const watchlist = await prisma.watchlist.findUnique({
    where: { id },
    include: { items: { orderBy: { sortOrder: "asc" } } },
  });

  if (!watchlist) {
    return NextResponse.json({ error: "Watchlist not found" }, { status: 404 });
  }

  return NextResponse.json(watchlist.items);
}

const addItemSchema = z.object({
  ticker: z.string().min(1).max(10).toUpperCase(),
});

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();

  const parsed = addItemSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const watchlist = await prisma.watchlist.findUnique({ where: { id } });
  if (!watchlist) {
    return NextResponse.json({ error: "Watchlist not found" }, { status: 404 });
  }

  // Get next sortOrder
  const last = await prisma.watchlistItem.findFirst({
    where: { watchlistId: id },
    orderBy: { sortOrder: "desc" },
  });

  try {
    const item = await prisma.watchlistItem.create({
      data: {
        ticker: parsed.data.ticker,
        watchlistId: id,
        sortOrder: (last?.sortOrder ?? -1) + 1,
      },
    });
    return NextResponse.json(item, { status: 201 });
  } catch {
    // Unique constraint violation — ticker already in watchlist
    return NextResponse.json(
      { error: `${parsed.data.ticker} is already in this watchlist` },
      { status: 409 }
    );
  }
}
