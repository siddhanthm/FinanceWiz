import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const watchlists = await prisma.watchlist.findMany({
    orderBy: { createdAt: "asc" },
    include: { items: { orderBy: { sortOrder: "asc" } } },
  });
  return NextResponse.json(watchlists);
}

const createSchema = z.object({
  name: z.string().min(1).max(100),
});

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const watchlist = await prisma.watchlist.create({
    data: { name: parsed.data.name },
    include: { items: true },
  });
  return NextResponse.json(watchlist, { status: 201 });
}
