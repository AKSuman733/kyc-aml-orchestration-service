import { CircuitState } from "./CircuitState";
import { CircuitBreakerOptions } from "./CircuitBreakerOptions";
import { CircuitBreakerException } from "./CircuitBreakerException";

export class CircuitBreaker {
  private state = CircuitState.CLOSED;

  private failureCount = 0;

  private successCount = 0;

  private lastFailureTime = 0;

  constructor(private readonly options: CircuitBreakerOptions) {}

  async execute<T>(action: () => Promise<T>): Promise<T> {
    this.checkRecovery();

    if (this.state === CircuitState.OPEN) {
      throw new CircuitBreakerException("Circuit is OPEN");
    }

    try {
      const result = await action();

      this.onSuccess();

      return result;
    } catch (error) {
      this.onFailure();

      throw error;
    }
  }

  private onSuccess() {
    if (this.state === CircuitState.HALF_OPEN) {
      this.successCount++;

      if (this.successCount >= this.options.successThreshold) {
        this.reset();
      }
    } else {
      this.failureCount = 0;
    }
  }

  private onFailure() {
    this.failureCount++;

    this.lastFailureTime = Date.now();

    if (this.failureCount >= this.options.failureThreshold) {
      this.state = CircuitState.OPEN;
    }
  }

  private reset() {
    this.failureCount = 0;

    this.successCount = 0;

    this.state = CircuitState.CLOSED;
  }

  private checkRecovery() {
    if (this.state === CircuitState.OPEN) {
      const elapsed = Date.now() - this.lastFailureTime;

      if (elapsed >= this.options.recoveryTimeout) {
        this.state = CircuitState.HALF_OPEN;
      }
    }
  }

  getState() {
    this.checkRecovery();
    return this.state;
  }
}
