import crypto from "crypto";

export class HashGenerator {
  generate(
    eventId: string,
    eventType: string,
    payload: unknown,
    previousHash: string,
    createdAt: Date,
  ): string {
    return crypto
      .createHash("sha256")
      .update(
        eventId +
          eventType +
          JSON.stringify(payload) +
          previousHash +
          createdAt.toISOString(),
      )
      .digest("hex");
  }
}

