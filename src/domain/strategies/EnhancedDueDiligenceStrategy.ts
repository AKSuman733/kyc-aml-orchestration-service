import { VerificationStrategy } from "./VerificationStrategy";
import { DocumentType } from "../enums/DocumentType";

export class EnhancedDueDiligenceStrategy implements VerificationStrategy {
  getRequiredDocuments() {
    return [
      DocumentType.AADHAAR,

      DocumentType.PAN,

      DocumentType.ADDRESS_PROOF,

      DocumentType.INCOME_PROOF,
    ];
  }

  getVerificationSteps() {
    return ["DIGILOCKER", "CKYC", "VIDEO_KYC", "AML_SCREENING"];
  }

  getApprovalAuthority() {
    return "COMPLIANCE_OFFICER";
  }

  getCompletionTarget() {
    return "48 Hours";
  }

  getRetryPolicy() {
    return 10;
  }
}
