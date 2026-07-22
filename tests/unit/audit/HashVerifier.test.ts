import { HashVerifier } from "../../../src/domain/audit/HashVerifier";
import { HashChainService } from "../../../src/domain/audit/HashChainService";
import { AuditEvent } from "../../../src/domain/entities/AuditEvent";

describe("HashVerifier", () => {
  const chain = new HashChainService();
  const verifier = new HashVerifier();

  function buildChainEvents() {
    const createdAt1 = new Date("2024-01-01T00:00:00.000Z");
    const createdAt2 = new Date("2024-01-02T00:00:00.000Z");
    const createdAt3 = new Date("2024-01-03T00:00:00.000Z");

    // Entity hash fields are readonly; we cast for test setup.
    const e1 = new AuditEvent("cust", "UPLOAD", { a: 1 }, null, createdAt1);
    const e2 = new AuditEvent("cust", "DOWNLOAD", { b: 2 }, null, createdAt2);
    const e3 = new AuditEvent("cust", "DELETE", { c: 3 }, null, createdAt3);

    const previous1 = "";
    (e1 as any).previousHash = previous1;
    (e1 as any).currentHash = chain.createHash(e1, previous1);

    (e2 as any).previousHash = (e1 as any).currentHash;
    (e2 as any).currentHash = chain.createHash(e2, (e2 as any).previousHash);

    (e3 as any).previousHash = (e2 as any).currentHash;
    (e3 as any).currentHash = chain.createHash(e3, (e3 as any).previousHash);

    return [e1, e2, e3];
  }

  test("Round Trip (valid chain)", () => {
    const events = buildChainEvents();
    expect(verifier.verify(events)).toBe(true);
  });

  test("Modified Event payload breaks verification", () => {
    const events = buildChainEvents();
    (events[1] as any).payload = { amount: 99999 };
    expect(verifier.verify(events)).toBe(false);
  });

  test("Deleted Event (splice) breaks verification", () => {
    const events = buildChainEvents();
    events.splice(1, 1);
    expect(verifier.verify(events)).toBe(false);
  });

  test("Inserted Event breaks verification", () => {
    const events = buildChainEvents();
    const fakeEvent = new AuditEvent(
      "cust",
      "LOGIN",
      { x: 1 },
      null,
      new Date("2024-01-01T12:00:00.000Z"),
    );
    (fakeEvent as any).previousHash = "";
    (fakeEvent as any).currentHash = "fake";

    events.splice(1, 0, fakeEvent);
    expect(verifier.verify(events)).toBe(false);
  });

  test("Wrong previousHash stored in event does NOT break verification", () => {
    const events = buildChainEvents();

    // HashVerifier recomputes expected hashes using the event's payload/createdAt
    // and does not validate the stored previousHash field.
    (events[2] as any).previousHash = "fakehash";

    expect(verifier.verify(events)).toBe(true);
  });

  test("Wrong timestamp breaks verification", () => {
    const events = buildChainEvents();
    (events[0] as any).createdAt = new Date("2024-05-05T00:00:00.000Z");
    expect(verifier.verify(events)).toBe(false);
  });
});
