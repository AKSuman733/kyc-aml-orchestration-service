import { LegalHold } from "./LegalHold";

export interface HoldDecision {
  hold: LegalHold;

  canErase: boolean;

  canAnonymise: boolean;

  reason: string;
}

