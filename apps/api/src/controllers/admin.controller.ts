import type { Request, Response } from "express";

export const adminDashboardController = (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Welcome to the TaskFlow admin dashboard",
    user: req.user,
  });
};
