import {
  createTaskRecord,
  findAllTasksByProject,
  findTaskById,
  updateTaskRecord,
  deleteTaskRecord,
  findTasksFiltered,
  getTaskStatistics,
} from "../repositories/task.repository.js";

import { findProjectById } from "../repositories/project.repository.js";

import { AppError } from "../utils/app-error.js";

// Ensure the user owns the project
// All services that require project ownership should call this function first, good reusable function to avoid code duplication
const ensureProjectOwnership = async (projectId: number, ownerId: number) => {
  const project = await findProjectById(BigInt(projectId));

  if (!project || project.ownerId !== ownerId) {
    throw new AppError("Project not found", 404);
  }

  return project;
};

// Create a new task for a project
export const createTask = async (
  projectId: number,
  ownerId: number,
  data: {
    title: string;
    description?: string;
    status?: string;
    priority?: string;
  },
) => {
  await ensureProjectOwnership(projectId, ownerId);

  return await createTaskRecord(BigInt(projectId), data);
};

// Retrieve all tasks for a project
export const getAllTasks = async (projectId: number, ownerId: number) => {
  await ensureProjectOwnership(projectId, ownerId);

  return await findAllTasksByProject(BigInt(projectId));
};

// Retrieve a task by ID for a project
export const getTaskById = async (
  projectId: number,
  taskId: number,
  ownerId: number,
) => {
  await ensureProjectOwnership(projectId, ownerId);

  const task = await findTaskById(BigInt(taskId), BigInt(projectId));

  if (!task) {
    throw new AppError("Task not found", 404);
  }

  return task;
};

// Update a task for a project
export const updateTask = async (
  projectId: number,
  taskId: number,
  ownerId: number,
  data: {
    title?: string;
    description?: string;
    status?: string;
    priority?: string;
  },
) => {
  await ensureProjectOwnership(projectId, ownerId);

  const task = await updateTaskRecord(BigInt(taskId), BigInt(projectId), data);

  if (!task) {
    throw new AppError("Task not found", 404);
  }

  return task;
};

// Delete a task for a project
export const deleteTask = async (
  projectId: number,
  taskId: number,
  ownerId: number,
) => {
  await ensureProjectOwnership(projectId, ownerId);

  const deleted = await deleteTaskRecord(BigInt(taskId), BigInt(projectId));

  if (!deleted) {
    throw new AppError("Task not found", 404);
  }
};

// Get tasks with filters for a project
export const getTasksFiltered = async (
  projectId: number,
  ownerId: number,
  filters: {
    page: number;
    limit: number;
    status?: string;
    priority?: string;
    search?: string;
  },
) => {
  await ensureProjectOwnership(projectId, ownerId);

  return await findTasksFiltered(BigInt(projectId), filters);
};

// Get task statistics for a project
export const getProjectTaskStatistics = async (
  projectId: number,
  ownerId: number,
) => {
  await ensureProjectOwnership(projectId, ownerId);

  return await getTaskStatistics(BigInt(projectId));
};
