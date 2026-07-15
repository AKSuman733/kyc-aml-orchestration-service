import { AppError } from "./AppError";

export class UnauthorizedError extends AppError {
  constructor() {
    super(401, "Unauthorized");
  }
}

