import { randomUUID } from "crypto";

import { BaseVendorAdapter } from "../common/BaseVendorAdapter";

import { KycVendorPort } from "../../../domain/ports/KycVendorPort";

import { VerificationRequestDto } from "../../../domain/ports/dto/VerificationRequestDto";

import { VerificationResult } from "../../../domain/ports/dto/VerificationResult";

import { CallbackPayload } from "../../../domain/ports/dto/CallbackPayload";

import { HealthStatus } from "../../../domain/ports/dto/HealthStatus";

import { AmlSignatureService } from "./AmlSignatureService";

import { AmlMonitor } from "./AmlMonitor";

export class AmlScreeningAdapter
  extends BaseVendorAdapter
  implements KycVendorPort
{
  private signer = new AmlSignatureService("aml-secret");

  private monitor = new AmlMonitor();

  async initiateVerification(
    request: VerificationRequestDto,
  ): Promise<VerificationResult> {
    const signature = this.signer.generate(JSON.stringify(request));

    this.log(signature);

    return {
      success: true,

      vendorReferenceId: randomUUID(),

      status: "SCREENING_COMPLETED",

      confidence: 90,

      message: "No AML Match Found",
    };
  }

  async checkStatus(id: string): Promise<VerificationResult> {
    return {
      success: true,

      vendorReferenceId: id,

      status: "COMPLETED",
    };
  }

  async fetchResult(id: string): Promise<VerificationResult> {
    return {
      success: true,

      vendorReferenceId: id,

      status: "SUCCESS",
    };
  }

  async handleCallback(payload: CallbackPayload): Promise<void> {
    this.log(JSON.stringify(payload));
  }

  async getHealthStatus(): Promise<HealthStatus> {
    return {
      healthy: true,

      latency: 100,

      message: "AML Healthy",
    };
  }

  async screenRealtime(customerId: string) {
    return {
      matched: false,

      score: 0,
    };
  }

  async screenBatch(customers: string[]) {
    return customers.map((id) => ({
      customerId: id,

      matched: false,
    }));
  }

  async registerMonitoring(customerId: string) {
    return this.monitor.register(customerId);
  }
}
