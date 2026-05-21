import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

export const errorMiddleware = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (error instanceof ZodError) {
    return res.status(400).json({
      success: false,
      errors: error.issues
    });
  }

  return res.status(500).json({
    success: false,
    message: error.message || "Internal Server Error"
  });
};