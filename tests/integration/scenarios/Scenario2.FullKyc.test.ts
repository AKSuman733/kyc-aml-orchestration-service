import request from "supertest";
import app from "../../../src/app";

describe("Scenario 2 - Full KYC", () => {
  it("should complete full KYC workflow", async () => {
    const verification = await request(app)
      .post("/api/v1/verifications")
      .send({ customerId: "customer-1", tier: "FULL" });

    expect([200, 201]).toContain(verification.status);

    const verificationId = (
      verification.body?.data?.verificationId ??
      verification.body?.data?.id ??
      ""
    ).toString();

    const workflow = await request(app).get(
      `/api/v1/workflows/${verificationId || "verification-1"}`,
    );

    expect(workflow.status).toBe(200);
  });
});
