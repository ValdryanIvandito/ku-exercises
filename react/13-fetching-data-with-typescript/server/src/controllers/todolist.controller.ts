import type { NextFunction, Request, Response } from "express";
import type { NewTask, EditedTask } from "../types/todolist.js";

import {
  getTasks,
  createTask,
  editTask,
  deleteTask,
} from "../models/todolist.model.js";

export const getTasksController = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const tasks = await getTasks();
    res.json({ data: tasks, meta: {} });
  } catch (error) {
    next(error);
  }
};

export const createTaskController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id, name, isActive } = req.body as NewTask;
    const createdTask = await createTask({ id, name: name.trim(), isActive });
    res.status(201).json({ data: createdTask, meta: {} });
  } catch (error) {
    next(error);
  }
};

export const editTaskController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);
    const { name, isActive } = req.body as EditedTask;
    const editedTask = await editTask(id, {
      name: name ? name.trim() : name,
      isActive,
    });

    if (!editedTask) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    res.json({ data: editedTask, meta: {} });
  } catch (error) {
    next(error);
  }
};

export const deleteTaskController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);
    const deletedTask = await deleteTask(id);

    if (!deletedTask) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
