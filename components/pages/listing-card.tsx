import Link from "next/link";
import type { Listing } from "@/lib/types";

interface ListingCardProps {
  listing: Listing;
}

export function ListingCard({ listing }: ListingCardProps): React.JSX.Element {
  return (
    <article className="card listing-card">
      <img className="detail-image" src={listing.image} alt={listing.title} loading="lazy" />
      <h4>{listing.title}</h4>
      <p className="price">{listing.priceLabel}</p>
      <p className="section-sub">{listing.address}</p>
      <p className="section-sub">
        {listing.beds} bd • {listing.baths} ba • {listing.sqft.toLocaleString()} sqft
      </p>
      {listing.note ? <p className="accent">{listing.note}</p> : null}
      <Link className="button" href={`/house/${listing.id}`}>
        View details
      </Link>
    </article>
  );
}
