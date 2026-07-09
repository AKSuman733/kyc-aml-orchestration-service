export interface WorkflowContext {
  customerId: string;

  workflowId: string;

  tier: string;

  riskScore: number;

  completedSteps: Set<string>;

  variables: Record<string, unknown>;
}
