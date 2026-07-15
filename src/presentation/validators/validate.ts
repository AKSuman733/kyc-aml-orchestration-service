import { ZodSchema } from "zod";
import { Request, Response, NextFunction } from "express";

export function validate<T>(schema: ZodSchema<T>) {
  return (req: Request, res: Response, next: NextFunction) => {
    schema.parse(req.body);
    next();
  };
}

