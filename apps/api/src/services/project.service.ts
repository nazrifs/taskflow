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
export const getAllProjects = async (ownerId: number) => {
  return await findAllProjects(BigInt(ownerId));
};

// Get project by ID
export const getProjectById = async (id: number, ownerId: number) => {
  const project = await findProjectById(BigInt(id));

  if (!project || project.ownerId !== ownerId) {
    throw new AppError("Project not found", 404);
  }

  return project;
};

// Create project (owner comes from the authenticated request)
export const createProject = async (
  title: string,
  description: string,
  ownerId: number,
) => {
  return await createProjectRecord(title, description, BigInt(ownerId));
};

// Update a project
export const updateProject = async (
  id: number,
  ownerId: number,
  data: {
    title: string;
    description: string;
  },
) => {
  const existingProject = await findProjectById(BigInt(id));

  if (!existingProject || existingProject.ownerId !== ownerId) {
    throw new AppError("Project not found", 404);
  }

  return await updateProjectRecord(BigInt(id), data);
};

// Partially update a project
export const patchProject = async (
  id: number,
  ownerId: number,
  data: {
    title?: string;
    description?: string;
  },
) => {
  const existingProject = await findProjectById(BigInt(id));

  if (!existingProject || existingProject.ownerId !== ownerId) {
    throw new AppError("Project not found", 404);
  }

  return await updateProjectRecord(BigInt(id), data);
};

// Delete a project
export const deleteProject = async (id: number, ownerId: number) => {
  const existingProject = await findProjectById(BigInt(id));

  if (!existingProject || existingProject.ownerId !== ownerId) {
    throw new AppError("Project not found", 404);
  }

  return await deleteProjectRecord(BigInt(id));
};

// Get paginated projects
export const getProjectsPaginated = async (
  ownerId: number,
  page: number,
  limit: number,
  search?: string,
) => {
  return await findProjectsPaginated(BigInt(ownerId), page, limit, search);
};
