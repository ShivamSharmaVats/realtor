export type ListingMode = "buy" | "rent";

export type Region =
  | "high-desert"
  | "oak-hills"
  | "inland-empire"
  | "greater-la"
  | "southwest";

export interface Listing {
  id: string;
  title: string;
  mode: ListingMode;
  address: string;
  city: string;
  region: Region;
  beds: number;
  baths: number;
  sqft: number;
  priceLabel: string;
  priceValue: number;
  image: string;
  note?: string;
  features: string[];
}

export interface HomeConfig {
  heroTitle: string;
  oakTitle: string;
  oakSubtitle: string;
  trendingTitle: string;
  trendingSubtitle: string;
  sellingTitle: string;
  sellingSubtitle: string;
  trendingListingIds: string[];
  sellingSoonListingIds: string[];
}

export type UserRole = "admin" | "member";

export type ApprovalStatus = "pending" | "approved";

export interface UserAccount {
  id: string;
  fullName: string;
  username: string;
  email: string;
  password: string;
  role: UserRole;
  active: boolean;
  approvalStatus: ApprovalStatus;
  createdAt: string;
}

export interface UserActivity {
  id: string;
  message: string;
  createdAt: string;
  userId?: string;
}

export interface SessionState {
  userId: string | null;
}

export interface ListingFilters {
  city: string;
  region: "any" | Region;
  beds: "any" | number;
  priceMax: "any" | number;
}
