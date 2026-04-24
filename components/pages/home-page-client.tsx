"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { TopNav } from "@/components/layout/top-nav";
import { ListingCard } from "@/components/pages/listing-card";
import { getHomeConfig, getListings } from "@/lib/storage";
import type { HomeConfig, Listing } from "@/lib/types";

export function HomePageClient(): React.JSX.Element {
  const [listings, setListings] = useState<Listing[]>([]);
  const [homeConfig, setHomeConfig] = useState<HomeConfig | null>(null);

  useEffect(() => {
    setListings(getListings());
    setHomeConfig(getHomeConfig());
  }, []);

  const oakHills = useMemo(
    () => listings.filter((listing) => listing.region === "oak-hills").slice(0, 6),
    [listings],
  );

  const trending = useMemo(() => {
    if (!homeConfig) {
      return [];
    }
    const map = new Map(listings.map((listing) => [listing.id, listing]));
    return homeConfig.trendingListingIds
      .map((id) => map.get(id))
      .filter((listing): listing is Listing => Boolean(listing));
  }, [homeConfig, listings]);

  const sellingSoon = useMemo(() => {
    if (!homeConfig) {
      return [];
    }
    const map = new Map(listings.map((listing) => [listing.id, listing]));
    return homeConfig.sellingSoonListingIds
      .map((id) => map.get(id))
      .filter((listing): listing is Listing => Boolean(listing));
  }, [homeConfig, listings]);

  return (
    <>
      <TopNav />

      <main className="z-layout">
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

        <div className="z-main">
          <section className="z-hero">
            <div className="z-hero-content">
              <h1
                id="homeHeroTitle"
                dangerouslySetInnerHTML={{
                  __html: homeConfig?.heroTitle ?? "Rentals. Homes.<br />Agents. Loans.",
                }}
              />
              <div className="z-hero-search">
                <input
                  type="text"
                  placeholder="Enter an address, neighborhood, city, or ZIP code"
                />
                <button type="button" aria-label="Search">
                  🔎
                </button>
              </div>
            </div>
          </section>

          <section className="section">
            <h3>{homeConfig?.oakTitle ?? "Oak Hills Homes"}</h3>
            <p className="section-sub">
              {homeConfig?.oakSubtitle ??
                "This section is managed directly from your admin panel listings."}
            </p>
            <div className="scroll-row">
              {oakHills.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
            {oakHills.length === 0 ? (
              <p className="section-sub">No Oak Hills homes added yet. Add one from admin panel.</p>
            ) : null}
          </section>

          <section className="section">
            <h3>{homeConfig?.trendingTitle ?? "Trending Homes"}</h3>
            <p className="section-sub">
              {homeConfig?.trendingSubtitle ?? "Viewed and saved the most in the area over the past 24 hours"}
            </p>
            <div className="scroll-row">
              {trending.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
            {trending.length === 0 ? (
              <p className="section-sub">No trending listings selected in admin panel.</p>
            ) : null}
          </section>

          <section className="section">
            <article className="card">
              <h3>Find homes you can afford with BuyAbility℠</h3>
              <p className="section-sub">
                Answer a few questions. We’ll highlight homes you&apos;re likely to qualify for.
              </p>
              <div className="card-grid">
                <article className="card">
                  <h4>Suggested target price</h4>
                  <p>$ - -</p>
                </article>
                <article className="card">
                  <h4>BuyAbility℠</h4>
                  <p>$ - -</p>
                </article>
                <article className="card">
                  <h4>Mo. payment</h4>
                  <p>$ - -</p>
                </article>
                <article className="card">
                  <h4>Today&apos;s rate</h4>
                  <p>- - %</p>
                </article>
              </div>
            </article>
          </section>

          <section className="section">
            <h3>{homeConfig?.sellingTitle ?? "Selling Soon Homes"}</h3>
            <p className="section-sub">
              {homeConfig?.sellingSubtitle ??
                "Likely to sell in the next month based on list date, price, and property details"}
            </p>
            <div className="scroll-row">
              {sellingSoon.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
            {sellingSoon.length === 0 ? (
              <p className="section-sub">No selling soon listings selected in admin panel.</p>
            ) : null}
          </section>
        </div>
      </main>

      <SiteFooter text="© 2026 Nero • Equal Housing Opportunity" />
    </>
  );
}
