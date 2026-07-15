import { Request, Response, NextFunction } from "express";

import { Logger } from "../../../application/logging/Logger";
import { PiiRedactor } from "../../../application/logging/PiiRedactor";

const logger = new Logger();
const redactor = new PiiRedactor();

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  const correlationId = (req as any).correlationId;

  logger.info("Incoming Request", {
    correlationId,
    method: req.method,
    url: req.originalUrl,
    body: redactor.redact((req as any).body),
  });

  const originalJson = res.json.bind(res);

  res.json = function (body: any) {
    logger.info("Outgoing Response", {
      correlationId,
      status: res.statusCode,
      body: redactor.redact(body),
    });

    return originalJson(body);
  } as any;

  next();
}

