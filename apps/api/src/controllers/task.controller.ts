import type { Request, Response, NextFunction } from "express";

import {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTasksFiltered,
  getProjectTaskStatistics,
} from "../services/task.service.js";

import {
  taskStatusSchema,
  taskPrioritySchema,
} from "../schemas/task.schema.js";

import { AppError } from "../utils/app-error.js";

// Helper function to validate and convert route parameters to numbers
const getRouteId = (value: string | string[] | undefined) => {
  if (typeof value !== "string") {
    throw new AppError("Invalid resource ID", 400);
  }

  const id = Number(value);

  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new AppError("Invalid resource ID", 400);
  }

  return id;
};

// Controller to create a new task for a project
export const createTaskController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const projectId = getRouteId(req.params.projectId);

    const task = await createTask(projectId, req.user!.id, req.body);

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// Controller to retrieve all tasks for a project
export const getTasksController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const projectId = getRouteId(req.params.projectId);

    const tasks = await getAllTasks(projectId, req.user!.id);

    res.status(200).json({
      success: true,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

// Controller to retrieve a task by ID for a project
export const getTaskController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const projectId = getRouteId(req.params.projectId);
    const taskId = getRouteId(req.params.taskId);

    const task = await getTaskById(projectId, taskId, req.user!.id);

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// Controller to update a task for a project
export const updateTaskController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const projectId = getRouteId(req.params.projectId);
    const taskId = getRouteId(req.params.taskId);

    const task = await updateTask(projectId, taskId, req.user!.id, req.body);

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// Controller to delete a task for a project
export const deleteTaskController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const projectId = getRouteId(req.params.projectId);
    const taskId = getRouteId(req.params.taskId);

    await deleteTask(projectId, taskId, req.user!.id);

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Controller to retrieve filtered tasks for a project
export const getFilteredTasksController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const projectId = getRouteId(req.params.projectId);

    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 10);

    const status = req.query.status;
    const priority = req.query.priority;
    const search = req.query.search;

    if (
      !Number.isSafeInteger(page) ||
      page < 1 ||
      !Number.isSafeInteger(limit) ||
      limit < 1 ||
      limit > 100 ||
      (search !== undefined && typeof search !== "string")
    ) {
      throw new AppError("Invalid query parameters", 400);
    }

    const parsedStatus =
      status === undefined ? undefined : taskStatusSchema.safeParse(status);

    const parsedPriority =
      priority === undefined
        ? undefined
        : taskPrioritySchema.safeParse(priority);

    if (
      (parsedStatus && !parsedStatus.success) ||
      (parsedPriority && !parsedPriority.success)
    ) {
      throw new AppError("Invalid status or priority", 400);
    }

    const result = await getTasksFiltered(projectId, req.user!.id, {
      page,
      limit,
      status: parsedStatus?.data,
      priority: parsedPriority?.data,
      search: typeof search === "string" ? search.trim() : undefined,
    });

    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

// Controller to retrieve task statistics for a project
export const getTaskStatisticsController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const projectId = getRouteId(req.params.projectId);

    const statistics = await getProjectTaskStatistics(projectId, req.user!.id);

    res.status(200).json({
      success: true,
      data: statistics,
    });
  } catch (error) {
    next(error);
  }
};
