import { DocumentRepository } from "../../../src/infrastructure/repositories/DocumentRepository";
import prisma from "../../../src/infrastructure/database/prisma";

jest.mock("../../../src/infrastructure/database/prisma", () => ({
  __esModule: true,
  default: {
    document: {
      create: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
    },
  },
}));

describe("DocumentRepository", () => {
  const repo = new DocumentRepository();

  it("save document", async () => {
    const mockResult = { id: "d1" };
    (prisma as any).document.create.mockResolvedValue(mockResult);

    await expect(
      repo.save({
        customerId: "c1",
        documentType: "PAN",
        ciphertext: Buffer.from("a"),
        iv: Buffer.from("b"),
        authTag: Buffer.from("c"),
        wrappedDek: Buffer.from("d"),
      } as any),
    ).resolves.toBe(mockResult);

    expect((prisma as any).document.create).toHaveBeenCalled();
  });

  it("find document", async () => {
    const mockResult = { id: "d1" };
    (prisma as any).document.findUnique.mockResolvedValue(mockResult);

    await expect(repo.find("d1")).resolves.toBe(mockResult);
    expect((prisma as any).document.findUnique).toHaveBeenCalled();
  });

  it("deactivate document", async () => {
    const mockResult = { id: "d1", active: false };
    (prisma as any).document.update.mockResolvedValue(mockResult);

    await expect(repo.deactivate("d1")).resolves.toBe(mockResult);
    expect((prisma as any).document.update).toHaveBeenCalled();
  });
});

