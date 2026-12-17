import type { Request, Response, NextFunction } from "express";

import {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  patchProject,
  deleteProject,
  getProjectsPaginated,
} from "../services/project.service.js";

import { AppError } from "../utils/app-error.js";

// GET /api/projects
export const getProjectsController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const projects = await getAllProjects(req.user!.id);

    res.status(200).json({
      success: true,
      data: projects,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/projects/:id
export const getProjectController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      res.status(400).json({
        success: false,
        message: "Invalid project ID",
      });
      return;
    }

    const project = await getProjectById(id, req.user!.id);

    res.status(200).json({
      success: true,
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/projects
export const createProjectController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { title, description } = req.body ?? {};

    if (
      typeof title !== "string" ||
      !title.trim() ||
      (description !== undefined &&
        description !== null &&
        typeof description !== "string")
    ) {
      res.status(400).json({
        success: false,
        message: "A valid title and description are required",
      });
      return;
    }

    const project = await createProject(
      title.trim(),
      description?.trim() ?? "",
      req.user!.id, // populated by authentication middleware, exclamation mark tells TScript that the property is present
    );

    res.status(201).json({
      success: true,
      message: "Project created successfully",
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/projects/:id
export const updateProjectController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new AppError("Invalid project ID", 400);
    }

    const project = await updateProject(id, req.user!.id, req.body);

    res.status(200).json({
      success: true,
      message: "Project updated successfully",
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/projects/:id
export const patchProjectController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new AppError("Invalid project ID", 400);
    }

    const project = await patchProject(id, req.user!.id, req.body);

    res.status(200).json({
      success: true,
      message: "Project partially updated",
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/projects/:id
export const deleteProjectController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      throw new AppError("Invalid project ID", 400);
    }

    await deleteProject(id, req.user!.id);

    res.status(200).json({
      success: true,
      message: "Project deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/projects/paginated
export const getProjectsPaginatedController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 10);
    const search = req.query.search;

    if (
      !Number.isSafeInteger(page) ||
      page < 1 ||
      !Number.isSafeInteger(limit) ||
      limit < 1 ||
      limit > 100 ||
      (search !== undefined && typeof search !== "string")
    ) {
      throw new AppError("Invalid pagination parameters", 400);
    }

    const result = await getProjectsPaginated(
      req.user!.id,
      page,
      limit,
      search,
    );

    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};
