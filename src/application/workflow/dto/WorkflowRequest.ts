export interface WorkflowRequest {
  customerId: string;

  tier: string;

  documentType?: string;

  riskScore: number;
}
