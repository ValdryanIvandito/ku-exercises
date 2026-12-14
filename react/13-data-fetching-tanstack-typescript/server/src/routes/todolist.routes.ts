import { Router } from "express";
import {
  getTasksController,
  createTaskController,
  editTaskController,
  deleteTaskController,
} from "../controllers/todolist.controller.js";

export const todolistRouter = Router();

todolistRouter.get("/", getTasksController);
todolistRouter.post("/", createTaskController);
todolistRouter.patch("/:id", editTaskController);
todolistRouter.delete("/:id", deleteTaskController);
