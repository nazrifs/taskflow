import { Router } from "express";

import {
  createTaskController,
  getTasksController,
  getTaskController,
  updateTaskController,
  deleteTaskController,
  getFilteredTasksController,
  getTaskStatisticsController,
} from "../controllers/task.controller.js";

import { validate } from "../middleware/validate.middleware.js";

import {
  createTaskSchema,
  updateTaskSchema,
  patchTaskSchema,
} from "../schemas/task.schema.js";

const router = Router({ mergeParams: true });

// GET filtered tasks
router.get("/filtered", getFilteredTasksController);

// GET task statistics
router.get("/stats", getTaskStatisticsController);

// GET all tasks
router.get("/", getTasksController);

// GET single task
router.get("/:taskId", getTaskController);

// CREATE task
router.post("/", validate(createTaskSchema), createTaskController);

// REPLACE task
router.put("/:taskId", validate(updateTaskSchema), updateTaskController);

// PARTIALLY UPDATE task
router.patch("/:taskId", validate(patchTaskSchema), updateTaskController);

// DELETE task
router.delete("/:taskId", deleteTaskController);

export default router;
