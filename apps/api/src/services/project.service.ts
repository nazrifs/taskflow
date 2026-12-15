import {
  findAllProjects,
  findProjectById,
  createProjectRecord,
  updateProjectRecord,
  deleteProjectRecord,
  findProjectsPaginated,
} from "../repositories/project.repository.js";

import { AppError } from "../utils/app-error.js";

// Get all projects
export const getAllProjects = async () => {
  return await findAllProjects();
};

// Get project by ID
export const getProjectById = async (id: number) => {
  const project = await findProjectById(BigInt(id));

  if (!project) {
    throw new AppError("Project not found", 404);
  }

  return project;
};

// Create project
export const createProject = async (title: string, description: string) => {
  // Temporary development owner.
  // Later, we'll obtain this from authentication.
  const ownerId = 1n;

  return await createProjectRecord(title, description, ownerId);
};

// Update a project
export const updateProject = async (
  id: number,
  data: {
    title: string;
    description: string;
  },
) => {
  const existingProject = await findProjectById(BigInt(id));

  if (!existingProject) {
    throw new AppError("Project not found", 404);
  }

  return await updateProjectRecord(BigInt(id), data);
};

// Partially update a project
export const patchProject = async (
  id: number,
  data: {
    title?: string;
    description?: string;
  },
) => {
  const existingProject = await findProjectById(BigInt(id));

  if (!existingProject) {
    throw new AppError("Project not found", 404);
  }

  return await updateProjectRecord(BigInt(id), data);
};

// Delete a project
export const deleteProject = async (id: number) => {
  const existingProject = await findProjectById(BigInt(id));

  if (!existingProject) {
    throw new AppError("Project not found", 404);
  }

  return await deleteProjectRecord(BigInt(id));
};

// Get paginated projects
export const getProjectsPaginated = async (
  page: number,
  limit: number,
  search?: string
) => {
  return await findProjectsPaginated(
    page,
    limit,
    search
  );
};
