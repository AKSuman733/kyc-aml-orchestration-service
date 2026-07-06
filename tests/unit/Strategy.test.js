import { MinimumKycStrategy } from "../../src/domain/strategies/MinimumKycStrategy";
import { FullKycStrategy } from "../../src/domain/strategies/FullKycStrategy";
import { EnhancedDueDiligenceStrategy } from "../../src/domain/strategies/EnhancedDueDiligenceStrategy";
describe("Strategies", () => {
    test("minimum strategy docs", () => {
        const strategy = new MinimumKycStrategy();
        expect(strategy.getRequiredDocuments().length).toBe(1);
    });
    test("full strategy docs", () => {
        const strategy = new FullKycStrategy();
        expect(strategy.getRequiredDocuments().length).toBe(3);
    });
    test("edd strategy docs", () => {
        const strategy = new EnhancedDueDiligenceStrategy();
        expect(strategy.getRequiredDocuments().length).toBe(4);
    });
});
