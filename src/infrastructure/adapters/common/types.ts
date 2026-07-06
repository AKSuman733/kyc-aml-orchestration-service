export interface VendorConfig {
  baseUrl: string;

  timeout: number;

  retryAttempts: number;

  apiKey?: string;

  clientId?: string;

  clientSecret?: string;
}
