import prisma from "../database/prisma";

export class DocumentRepository {
  async save(data: any) {
    return prisma.document.create({ data });
  }

  async find(id: string) {
    return prisma.document.findUnique({
      where: { id },
    });
  }

  async deactivate(id: string) {
    // Prisma client typings in this repo may not yet reflect schema perfectly.
    return prisma.document.update({
      where: { id },
      data: {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        active: false as any,
      } as any,
    });
  }
}



