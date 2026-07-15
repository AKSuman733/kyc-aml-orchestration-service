import { LegalHold } from "../../domain/compliance/LegalHold";
import { HoldDecision } from "../../domain/compliance/HoldDecision";

export class LegalHoldEvaluationEngine {
  evaluate(holds: LegalHold[]): HoldDecision {
    // Priority: Investigation (highest) > PMLA > Active Loan > None
    if (holds.includes(LegalHold.INVESTIGATION)) {
      return {
        hold: LegalHold.INVESTIGATION,
        canErase: false,
        canAnonymise: false,
        reason: "Customer is under investigation.",
      };
    }

    if (holds.includes(LegalHold.PMLA)) {
      return {
        hold: LegalHold.PMLA,
        canErase: false,
        canAnonymise: true,
        reason: "PMLA retention period active.",
      };
    }

    if (holds.includes(LegalHold.ACTIVE_LOAN)) {
      return {
        hold: LegalHold.ACTIVE_LOAN,
        canErase: false,
        canAnonymise: false,
        reason: "Customer has active loan.",
      };
    }

    return {
      hold: LegalHold.NONE,
      canErase: true,
      canAnonymise: false,
      reason: "No legal hold.",
    };
  }
}

