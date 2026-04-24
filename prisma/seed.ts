import bcrypt from "bcryptjs";
import { PrismaClient, PropertyType, ListingStatus, Role } from "@prisma/client";

const prisma = new PrismaClient();

const starterListings = [
  {
    title: "Desert Willow Estate",
    slug: "desert-willow-estate-victorville",
    price: 795000,
    address: "14211 Desert Willow Ave",
    city: "Victorville",
    state: "CA",
    zipCode: "92392",
    description:
      "Spacious custom estate with open-concept living, upgraded kitchen, and panoramic high desert views.",
    images: [
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1400&q=80",
    ],
    bedrooms: 5,
    bathrooms: 3.5,
    squareFootage: 3480,
    propertyType: PropertyType.HOUSE,
    listingStatus: ListingStatus.ACTIVE,
    isRental: false,
    featured: true,
  },
  {
    title: "Bear Valley Modern Home",
    slug: "bear-valley-modern-home-victorville",
    price: 549000,
    address: "16532 Bear Valley Rd",
    city: "Victorville",
    state: "CA",
    zipCode: "92395",
    description:
      "Contemporary Victorville home with designer finishes, private backyard, and quick freeway access.",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1400&q=80",
    ],
    bedrooms: 4,
    bathrooms: 2.5,
    squareFootage: 2380,
    propertyType: PropertyType.HOUSE,
    listingStatus: ListingStatus.ACTIVE,
    isRental: false,
    featured: true,
  },
  {
    title: "Mojave Ridge Residence",
    slug: "mojave-ridge-residence-victorville",
    price: 629000,
    address: "11904 Mojave Ridge Dr",
    city: "Victorville",
    state: "CA",
    zipCode: "92394",
    description:
      "Elegant two-story residence with generous lot size, premium appliances, and flexible family spaces.",
    images: [
      "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?auto=format&fit=crop&w=1400&q=80",
    ],
    bedrooms: 4,
    bathrooms: 3,
    squareFootage: 2860,
    propertyType: PropertyType.HOUSE,
    listingStatus: ListingStatus.ACTIVE,
    isRental: false,
    featured: true,
  },
  {
    title: "Green Tree Villas",
    slug: "green-tree-villas-victorville",
    price: 3995,
    address: "13021 Green Tree Blvd",
    city: "Victorville",
    state: "CA",
    zipCode: "92395",
    description:
      "Premium rental property near Green Tree Golf Course with updated interior, patio, and 3-car garage.",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
    ],
    bedrooms: 4,
    bathrooms: 3,
    squareFootage: 2510,
    propertyType: PropertyType.HOUSE,
    listingStatus: ListingStatus.ACTIVE,
    isRental: true,
    featured: true,
  },
];

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@relatora.com";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "Admin123!";
  const adminName = process.env.ADMIN_NAME ?? "Relatora Admin";

  const adminPasswordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: adminName,
      role: Role.ADMIN,
      passwordHash: adminPasswordHash,
    },
    create: {
      name: adminName,
      email: adminEmail,
      role: Role.ADMIN,
      passwordHash: adminPasswordHash,
    },
  });

  for (const listing of starterListings) {
    await prisma.listing.upsert({
      where: { slug: listing.slug },
      update: listing,
      create: listing,
    });
  }

  console.log("Seed complete. Admin:", adminEmail);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
