import { Actor } from "../dto/Actor";
import { Role } from "./Role";

export class AccessControlService {
  canRead(actor: Actor): boolean {
    return [Role.ADMIN, Role.AGENT, Role.AUDITOR, Role.CUSTOMER].includes(
      actor.role,
    );
  }

  canWrite(actor: Actor): boolean {
    return [Role.ADMIN, Role.AGENT, Role.CUSTOMER].includes(actor.role);
  }

  canDeactivate(actor: Actor): boolean {
    return actor.role === Role.ADMIN;
  }
}
