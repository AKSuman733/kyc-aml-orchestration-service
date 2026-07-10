import { AuditEvent } from "../entities/AuditEvent";
import { HashGenerator } from "./HashGenerator";

export class HashVerifier {
  constructor(private readonly generator = new HashGenerator()) {}

  verify(events: AuditEvent[]): boolean {
    let previous = "";

    for (const event of events) {
      const expected = this.generator.generate(
        event.id,
        event.eventType,
        event.payload,
        previous,
        event.createdAt,
      );

      if (expected !== event.currentHash) {
        return false;
      }

      previous = event.currentHash;
    }

    return true;
  }
}

