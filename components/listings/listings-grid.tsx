import Link from "next/link";
import { Listing } from "@prisma/client";
import styles from "@/components/listings/listings-grid.module.css";

interface ListingsGridProps {
  title: string;
  subtitle: string;
  listings: Listing[];
}

export function ListingsGrid({ title, subtitle, listings }: ListingsGridProps): React.JSX.Element {
  return (
    <main className={styles.page}>
      <section className={styles.container}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.subtitle}>{subtitle}</p>
          </div>
          <Link className={styles.back} href="/">
            Back Home
          </Link>
        </header>

        {listings.length === 0 ? (
          <p className={styles.empty}>No active listings found.</p>
        ) : (
          <div className={styles.grid}>
            {listings.map((listing) => (
              <article key={listing.id} className={styles.card}>
                <img src={listing.images[0]} alt={listing.title} className={styles.image} />
                <div className={styles.body}>
                  <h2 className={styles.name}>
                    <Link href={`/house/${listing.id}`} className={styles.nameLink}>
                      {listing.title}
                    </Link>
                  </h2>
                  <p className={styles.price}>
                    ${listing.price.toLocaleString()}
                    {listing.isRental ? "/month" : ""}
                  </p>
                  <p className={styles.meta}>
                    {listing.address}, {listing.city}, {listing.state} {listing.zipCode}
                  </p>
                  <p className={styles.meta}>
                    {listing.bedrooms} bd • {listing.bathrooms} ba • {listing.squareFootage.toLocaleString()} sqft
                  </p>
                  <div className={styles.badges}>
                    <span className={styles.badge}>{listing.propertyType}</span>
                    <span className={styles.badge}>{listing.listingStatus}</span>
                    {listing.featured ? <span className={styles.badge}>FEATURED</span> : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
