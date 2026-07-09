import { VerificationEvent } from "../../domain/verification/stateMachine/VerificationEvent";
import { VerificationState } from "../../domain/verification/stateMachine/VerificationState";
import { VerificationStateMachine } from "../../domain/verification/stateMachine/VerificationStateMachine";
import { TimerRepository } from "./TimerRepository";
import { TimerType } from "./TimerType";
import { WorkflowTimer } from "./WorkflowTimer";

export class TimerWorker {
  constructor(
    private readonly repository: TimerRepository,
    private readonly stateMachine: VerificationStateMachine,
  ) {}

  async poll(): Promise<void> {
    const timers = await this.repository.findExpired();

    for (const timer of timers) {
      await this.execute(timer);
    }
  }

  private async execute(timer: WorkflowTimer): Promise<void> {
    const transition = this.mapTimerToTransition(timer);

    // NOTE: id is the Verification aggregate id.
    await this.stateMachine.transition({
      id: timer.workflowId,
      current: transition.current,
      event: transition.event,
      context: timer.payload,
    });

    await this.repository.markCompleted(timer.id);
  }

  private mapTimerToTransition(timer: WorkflowTimer): {
    current: VerificationState;
    event: VerificationEvent;
  } {
    switch (timer.timerType) {
      case TimerType.DOCUMENT_UPLOAD:
        return {
          current: VerificationState.DOCUMENTS_PENDING,
          event: VerificationEvent.EXPIRE,
        };
      case TimerType.VENDOR_CALLBACK:
        return {
          current: VerificationState.VERIFICATION_IN_PROGRESS,
          event: VerificationEvent.EXPIRE,
        };
      case TimerType.WORKFLOW_TIMEOUT:
        return {
          current: VerificationState.VERIFICATION_IN_PROGRESS,
          event: VerificationEvent.EXPIRE,
        };
      case TimerType.REVERIFICATION:
        return {
          current: VerificationState.AML_PENDING,
          event: VerificationEvent.EXPIRE,
        };
      default: {
        const _exhaustive: never = timer.timerType;
        return _exhaustive;
      }
    }
  }
}

