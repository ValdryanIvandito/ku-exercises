// Row type matching the PostgreSQL query result.
export type TaskRow = {
  id: string;
  name: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date | null;
};

// Type sent to the client, matching TaskObject in client/src/types/Task.ts.
export type Task = {
  id: number;
  name: string;
  isActive: boolean;
  createdAt: number;
  updatedAt: number | null;
};

export type NewTask = {
  id: number;
  name: string;
  isActive: boolean;
};

export type EditedTask = {
  name?: string;
  isActive?: boolean;
};

// PostgreSQL returns bigint as string and timestamp as Date.
// Here we convert both so they match TaskObject in the client.
export const mapRowToTask = (row: TaskRow): Task => ({
  id: Number(row.id),
  name: row.name,
  isActive: row.isActive,
  createdAt: new Date(row.createdAt).getTime(),
  updatedAt: row.updatedAt ? new Date(row.updatedAt).getTime() : null,
});
