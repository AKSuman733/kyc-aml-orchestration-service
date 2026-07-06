export interface WebhookPayload {
  sessionId: string;

  event: string;

  signature: string;

  data: unknown;
}
