import { AuditEvent } from "../../src/domain/entities/AuditEvent";

describe("Audit Event", () => {
  test("should generate hash", () => {
    const event = new AuditEvent(
      "customer",

      "CREATED",

      {},

      null,
    );

    expect(event.currentHash).toBeDefined();
  });

  test("hash length should be 64", () => {
    const event = new AuditEvent(
      "customer",

      "UPLOAD",

      {},

      null,
    );

    expect(event.currentHash.length).toBe(64);
  });
});
