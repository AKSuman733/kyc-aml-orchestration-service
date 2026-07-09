import { VerificationEvent } from "../VerificationEvent";

export class GuardEvaluator {
  validate(
    event: VerificationEvent,
    context: Record<string, unknown>
  ) {
    switch (event) {
      case VerificationEvent.APPROVE:
        if (!context["amlPassed"]) throw new Error("AML Pending");
        break;

      case VerificationEvent.DOCUMENT_VERIFIED:
        if (!context["documentsUploaded"]) throw new Error("Documents Missing");
        break;

      default:
        // No guard needed for other events.
        break;
    }
  }
}

