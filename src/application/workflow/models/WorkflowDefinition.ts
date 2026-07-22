import { WorkflowStep } from "./WorkflowStep";

export interface WorkflowDefinition {
  tier: string;

  timeout: string;

  requiredDocuments: string[];

  steps: WorkflowStep[];
}
