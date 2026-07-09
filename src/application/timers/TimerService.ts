import crypto from "crypto";
import { TimerType } from "./TimerType";
import { WorkflowTimer } from "./WorkflowTimer";
import { TimerRepository } from "./TimerRepository";

export class TimerService {
  constructor(private readonly repository: TimerRepository) {}

  async schedule(
    workflowId: string,
    type: TimerType,
    delayMs: number,
    payload: Record<string, unknown>,
  ): Promise<void> {
    const timer: WorkflowTimer = {
      id: crypto.randomUUID(),
      workflowId,
      timerType: type,
      executeAt: new Date(Date.now() + delayMs),
      payload,
      status: "PENDING",
    };

    await this.repository.save(timer);
  }
}

