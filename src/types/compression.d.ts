declare module "compression" {
  import type { RequestHandler } from "express";

  // The real 'compression' package exports a function.
  // We keep this minimal to satisfy TS compilation in tests.
  const compression: (...args: any[]) => RequestHandler;
  export default compression;
}

