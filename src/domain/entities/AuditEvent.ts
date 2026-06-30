import { createHash, randomUUID } from "crypto";

export class AuditEvent {
  readonly id = randomUUID();

  readonly currentHash: string;

  constructor(
    public customerId: string,
    public eventType: string,
    public payload: object,
    public previousHash: string | null,
    public createdAt: Date = new Date(),
  ) {
    this.currentHash = this.generateHash();
  }

  private generateHash(): string {
    return createHash("sha256")
      .update(
        this.id +
          this.eventType +
          JSON.stringify(this.payload) +
          (this.previousHash ?? "") +
          this.createdAt.toISOString(),
      )
      .digest("hex");
  }
}
