import { VerificationRequest } from "../../src/domain/entities/VerificationRequest";

import { KycTier } from "../../src/domain/enums/KycTier";

import { VerificationStatus } from "../../src/domain/enums/VerificationStatus";

describe("Verification Request", () => {
  test("should create request", () => {
    const request = new VerificationRequest(
      "customer",

      KycTier.MINIMUM,

      "workflow",
    );

    expect(request.status).toBe(VerificationStatus.CREATED);
  });

  test("should start verification", () => {
    const request = new VerificationRequest(
      "customer",

      KycTier.MINIMUM,

      "workflow",
    );

    request.start();

    expect(request.status).toBe(VerificationStatus.VERIFICATION_IN_PROGRESS);
  });

  test("should complete verification", () => {
    const request = new VerificationRequest(
      "customer",

      KycTier.MINIMUM,

      "workflow",
    );

    request.complete();

    expect(request.status).toBe(VerificationStatus.COMPLETED);
  });

  test("should fail verification", () => {
    const request = new VerificationRequest(
      "customer",

      KycTier.MINIMUM,

      "workflow",
    );

    request.fail();

    expect(request.status).toBe(VerificationStatus.FAILED);
  });
});
