import { KycVendorPort } from "../../domain/ports/KycVendorPort";
import { VerificationRequestDto } from "../../domain/ports/dto/VerificationRequestDto";
import { VerificationResult } from "../../domain/ports/dto/VerificationResult";
import { CallbackPayload } from "../../domain/ports/dto/CallbackPayload";
import { HealthStatus } from "../../domain/ports/dto/HealthStatus";
import { CircuitBreaker } from "./CircuitBreaker";

export class CircuitBreakerAdapter implements KycVendorPort {
  constructor(
    private readonly adapter: KycVendorPort,
    private readonly breaker: CircuitBreaker,
  ) {}

  initiateVerification(request: VerificationRequestDto) {
    return this.breaker.execute(() =>
      this.adapter.initiateVerification(request),
    );
  }

  checkStatus(id: string) {
    return this.breaker.execute(() => this.adapter.checkStatus(id));
  }

  fetchResult(id: string) {
    return this.breaker.execute(() => this.adapter.fetchResult(id));
  }

  handleCallback(payload: CallbackPayload) {
    return this.breaker.execute(() => this.adapter.handleCallback(payload));
  }

  getHealthStatus(): Promise<HealthStatus> {
    return this.breaker.execute(() => this.adapter.getHealthStatus());
  }
}
