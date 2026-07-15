import { WorkflowRepository } from "../../infrastructure/repositories/WorkflowRepository";
import { WorkflowTimerRepository } from "../../infrastructure/repositories/WorkflowTimerRepository";

export class ReverificationService {
  constructor(
    private readonly workflowRepository: WorkflowRepository,
    private readonly timerRepository: WorkflowTimerRepository,
  ) {}

  async trigger(customerId: string, reason: string) {
    const workflow = await this.workflowRepository.save({
      customerId,
      state: "PENDING",
      tier: "RE_VERIFICATION",
      reason,
    });

    await this.timerRepository.save({
      workflowId: workflow.id,
      timerType: "REVERIFICATION",
      executeAt: new Date(),
      payload: { reason },
    });

    return workflow;
  }
}

