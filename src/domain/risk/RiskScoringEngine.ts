import { RiskFactor } from "./RiskFactor";
import { RiskScore } from "./RiskScore";

export class RiskScoringEngine {
  calculate(factors: RiskFactor): RiskScore {
    const score =
      factors.productType * 0.20 +
      factors.transactionAnomaly * 0.25 +
      factors.jurisdictionRisk * 0.20 +
      factors.pepStatus * 0.15 +
      factors.amlResults * 0.20;

    let level: RiskScore["level"];
    if (score < 30) {
      level = "LOW";
    } else if (score < 60) {
      level = "MEDIUM";
    } else {
      level = "HIGH";
    }

    return { score, level };
  }
}

