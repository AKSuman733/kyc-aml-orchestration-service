import { LegalHold } from "../../domain/compliance/LegalHold";
import { HoldDecision } from "../../domain/compliance/HoldDecision";
import { LegalHoldEvaluationEngine } from "./LegalHoldEvaluationEngine";
import type { ComplianceRepository } from "../../domain/ports/compliance/ComplianceRepository";
import type { InvestigationRepository } from "../../domain/ports/compliance/InvestigationRepository";
import type { LoanRepository } from "../../domain/ports/compliance/LoanRepository";



export class LegalHoldService {
  constructor(
    private readonly loanRepository: LoanRepository,
    private readonly investigationRepository: InvestigationRepository,
    private readonly complianceRepository: ComplianceRepository,
    private readonly engine: LegalHoldEvaluationEngine
  ) {}

  async evaluate(customerId: string): Promise<HoldDecision> {
    const holds: LegalHold[] = [];

    if (await this.complianceRepository.hasPmlaHold(customerId)) {
      holds.push(LegalHold.PMLA);
    }

    if (await this.loanRepository.hasActiveLoan(customerId)) {
      holds.push(LegalHold.ACTIVE_LOAN);
    }

    if (await this.investigationRepository.isUnderInvestigation(customerId)) {
      holds.push(LegalHold.INVESTIGATION);
    }

    return this.engine.evaluate(holds);
  }
}



