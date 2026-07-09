export interface WorkflowResult {
  success: boolean;

  workflowId: string;

  completedSteps: string[];

  failedStep?: string;
}
