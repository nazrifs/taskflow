import { describe, it, expect, vi, beforeEach } from "vitest";

import { findProjectById } from "../src/repositories/project.repository.js";
import { findTaskById } from "../src/repositories/task.repository.js";
import { getTaskById } from "../src/services/task.service.js";

vi.mock("../src/repositories/project.repository.js", () => ({
  findProjectById: vi.fn(),
}));

vi.mock("../src/repositories/task.repository.js", () => ({
  findTaskById: vi.fn(),
}));

const mockProject = {
  id: 1,
  title: "TaskFlow",
  description: "Project management application",
  ownerId: 1,
  createdAt: new Date(),
};

const mockTask = {
  id: 1,
  projectId: 1,
  title: "Build Dashboard",
  description: "Create dashboard UI",
  status: "todo",
  priority: "high",
  createdAt: new Date(),
};

// Reset mocks before every test
beforeEach(() => {
  vi.clearAllMocks();
});

// Group related tests for getTaskById
describe("getTaskById", () => {
  // Test 1: Successful task retrieval
  it("should return a task belonging to the user project", async () => {
    vi.mocked(findProjectById).mockResolvedValue(
      mockProject as Awaited<ReturnType<typeof findProjectById>>,
    );

    vi.mocked(findTaskById).mockResolvedValue(
      mockTask as Awaited<ReturnType<typeof findTaskById>>,
    );

    const result = await getTaskById(1, 1, 1);

    expect(result.title).toBe("Build Dashboard");

    expect(findProjectById).toHaveBeenCalledWith(1n);
    expect(findTaskById).toHaveBeenCalledWith(1n, 1n);
  });

  // Test 2: Unauthorized project access
  it("should reject access when another user attempts to retrieve the project", async () => {
    vi.mocked(findProjectById).mockResolvedValue(
      mockProject as Awaited<ReturnType<typeof findProjectById>>,
    );

    await expect(getTaskById(1, 1, 2)).rejects.toMatchObject({
      message: "Project not found",
      statusCode: 404,
    });

    expect(findProjectById).toHaveBeenCalledWith(1n);
    expect(findTaskById).not.toHaveBeenCalled();
  });
});
