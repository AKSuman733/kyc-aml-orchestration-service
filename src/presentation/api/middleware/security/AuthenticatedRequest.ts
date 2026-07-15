import type { Request } from "express";

import type { AuthenticatedUser } from "./AuthenticatedUser";

export interface AuthenticatedRequest extends Request {
  user: AuthenticatedUser;
  correlationId: string;
}

