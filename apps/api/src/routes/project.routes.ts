import { Router } from "express";

import {
  getProjectsController,
  getProjectController,
  createProjectController,
  updateProjectController,
  patchProjectController,
  deleteProjectController,
  getProjectsPaginatedController,
} from "../controllers/project.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";

import taskRoutes from "./task.routes.js";

import { validate } from "../middleware/validate.middleware.js";

// Why introduce schemas/?
// Because validation rules shouldn't be duplicated across controllers.
// For example, project creation and project updating both need to validate titles.
// Will define those rules once and reuse them.
import {
  createProjectSchema,
  updateProjectSchema,
  patchProjectSchema,
} from "../schemas/project.schema.js";

const router = Router();

// All project routes are protected and require authentication
router.use(authenticate);

// Nested task routes under projects
router.use("/:projectId/tasks", taskRoutes);

// GET all projects
router.get("/", getProjectsController);

// GET paginated projects
router.get("/paginated", getProjectsPaginatedController);

// GET single project
router.get("/:id", getProjectController);

// CREATE project
router.post("/", validate(createProjectSchema), createProjectController);

// REPLACE project
router.put("/:id", validate(updateProjectSchema), updateProjectController);

// PARTIALLY UPDATE project
router.patch("/:id", validate(patchProjectSchema), patchProjectController);

// DELETE project
router.delete("/:id", deleteProjectController);

export default router;
