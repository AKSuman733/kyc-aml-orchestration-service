import { PiiRedactor } from "../../../src/application/logging/PiiRedactor";

describe("PiiRedactor", () => {
  it("redacts top-level email", () => {
    const redactor = new PiiRedactor();
    expect(redactor.redact({ email: "abc@test.com" }).email).toBe(
      "***REDACTED***"
    );
  });
});

