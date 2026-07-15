// Jest E2E setup
// Note: the repo currently does not include reflect-metadata; this file exists to align with the requested STEP 6.

beforeAll(async () => {
  process.env.NODE_ENV = "test";
});

afterAll(async () => {
  // Close prisma / redis / kafka clients if available in this codebase.
  // This is intentionally defensive because the current repo wiring may not expose global singletons.
  //
  // Add connections here once they exist (e.g., import prisma from "..." and call prisma.$disconnect()).
});
