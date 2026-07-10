import prisma from "../database/prisma";

export class WorkflowRepository {
  async save(data: any) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (prisma as any).workflow.create({ data });
  }

  async updateState(id: string, state: string) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (prisma as any).workflow.update({
      where: { id },
      data: { state },
    });
  }
}


