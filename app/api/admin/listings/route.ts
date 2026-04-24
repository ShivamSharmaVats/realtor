import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";
import { listingInputSchema } from "@/lib/auth/listing-schema";

export async function GET() {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }

  const listings = await prisma.listing.findMany({
    orderBy: { updatedAt: "desc" },
  });

  return NextResponse.json({ ok: true, listings });
}

export async function POST(request: Request) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }

  const json = await request.json().catch(() => null);
  const parsed = listingInputSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid listing payload" },
      { status: 400 },
    );
  }

  const exists = await prisma.listing.findUnique({
    where: { slug: parsed.data.slug },
    select: { id: true },
  });

  if (exists) {
    return NextResponse.json(
      { ok: false, message: "Slug already exists. Choose another slug." },
      { status: 409 },
    );
  }

  const listing = await prisma.listing.create({ data: parsed.data });

  return NextResponse.json({ ok: true, listing }, { status: 201 });
}
