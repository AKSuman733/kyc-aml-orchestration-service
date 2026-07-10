import prisma from "../database/prisma";

export class CustomerRepository {
  async save(data: any) {
    return (prisma as any).customer.create({ data });
  }

  async find(id: string) {
    return (prisma as any).customer.findUnique({ where: { id } });
  }

  async update(id: string, data: any) {
    return (prisma as any).customer.update({ where: { id }, data });
  }
}

