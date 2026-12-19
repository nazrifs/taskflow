import { z } from "zod";

// using z.enum to define the allowed values for task status and priority
// Allowed task statuses
export const taskStatusSchema = z.enum(["todo", "in_progress", "done"]);

// Allowed task priorities
export const taskPrioritySchema = z.enum(["low", "medium", "high"]);

// Create task
export const createTaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Task title must contain at least 3 characters")
    .max(200, "Task title cannot exceed 200 characters"),

  description: z.string().trim().max(5000).optional().default(""),

  status: taskStatusSchema.optional().default("todo"),

  priority: taskPrioritySchema.optional().default("medium"),
});

// Replace task
export const updateTaskSchema = z.object({
  title: z.string().trim().min(3).max(200),

  description: z.string().trim().max(5000),

  status: taskStatusSchema,

  priority: taskPrioritySchema,
});

// Partially update task
export const patchTaskSchema = z
  .object({
    title: z.string().trim().min(3).max(200).optional(),

    description: z.string().trim().max(5000).optional(),

    status: taskStatusSchema.optional(),

    priority: taskPrioritySchema.optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });
