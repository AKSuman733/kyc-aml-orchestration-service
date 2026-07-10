import prisma from "../database/prisma";

export class WorkflowTimerRepository {
  async save(data: any) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (prisma as any).workflowTimer.create({ data });
  }

  async expired() {
    return (prisma as any).workflowTimer.findMany({
      where: {
        executeAt: {
          lte: new Date(),
        },
        status: "PENDING",
      },
    });
  }
}

