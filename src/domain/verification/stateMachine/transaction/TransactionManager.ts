export class TransactionManager {
  async execute<T>(callback: () => Promise<T>): Promise<T> {
    // prisma.$transaction()
    return callback();
  }
}

