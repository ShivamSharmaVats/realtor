import type {
  HomeConfig,
  Listing,
  ListingFilters,
  ListingMode,
  SessionState,
  UserAccount,
  UserActivity,
} from "@/lib/types";

export const STORAGE_KEYS = {
  listings: "nero:listings:v1",
  homeConfig: "nero:homeConfig:v1",
  users: "nero:users:v1",
  activity: "nero:activity:v1",
  session: "nero:session:v1",
} as const;

export const seedListings: Listing[] = [
  {
    id: "oak-ridge-1",
    title: "Oak Ridge Family Home",
    mode: "buy",
    address: "312 Oak Ridge Rd, Oak Hills, CA 92344",
    city: "Oak Hills",
    region: "oak-hills",
    beds: 4,
    baths: 3,
    sqft: 2420,
    priceLabel: "$689,000",
    priceValue: 689000,
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1600&q=80",
    note: "Freshly renovated kitchen",
    features: ["Open concept", "Mountain views", "Large backyard"],
  },
  {
    id: "apple-valley-1",
    title: "Apple Valley Starter",
    mode: "buy",
    address: "14422 Yucca Loma Rd, Apple Valley, CA 92307",
    city: "Apple Valley",
    region: "high-desert",
    beds: 3,
    baths: 2,
    sqft: 1675,
    priceLabel: "$435,000",
    priceValue: 435000,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
    note: "Close to schools and shopping",
    features: ["No HOA", "Updated HVAC", "Corner lot"],
  },
  {
    id: "riverside-view-1",
    title: "Riverside View Residence",
    mode: "buy",
    address: "6173 Golden Horizon Dr, Riverside, CA 92506",
    city: "Riverside",
    region: "inland-empire",
    beds: 5,
    baths: 3,
    sqft: 2890,
    priceLabel: "$799,000",
    priceValue: 799000,
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1600&q=80",
    note: "Great commuter access",
    features: ["3-car garage", "Solar ready", "Dual-zone AC"],
  },
  {
    id: "pasadena-modern-1",
    title: "Pasadena Modern",
    mode: "buy",
    address: "845 East Del Mar Blvd, Pasadena, CA 91106",
    city: "Pasadena",
    region: "greater-la",
    beds: 3,
    baths: 2,
    sqft: 1820,
    priceLabel: "$915,000",
    priceValue: 915000,
    image:
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1600&q=80",
    features: ["Walkable area", "Designer finishes", "Private patio"],
  },
  {
    id: "hesperia-rental-1",
    title: "Hesperia Lease Home",
    mode: "rent",
    address: "9920 Mariposa Rd, Hesperia, CA 92345",
    city: "Hesperia",
    region: "high-desert",
    beds: 3,
    baths: 2,
    sqft: 1560,
    priceLabel: "$2,100 / month",
    priceValue: 2100,
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=80",
    features: ["Pet-friendly", "Attached garage", "Backyard"],
  },
  {
    id: "ontario-rental-1",
    title: "Ontario Townhome",
    mode: "rent",
    address: "431 East Riverside Dr, Ontario, CA 91761",
    city: "Ontario",
    region: "inland-empire",
    beds: 2,
    baths: 2,
    sqft: 1240,
    priceLabel: "$2,450 / month",
    priceValue: 2450,
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80",
    features: ["Gated community", "Pool access", "In-unit laundry"],
  },
  {
    id: "glendale-rental-1",
    title: "Glendale Hillside Rental",
    mode: "rent",
    address: "2508 Kenneth Rd, Glendale, CA 91201",
    city: "Glendale",
    region: "greater-la",
    beds: 4,
    baths: 3,
    sqft: 2140,
    priceLabel: "$3,400 / month",
    priceValue: 3400,
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=80",
    features: ["City views", "Garage", "Office nook"],
  },
  {
    id: "vegas-relocation-1",
    title: "Southwest Relocation Home",
    mode: "buy",
    address: "9508 Silver Mesa St, Las Vegas, NV 89143",
    city: "Las Vegas",
    region: "southwest",
    beds: 4,
    baths: 3,
    sqft: 2310,
    priceLabel: "$520,000",
    priceValue: 520000,
    image:
      "https://images.unsplash.com/photo-1464146072230-91cabc968266?auto=format&fit=crop&w=1600&q=80",
    features: ["New build", "Energy efficient", "Community park"],
  },
];

export const seedHomeConfig: HomeConfig = {
  heroTitle: "Rentals. Homes.<br />Agents. Loans.",
  oakTitle: "Oak Hills Homes",
  oakSubtitle:
    "This section is managed directly from your admin panel listings.",
  trendingTitle: "Trending Homes in Apple Valley, CA",
  trendingSubtitle:
    "Viewed and saved the most in the area over the past 24 hours",
  sellingTitle: "Selling Soon Homes in Apple Valley, CA",
  sellingSubtitle:
    "Likely to sell in the next month based on list date, price, and property details",
  trendingListingIds: ["apple-valley-1", "riverside-view-1", "oak-ridge-1"],
  sellingSoonListingIds: ["vegas-relocation-1", "pasadena-modern-1"],
};

export const seedUsers: UserAccount[] = [
  {
    id: "admin-1",
    fullName: "Nero Admin",
    username: "admin",
    email: "admin@nero.local",
    password: "admin12345",
    role: "admin",
    active: true,
    approvalStatus: "approved",
    createdAt: new Date("2026-01-01T00:00:00Z").toISOString(),
  },
];

export const seedActivity: UserActivity[] = [
  {
    id: "activity-1",
    message: "System initialized with starter listings.",
    createdAt: new Date("2026-01-01T00:00:00Z").toISOString(),
  },
];

export const seedSession: SessionState = {
  userId: null,
};

export function filterListings(
  listings: Listing[],
  mode: ListingMode,
  filters: ListingFilters,
): Listing[] {
  const cityNeedle = filters.city.trim().toLowerCase();

  return listings.filter((listing) => {
    if (listing.mode !== mode) {
      return false;
    }

    if (
      cityNeedle &&
      !`${listing.city} ${listing.address}`.toLowerCase().includes(cityNeedle)
    ) {
      return false;
    }

    if (filters.region !== "any" && listing.region !== filters.region) {
      return false;
    }

    if (filters.beds !== "any" && listing.beds < filters.beds) {
      return false;
    }

    if (filters.priceMax !== "any" && listing.priceValue > filters.priceMax) {
      return false;
    }

    return true;
  });
}

export function formatActivityDate(value: string): string {
  const date = new Date(value);
  return `${date.toLocaleDateString()} ${date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })}`;
}
