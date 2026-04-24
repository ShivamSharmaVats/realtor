import Link from "next/link";
import { ListingStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import styles from "@/components/home-page-section-1/home-page-section-one.module.css";

const fallbackCards = [
  {
    title: "Desert Willow Homes, Victorville, CA",
    price: "$1,950,000",
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80",
    muted: false,
  },
  {
    title: "Bear Valley Estates, Victorville, CA",
    price: "$4,950/month",
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",
    muted: false,
  },
  {
    title: "Mojave Ridge Residences, Victorville, CA",
    price: "$3,950,000",
    image:
      "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?auto=format&fit=crop&w=1200&q=80",
    muted: false,
  },
  {
    title: "Green Tree Villas, Victorville, CA",
    price: "$3,950/month",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    muted: false,
  },
] as const;

interface HomeCard {
  id: string;
  title: string;
  price: string;
  image: string;
}

const HOME_CARDS_TIMEOUT_MS = 1500;
const MAX_HOME_CARDS = 8;

function formatPrice(price: number, isRental: boolean): string {
  const formatted = `$${price.toLocaleString()}`;
  return isRental ? `${formatted}/month` : formatted;
}

async function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T | null> {
  let timeoutId: ReturnType<typeof setTimeout> | undefined;

  try {
    return await Promise.race<T | null>([
      promise,
      new Promise<null>((resolve) => {
        timeoutId = setTimeout(() => resolve(null), timeoutMs);
      }),
    ]);
  } finally {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
  }
}

async function getHomeCards(): Promise<HomeCard[]> {
  try {
    const listings = await withTimeout(
      prisma.listing.findMany({
        where: { listingStatus: ListingStatus.ACTIVE },
        orderBy: [{ featured: "desc" }, { updatedAt: "desc" }],
        take: MAX_HOME_CARDS,
      }),
      HOME_CARDS_TIMEOUT_MS,
    );

    if (!listings?.length) {
      return [];
    }

    return listings.map((listing) => ({
      id: listing.id,
      title: `${listing.title}, ${listing.city}, ${listing.state}`,
      price: formatPrice(listing.price, listing.isRental),
      image: listing.images[0] ?? "",
    }));
  } catch {
    return [];
  }
}

export async function HomePageScrollContent(): Promise<React.JSX.Element> {
  const cards = await getHomeCards();
  const sourceCards =
    cards.length > 0
      ? cards.map((card) => ({ ...card, muted: false }))
      : fallbackCards.map((card, index) => ({
          id: `fallback-${index + 1}`,
          title: card.title,
          price: card.price,
          image: card.image,
          muted: false,
        }));

  return (
    <section className={styles.scrollSection}>
      <div className={styles.scrollContainer}>
        <header className={styles.scrollHeader}>
          <h2>Find Your Perfect Home or Investment</h2>
          <p>
            Relatora offers a curated selection of properties across residential,
            commercial, and luxury markets.
          </p>
        </header>

        <div className={styles.propertyGrid}>
          {sourceCards.map((card) => (
            <article key={card.id} className={styles.propertyCard}>
              <div className={styles.propertyImageWrap}>
                <img
                  src={card.image}
                  alt={card.title}
                  className={`${styles.propertyImage} ${card.muted ? styles.propertyImageMuted : ""}`}
                />
                {card.muted ? <p className={styles.mutedCardLabel}>{card.title}</p> : null}
              </div>
              <div className={styles.propertyMeta}>
                <Link href={`/house/${card.id}`} className={styles.propertyLink}>
                  {card.title}
                </Link>
                <span>{card.price}</span>
              </div>
            </article>
          ))}
        </div>

        <p className={styles.consultationText}>
          Watch, Explore, and Connect With Our Team to Schedule Your Personalized
          Consultation or Property Tour
        </p>
      </div>
    </section>
  );
}
