export interface VendorConfiguration {
  enabled: boolean;

  baseUrl: string;

  timeout: number;

  retryAttempts: number;

  apiKey?: string;

  clientId?: string;

  clientSecret?: string;
}
