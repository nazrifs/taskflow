import argon2 from "argon2";

import {
  createUserRecord,
  findUserByEmail,
} from "../repositories/auth.repository.js";

import { generateAccessToken } from "../utils/jwt.js";
import { AppError } from "../utils/app-error.js";

// Register user
export const registerUser = async (data: {
  name: string;
  email: string;
  password: string;
}) => {
  const existingUser = await findUserByEmail(data.email);

  if (existingUser) {
    throw new AppError("Email is already registered", 409);
  }

  const passwordHash = await argon2.hash(data.password, {
    type: argon2.argon2id,
    memoryCost: 19456,
    timeCost: 2,
    parallelism: 1,
  });

  const user = await createUserRecord({
    name: data.name,
    email: data.email,
    passwordHash,
  });

  return user;
};

// Login user
export const loginUser = async (email: string, password: string) => {
  const user = await findUserByEmail(email);

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  const isPasswordValid = await argon2.verify(user.passwordHash, password);

  if (!isPasswordValid) {
    throw new AppError("Invalid email or password", 401);
  }

  const accessToken = await generateAccessToken({
    id: user.id,
    email: user.email,
    role: user.role,
  });

  return {
    user: {
      id: Number(user.id),
      name: user.name,
      email: user.email,
      role: user.role,
    },
    accessToken,
    tokenType: "Bearer",
    expiresIn: process.env.JWT_EXPIRES_IN ?? "15m",
  };
};
