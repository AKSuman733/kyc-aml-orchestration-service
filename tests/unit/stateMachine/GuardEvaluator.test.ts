import { GuardEvaluator } from "../../../src/domain/verification/stateMachine/guards/GuardEvaluator";
import { VerificationEvent } from "../../../src/domain/verification/stateMachine/VerificationEvent";

describe("GuardEvaluator", () => {
  test("APPROVE does not throw when amlPassed is truthy", () => {
    const guard = new GuardEvaluator();

    expect(() =>
      guard.validate(VerificationEvent.APPROVE, { amlPassed: true }),
    ).not.toThrow();
  });

  test("APPROVE throws when amlPassed is missing", () => {
    const guard = new GuardEvaluator();

    expect(() =>
      guard.validate(VerificationEvent.APPROVE, {}),
    ).toThrow("AML Pending");
  });

  test("APPROVE throws when amlPassed is false", () => {
    const guard = new GuardEvaluator();

    expect(() =>
      guard.validate(VerificationEvent.APPROVE, { amlPassed: false }),
    ).toThrow("AML Pending");
  });

  test("DOCUMENT_VERIFIED does not throw when documentsUploaded is truthy", () => {
    const guard = new GuardEvaluator();

    expect(() =>
      guard.validate(VerificationEvent.DOCUMENT_VERIFIED, {
        documentsUploaded: true,
      }),
    ).not.toThrow();
  });

  test("DOCUMENT_VERIFIED throws when documentsUploaded is missing", () => {
    const guard = new GuardEvaluator();

    expect(() =>
      guard.validate(VerificationEvent.DOCUMENT_VERIFIED, {}),
    ).toThrow("Documents Missing");
  });

  test("DOCUMENT_VERIFIED throws when documentsUploaded is false", () => {
    const guard = new GuardEvaluator();

    expect(() =>
      guard.validate(VerificationEvent.DOCUMENT_VERIFIED, {
        documentsUploaded: false,
      }),
    ).toThrow("Documents Missing");
  });
});

