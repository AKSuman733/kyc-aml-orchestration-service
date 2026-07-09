import { VerificationEvent } from "./VerificationEvent";
import { VerificationState } from "./VerificationState";

import { TransitionRule } from "./TransitionRule";

export const TRANSITIONS: TransitionRule[] = [
  // CREATED
  {
    from: VerificationState.CREATED,
    event: VerificationEvent.START,
    to: VerificationState.DOCUMENTS_PENDING,
  },
  {
    from: VerificationState.CREATED,
    event: VerificationEvent.CANCEL,
    to: VerificationState.CANCELLED,
  },
  {
    from: VerificationState.CREATED,
    event: VerificationEvent.EXPIRE,
    to: VerificationState.EXPIRED,
  },

  // DOCUMENTS_PENDING
  {
    from: VerificationState.DOCUMENTS_PENDING,
    event: VerificationEvent.DOCUMENT_UPLOADED,
    to: VerificationState.DOCUMENTS_UPLOADED,
  },
  {
    from: VerificationState.DOCUMENTS_PENDING,
    event: VerificationEvent.EXPIRE,
    to: VerificationState.EXPIRED,
  },
  {
    from: VerificationState.DOCUMENTS_PENDING,
    event: VerificationEvent.CANCEL,
    to: VerificationState.CANCELLED,
  },

  // DOCUMENTS_UPLOADED
  {
    from: VerificationState.DOCUMENTS_UPLOADED,
    event: VerificationEvent.DOCUMENT_VERIFIED,
    to: VerificationState.VERIFICATION_IN_PROGRESS,
  },
  {
    from: VerificationState.DOCUMENTS_UPLOADED,
    event: VerificationEvent.REJECT,
    to: VerificationState.REJECTED,
  },
  {
    from: VerificationState.DOCUMENTS_UPLOADED,
    event: VerificationEvent.EXPIRE,
    to: VerificationState.EXPIRED,
  },
  {
    from: VerificationState.DOCUMENTS_UPLOADED,
    event: VerificationEvent.CANCEL,
    to: VerificationState.CANCELLED,
  },

  // VERIFICATION_IN_PROGRESS
  {
    from: VerificationState.VERIFICATION_IN_PROGRESS,
    event: VerificationEvent.VIDEO_COMPLETED,
    to: VerificationState.AML_PENDING,
  },
  {
    from: VerificationState.VERIFICATION_IN_PROGRESS,
    event: VerificationEvent.APPROVE,
    to: VerificationState.APPROVED,
  },
  {
    from: VerificationState.VERIFICATION_IN_PROGRESS,
    event: VerificationEvent.REJECT,
    to: VerificationState.REJECTED,
  },
  {
    from: VerificationState.VERIFICATION_IN_PROGRESS,
    event: VerificationEvent.EXPIRE,
    to: VerificationState.EXPIRED,
  },
  {
    from: VerificationState.VERIFICATION_IN_PROGRESS,
    event: VerificationEvent.CANCEL,
    to: VerificationState.CANCELLED,
  },

  // VIDEO_PENDING (reserved/compatible)
  {
    from: VerificationState.VIDEO_PENDING,
    event: VerificationEvent.VIDEO_COMPLETED,
    to: VerificationState.AML_PENDING,
  },

  // AML_PENDING
  {
    from: VerificationState.AML_PENDING,
    event: VerificationEvent.APPROVE,
    to: VerificationState.APPROVED,
  },
  {
    from: VerificationState.AML_PENDING,
    event: VerificationEvent.REJECT,
    to: VerificationState.REJECTED,
  },
  {
    from: VerificationState.AML_PENDING,
    event: VerificationEvent.EXPIRE,
    to: VerificationState.EXPIRED,
  },
  {
    from: VerificationState.AML_PENDING,
    event: VerificationEvent.CANCEL,
    to: VerificationState.CANCELLED,
  },
];
