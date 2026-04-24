import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth/require-admin";
import { listingInputSchema } from "@/lib/auth/listing-schema";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const json = await request.json().catch(() => null);
  const parsed = listingInputSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid listing payload" },
      { status: 400 },
    );
  }

  const slugConflict = await prisma.listing.findFirst({
    where: {
      slug: parsed.data.slug,
      NOT: { id },
    },
    select: { id: true },
  });

  if (slugConflict) {
    return NextResponse.json(
      { ok: false, message: "Slug already exists. Choose another slug." },
      { status: 409 },
    );
  }

  const listing = await prisma.listing.update({
    where: { id },
    data: parsed.data,
  });

  return NextResponse.json({ ok: true, listing });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;

  await prisma.listing.delete({ where: { id } });

  return NextResponse.json({ ok: true });
}
