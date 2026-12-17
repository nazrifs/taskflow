import type { Request, Response, NextFunction } from "express";

import { registerUser, loginUser } from "../services/auth.service.js";

// POST /api/auth/register
export const registerController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = await registerUser(req.body);

    res.status(201).json({
      success: true,
      message: "Account registered successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/login
export const loginController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;

    const result = await loginUser(email, password);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
