import { KycTier } from "../../domain/enums/KycTier";

import { VerificationStrategy } from "../../domain/strategies/VerificationStrategy";

import { MinimumKycStrategy } from "../../domain/strategies/MinimumKycStrategy";

import { FullKycStrategy } from "../../domain/strategies/FullKycStrategy";

import { EnhancedDueDiligenceStrategy } from "../../domain/strategies/EnhancedDueDiligenceStrategy";

export class StrategyFactory {
  static create(tier: KycTier): VerificationStrategy {
    switch (tier) {
      case KycTier.MINIMUM:
        return new MinimumKycStrategy();

      case KycTier.FULL:
        return new FullKycStrategy();

      case KycTier.EDD:
        return new EnhancedDueDiligenceStrategy();

      default:
        throw new Error("Unsupported KYC Tier");
    }
  }
}
