import { TimerType } from "./TimerType";

export interface WorkflowTimer {
  id: string;

  workflowId: string;

  timerType: TimerType;

  executeAt: Date;

  payload: Record<string, unknown>;

  status: "PENDING" | "COMPLETED";
}

