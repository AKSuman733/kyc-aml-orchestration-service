import { WorkflowTimerRepository } from "../../../src/infrastructure/repositories/WorkflowTimerRepository";
import prisma from "../../../src/infrastructure/database/prisma";

jest.mock("../../../src/infrastructure/database/prisma", () => ({
  __esModule: true,
  default: {
    workflowTimer: {
      create: jest.fn(),
      findMany: jest.fn(),
    },
  },
}));

describe("WorkflowTimerRepository", () => {
  const repo = new WorkflowTimerRepository();

  it("save timer", async () => {
    const mockResult = { id: "t1" };
    (prisma as any).workflowTimer.create.mockResolvedValue(mockResult);

    await expect(
      repo.save({
        workflowId: "w1",
        timerType: "RETRY",
        executeAt: new Date(),
        status: "PENDING",
        payload: {},
      } as any),
    ).resolves.toBe(mockResult);
    expect((prisma as any).workflowTimer.create).toHaveBeenCalled();
  });

  it("find expired timers", async () => {
    const mockResult = [{ id: "t1" }];
    (prisma as any).workflowTimer.findMany.mockResolvedValue(mockResult);

    await expect(repo.expired()).resolves.toBe(mockResult);
    expect((prisma as any).workflowTimer.findMany).toHaveBeenCalled();
  });
});
