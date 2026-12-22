import { describe, it, expect } from "vitest";

import {
  createTaskSchema,
  patchTaskSchema,
} from "../src/schemas/task.schema.js";

describe("Task Validation", () => {
  it("should accept a valid task", () => {
    const result = createTaskSchema.safeParse({
      title: "Build TaskFlow Dashboard",
      description: "Create dashboard UI",
      status: "todo",
      priority: "high",
    });

    expect(result.success).toBe(true);
  });

  it("should reject a title shorter than 3 characters", () => {
    const result = createTaskSchema.safeParse({
      title: "AB",
      status: "todo",
      priority: "high",
    });

    expect(result.success).toBe(false);

    if (!result.success) {
      console.log("Validation failed");
    }
  });

  it("should reject an invalid status", () => {
    const result = createTaskSchema.safeParse({
      title: "Build Dashboard",
      status: "sleeping",
    });

    expect(result.success).toBe(false);
  });

  it("should reject an invalid priority", () => {
    const result = createTaskSchema.safeParse({
      title: "Build Dashboard",
      priority: "urgent",
    });

    expect(result.success).toBe(false);
  });

  it("should reject an empty PATCH request", () => {
    const result = patchTaskSchema.safeParse({});

    expect(result.success).toBe(false);
  });

  it("should apply default status and priority", () => {
    const result = createTaskSchema.safeParse({
      title: "Build Dashboard",
    });

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data.status).toBe("todo");
      expect(result.data.priority).toBe("medium");
    }
  });
});

// status and priority validation tests
describe("Task Status Validation", () => {
  it.each(["todo", "in_progress", "done"] as const)(
    //   it.each(["todo", "in_progress", "done"])(
    "should accept status: %s",
    (status) => {
      const result = createTaskSchema.safeParse({
        title: "Build Dashboard",
        status,
      });

      expect(result.success).toBe(true);
    },
  );

  it.each(["pending", "completed", "sleeping"] as const)(
    "should reject status: %s",
    (status) => {
      const result = createTaskSchema.safeParse({
        title: "Build Dashboard",
        status,
      });

      expect(result.success).toBe(false);
    },
  );
});
