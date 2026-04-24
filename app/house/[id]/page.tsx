import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import styles from "./page.module.css";

interface HousePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: HousePageProps): Promise<Metadata> {
  const { id } = await params;

  const listing = await prisma.listing.findUnique({
    where: { id },
    select: { title: true, city: true, state: true, description: true },
  });

  if (!listing) {
    return {
      title: "Listing Not Found | Relatora",
      description: "The requested listing could not be found.",
    };
  }

  return {
    title: `${listing.title} | Relatora`,
    description: listing.description,
    keywords: [listing.city, listing.state, "real estate", "listing"],
  };
}

function getMapSrc(address: string, city: string, state: string, zipCode: string): string {
  const query = encodeURIComponent(`${address}, ${city}, ${state} ${zipCode}`);
  return `https://www.google.com/maps?q=${query}&output=embed`;
}

export default async function HousePage({
  params,
}: HousePageProps): Promise<React.JSX.Element> {
  const { id } = await params;

  const listing = await prisma.listing.findUnique({ where: { id } });
  if (!listing) {
    notFound();
  }

  return (
    <main className={styles.page}>
      <section className={styles.container}>
        <header className={styles.header}>
          <Link href={listing.isRental ? "/rent" : "/listings"} className={styles.back}>
            Back to {listing.isRental ? "Rentals" : "Listings"}
          </Link>
          <h1 className={styles.title}>{listing.title}</h1>
          <p className={styles.location}>
            {listing.address}, {listing.city}, {listing.state} {listing.zipCode}
          </p>
        </header>

        <div className={styles.layout}>
          <div className={styles.gallery}>
            {listing.images.map((image, index) => (
              <img
                key={`${listing.id}-${index + 1}`}
                src={image}
                alt={`${listing.title} image ${index + 1}`}
                className={styles.image}
              />
            ))}
          </div>

          <aside className={styles.sidebar}>
            <p className={styles.price}>
              ${listing.price.toLocaleString()}
              {listing.isRental ? "/month" : ""}
            </p>
            <p className={styles.statLine}>
              {listing.bedrooms} bd • {listing.bathrooms} ba •{" "}
              {listing.squareFootage.toLocaleString()} sqft
            </p>
            <p className={styles.badgeLine}>
              <span className={styles.badge}>{listing.propertyType}</span>
              <span className={styles.badge}>{listing.listingStatus}</span>
              {listing.featured ? <span className={styles.badge}>FEATURED</span> : null}
            </p>
            <p className={styles.description}>{listing.description}</p>
            <div className={styles.mapWrap}>
              <iframe
                title={`${listing.title} map`}
                src={getMapSrc(listing.address, listing.city, listing.state, listing.zipCode)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
