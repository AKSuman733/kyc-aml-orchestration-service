import { DocumentType } from "../enums/DocumentType";

export interface VerificationStrategy {
  getRequiredDocuments(): DocumentType[];

  getVerificationSteps(): string[];

  getApprovalAuthority(): string;

  getCompletionTarget(): string;

  getRetryPolicy(): number;
}
