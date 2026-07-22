import { RiskScoringEngine } from "../../domain/risk/RiskScoringEngine";
import { RiskFactor } from "../../domain/risk/RiskFactor";
import { RiskScore } from "../../domain/risk/RiskScore";
import { WorkflowRepository } from "../../infrastructure/repositories/WorkflowRepository";

export class RiskService {
  constructor(
    private readonly engine = new RiskScoringEngine(),
    private readonly workflowRepository: WorkflowRepository,
  ) {}

  async recalculate(
    workflowId: string,
    factors: RiskFactor,
  ): Promise<RiskScore> {
    const result = this.engine.calculate(factors);

    if (result.score >= 60) {
      await this.workflowRepository.updateState(workflowId, "EDD_REQUIRED");
    }

    return result;
  }
}
