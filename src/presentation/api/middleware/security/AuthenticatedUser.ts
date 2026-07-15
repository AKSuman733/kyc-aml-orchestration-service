import { Role } from "./Role";

export interface AuthenticatedUser {
  id: string;
  email: string;
  role: Role;
}

