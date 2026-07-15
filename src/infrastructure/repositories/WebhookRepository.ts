import prisma from "../database/prisma";

export class WebhookRepository {
  async exists(id: string) {
    return prisma.webhookEvent.findUnique({
      where: { id },
    });
  }

  async save(id: string, vendor: string) {
    return prisma.webhookEvent.create({
      data: {
        id,
        vendor,
      },
    });
  }
}

