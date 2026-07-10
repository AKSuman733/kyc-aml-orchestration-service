import { AuditEvent } from "../entities/AuditEvent";
import { HashGenerator } from "./HashGenerator";

export class HashChainService {
  constructor(private readonly generator = new HashGenerator()) {}

  createHash(event: AuditEvent, previousHash: string): string {
    return this.generator.generate(
      event.id,
      event.eventType,
      event.payload,
      previousHash,
      event.createdAt,
    );
  }
}

