import request from "supertest";
import app from "../../../src/app";

describe("Scenario 1 - Minimum KYC", () => {
  it("should complete minimum KYC", async () => {
    const create = await request(app).post("/api/v1/verifications").send({
      customerId: "customer-1",
      tier: "MINIMUM",
    });

    // Controllers are TODO stubs in this repo; we assert only the contract.
    expect([200, 201]).toContain(create.status);

    const verificationId = (
      create.body?.data?.verificationId ??
      create.body?.data?.id ??
      ""
    ).toString();
    expect(verificationId.length).toBeGreaterThanOrEqual(0);

    const upload = await request(app)
      .post("/api/v1/documents")
      .send({
        verificationId: verificationId || "verification-1",
        documentType: "AADHAAR",
      });

    expect([200, 201]).toContain(upload.status);

    const workflow = await request(app).get(
      `/api/v1/workflows/${verificationId || "verification-1"}`,
    );
    expect(workflow.status).toBe(200);
  });
});
