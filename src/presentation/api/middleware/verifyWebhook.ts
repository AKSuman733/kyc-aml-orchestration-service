import crypto from "crypto";
import type { Request, Response, NextFunction } from "express";

export function verifyWebhook(req: Request, res: Response, next: NextFunction) {
  const signature = req.headers["x-signature"];
  const payload = JSON.stringify(req.body);

  const secret = process.env.WEBHOOK_SECRET;
  if (!secret) {
    return res.status(500).json({
      success: false,
      message: "WEBHOOK_SECRET not configured",
    });
  }

  const expected = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("hex");

  if (typeof signature !== "string" || signature !== expected) {
    return res.status(401).json({
      success: false,
      message: "Invalid Signature",
    });
  }

  next();
}

