import { CustomerRepository } from "../../../src/infrastructure/repositories/CustomerRepository";
import prisma from "../../../src/infrastructure/database/prisma";

jest.mock("../../../src/infrastructure/database/prisma", () => ({
  __esModule: true,
  default: {
    customer: {
      create: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
    },
  },
}));

describe("CustomerRepository", () => {
  const repo = new CustomerRepository();

  it("save customer", async () => {
    const mockResult = { id: "c1" };
    (prisma as any).customer.create.mockResolvedValue(mockResult);

    await expect(
      repo.save({
        firstName: "A",
        lastName: "B",
        email: "a@b.com",
        phone: "1",
      }),
    ).resolves.toBe(mockResult);
    expect((prisma as any).customer.create).toHaveBeenCalled();
  });

  it("find customer", async () => {
    const mockResult = { id: "c1" };
    (prisma as any).customer.findUnique.mockResolvedValue(mockResult);

    await expect(repo.find("c1")).resolves.toBe(mockResult);
    expect((prisma as any).customer.findUnique).toHaveBeenCalled();
  });

  it("update customer", async () => {
    const mockResult = { id: "c1" };
    (prisma as any).customer.update.mockResolvedValue(mockResult);

    await expect(repo.update("c1", { phone: "2" })).resolves.toBe(mockResult);
    expect((prisma as any).customer.update).toHaveBeenCalled();
  });
});
