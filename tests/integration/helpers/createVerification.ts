import { testApi, testIds } from "./testSetup";

export async function createVerification(params: {
  customerId?: string;
  tier: "MINIMUM" | "FULL";
}) {
  const customerId = params.customerId ?? testIds.customerId;

  const res = await testApi
    .post("/api/v1/verifications")
    .send({
      customerId,
      tier: params.tier,
    });

  return res;
}

