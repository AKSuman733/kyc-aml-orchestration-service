import { VendorErrorMapper } from "../common/VendorErrorMapper";

import { ErrorCategory } from "../common/ErrorCategory";

export class VideoErrorMapper extends VendorErrorMapper {
  private readonly mapTable: Record<string, ErrorCategory> = {
    VK001: ErrorCategory.AUTHENTICATION,

    VK002: ErrorCategory.TRANSIENT,

    VK003: ErrorCategory.RATE_LIMITED,

    VK004: ErrorCategory.VALIDATION,

    VK005: ErrorCategory.PERMANENT,
  };

  map(code: string) {
    return this.mapTable[code] ?? ErrorCategory.PERMANENT;
  }
}
