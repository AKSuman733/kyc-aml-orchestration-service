export class SideEffectExecutor {
  async execute(event: string, state: string) {
    console.log(`Executing ${event}`);

    // Later:
    // Email
    // SMS
    // Webhook
    // Analytics
    // Audit Log
    // Notification
    // Cache Update

    return;
  }
}
