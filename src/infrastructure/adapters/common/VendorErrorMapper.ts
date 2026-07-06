import { ErrorCategory } from "./ErrorCategory";

export abstract class VendorErrorMapper {
  abstract map(code: string): ErrorCategory;
}
