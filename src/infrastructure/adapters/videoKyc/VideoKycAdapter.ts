import { randomUUID } from "crypto";

import { BaseVendorAdapter } from "../common/BaseVendorAdapter";

import { KycVendorPort } from "../../../domain/ports/KycVendorPort";

import { VerificationRequestDto } from "../../../domain/ports/dto/VerificationRequestDto";

import { VerificationResult } from "../../../domain/ports/dto/VerificationResult";

import { CallbackPayload } from "../../../domain/ports/dto/CallbackPayload";

import { HealthStatus } from "../../../domain/ports/dto/HealthStatus";

import { VideoJwtService } from "./VideoJwtService";

import { VideoSessionManager } from "./VideoSessionManager";

import { VideoWebhookVerifier } from "./VideoWebhookVerifier";

export class VideoKycAdapter
  extends BaseVendorAdapter
  implements KycVendorPort
{
  private jwt = new VideoJwtService();

  private session = new VideoSessionManager();

  private verifier = new VideoWebhookVerifier();

  async initiateVerification(
    request: VerificationRequestDto,
  ): Promise<VerificationResult> {
    const token = this.jwt.generateToken(request.customerId);

    const session = this.session.createSession();

    this.log(token);

    return {
      success: true,

      vendorReferenceId: session.sessionId,

      status: "SESSION_CREATED",

      confidence: 100,

      message: session.meetingUrl,
    };
  }

  async checkStatus(id: string): Promise<VerificationResult> {
    return {
      success: true,

      vendorReferenceId: id,

      status: "PROCESSING",
    };
  }

  async fetchResult(id: string): Promise<VerificationResult> {
    return {
      success: true,

      vendorReferenceId: id,

      status: "COMPLETED",

      confidence: 98,
    };
  }

  async handleCallback(payload: CallbackPayload): Promise<void> {
    const valid = this.verifier.verify(
      JSON.stringify(payload.payload),
      payload.signature,
    );

    if (!valid) throw new Error("Invalid webhook");
  }

  async getHealthStatus(): Promise<HealthStatus> {
    return {
      healthy: true,

      latency: 60,

      message: "Video Vendor Healthy",
    };
  }

  async getRecordingUrl(sessionId: string) {
    return `https://video.vendor/recordings/${sessionId}`;
  }
}
