import type { Metadata } from "next";
import { ListingStatus } from "@prisma/client";
import { ListingsGrid } from "@/components/listings/listings-grid";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Buy Homes | Relatora",
  description: "Browse active homes for sale.",
};

export const dynamic = "force-dynamic";

export default async function ListingsPage(): Promise<React.JSX.Element> {
  const listings = await prisma.listing.findMany({
    where: { listingStatus: ListingStatus.ACTIVE, isRental: false },
    orderBy: [{ featured: "desc" }, { updatedAt: "desc" }],
  });

  return (
    <ListingsGrid
      title="Homes for Sale"
      subtitle="Browse current listings managed by Relatora."
      listings={listings}
    />
  );
}
