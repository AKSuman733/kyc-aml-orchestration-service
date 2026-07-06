export class CircuitBreakerException extends Error {
  constructor(message: string) {
    super(message);
  }
}
