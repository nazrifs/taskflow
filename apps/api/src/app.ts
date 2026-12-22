// Responsible for:
// - Creating Express.
// - Registering middleware.
// - Registering routes.
// - Configuring error handling.

import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import projectRoutes from "./routes/project.routes.js";

import { notFoundHandler } from "./middleware/not-found.middleware.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();

const PORT = 4000;

// Global middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "TaskFlow API is running!",
    timestamp: new Date().toISOString(),
  });
});

// Auth routes
app.use("/api/auth", authRoutes);

// Admin routes
app.use("/api/admin", adminRoutes);

// Project routes
app.use("/api/projects", projectRoutes);

// Handle unknown routes
app.use(notFoundHandler);

// Centralised error handling
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`TaskFlow API running at http://localhost:${PORT}`);
});

export default app;
