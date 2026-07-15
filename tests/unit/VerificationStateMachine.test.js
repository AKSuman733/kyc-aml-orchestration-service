// Kept for backward compatibility; main expanded suite lives in:
// tests/unit/verification/stateMachine/VerificationStateMachine.test.ts
import { VerificationEvent } from "../../src/domain/verification/stateMachine/VerificationEvent";
import { VerificationState } from "../../src/domain/verification/stateMachine/VerificationState";
import { VerificationStateMachine } from "../../src/domain/verification/stateMachine/VerificationStateMachine";
describe("VerificationStateMachine (legacy wrapper)", () => {
    test("sanity: CREATED + START => DOCUMENTS_PENDING", async () => {
        const machine = new VerificationStateMachine();
        const next = await machine.transition({
            id: "1",
            current: VerificationState.CREATED,
            event: VerificationEvent.START,
            context: {},
        });
        expect(next).toBe(VerificationState.DOCUMENTS_PENDING);
    });
});
