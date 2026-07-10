import prisma from "../database/prisma";

import { HashChainService } from "../../domain/audit/HashChainService";
import { HashVerifier } from "../../domain/audit/HashVerifier";
import { AuditChainException } from "../../domain/audit/AuditChainException";
import { AuditEvent } from "../../domain/entities/AuditEvent";

export class AuditEventRepository {
  constructor(
    private readonly hashChainService = new HashChainService(),
    private readonly verifier = new HashVerifier(),
  ) {}

  async save(event: AuditEvent) {
    // Note: event.currentHash/event.previousHash must already be set
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (prisma as any).auditEvent.create({ data: event });
  }

  async find(customerId: string): Promise<AuditEvent[]> {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (prisma as any).auditEvent.findMany({
      where: { customerId },
      orderBy: { createdAt: "asc" },
    });
  }

  async lastHash(customerId: string): Promise<string> {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const last = await (prisma as any).auditEvent.findFirst({
      where: { customerId },
      orderBy: { createdAt: "desc" },
      select: { currentHash: true },
    });

    return last?.currentHash ?? "";
  }

  async verifyChain(customerId: string): Promise<boolean> {
    const events = await this.find(customerId);

    return this.verifier.verify(events);
  }

  // NOTE: AuditEvent entity currently has `readonly` hashes, so we do not mutate it here.
  // This repo method stores the event after persisting the correct chain hashes.
  async saveChained(event: AuditEvent, customerId: string): Promise<void> {
    const previous = await this.lastHash(customerId);

    // Create a shallow cloned object for persistence with chain fields set.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const eventToSave: any = {
      ...event,
      previousHash: previous,
      currentHash: this.hashChainService.createHash(event, previous),
    };

    await (prisma as any).auditEvent.create({ data: eventToSave });

    const ok = await this.verifyChain(customerId);
    if (!ok) {
      throw new AuditChainException("Audit Chain Compromised");
    }
  }

}


