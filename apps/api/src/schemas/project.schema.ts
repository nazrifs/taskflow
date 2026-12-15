import { z } from "zod";

// Create project validation
export const createProjectSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must contain at least 3 characters")
    .max(150, "Title cannot exceed 150 characters"),

  description: z
    .string()
    .trim()
    .max(5000, "Description cannot exceed 5000 characters")
    .optional()
    .default(""),
});

// Full project replacement
export const updateProjectSchema = z.object({
  title: z.string().trim().min(3).max(150),

  description: z.string().trim().max(5000),
});

// Partial project update
export const patchProjectSchema = z
  .object({
    title: z.string().trim().min(3).max(150).optional(),

    description: z.string().trim().max(5000).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });
