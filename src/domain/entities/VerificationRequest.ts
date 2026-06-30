import { randomUUID } from "crypto";
import { KycTier } from "../enums/KycTier";
import { VerificationStatus } from "../enums/VerificationStatus";

export class VerificationRequest {
  readonly id = randomUUID();

  constructor(
    public customerId: string,
    public tier: KycTier,
    public workflowRef: string,
    public status: VerificationStatus = VerificationStatus.CREATED,
    public createdAt: Date = new Date(),
  ) {}

  start() {
    this.status = VerificationStatus.VERIFICATION_IN_PROGRESS;
  }

  complete() {
    this.status = VerificationStatus.COMPLETED;
  }

  fail() {
    this.status = VerificationStatus.FAILED;
  }
}
