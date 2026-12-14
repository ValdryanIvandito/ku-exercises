import { Host } from "./constants";
import type { TaskObject } from "@/types/Task";
import type { HttpResponse } from "@/types/Http";

// GET => Retrieve all task

export const listTask = async (): Promise<
  HttpResponse<TaskObject> | undefined
> => {
  const url = `${Host}/api/todolist`;
  const res = await fetch(url);
  const json = await res.json();

  return json;
};

// POST => Create new task

export const createTask = async (
  id: number,
  name: string,
  isActive: boolean,
) => {
  const url = `${Host}/api/todolist`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id,
      name,
      isActive,
    }),
  });
  const json = await res.json();
  return json;
};

// PATCH => Edited task by ID

export const editedTask = async (
  id: number,
  name?: string,
  isActive?: boolean,
) => {
  const url = `${Host}/api/todolist/${id}`;
  const res = await fetch(url, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      isActive,
    }),
  });

  const json = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(
      `Error Status: ${res.status}: ${json.message ?? "Something went wrong or unknown error"}`,
    );
  }

  return json;
};

// DELETE => Deleted task by ID

export const deleteTask = async (id: number) => {
  const url = `${Host}/api/todolist/${id}`;
  const res = await fetch(url, {
    method: "DELETE",
  });

  if (!res.ok) {
    const json = await res.json().catch(() => ({}));
    throw new Error(
      `Error Status: ${res.status}: ${json.message ?? "Something went wrong or unknown error"}`,
    );
  }
};
