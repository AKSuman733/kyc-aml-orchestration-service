import { LegalHoldEvaluationEngine } from "../../../src/application/compliance/LegalHoldEvaluationEngine";
import { LegalHold } from "../../../src/domain/compliance/LegalHold";

describe("LegalHoldEvaluationEngine", () => {
  const engine = new LegalHoldEvaluationEngine();

  it("No Hold: canErase = true", () => {
    const decision = engine.evaluate([LegalHold.NONE]);
    expect(decision.canErase).toBe(true);
  });

  it("PMLA: canAnonymise = true", () => {
    const decision = engine.evaluate([LegalHold.PMLA]);
    expect(decision.canAnonymise).toBe(true);
  });

  it("Investigation: canErase=false and canAnonymise=false", () => {
    const decision = engine.evaluate([LegalHold.INVESTIGATION]);
    expect(decision.canErase).toBe(false);
    expect(decision.canAnonymise).toBe(false);
  });

  it("Active Loan: reason contains 'loan'", () => {
    const decision = engine.evaluate([LegalHold.ACTIVE_LOAN]);
    expect(decision.reason).toContain("loan");
  });

  it("Multiple Holds: highest priority wins (Investigation wins)", () => {
    const decision = engine.evaluate([LegalHold.PMLA, LegalHold.INVESTIGATION]);
    expect(decision.hold).toBe(LegalHold.INVESTIGATION);
  });
});

