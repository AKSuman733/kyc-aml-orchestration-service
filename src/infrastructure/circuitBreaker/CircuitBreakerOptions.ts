export interface CircuitBreakerOptions {
  failureThreshold: number;

  recoveryTimeout: number;

  successThreshold: number;
}
