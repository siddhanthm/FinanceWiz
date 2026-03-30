import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const existing = await prisma.watchlist.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Watchlist not found" }, { status: 404 });
  }

  await prisma.watchlist.delete({ where: { id } });
  return new NextResponse(null, { status: 204 });
}
