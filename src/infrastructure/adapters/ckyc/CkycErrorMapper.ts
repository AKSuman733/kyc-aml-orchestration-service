import { VendorErrorMapper } from "../common/VendorErrorMapper";

import { ErrorCategory } from "../common/ErrorCategory";

export class CkycErrorMapper extends VendorErrorMapper {
  private readonly table: Record<string, ErrorCategory> = {
    CK001: ErrorCategory.AUTHENTICATION,

    CK002: ErrorCategory.AUTHENTICATION,

    CK003: ErrorCategory.VALIDATION,

    CK004: ErrorCategory.VALIDATION,

    CK005: ErrorCategory.RATE_LIMITED,

    CK006: ErrorCategory.TRANSIENT,

    CK007: ErrorCategory.TRANSIENT,

    CK008: ErrorCategory.PERMANENT,

    CK009: ErrorCategory.PERMANENT,

    CK010: ErrorCategory.PERMANENT,

    CK011: ErrorCategory.TRANSIENT,

    CK012: ErrorCategory.AUTHENTICATION,

    CK013: ErrorCategory.RATE_LIMITED,

    CK014: ErrorCategory.VALIDATION,

    CK015: ErrorCategory.PERMANENT,
  };

  map(code: string) {
    return this.table[code] ?? ErrorCategory.PERMANENT;
  }
}
