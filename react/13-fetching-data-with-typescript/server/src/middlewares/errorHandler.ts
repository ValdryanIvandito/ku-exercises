import type { NextFunction, Request, Response } from "express";

// Middleware for unknown endpoints.
export const notFoundHandler = (_req: Request, res: Response) => {
  res.status(404).json({ message: "Endpoint not found" });
};

// Centralized error middleware. Controllers only need to call next(error).
export const errorHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  console.error(error);

  const message =
    error instanceof Error ? error.message : "Internal server error";

  res.status(500).json({ message });
};
