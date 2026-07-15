export interface AmlResult {
  customerId: string;

  matched: boolean;

  confidence: number;

  matchedEntity?: string;

  watchlist?: string;
}

