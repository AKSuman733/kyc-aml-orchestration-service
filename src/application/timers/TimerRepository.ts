import { WorkflowTimer } from "./WorkflowTimer";

export interface TimerRepository {
  save(timer: WorkflowTimer): Promise<void>;

  findExpired(): Promise<WorkflowTimer[]>;

  markCompleted(id: string): Promise<void>;
}

