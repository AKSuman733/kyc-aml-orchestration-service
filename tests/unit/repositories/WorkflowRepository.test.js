import { WorkflowRepository } from "../../../src/infrastructure/repositories/WorkflowRepository";
import prisma from "../../../src/infrastructure/database/prisma";
jest.mock("../../../src/infrastructure/database/prisma", () => ({
    __esModule: true,
    default: {
        workflow: {
            create: jest.fn(),
            update: jest.fn(),
        },
    },
}));
describe("WorkflowRepository", () => {
    const repo = new WorkflowRepository();
    it("save workflow", async () => {
        const mockResult = { id: "w1" };
        prisma.workflow.create.mockResolvedValue(mockResult);
        await expect(repo.save({ customerId: "c1", tier: "MIN", state: "START" })).resolves.toBe(mockResult);
        expect(prisma.workflow.create).toHaveBeenCalled();
    });
    it("update state", async () => {
        const mockResult = { id: "w1", state: "NEXT" };
        prisma.workflow.update.mockResolvedValue(mockResult);
        await expect(repo.updateState("w1", "NEXT")).resolves.toBe(mockResult);
        expect(prisma.workflow.update).toHaveBeenCalled();
    });
});
