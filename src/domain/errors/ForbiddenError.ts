import { AppError } from "./AppError";

export class ForbiddenError extends AppError {
  constructor() {
    super(403, "Forbidden");
  }
}

