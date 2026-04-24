import type { Metadata } from "next";
import { ListingStatus } from "@prisma/client";
import { ListingsGrid } from "@/components/listings/listings-grid";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Rent Homes | Relatora",
  description: "Browse active rental listings.",
};

export const dynamic = "force-dynamic";

export default async function RentPage(): Promise<React.JSX.Element> {
  const listings = await prisma.listing.findMany({
    where: { listingStatus: ListingStatus.ACTIVE, isRental: true },
    orderBy: [{ featured: "desc" }, { updatedAt: "desc" }],
  });

  return (
    <ListingsGrid
      title="Rental Listings"
      subtitle="Browse premium rental inventory managed by Relatora."
      listings={listings}
    />
  );
}
