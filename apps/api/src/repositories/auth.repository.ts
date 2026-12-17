import { prisma } from "../utils/prisma.js";

// Find user by email
export const findUserByEmail = async (email: string) => {
  return await prisma.user.findUnique({
    where: {
      email,
    },
  });
};

// Find user by ID
export const findUserById = async (id: bigint) => {
  return await prisma.user.findUnique({
    where: {
      id,
    },
  });
};

// Create new user
export const createUserRecord = async (data: {
  name: string;
  email: string;
  passwordHash: string;
}) => {
  return await prisma.user.create({
    data,
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
    },
  });
};
