import { VerificationRequestDto } from "./dto/VerificationRequestDto";
import { VerificationResult } from "./dto/VerificationResult";
import { CallbackPayload } from "./dto/CallbackPayload";
import { HealthStatus } from "./dto/HealthStatus";

export interface KycVendorPort {
  initiateVerification(
    request: VerificationRequestDto,
  ): Promise<VerificationResult>;

  checkStatus(vendorReferenceId: string): Promise<VerificationResult>;

  fetchResult(vendorReferenceId: string): Promise<VerificationResult>;

  handleCallback(payload: CallbackPayload): Promise<void>;

  getHealthStatus(): Promise<HealthStatus>;
}
