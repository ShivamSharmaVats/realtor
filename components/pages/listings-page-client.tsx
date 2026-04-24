"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ActionHeader } from "@/components/layout/action-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ListingCard } from "@/components/pages/listing-card";
import { filterListings } from "@/lib/data";
import { getListings } from "@/lib/storage";
import type { Listing, ListingFilters, ListingMode } from "@/lib/types";

interface ListingsPageClientProps {
  mode: ListingMode;
}

const defaultFilters: ListingFilters = {
  city: "",
  region: "any",
  beds: "any",
  priceMax: "any",
};

const contentByMode = {
  buy: {
    activeHref: "/listings",
    tag: "For purchase",
    title: "Homes for sale",
    footer: "Buy homes",
    priceLabel: "Any price",
    prices: [
      { label: "Up to $500k", value: 500000 },
      { label: "Up to $700k", value: 700000 },
      { label: "Up to $900k", value: 900000 },
    ],
    beds: [2, 3, 4, 5],
  },
  rent: {
    activeHref: "/rent",
    tag: "For lease",
    title: "Homes for rent",
    footer: "Rent homes",
    priceLabel: "Any rent",
    prices: [
      { label: "Up to $1,800", value: 1800 },
      { label: "Up to $2,500", value: 2500 },
      { label: "Up to $3,500", value: 3500 },
    ],
    beds: [2, 3, 4],
  },
} as const;

export function ListingsPageClient({ mode }: ListingsPageClientProps): React.JSX.Element {
  const content = contentByMode[mode];
  const [listings, setListings] = useState<Listing[]>([]);
  const [filters, setFilters] = useState<ListingFilters>(defaultFilters);

  useEffect(() => {
    setListings(getListings());
  }, []);

  const visibleListings = useMemo(
    () => filterListings(listings, mode, filters),
    [filters, listings, mode],
  );

  return (
    <>
      <ActionHeader activeHref={content.activeHref} tag={content.tag} title={content.title} />

      <main>
        <section className="section">
          <div className="back-row">
            <Link className="button button-secondary" href="/">
              Back to Home
            </Link>
          </div>
          <div className="filters">
            <input
              type="text"
              id="searchCity"
              placeholder="City"
              value={filters.city}
              onChange={(event) => setFilters((prev) => ({ ...prev, city: event.target.value }))}
            />
            <select
              id="regionFilter"
              value={filters.region}
              onChange={(event) =>
                setFilters((prev) => ({ ...prev, region: event.target.value as ListingFilters["region"] }))
              }
            >
              <option value="any">Any region</option>
              <option value="high-desert">High Desert</option>
              <option value="oak-hills">Oak Hills</option>
              <option value="inland-empire">Inland Empire</option>
              <option value="greater-la">Greater LA</option>
              <option value="southwest">Southwest</option>
            </select>
            <select
              id="bedsFilter"
              value={filters.beds}
              onChange={(event) =>
                setFilters((prev) => ({
                  ...prev,
                  beds: event.target.value === "any" ? "any" : Number(event.target.value),
                }))
              }
            >
              <option value="any">Any beds</option>
              {content.beds.map((beds) => (
                <option key={beds} value={beds}>
                  {beds}+ beds
                </option>
              ))}
            </select>
            <select
              id="priceFilter"
              value={filters.priceMax}
              onChange={(event) =>
                setFilters((prev) => ({
                  ...prev,
                  priceMax: event.target.value === "any" ? "any" : Number(event.target.value),
                }))
              }
            >
              <option value="any">{content.priceLabel}</option>
              {content.prices.map((price) => (
                <option key={price.value} value={price.value}>
                  {price.label}
                </option>
              ))}
            </select>
            <button
              id="resetFilters"
              className="button button-secondary"
              type="button"
              onClick={() => setFilters(defaultFilters)}
            >
              Reset
            </button>
          </div>

          <div className="scroll-row" id="listingsGrid">
            {visibleListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
          {visibleListings.length === 0 ? (
            <p className="no-results">No match.</p>
          ) : null}
        </section>
      </main>

      <SiteFooter text={content.footer} />
    </>
  );
}
