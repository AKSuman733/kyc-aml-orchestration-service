export interface LoanRepository {
  hasActiveLoan(customerId: string): Promise<boolean>;
}

