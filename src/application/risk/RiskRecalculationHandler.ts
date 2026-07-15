import { RiskService } from "./RiskService";
import { RiskFactor } from "../../domain/risk/RiskFactor";
import { RiskScore } from "../../domain/risk/RiskScore";

export class RiskRecalculationHandler {
  constructor(private readonly riskService: RiskService) {}

  async handle(workflowId: string, factors: RiskFactor): Promise<RiskScore> {
    return this.riskService.recalculate(workflowId, factors);
  }
}

