declare module "compression" {
  const compression: (...args: any[]) => import("express").RequestHandler;
  export default compression;
}

