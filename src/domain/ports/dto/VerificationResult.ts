export interface VerificationResult {
  success: boolean;

  vendorReferenceId: string;

  status: string;

  confidence?: number;

  message?: string;

  rawResponse?: unknown;
}
