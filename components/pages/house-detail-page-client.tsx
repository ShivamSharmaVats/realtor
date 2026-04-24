"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { TopNav } from "@/components/layout/top-nav";
import { getListings } from "@/lib/storage";
import type { Listing } from "@/lib/types";

interface HouseDetailPageClientProps {
  listingId: string;
}

export function HouseDetailPageClient({ listingId }: HouseDetailPageClientProps): React.JSX.Element {
  const [listing, setListing] = useState<Listing | null>(null);

  useEffect(() => {
    const nextListing = getListings().find((item) => item.id === listingId) ?? null;
    setListing(nextListing);
  }, [listingId]);

  const mapQuery = useMemo(
    () => encodeURIComponent(listing?.address ?? "Oak Hills, CA"),
    [listing?.address],
  );

  if (!listing) {
    return (
      <>
        <TopNav />
        <main className="section">
          <article className="card">
            <h2>Property not found</h2>
            <p className="section-sub">This listing may have been removed.</p>
            <Link className="button" href="/listings">
              Back to listings
            </Link>
          </article>
        </main>
        <SiteFooter text="Property details" />
      </>
    );
  }

  return (
    <>
      <TopNav />

      <main className="z-layout house-detail-page" data-house-detail>
        <aside className="z-left-rail" aria-label="Quick actions">
          <Link href="/listings">
            <span>🔍</span>Search
          </Link>
          <Link href="/help">
            <span>🏷️</span>Updates
          </Link>
          <Link href="/rent">
            <span>❤️</span>Favorites
          </Link>
          <Link href="/mortgage">
            <span>💲</span>Home Loans
          </Link>
          <Link href="/help">
            <span>📥</span>Inbox
          </Link>
        </aside>

        <section className="house-split">
          <div className="house-map-pane card">
            <div className="house-map-head">
              <h3 id="houseMapTitle">Map Location</h3>
              <a
                id="houseMapLink"
                className="button button-secondary"
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps
              </a>
            </div>
            <iframe
              id="houseMapFrame"
              className="house-map-frame"
              title="Property map"
              loading="lazy"
              src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`}
            />
          </div>

          <div className="house-info-pane">
            <div className="back-row house-actions">
              <Link
                id="backToResults"
                className="button button-secondary"
                href={listing.mode === "rent" ? "/rent" : "/listings"}
              >
                Back to results
              </Link>
              <Link className="button" href="/sell">
                Contact seller agent
              </Link>
            </div>

            <article className="card house-main-card">
              <img id="houseImage" className="detail-image" src={listing.image} alt={listing.title} />
              <div className="house-main-content">
                <h1 id="houseTitle">{listing.title}</h1>
                <p id="housePrice" className="price">
                  {listing.priceLabel}
                </p>
                <p id="houseAddress" className="section-sub">
                  {listing.address}
                </p>
                <div id="houseFacts" className="detail-facts">
                  <span>{listing.beds} bedrooms</span>
                  <span>{listing.baths} bathrooms</span>
                  <span>{listing.sqft.toLocaleString()} sqft</span>
                </div>
                <div className="card-grid" id="houseFeatures">
                  {listing.features.map((feature) => (
                    <article key={feature} className="card">
                      <h4>{feature}</h4>
                    </article>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>

      <SiteFooter text="Property details" />
    </>
  );
}
