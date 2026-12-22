import { describe, it, expect } from "vitest";
import request from "supertest";

import app from "../src/app.js";

describe("TaskFlow API Integration", () => {
  it("should respond to health check", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);

    expect(response.body).toMatchObject({
      success: true,
      message: "TaskFlow API is running!",
    });
  });

  it("should return 404 for an unknown endpoint", async () => {
    const response = await request(app).get("/api/unknown-endpoint");

    expect(response.status).toBe(404);
  });
});
