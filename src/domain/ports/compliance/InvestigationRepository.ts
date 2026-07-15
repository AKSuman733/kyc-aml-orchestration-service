export interface InvestigationRepository {
  isUnderInvestigation(customerId: string): Promise<boolean>;
}

