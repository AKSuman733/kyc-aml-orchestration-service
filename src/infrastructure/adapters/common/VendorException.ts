import { ErrorCategory } from "./ErrorCategory";

export class VendorException extends Error {
  constructor(
    public readonly vendor: string,

    public readonly code: string,

    public readonly category: ErrorCategory,

    message: string,
  ) {
    super(message);
  }
}
