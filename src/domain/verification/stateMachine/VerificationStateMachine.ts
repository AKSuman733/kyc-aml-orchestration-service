import { randomUUID } from "crypto";

import { VerificationState } from "./VerificationState";

import { VerificationEvent } from "./VerificationEvent";

import { StateTransitionValidator } from "./StateTransitionValidator";

import { StateMachineException } from "./StateMachineException";

import { TransactionManager } from "./transaction/TransactionManager";

import { GuardEvaluator } from "./guards/GuardEvaluator";

import { SideEffectExecutor } from "./sideEffects/SideEffectExecutor";

import { EventPublisher } from "./events/EventPublisher";

import { DomainEventType } from "./DomainEventType";

export class VerificationStateMachine {
  private validator = new StateTransitionValidator();
  private transaction = new TransactionManager();
  private guard = new GuardEvaluator();
  private sideEffects = new SideEffectExecutor();
  private publisher = new EventPublisher();

  async transition(params: {
    id: string;
    current: VerificationState;
    event: VerificationEvent;
    context: Record<string, unknown>;
    sideEffect?: string;
  }): Promise<VerificationState> {
    const { id, current, event, context, sideEffect } = params;

    const rule = this.validator.validate(current, event);

    if (!rule) {
      throw new StateMachineException(
        `Invalid Transition ${current} -> ${event}`,
      );
    }

    const nextState = await this.transaction.execute(async () => {
      this.guard.validate(event, context);

      const next = rule.to;

      if (sideEffect) {
        await this.sideEffects.execute(event.toString(), next);
      }

      await this.publisher.publish({
        eventId: randomUUID(),
        aggregateId: id,
        type:
          event === VerificationEvent.APPROVE
            ? DomainEventType.VerificationApproved
            : event === VerificationEvent.REJECT
              ? DomainEventType.VerificationRejected
              : DomainEventType.VerificationStarted,
        occurredAt: new Date(),
        payload: context,
      });

      return next;
    });

    return nextState;
  }
}
