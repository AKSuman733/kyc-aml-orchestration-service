import { VerificationEvent } from "./VerificationEvent";

import { VerificationState } from "./VerificationState";

import { TRANSITIONS } from "./TransitionRules";

export class StateTransitionValidator {

  validate(current: VerificationState, event: VerificationEvent) {

    return TRANSITIONS.find((t) => t.from === current && t.event === event);

  }

}

