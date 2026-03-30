import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string; ticker: string }> }
) {
  const { id, ticker } = await params;

  const item = await prisma.watchlistItem.findFirst({
    where: { watchlistId: id, ticker: ticker.toUpperCase() },
  });

  if (!item) {
    return NextResponse.json({ error: "Item not found" }, { status: 404 });
  }

  await prisma.watchlistItem.delete({ where: { id: item.id } });
  return new NextResponse(null, { status: 204 });
}
