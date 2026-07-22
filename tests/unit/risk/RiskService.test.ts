import { RiskService } from "../../../src/application/risk/RiskService";
import { RiskScoringEngine } from "../../../src/domain/risk/RiskScoringEngine";
import { RiskFactor } from "../../../src/domain/risk/RiskFactor";

describe("RiskService", () => {
  it("EDD upgrade when score >= 60", async () => {
    const repository = {
      updateState: jest.fn().mockResolvedValue(undefined),
    } as any;

    const service = new RiskService(new RiskScoringEngine(), repository);

    const workflowId = "wf-1";
    const highRiskFactors: RiskFactor = {
      productType: 100,
      transactionAnomaly: 100,
      jurisdictionRisk: 100,
      pepStatus: 100,
      amlResults: 100,
    };

    const result = await service.recalculate(workflowId, highRiskFactors);

    expect(result.level).toBe("HIGH");
    expect(repository.updateState).toHaveBeenCalledWith(
      workflowId,
      "EDD_REQUIRED",
    );
  });
});
