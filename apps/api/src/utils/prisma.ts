// This file is part of the Prisma Client JS, which is a query builder for Node.js & TypeScript. It allows you to interact with your database in a type-safe way. The code below sets up the Prisma Client with a PostgreSQL adapter and connects it to the database using the connection string from the environment variables.

import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not configured");
}

const adapter = new PrismaPg({
  connectionString,
});

export const prisma = new PrismaClient({
  adapter,
});
