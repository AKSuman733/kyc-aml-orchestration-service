import { CircuitBreaker } from "../../src/infrastructure/circuitBreaker/CircuitBreaker";
describe("Circuit Breaker", () => {
    test("starts closed", () => {
        const breaker = new CircuitBreaker({
            failureThreshold: 3,
            recoveryTimeout: 1000,
            successThreshold: 2,
        });
        expect(breaker.getState()).toBe("CLOSED");
    });
});
