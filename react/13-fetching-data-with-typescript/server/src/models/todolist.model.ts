import { query } from "../config/db.js";
import {
  mapRowToTask,
  type Task,
  type TaskRow,
  type NewTask,
  type EditedTask,
} from "../types/todolist.js";

export const getTasks = async (): Promise<Task[]> => {
  const result = await query<TaskRow>(
    `select id, name, "isActive", "createdAt", "updatedAt"
     from public.todolist
     order by "createdAt" desc`,
  );

  return result.rows.map(mapRowToTask);
};

export const createTask = async ({
  id,
  name,
  isActive,
}: NewTask): Promise<Task> => {
  const result = await query<TaskRow>(
    `insert into public.todolist (id, name, "isActive")
     values ($1, $2, $3)
     returning id, name, "isActive", "createdAt", "updatedAt"`,
    [id, name, isActive],
  );

  return mapRowToTask(result.rows[0]);
};

export const editTask = async (
  id: number,
  { name, isActive }: EditedTask,
): Promise<Task | null> => {
  const result = await query<TaskRow>(
    `update public.todolist
     set name = coalesce($2, name),
         "isActive" = coalesce($3, "isActive"),
         "updatedAt" = now()
     where id = $1
     returning id, name, "isActive", "createdAt", "updatedAt"`,
    [id, name ?? null, isActive ?? null],
  );

  const row = result.rows[0];
  return row ? mapRowToTask(row) : null;
};

export const deleteTask = async (id: number): Promise<boolean> => {
  const result = await query<{ id: string }>(
    `delete from public.todolist
     where id = $1
     returning id`,
    [id],
  );

  return (result.rowCount ?? 0) > 0;
};
