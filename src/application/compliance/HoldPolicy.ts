import { LegalHold } from "../../domain/compliance/LegalHold";

export const HOLD_PRIORITY: Record<LegalHold, number> = {
  [LegalHold.INVESTIGATION]: 1,
  [LegalHold.PMLA]: 2,
  [LegalHold.ACTIVE_LOAN]: 3,
  [LegalHold.NONE]: 4,
};

