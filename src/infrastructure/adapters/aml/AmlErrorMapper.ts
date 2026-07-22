import { VendorErrorMapper } from "../common/VendorErrorMapper";

import { ErrorCategory } from "../common/ErrorCategory";

export class AmlErrorMapper extends VendorErrorMapper {
  private readonly table = {
    AML001: ErrorCategory.AUTHENTICATION,

    AML002: ErrorCategory.RATE_LIMITED,

    AML003: ErrorCategory.TRANSIENT,

    AML004: ErrorCategory.VALIDATION,

    AML005: ErrorCategory.PERMANENT,
  };

  map(code: string) {
    return (
      (this.table as Record<string, ErrorCategory>)[code] ??
      ErrorCategory.PERMANENT
    );
  }
}
