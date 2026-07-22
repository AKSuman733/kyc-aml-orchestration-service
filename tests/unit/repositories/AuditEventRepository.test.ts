import { AuditEventRepository } from "../../../src/infrastructure/repositories/AuditEventRepository";
import prisma from "../../../src/infrastructure/database/prisma";

jest.mock("../../../src/infrastructure/database/prisma", () => ({
  __esModule: true,
  default: {
    auditEvent: {
      create: jest.fn(),
      findMany: jest.fn(),
    },
  },
}));

describe("AuditEventRepository", () => {
  const repo = new AuditEventRepository();

  it("save audit event", async () => {
    const mockResult = { id: "a1" };
    (prisma as any).auditEvent.create.mockResolvedValue(mockResult);

    await expect(
      repo.save({
        customerId: "c1",
        eventType: "E",
        actorId: "x",
        currentHash: "h",
        payload: {},
      } as any),
    ).resolves.toBe(mockResult);
    expect((prisma as any).auditEvent.create).toHaveBeenCalled();
  });

  it("find audit events ordered", async () => {
    const mockResult = [{ id: "a1" }];
    (prisma as any).auditEvent.findMany.mockResolvedValue(mockResult);

    await expect(repo.find("c1")).resolves.toBe(mockResult);
    expect((prisma as any).auditEvent.findMany).toHaveBeenCalled();
  });
});
