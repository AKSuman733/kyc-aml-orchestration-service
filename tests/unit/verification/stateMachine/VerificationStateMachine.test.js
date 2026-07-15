import { DomainEventType } from "../../../../src/domain/verification/stateMachine/DomainEventType";
import { VerificationEvent } from "../../../../src/domain/verification/stateMachine/VerificationEvent";
import { VerificationState } from "../../../../src/domain/verification/stateMachine/VerificationState";
import { VerificationStateMachine } from "../../../../src/domain/verification/stateMachine/VerificationStateMachine";
import { StateMachineException } from "../../../../src/domain/verification/stateMachine/StateMachineException";
// NOTE: this repo’s production transition rules live in src/domain/verification/stateMachine/TransitionRules.ts
// These tests intentionally mirror that exact rule-set.
describe("VerificationStateMachine - transitions/guards/side-effects", () => {
    let machine;
    beforeEach(() => {
        machine = new VerificationStateMachine();
    });
    const id = "workflow-1";
    const validTransitions = [
        {
            current: VerificationState.CREATED,
            event: VerificationEvent.START,
            expected: VerificationState.DOCUMENTS_PENDING,
        },
        {
            current: VerificationState.CREATED,
            event: VerificationEvent.CANCEL,
            expected: VerificationState.CANCELLED,
        },
        {
            current: VerificationState.CREATED,
            event: VerificationEvent.EXPIRE,
            expected: VerificationState.EXPIRED,
        },
        {
            current: VerificationState.DOCUMENTS_PENDING,
            event: VerificationEvent.DOCUMENT_UPLOADED,
            expected: VerificationState.DOCUMENTS_UPLOADED,
        },
        {
            current: VerificationState.DOCUMENTS_PENDING,
            event: VerificationEvent.EXPIRE,
            expected: VerificationState.EXPIRED,
        },
        {
            current: VerificationState.DOCUMENTS_PENDING,
            event: VerificationEvent.CANCEL,
            expected: VerificationState.CANCELLED,
        },
        {
            current: VerificationState.DOCUMENTS_UPLOADED,
            event: VerificationEvent.DOCUMENT_VERIFIED,
            expected: VerificationState.VERIFICATION_IN_PROGRESS,
            context: { documentsUploaded: true },
        },
        {
            current: VerificationState.DOCUMENTS_UPLOADED,
            event: VerificationEvent.REJECT,
            expected: VerificationState.REJECTED,
        },
        {
            current: VerificationState.DOCUMENTS_UPLOADED,
            event: VerificationEvent.EXPIRE,
            expected: VerificationState.EXPIRED,
        },
        {
            current: VerificationState.DOCUMENTS_UPLOADED,
            event: VerificationEvent.CANCEL,
            expected: VerificationState.CANCELLED,
        },
        {
            current: VerificationState.VERIFICATION_IN_PROGRESS,
            event: VerificationEvent.VIDEO_COMPLETED,
            expected: VerificationState.AML_PENDING,
        },
        {
            current: VerificationState.VERIFICATION_IN_PROGRESS,
            event: VerificationEvent.APPROVE,
            expected: VerificationState.APPROVED,
            context: { amlPassed: true },
        },
        {
            current: VerificationState.VERIFICATION_IN_PROGRESS,
            event: VerificationEvent.REJECT,
            expected: VerificationState.REJECTED,
        },
        {
            current: VerificationState.VERIFICATION_IN_PROGRESS,
            event: VerificationEvent.EXPIRE,
            expected: VerificationState.EXPIRED,
        },
        {
            current: VerificationState.VERIFICATION_IN_PROGRESS,
            event: VerificationEvent.CANCEL,
            expected: VerificationState.CANCELLED,
        },
        {
            current: VerificationState.VIDEO_PENDING,
            event: VerificationEvent.VIDEO_COMPLETED,
            expected: VerificationState.AML_PENDING,
        },
        {
            current: VerificationState.AML_PENDING,
            event: VerificationEvent.APPROVE,
            expected: VerificationState.APPROVED,
            context: { amlPassed: true },
        },
        {
            current: VerificationState.AML_PENDING,
            event: VerificationEvent.REJECT,
            expected: VerificationState.REJECTED,
        },
        {
            current: VerificationState.AML_PENDING,
            event: VerificationEvent.EXPIRE,
            expected: VerificationState.EXPIRED,
        },
        {
            current: VerificationState.AML_PENDING,
            event: VerificationEvent.CANCEL,
            expected: VerificationState.CANCELLED,
        },
    ];
    test.each(validTransitions)("valid transition: $current + $event => $expected", async ({ current, event, expected, context }) => {
        const next = await machine.transition({
            id,
            current,
            event,
            context: context ?? {},
        });
        expect(next).toBe(expected);
    });
    test("invalid transitions throw StateMachineException", async () => {
        const invalidPairs = [
            { current: VerificationState.APPROVED, event: VerificationEvent.START },
            { current: VerificationState.REJECTED, event: VerificationEvent.APPROVE },
            { current: VerificationState.EXPIRED, event: VerificationEvent.DOCUMENT_UPLOADED },
            { current: VerificationState.CANCELLED, event: VerificationEvent.APPROVE },
            { current: VerificationState.DOCUMENTS_PENDING, event: VerificationEvent.APPROVE },
            { current: VerificationState.VIDEO_PENDING, event: VerificationEvent.DOCUMENT_UPLOADED },
            { current: VerificationState.AML_PENDING, event: VerificationEvent.START },
            { current: VerificationState.CREATED, event: VerificationEvent.APPROVE },
            { current: VerificationState.EXPIRED, event: VerificationEvent.REJECT },
            { current: VerificationState.VERIFICATION_IN_PROGRESS, event: VerificationEvent.DOCUMENT_UPLOADED },
        ];
        await Promise.all(invalidPairs.map(async ({ current, event }) => {
            await expect(machine.transition({
                id,
                current,
                event,
                context: {},
            })).rejects.toBeInstanceOf(StateMachineException);
        }));
    });
    test("APPROVE requires amlPassed (GuardEvaluator)", async () => {
        await expect(machine.transition({
            id,
            current: VerificationState.AML_PENDING,
            event: VerificationEvent.APPROVE,
            context: {},
        })).rejects.toThrow("AML Pending");
    });
    test("DOCUMENT_VERIFIED requires documentsUploaded (GuardEvaluator)", async () => {
        await expect(machine.transition({
            id,
            current: VerificationState.DOCUMENTS_UPLOADED,
            event: VerificationEvent.DOCUMENT_VERIFIED,
            context: {},
        })).rejects.toThrow("Documents Missing");
    });
    test("side-effect executor is called when sideEffect param is provided", async () => {
        const executeSpy = jest
            .spyOn(
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        require("../../../../src/domain/verification/stateMachine/sideEffects/SideEffectExecutor"), "SideEffectExecutor");
        // The above import/spy pattern is brittle across TS transpilation; instead, spy on prototype directly.
        executeSpy.mockRestore();
        const { SideEffectExecutor } = require("../../../../src/domain/verification/stateMachine/sideEffects/SideEffectExecutor");
        const protoSpy = jest
            .spyOn(SideEffectExecutor.prototype, "execute")
            .mockResolvedValue(undefined);
        const next = await machine.transition({
            id,
            current: VerificationState.CREATED,
            event: VerificationEvent.START,
            context: {},
            sideEffect: "email",
        });
        expect(next).toBe(VerificationState.DOCUMENTS_PENDING);
        expect(protoSpy).toHaveBeenCalledTimes(1);
        expect(protoSpy.mock.calls[0][0]).toBe(VerificationEvent.START.toString());
        expect(protoSpy.mock.calls[0][1]).toBe(VerificationState.DOCUMENTS_PENDING);
    });
    test("event publisher is called with correct payload (eventId/type/aggregateId/payload/occurredAt)", async () => {
        const { EventPublisher } = require("../../../../src/domain/verification/stateMachine/events/EventPublisher");
        const publishSpy = jest
            .spyOn(EventPublisher.prototype, "publish")
            .mockResolvedValue(undefined);
        const context = { amlPassed: true, some: "value" };
        await machine.transition({
            id,
            current: VerificationState.VERIFICATION_IN_PROGRESS,
            event: VerificationEvent.APPROVE,
            context,
        });
        expect(publishSpy).toHaveBeenCalledTimes(1);
        const publishedArg = publishSpy.mock.calls[0][0];
        expect(publishedArg.aggregateId).toBe(id);
        expect(publishedArg.payload).toEqual(context);
        expect(publishedArg.type).toBe(DomainEventType.VerificationApproved);
        expect(typeof publishedArg.eventId).toBe("string");
        expect(publishedArg.eventId.length).toBeGreaterThan(0);
        expect(publishedArg.occurredAt instanceof Date).toBe(true);
    });
});
