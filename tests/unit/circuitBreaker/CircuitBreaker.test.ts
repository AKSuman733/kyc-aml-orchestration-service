import { CircuitBreaker } from "../../../src/infrastructure/circuitBreaker/CircuitBreaker";
import { CircuitBreakerOptions } from "../../../src/infrastructure/circuitBreaker/CircuitBreakerOptions";
import { CircuitState } from "../../../src/infrastructure/circuitBreaker/CircuitState";
import { CircuitBreakerException } from "../../../src/infrastructure/circuitBreaker/CircuitBreakerException";

describe("CircuitBreaker", () => {
  const options: CircuitBreakerOptions = {
    failureThreshold: 3,
    successThreshold: 2,
    recoveryTimeout: 1000,
  };

  test("Closed: should execute action and stay CLOSED after successes", async () => {
    const cb = new CircuitBreaker(options);

    await expect(cb.execute(async () => "ok")).resolves.toBe("ok");
    expect(cb.getState()).toBe(CircuitState.CLOSED);

    await expect(cb.execute(async () => "ok2")).resolves.toBe("ok2");
    expect(cb.getState()).toBe(CircuitState.CLOSED);
  });

  test("Open: should transition to OPEN after failures reaching threshold", async () => {
    const cb = new CircuitBreaker(options);

    await expect(
      cb.execute(async () => {
        throw new Error("fail1");
      }),
    ).rejects.toThrow("fail1");

    await expect(
      cb.execute(async () => {
        throw new Error("fail2");
      }),
    ).rejects.toThrow("fail2");

    await expect(
      cb.execute(async () => {
        throw new Error("fail3");
      }),
    ).rejects.toThrow("fail3");

    expect(cb.getState()).toBe(CircuitState.OPEN);

    await expect(
      cb.execute(async () => "should-not-run"),
    ).rejects.toBeInstanceOf(CircuitBreakerException);
  });

  test("Half Open: after recovery timeout, should allow attempts and transition back on successes", async () => {
    jest.useFakeTimers();

    const cb = new CircuitBreaker(options);

    // Trip to OPEN
    await expect(
      cb.execute(async () => {
        throw new Error("fail1");
      }),
    ).rejects.toThrow();
    await expect(
      cb.execute(async () => {
        throw new Error("fail2");
      }),
    ).rejects.toThrow();
    await expect(
      cb.execute(async () => {
        throw new Error("fail3");
      }),
    ).rejects.toThrow();

    expect(cb.getState()).toBe(CircuitState.OPEN);

    // Move time to recoveryTimeout
    jest.advanceTimersByTime(options.recoveryTimeout);

    // First half-open success
    await expect(cb.execute(async () => "half-ok-1")).resolves.toBe(
      "half-ok-1",
    );
    expect(cb.getState()).toBe(CircuitState.HALF_OPEN);

    // Second half-open success should reset to CLOSED
    await expect(cb.execute(async () => "half-ok-2")).resolves.toBe(
      "half-ok-2",
    );
    expect(cb.getState()).toBe(CircuitState.CLOSED);

    jest.useRealTimers();
  });

  test("Reset: should clear failure count when CLOSED executes successfully", async () => {
    const cb = new CircuitBreaker(options);

    await expect(
      cb.execute(async () => {
        throw new Error("fail1");
      }),
    ).rejects.toThrow();

    expect(cb.getState()).toBe(CircuitState.CLOSED);

    // Success should clear failureCount when CLOSED
    await expect(cb.execute(async () => "ok")).resolves.toBe("ok");

    await expect(cb.execute(async () => "ok2")).resolves.toBe("ok2");
    expect(cb.getState()).toBe(CircuitState.CLOSED);
  });

  test("Threshold: should open only after reaching failureThreshold", async () => {
    const cb = new CircuitBreaker(options);

    await expect(
      cb.execute(async () => {
        throw new Error("fail1");
      }),
    ).rejects.toThrow();

    expect(cb.getState()).toBe(CircuitState.CLOSED);

    await expect(
      cb.execute(async () => {
        throw new Error("fail2");
      }),
    ).rejects.toThrow();

    expect(cb.getState()).toBe(CircuitState.CLOSED);

    await expect(
      cb.execute(async () => {
        throw new Error("fail3");
      }),
    ).rejects.toThrow();

    expect(cb.getState()).toBe(CircuitState.OPEN);
  });

  test("Timeout: OPEN should remain open until recoveryTimeout has elapsed", async () => {
    jest.useFakeTimers();

    const cb = new CircuitBreaker(options);

    // Trip to OPEN
    await expect(
      cb.execute(async () => {
        throw new Error("fail1");
      }),
    ).rejects.toThrow();
    await expect(
      cb.execute(async () => {
        throw new Error("fail2");
      }),
    ).rejects.toThrow();
    await expect(
      cb.execute(async () => {
        throw new Error("fail3");
      }),
    ).rejects.toThrow();

    expect(cb.getState()).toBe(CircuitState.OPEN);

    // Not enough time elapsed
    jest.advanceTimersByTime(options.recoveryTimeout - 1);

    await expect(cb.execute(async () => "nope")).rejects.toBeInstanceOf(
      CircuitBreakerException,
    );
    expect(cb.getState()).toBe(CircuitState.OPEN);

    jest.useRealTimers();
  });

  test("Recovery: after a HALF_OPEN failure, should return to OPEN", async () => {
    jest.useFakeTimers();

    const cb = new CircuitBreaker(options);

    // Trip to OPEN
    await expect(
      cb.execute(async () => {
        throw new Error("fail1");
      }),
    ).rejects.toThrow();
    await expect(
      cb.execute(async () => {
        throw new Error("fail2");
      }),
    ).rejects.toThrow();
    await expect(
      cb.execute(async () => {
        throw new Error("fail3");
      }),
    ).rejects.toThrow();

    jest.advanceTimersByTime(options.recoveryTimeout);
    expect(cb.getState()).toBe(CircuitState.HALF_OPEN);

    // Failure in HALF_OPEN should increment failureCount and likely OPEN again.
    await expect(
      cb.execute(async () => {
        throw new Error("half-fail");
      }),
    ).rejects.toThrow("half-fail");

    expect(cb.getState()).toBe(CircuitState.OPEN);

    jest.useRealTimers();
  });

  test("Failure Count: success while CLOSED should reset the failure count (reaching threshold again)", async () => {
    const cb = new CircuitBreaker(options);

    await expect(
      cb.execute(async () => {
        throw new Error("fail1");
      }),
    ).rejects.toThrow();

    // reset by success
    await expect(cb.execute(async () => "ok")).resolves.toBe("ok");

    // two more failures should not yet open (need 3)
    await expect(
      cb.execute(async () => {
        throw new Error("fail2");
      }),
    ).rejects.toThrow();
    await expect(
      cb.execute(async () => {
        throw new Error("fail3");
      }),
    ).rejects.toThrow();

    expect(cb.getState()).toBe(CircuitState.CLOSED);

    // third failure reaches threshold
    await expect(
      cb.execute(async () => {
        throw new Error("fail4");
      }),
    ).rejects.toThrow();

    expect(cb.getState()).toBe(CircuitState.OPEN);
  });
});
