import { prisma } from "../utils/prisma.js";

// Retrieve all tasks for a project
export const createTaskRecord = async (
  projectId: bigint,
  data: {
    title: string;
    description?: string;
    status?: string;
    priority?: string;
  },
) => {
  const task = await prisma.task.create({
    data: {
      projectId,
      title: data.title,
      description: data.description ?? "",
      status: data.status ?? "todo",
      priority: data.priority ?? "medium",
    },
  });

  return {
    ...task,
    id: Number(task.id),
    projectId: Number(task.projectId),
  };
};

// Retrieve task by ID
export const findAllTasksByProject = async (projectId: bigint) => {
  const tasks = await prisma.task.findMany({
    where: {
      projectId,
    },

    orderBy: {
      createdAt: "desc",
    },
  });

  return tasks.map((task) => ({
    ...task,
    id: Number(task.id),
    projectId: Number(task.projectId),
  }));
};

// Retrieve task by ID
export const findTaskById = async (taskId: bigint, projectId: bigint) => {
  // use findFirst instead of findUnique to ensure that the task belongs to the specified project
  const task = await prisma.task.findFirst({
    where: {
      id: taskId,
      projectId,
    },
  });

  if (!task) {
    return null;
  }

  return {
    ...task,
    id: Number(task.id),
    projectId: Number(task.projectId),
  };
};

// Update a task
export const updateTaskRecord = async (
  taskId: bigint,
  projectId: bigint,
  data: {
    title?: string;
    description?: string;
    status?: string;
    priority?: string;
  },
) => {
  // use updateMany instead of update to ensure that the task belongs to the specified project and to filter by both taskId and projectId
  const task = await prisma.task.updateMany({
    where: {
      id: taskId,
      projectId,
    },

    data,
  });

  if (task.count === 0) {
    return null;
  }

  return await findTaskById(taskId, projectId);
};

// Delete a task
export const deleteTaskRecord = async (taskId: bigint, projectId: bigint) => {
  // check both IDs to prevent deleting a task through a wrong project URL
  const result = await prisma.task.deleteMany({
    where: {
      id: taskId,
      projectId,
    },
  });

  return result.count > 0;
};

// Find tasks with filtering and pagination
export const findTasksFiltered = async (
  projectId: bigint,
  filters: {
    page: number;
    limit: number;
    status?: string;
    priority?: string;
    search?: string;
  },
) => {
  const skip = (filters.page - 1) * filters.limit;

  const where = {
    projectId,

    ...(filters.status && {
      status: filters.status,
    }),

    ...(filters.priority && {
      priority: filters.priority,
    }),

    ...(filters.search && {
      title: {
        contains: filters.search,
        mode: "insensitive" as const,
      },
    }),
  };

  const [tasks, total] = await prisma.$transaction([
    prisma.task.findMany({
      where,
      skip,
      take: filters.limit,
      orderBy: {
        createdAt: "desc",
      },
    }),

    prisma.task.count({
      where,
    }),
  ]);

  return {
    data: tasks.map((task) => ({
      ...task,
      id: Number(task.id),
      projectId: Number(task.projectId),
    })),

    pagination: {
      page: filters.page,
      limit: filters.limit,
      total,
      totalPages: Math.ceil(total / filters.limit),
    },
  };
};

// Get task statistics for a project
export const getTaskStatistics = async (projectId: bigint) => {
  const [total, statusCounts, priorityCounts] = await prisma.$transaction([
    prisma.task.count({
      where: { projectId },
    }),

    prisma.task.groupBy({
      by: ["status"],
      where: { projectId },
      _count: {
        _all: true,
      },
    }),

    prisma.task.groupBy({
      by: ["priority"],
      where: { projectId },
      _count: {
        _all: true,
      },
    }),
  ]);

  const statuses = {
    todo: 0,
    in_progress: 0,
    done: 0,
  };

  const priorities = {
    low: 0,
    medium: 0,
    high: 0,
  };

  for (const item of statusCounts) {
    if (item.status in statuses) {
      statuses[item.status as keyof typeof statuses] = item._count._all;
    }
  }

  for (const item of priorityCounts) {
    if (item.priority in priorities) {
      priorities[item.priority as keyof typeof priorities] = item._count._all;
    }
  }

  return {
    total,
    statuses,
    priorities,
  };
};
