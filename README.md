# TaskFlow

A full-stack task management application built to explore modern backend engineering, REST API development, database management, and automated testing.

## Overview

TaskFlow is a personal software engineering project focused on building a structured and maintainable task management system.

The project covers backend architecture, relational database design, authentication, authorization, API development, and software quality assurance.

## Tech Stack

| Technology | Purpose |
|---|---|
| TypeScript | Application development |
| Node.js | Backend runtime |
| Express.js | REST API framework |
| PostgreSQL | Relational database |
| Prisma ORM | Database access and schema management |
| Docker | Database containerisation |
| Vitest | Automated testing |
| Supertest | HTTP API testing |
| React / Next.js | Frontend development |

## Key Features

- RESTful API architecture
- User authentication and authorization
- Task management and CRUD operations
- Relational database modelling
- Prisma ORM integration
- Input validation and error handling
- Automated API and service testing
- Docker-based PostgreSQL environment

## Project Structure

```text
taskflow/
├── apps/
│   ├── api/
│   │   └── src/
│   │       ├── repositories/
│   │       ├── services/
│   │       ├── routes/
│   │       ├── controllers/
│   │       └── utils/
│   └── web/
├── docker-compose.yml
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- pnpm
- Docker Desktop
- Git

### Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
cd taskflow
```

Install dependencies:

```bash
pnpm install
```

Configure your environment variables using the provided `.env.example` files.

### Start PostgreSQL

```bash
docker compose up -d
```

### Database Setup

Run Prisma migrations:

```bash
pnpm prisma migrate dev
```

Generate the Prisma Client if required:

```bash
pnpm prisma generate
```

### Run the Application

Refer to the relevant workspace scripts in `package.json` to start the API and frontend applications.

## Testing

Run the automated test suite using the configured Vitest scripts.

Example:

```bash
pnpm test
```

API testing includes HTTP endpoint validation, service-level testing, error handling, and expected response status codes.

## My Contributions

This project was independently developed as part of my continuous learning in software engineering.

My responsibilities included:

- Designing the backend application structure.
- Implementing REST API endpoints and CRUD operations.
- Integrating PostgreSQL using Prisma ORM.
- Designing database relationships and data models.
- Implementing authentication and authorization.
- Developing automated tests using Vitest and Supertest.
- Managing the development environment using Docker Compose.
- Troubleshooting TypeScript, database, and application-level issues.

## Project Status

Personal development and learning project. Features and architecture may continue to evolve.

---

Developed by **Nazri Fuad**