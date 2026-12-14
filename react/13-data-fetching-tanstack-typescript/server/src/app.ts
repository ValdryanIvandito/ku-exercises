import "dotenv/config";
import cors from "cors";
import express from "express";

import { errorHandler, notFoundHandler } from "./middlewares/errorHandler.js";
import { todolistRouter } from "./routes/todolist.routes.js";

const clientOrigin = process.env.CLIENT_ORIGIN ?? "http://localhost:5173";

export const app = express();

app.use(cors({ origin: clientOrigin }));
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/todolist", todolistRouter);

app.use(notFoundHandler);
app.use(errorHandler);
