export class AmlMonitor {
  async register(customerId: string) {
    return {
      success: true,

      customerId,
    };
  }
}
