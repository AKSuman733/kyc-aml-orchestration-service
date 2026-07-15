import { ReverificationTrigger } from "./ReverificationTrigger";
import { ReverificationDecision } from "./ReverificationDecision";

export class ReverificationEvaluator {
  evaluate(trigger: ReverificationTrigger): ReverificationDecision {
    switch (trigger) {
      case ReverificationTrigger.DOCUMENT_EXPIRED:
      case ReverificationTrigger.AML_CHANGED:
      case ReverificationTrigger.HIGH_RISK_TRANSACTION:
        return {
          required: true,
          reason: trigger,
        };

      case ReverificationTrigger.PROFILE_UPDATED:
      case ReverificationTrigger.PERIODIC_REVIEW:
        return {
          required: true,
          reason: trigger,
        };

      default:
        return {
          required: false,
          reason: "",
        };
    }
  }
}

