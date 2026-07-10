import { Role } from "../authorization/Role";

export interface Actor {

  id: string;

  name: string;

  role: Role;

}

