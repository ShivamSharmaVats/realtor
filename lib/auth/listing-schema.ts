import { ListingStatus, PropertyType } from "@prisma/client";
import { z } from "zod";

export const listingInputSchema = z.object({
  title: z.string().trim().min(3).max(120),
  slug: z
    .string()
    .trim()
    .min(3)
    .max(160)
    .regex(/^[a-z0-9-]+$/, "Slug can contain only lowercase letters, numbers, and dashes."),
  price: z.coerce.number().int().min(1),
  address: z.string().trim().min(3).max(160),
  city: z.string().trim().min(2).max(80),
  state: z.string().trim().min(2).max(30),
  zipCode: z.string().trim().min(3).max(15),
  description: z.string().trim().min(10).max(5000),
  images: z.array(z.string().url()).min(1),
  bedrooms: z.coerce.number().int().min(0).max(50),
  bathrooms: z.coerce.number().min(0).max(50),
  squareFootage: z.coerce.number().int().min(100).max(200000),
  propertyType: z.nativeEnum(PropertyType),
  listingStatus: z.nativeEnum(ListingStatus),
  isRental: z.coerce.boolean(),
  featured: z.coerce.boolean(),
});

export type ListingInput = z.infer<typeof listingInputSchema>;
