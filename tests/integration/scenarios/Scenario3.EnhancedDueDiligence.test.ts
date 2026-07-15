import request from "supertest";
import app from "../../../src/app";

describe("Scenario 3 - EDD", () => {
  it("should automatically upgrade to EDD (contract-level)", async () => {
    const workflowId = "workflow-1";

    const result = await request(app)
      .post("/api/v1/risk/recalculate")
      .send({
        workflowId,
        factors: {
          productType: 90,
          transactionAnomaly: 80,
          jurisdictionRisk: 70,
          pepStatus: 90,
          amlResults: 80,
        },
      });

    expect(result.status).toBe(200);
    expect(result.body?.success).toBe(true);
  });
});

