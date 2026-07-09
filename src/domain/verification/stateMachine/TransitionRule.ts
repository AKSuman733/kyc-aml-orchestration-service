import { VerificationEvent } from "./VerificationEvent";

import { VerificationState } from "./VerificationState";

export interface TransitionRule {

  from: VerificationState;

  event: VerificationEvent;

  to: VerificationState;

}

