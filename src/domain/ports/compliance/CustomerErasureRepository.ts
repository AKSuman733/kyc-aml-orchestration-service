export interface CustomerErasureRepository {
  erase(customerId: string): Promise<void>;
  anonymiseCustomer(customerId: string): Promise<void>;
}


