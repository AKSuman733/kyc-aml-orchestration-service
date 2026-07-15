import { testApi } from "./testSetup";

export async function createCustomer(_customerId: string) {
  // No customer creation endpoint exists in current routes.
  // Kept for compatibility with the integration-test plan.
  return { id: _customerId };
}

