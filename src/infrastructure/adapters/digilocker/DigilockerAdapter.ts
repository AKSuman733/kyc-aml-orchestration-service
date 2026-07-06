import { BaseVendorAdapter } from "../common/BaseVendorAdapter";

import { KycVendorPort } from "../../../domain/ports/KycVendorPort";

import { VerificationRequestDto } from "../../../domain/ports/dto/VerificationRequestDto";

import { VerificationResult } from "../../../domain/ports/dto/VerificationResult";

import { CallbackPayload } from "../../../domain/ports/dto/CallbackPayload";

import { HealthStatus } from "../../../domain/ports/dto/HealthStatus";

import { DigilockerAuth } from "./DigilockerAuth";

export class DigilockerAdapter
  extends BaseVendorAdapter
  implements KycVendorPort
{
  private auth = new DigilockerAuth();

  async initiateVerification(
    request: VerificationRequestDto,
  ): Promise<VerificationResult> {
    await this.auth.authenticate();

    return {
      success: true,

      vendorReferenceId: crypto.randomUUID(),

      status: "DOCUMENT_FETCHED",

      confidence: 100,

      message: `${request.documentType} verified`,
    };
  }

  async checkStatus(vendorReferenceId: string): Promise<VerificationResult> {
    return {
      success: true,

      vendorReferenceId,

      status: "COMPLETED",
    };
  }

  async fetchResult(vendorReferenceId: string): Promise<VerificationResult> {
    return {
      success: true,

      vendorReferenceId,

      status: "SUCCESS",
    };
  }

  async handleCallback(payload: CallbackPayload): Promise<void> {
    this.log(JSON.stringify(payload));
  }

  async getHealthStatus(): Promise<HealthStatus> {
    return {
      healthy: true,

      latency: 80,

      message: "Digilocker Healthy",
    };
  }

  async validateDigitalSignature(): Promise<boolean> {
    return true;
  }

  async fetchDocument(type: string) {
    return {
      type,

      content: "BASE64_DOCUMENT",
    };
  }
}
