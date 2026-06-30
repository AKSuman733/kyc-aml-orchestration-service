export interface VerificationRequestDto {
  customerId: string;

  documentType: string;

  documentNumber?: string;

  metadata?: Record<string, unknown>;
}
