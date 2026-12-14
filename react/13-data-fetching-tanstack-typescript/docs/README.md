# Todo List Setup Guide (Supabase + Node.js Backend)

This documentation explains how to set up the Supabase database and the
Node.js + TypeScript backend for the todo list app in the `client` folder.

The backend in `server/` is already implemented: it exposes full CRUD over the
`todolist` table using raw SQL (no ORM) and follows an MVC structure.

## Reading order

1. [Supabase setup](./01-setup-supabase.md) — create a project, create the
   `todolist` table, and get the connection string.
2. [Backend setup](./02-setup-backend.md) — configure and run the TypeScript
   server, then call the CRUD endpoints.

## Architecture

```text
client (React/Vite :5173)
        │  HTTP (fetch)
        ▼
server (Express + pg :3000)  ──raw SQL──▶  Supabase (PostgreSQL)
```

The client does **not** connect to Supabase directly. All database access goes
through the backend so the database connection string and password never reach
the browser.

## Data model

Table: `public.todolist`

| Column      | Type          | Notes                                      |
| ----------- | ------------- | ------------------------------------------ |
| `id`        | `bigint`      | Primary key, supplied by the client (epoch ms) |
| `name`      | `text`        | Task name                                  |
| `isActive`  | `boolean`     | `true` = not completed                     |
| `createdAt` | `timestamptz` | Set by the database on insert              |
| `updatedAt` | `timestamptz` | Set by the server on update, `null` if never updated |

The backend converts `createdAt`/`updatedAt` to **epoch milliseconds
(`number`)** before sending responses, so the payload matches `TaskObject` in
the client:

```ts
// client/src/types/Task.ts
export type TaskObject = {
  id: number;
  name: string;
  isActive: boolean;
  createdAt: number;
  updatedAt: number | null;
};
```

## API summary

| Method   | Path                  | Description                     | Success status |
| -------- | --------------------- | ------------------------------- | -------------- |
| `GET`    | `/api/todolist`       | List all tasks (newest first)   | `200`          |
| `POST`   | `/api/todolist`       | Create a task                   | `201`          |
| `PATCH`  | `/api/todolist/:id`   | Update `name` and/or `isActive` | `200`          |
| `DELETE` | `/api/todolist/:id`   | Delete a task                   | `204`          |
| `GET`    | `/health`             | Server health check             | `200`          |

Missing tasks return `404`, and database/connection errors return `500` through
the centralized error handler.

## Current status

- Full CRUD is implemented on the server.
- TypeScript typecheck and build pass.
- CRUD has been verified end-to-end against the Supabase project using a
  **Session pooler** connection (see the backend setup guide).
