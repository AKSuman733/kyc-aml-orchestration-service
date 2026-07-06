import { VendorErrorMapper } from "../common/VendorErrorMapper";

import { ErrorCategory } from "../common/ErrorCategory";

export class DigilockerErrorMapper extends VendorErrorMapper {
  private readonly mapTable: Record<string, ErrorCategory> = {
    DG001: ErrorCategory.AUTHENTICATION,

    DG002: ErrorCategory.AUTHENTICATION,

    DG003: ErrorCategory.VALIDATION,

    DG004: ErrorCategory.VALIDATION,

    DG005: ErrorCategory.RATE_LIMITED,

    DG006: ErrorCategory.TRANSIENT,

    DG007: ErrorCategory.TRANSIENT,

    DG008: ErrorCategory.PERMANENT,

    DG009: ErrorCategory.PERMANENT,

    DG010: ErrorCategory.TRANSIENT,

    DG011: ErrorCategory.TRANSIENT,

    DG012: ErrorCategory.AUTHENTICATION,

    DG013: ErrorCategory.VALIDATION,

    DG014: ErrorCategory.PERMANENT,

    DG015: ErrorCategory.PERMANENT,

    DG016: ErrorCategory.RATE_LIMITED,

    DG017: ErrorCategory.TRANSIENT,

    DG018: ErrorCategory.AUTHENTICATION,

    DG019: ErrorCategory.PERMANENT,

    DG020: ErrorCategory.VALIDATION,

    DG021: ErrorCategory.TRANSIENT,

    DG022: ErrorCategory.PERMANENT,
  };

  map(code: string): ErrorCategory {
    return this.mapTable[code] ?? ErrorCategory.PERMANENT;
  }
}
