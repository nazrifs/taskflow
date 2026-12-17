import { Router } from "express";

import { authenticate, authorize } from "../middleware/auth.middleware.js";

import { adminDashboardController } from "../controllers/admin.controller.js";

const router = Router();

router.use(authenticate);

router.get("/dashboard", authorize("ADMIN"), adminDashboardController);

export default router;
