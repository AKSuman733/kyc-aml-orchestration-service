import { VerificationStrategy } from "./VerificationStrategy";
import { DocumentType } from "../enums/DocumentType";

export class FullKycStrategy implements VerificationStrategy {
  getRequiredDocuments() {
    return [DocumentType.AADHAAR, DocumentType.PAN, DocumentType.ADDRESS_PROOF];
  }

  getVerificationSteps() {
    return ["DIGILOCKER", "CKYC"];
  }

  getApprovalAuthority() {
    return "SYSTEM_WITH_EXCEPTION_QUEUE";
  }

  getCompletionTarget() {
    return "30 Minutes";
  }

  getRetryPolicy() {
    return 5;
  }
}
