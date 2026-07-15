import { ErasureRequest } from "../../domain/compliance/ErasureRequest";
import { ErasureResult } from "../../domain/compliance/ErasureResult";

import type { CustomerErasureRepository } from "../../domain/ports/compliance/CustomerErasureRepository";

import { LegalHoldService } from "./LegalHoldService";
import { ErasureScheduler } from "./ErasureScheduler";

export class DataErasureService {
  constructor(
    private holdService: LegalHoldService,
    private repository: CustomerErasureRepository,
    private scheduler: ErasureScheduler
  ) {}

  async erase(request: ErasureRequest): Promise<ErasureResult> {
    const decision = await this.holdService.evaluate(request.customerId);

    if (decision.canErase) {
      await this.repository.erase(request.customerId);
      return {
        status: "COMPLETED",
        message: "Customer data erased.",
      };
    }

    if (decision.canAnonymise) {
      await this.repository.anonymiseCustomer(request.customerId);
      await this.scheduler.schedule(request.customerId);
      return {
        status: "PARTIAL",
        message: decision.reason,
        nextReview: new Date(),
      };
    }


    await this.scheduler.schedule(request.customerId);
    return {
      status: "SCHEDULED",
      message: decision.reason,
      nextReview: new Date(),
    };
  }
}

