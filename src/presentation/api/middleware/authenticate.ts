import type { NextFunction, Request, Response } from "express";

import { JwtService } from "./security/JwtService";

const jwtService = new JwtService();

export function authenticate(req: Request, res: Response, next: NextFunction) {
  try {
    const header = req.headers.authorization;

    if (!header) {
      return res.status(401).json({
        success: false,
        message: "Missing Authorization Header",
      });
    }

    const token = header.replace("Bearer ", "");

    const user = jwtService.verify(token);
    (req as any).user = user;

    next();
  } catch {
    return res.status(401).json({
      success: false,
      message: "Invalid Token",
    });
  }
}

