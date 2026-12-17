import { prisma } from "../utils/prisma.js";

// Retrieve all projects
export const findAllProjects = async (ownerId: bigint) => {
  const projects = await prisma.project.findMany({
    where: {
      ownerId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return projects.map((project) => ({
    ...project,
    id: Number(project.id),
    ownerId: Number(project.ownerId),
  }));
};

// Retrieve project by ID
export const findProjectById = async (id: bigint) => {
  const project = await prisma.project.findUnique({
    where: {
      id,
    },
  });

  if (!project) {
    return null;
  }

  return {
    ...project,
    id: Number(project.id),
    ownerId: Number(project.ownerId),
  };
};

// Create a project
export const createProjectRecord = async (
  title: string,
  description: string,
  ownerId: bigint,
) => {
  const project = await prisma.project.create({
    data: {
      title,
      description,
      ownerId,
    },
  });

  return {
    ...project,
    id: Number(project.id),
    ownerId: Number(project.ownerId),
  };
};

// Update a project
export const updateProjectRecord = async (
  id: bigint,
  data: {
    title?: string;
    description?: string;
  },
) => {
  const project = await prisma.project.update({
    where: {
      id,
    },

    data,
  });

  return {
    ...project,
    id: Number(project.id),
    ownerId: Number(project.ownerId),
  };
};

// Delete a project
export const deleteProjectRecord = async (id: bigint) => {
  const project = await prisma.project.delete({
    where: {
      id,
    },
  });

  return {
    ...project,
    id: Number(project.id),
    ownerId: Number(project.ownerId),
  };
};

// Retrieve projects with pagination and optional search
// db only returns projects belonging to the specified user
export const findProjectsPaginated = async (
  ownerId: bigint,
  page: number,
  limit: number,
  search?: string,
) => {
  const skip = (page - 1) * limit;

  const where = {
    ownerId,
    ...(search
      ? {
          title: {
            contains: search,
            mode: "insensitive" as const,
          },
        }
      : {}),
  };

  const [projects, total] = await prisma.$transaction([
    prisma.project.findMany({
      where,
      skip,
      take: limit,
      orderBy: {
        createdAt: "desc",
      },
    }),

    prisma.project.count({ where }),
  ]);

  return {
    data: projects.map((project) => ({
      ...project,
      id: Number(project.id),
      ownerId: Number(project.ownerId),
    })),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};
