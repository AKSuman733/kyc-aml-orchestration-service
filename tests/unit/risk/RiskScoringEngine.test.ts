import { RiskScoringEngine } from "../../../src/domain/risk/RiskScoringEngine";

describe("RiskScoringEngine", () => {
  it("Low Risk", () => {
    const engine = new RiskScoringEngine();

    expect(
      engine.calculate({
        productType: 10,
        transactionAnomaly: 10,
        jurisdictionRisk: 10,
        pepStatus: 0,
        amlResults: 10,
      }).level,
    ).toBe("LOW");
  });

  it("Medium Risk", () => {
    const engine = new RiskScoringEngine();

    expect(
      engine.calculate({
        productType: 50,
        transactionAnomaly: 40,
        jurisdictionRisk: 50,
        pepStatus: 0,
        amlResults: 50,
      }).level,
    ).toBe("MEDIUM");
  });

  it("High Risk", () => {
    const engine = new RiskScoringEngine();

    expect(
      engine.calculate({
        productType: 100,
        transactionAnomaly: 100,
        jurisdictionRisk: 100,
        pepStatus: 100,
        amlResults: 100,
      }).level,
    ).toBe("HIGH");
  });
});
