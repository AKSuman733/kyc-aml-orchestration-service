export interface CallbackPayload {
  vendorReferenceId: string;
  eventType: string;
  payload: unknown;
  signature: string;
}
