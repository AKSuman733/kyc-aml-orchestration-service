import { AnonymisationService } from "../../../src/application/compliance/AnonymisationService";
import { HashService } from "../../../src/application/compliance/HashService";

describe("AnonymisationService", () => {
  const service = new AnonymisationService(new HashService());

  it("should remove PII values and keep hashes", () => {
    const hash = (value: string) => new HashService().hash(value);

    const result = service.anonymise({
      id: "id1",
      name: "Anup Kumar",
      email: "anup@test.com",
      phone: "9876543210",
      aadhaar: "123456789012",
      pan: "ABCDE1234F",
      riskScore: 72,
      workflowState: "EDD_REQUIRED",
    });

    expect(result.name).toBeUndefined();
    expect(result.email).toBeUndefined();
    expect(result.phone).toBeUndefined();

    expect(result.aadhaar).toBeUndefined();
    expect(result.pan).toBeUndefined();

    expect(result.emailHash).toBeDefined();
    expect(result.nameHash).toBeDefined();
    expect(result.phoneHash).toBeDefined();
    expect(result.aadhaarHash).toBeDefined();
    expect(result.panHash).toBeDefined();

    expect(result.emailHash).toBe(hash("anup@test.com"));
    expect(result.nameHash).toBe(hash("Anup Kumar"));
    expect(result.phoneHash).toBe(hash("9876543210"));
    expect(result.aadhaarHash).toBe(hash("123456789012"));
    expect(result.panHash).toBe(hash("ABCDE1234F"));

    expect(result.riskScore).toBe(72);
    expect(result.workflowState).toBe("EDD_REQUIRED");
  });

  it("hash should be stable for same input", () => {
    const hs = new HashService();
    expect(hs.hash("abc@test.com")).toBe(hs.hash("abc@test.com"));
  });

  it("hash should differ for different values", () => {
    const hs = new HashService();
    expect(hs.hash("abc")).not.toBe(hs.hash("xyz"));
  });
});

