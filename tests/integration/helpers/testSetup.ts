import request from "supertest";
import app from "../../../src/app";


/**
 * Centralized integration test utilities.
 *
 * Note: current controllers in src/presentation/controllers are TODO-stubs in this repo,
 * so these helpers only provide deterministic request payloads and app access.
 */
export const testApi = request(app);


export const testIds = {
  customerId: "customer-1",
  verificationId: "verification-1",
};

export function setAuthForAdminTest(_token: string) {
  // placeholder: current compliance route requires authenticate/authorize middleware.
  // If JWT signing secret is configured, integration tests can provide a token here.
}

