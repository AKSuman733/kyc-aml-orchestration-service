import prisma from "../../infrastructure/database/prisma";
import { TimerRepository } from "./TimerRepository";
import { TimerType } from "./TimerType";
import { WorkflowTimer } from "./WorkflowTimer";

export class PrismaTimerRepository implements TimerRepository {
  async save(timer: WorkflowTimer): Promise<void> {
    await (prisma as any).workflowTimer.create({
      data: {
        id: timer.id,
        workflowId: timer.workflowId,
        timerType: timer.timerType,
        executeAt: timer.executeAt,
        status: timer.status,
        payload: timer.payload,
      },
    });
  }

  async findExpired(): Promise<WorkflowTimer[]> {
    const rows = await (prisma as any).workflowTimer.findMany({
      where: {
        executeAt: {
          lte: new Date(),
        },
        status: "PENDING",
      },
    });

    return (rows ?? []).map((r: any) => ({
      id: r.id,
      workflowId: r.workflowId,
      timerType: r.timerType as TimerType,
      executeAt: r.executeAt,
      payload: (r.payload ?? {}) as Record<string, unknown>,
      status: r.status as "PENDING" | "COMPLETED",
    }));
  }

  async markCompleted(id: string): Promise<void> {
    await (prisma as any).workflowTimer.update({
      where: { id },
      data: {
        status: "COMPLETED",
      },
    });
  }
}

