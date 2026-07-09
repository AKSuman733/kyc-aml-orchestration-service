export interface WorkflowDefinition {
  tier: string;

  timeout: string;

  requiredDocuments: string[];

  steps: WorkflowStep[];
}
