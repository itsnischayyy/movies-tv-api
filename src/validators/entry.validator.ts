import { z } from 'zod';

const currentYear = new Date().getFullYear();

export const EntryTypeEnum = z.enum(["Movie", "TV Show"]);

// Base schema for shared rules
const BaseEntrySchema = z.object({
  title: z.string().min(1).max(255).trim(),
  director: z.string().min(1).max(255).trim(),
  budget: z.number().nonnegative().optional().nullable(),
  location: z.string().min(1).max(255).trim(),
  year: z.number().int().min(1888).max(currentYear + 5),
  genre: z.string().max(100).optional().nullable(),
  rating: z.number().min(1.0).max(10.0).optional().nullable(),
  description: z.string().optional().nullable(),
  is_favorite: z.boolean().default(false).optional(),
});

// Create Entry Schema with conditional duration validation
export const CreateEntrySchema = BaseEntrySchema.extend({
  type: EntryTypeEnum,
  duration: z.number().int().positive(),
}).superRefine((data, ctx) => {
  if (data.type === "Movie" && data.duration > 600) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Movie duration cannot exceed 600 minutes",
      path: ["duration"],
    });
  }
  if (data.type === "TV Show" && data.duration > 180) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "TV Show episode duration cannot exceed 180 minutes",
      path: ["duration"],
    });
  }
});

// Update allows partials but validates them if present
export const UpdateEntrySchema = CreateEntrySchema.partial();

// Query parameters validation
export const EntryQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  sort_by: z.enum(['title', 'year', 'rating', 'duration', 'created_at']).default('created_at'),
  order: z.enum(['asc', 'desc']).default('desc'),
  type: EntryTypeEnum.optional(),
  year: z.coerce.number().int().optional(),
  min_rating: z.coerce.number().min(1).max(10).optional(),
  max_rating: z.coerce.number().min(1).max(10).optional(),
  genre: z.string().optional(),
  q: z.string().optional(), // For search
});


export const SearchQuerySchema = z.object({
  q: z.string().min(1, { message: "Search query 'q' is required." }),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});