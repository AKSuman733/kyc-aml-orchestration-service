import { NextFunction, Request, Response } from "express";

import { AppError } from "../../../domain/errors/AppError";
import { Logger } from "../../../application/logging/Logger";

const logger = new Logger();

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const correlationId = (req as any).correlationId;

  logger.error(err?.message ?? "Unknown error", {
    correlationId,
  });

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      correlationId,
      message: err.message,
    });
  }

  return res.status(500).json({
    success: false,
    correlationId,
    message: "Internal Server Error",
  });
}
