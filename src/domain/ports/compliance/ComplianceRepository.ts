export interface ComplianceRepository {
  hasPmlaHold(customerId: string): Promise<boolean>;
}

