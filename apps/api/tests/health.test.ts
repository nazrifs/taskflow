import { describe, it, expect } from "vitest";
import request from "supertest";

import app from "../src/app.js";

describe("Health Check API", () => {
  it("should return 200 when API is running", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);

    expect(response.body.success).toBe(true);

    expect(response.body.message).toBe("TaskFlow API is running!");
  });

  //   test JSON content type
  it("should return JSON content from health endpoint", async () => {
    const response = await request(app).get("/api/health");

    expect(response.headers["content-type"]).toContain("application/json");
  });

  //  test unknown endpoint
  it("should return 404 for an unknown endpoint", async () => {
    const response = await request(app).get("/api/random-endpoint");

    expect(response.status).toBe(404);
  });
});
