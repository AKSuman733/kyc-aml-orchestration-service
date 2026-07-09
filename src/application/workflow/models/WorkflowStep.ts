export interface WorkflowStep {
  id: string;

  vendor: string;

  timeout?: string;

  retry?: {
    attempts: number;

    delay: string;
  };

  dependsOn?: string[];

  parallelGroup?: string;

  guard?: string;
}
