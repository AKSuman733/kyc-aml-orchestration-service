import { TimerService } from "../../../src/application/timers/TimerService";
import { TimerRepository } from "../../../src/application/timers/TimerRepository";
import { TimerType } from "../../../src/application/timers/TimerType";

describe("TimerService", () => {
  it("schedules document upload timer", async () => {
    const repo: TimerRepository = {
      save: async () => undefined,
      findExpired: async () => [],
      markCompleted: async () => undefined,
    };

    const saveSpy = jest.spyOn(repo, "save");

    const service = new TimerService(repo);

    await service.schedule("workflow-1", TimerType.DOCUMENT_UPLOAD, 1000, {
      customerId: "c1",
    });

    expect(saveSpy).toHaveBeenCalledTimes(1);
    const timer = saveSpy.mock.calls[0][0] as unknown as {
      workflowId: string;
      timerType: TimerType;
      payload: Record<string, unknown>;
      status: "PENDING" | "COMPLETED";
    };

    expect(timer.workflowId).toBe("workflow-1");
    expect(timer.timerType).toBe(TimerType.DOCUMENT_UPLOAD);
    expect(timer.payload).toEqual({ customerId: "c1" });
    expect(timer.status).toBe("PENDING");
  });

  it("schedules vendor callback timer", async () => {
    const repo: TimerRepository = {
      save: async () => undefined,
      findExpired: async () => [],
      markCompleted: async () => undefined,
    };

    const saveSpy = jest.spyOn(repo, "save");

    const service = new TimerService(repo);

    await service.schedule("workflow-1", TimerType.VENDOR_CALLBACK, 2000, {});

    expect(saveSpy).toHaveBeenCalledTimes(1);
    const timer = saveSpy.mock.calls[0][0] as any;

    expect(timer.timerType).toBe(TimerType.VENDOR_CALLBACK);
    expect(timer.payload).toEqual({});
  });
});
