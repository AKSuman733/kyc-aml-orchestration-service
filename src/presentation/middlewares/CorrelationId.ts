import crypto from "crypto";

export function correlationId(req: any, res: any, next: any) {
  req.correlationId = crypto.randomUUID();
  res.setHeader("x-correlation-id", req.correlationId);
  next();
}

