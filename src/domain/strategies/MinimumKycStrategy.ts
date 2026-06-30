import { VerificationStrategy } from "./VerificationStrategy";
import { DocumentType } from "../enums/DocumentType";

export class MinimumKycStrategy implements VerificationStrategy {
  getRequiredDocuments() {
    return [DocumentType.AADHAAR];
  }

  getVerificationSteps() {
    return ["DIGILOCKER"];
  }

  getApprovalAuthority() {
    return "SYSTEM";
  }

  getCompletionTarget() {
    return "5 Minutes";
  }

  getRetryPolicy() {
    return 3;
  }
}
